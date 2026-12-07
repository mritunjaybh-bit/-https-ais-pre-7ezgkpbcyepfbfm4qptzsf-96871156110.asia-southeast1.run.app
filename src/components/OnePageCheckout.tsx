import React, { useState, useEffect, useMemo } from 'react';
import { CartItem, Currency, PlacedOrder, SiteSettings } from '../types';
import { formatPrice } from '../utils/formatCurrency';
import { sendOrderEmails, EmailSendResult } from '../utils/emailService';
import { openRazorpayCheckout } from '../utils/razorpayService';
import { saveOrderAsync } from '../utils/orderStorage';
import { trackInitiateCheckout } from '../utils/metaPixel';
import { checkIndianPincodeDelivery } from '../utils/deliveryIndia';
import { LegalDocType } from './LegalPagesModal';
import { validateEmailAddress, validateIndianPhoneOptional } from '../utils/validation';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  Check,
  Truck,
  CreditCard,
  Banknote,
  Gift,
  ShieldCheck,
  Lock,
  Tag,
  AlertCircle,
  CheckCircle,
  Loader2,
  Package,
  MapPin,
  Sparkles,
} from 'lucide-react';

interface OnePageCheckoutProps {
  items: CartItem[];
  currency: Currency;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onBackToShop: () => void;
  onOrderPlaced: (orderDetails: {
    orderId?: string;
    shippingType: 'standard' | 'express' | 'same-day';
    shippingAddress: string;
    cityPincode: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    giftMessage?: string;
    discountINR: number;
    finalTotalINR: number;
    paymentStatus?: 'paid' | 'pending' | 'Pending (COD)' | 'failed' | string;
    paymentId?: string;
    paymentMethod?: string;
    emailSentSuccess?: boolean;
    emailMessage?: string;
    items?: CartItem[];
  }) => void;
  siteSettings?: SiteSettings;
  onOpenLegalDoc?: (doc: LegalDocType) => void;
}

export const OnePageCheckout: React.FC<OnePageCheckoutProps> = ({
  items,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onBackToShop,
  onOrderPlaced,
  siteSettings,
  onOpenLegalDoc,
}) => {
  const [shippingType, setShippingType] = useState<'standard' | 'express'>('standard');
  const [shippingAddress, setShippingAddress] = useState<string>('');
  const [cityPincode, setCityPincode] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [marketingEmailConsent, setMarketingEmailConsent] = useState<boolean>(false);
  const [marketingWhatsAppConsent, setMarketingWhatsAppConsent] = useState<boolean>(false);
  const [circleBeansBalance, setCircleBeansBalance] = useState<number | null>(null);
  const [circleBeansRedeemed, setCircleBeansRedeemed] = useState<number>(0);
  const [circleBeansLoading, setCircleBeansLoading] = useState<boolean>(false);
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('cod');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);
  const [includeGiftWrap, setIncludeGiftWrap] = useState<boolean>(false);
  const [giftMessage, setGiftMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<
    'idle' | 'payment_pending' | 'payment_success' | 'sending_emails' | 'success' | 'error'
  >('idle');
  const [stepMessage, setStepMessage] = useState<string | null>(null);

  const subtotalINR = items.reduce((sum, item) => sum + item.unitPriceINR * item.quantity, 0);
  const freeShippingThreshold = siteSettings?.freeShippingThreshold || 799;
  const isFreeShipping = subtotalINR >= freeShippingThreshold;
  const shippingFeeINR = isFreeShipping
    ? shippingType === 'express'
      ? 120
      : 0
    : shippingType === 'express'
    ? 180
    : 80;

  const pinEstimate = useMemo(() => {
    const digits = (cityPincode || '').replace(/\D/g, '');
    if (digits.length === 6) {
      return checkIndianPincodeDelivery(digits);
    }
    return null;
  }, [cityPincode]);

  useEffect(() => {
    if (items.length > 0) {
      trackInitiateCheckout({
        items,
        total: subtotalINR + shippingFeeINR,
        currency: 'INR',
      });
    }

    try {
      const savedSubscriberEmail = localStorage.getItem('caphe_subscriber_email');
      if (savedSubscriberEmail && !customerEmail) {
        setCustomerEmail(savedSubscriberEmail);
      }
    } catch {}
  }, []);

  const handleApplyPromo = () => {
    setPromoError(null);
    setPromoSuccess(null);
    const code = promoCode.trim().toUpperCase();
    if (code === 'XINCHAO10' || code === 'CAPHE10' || code === 'WELCOME10') {
      const discount = Math.round(subtotalINR * 0.10);
      setAppliedDiscount(discount);
      setPromoSuccess('10% Welcome discount applied!');
    } else if (code === 'VIETNAM15' || code === 'XINCHAO') {
      const discount = Math.round(subtotalINR * 0.15);
      setAppliedDiscount(discount);
      setPromoSuccess('15% Coffee discount applied!');
    } else if (code === 'FREESHIP') {
      setAppliedDiscount(shippingFeeINR);
      setPromoSuccess('Free courier shipping applied!');
    } else {
      setPromoError('Invalid promo code. Try XINCHAO10, VIETNAM15 or FREESHIP.');
      setAppliedDiscount(0);
    }
  };

  const beansDiscount = Math.round((circleBeansRedeemed / 100) * 50);
  const finalTotalINR = Math.max(0, subtotalINR + shippingFeeINR - appliedDiscount - beansDiscount);

  const handleLookupBeans = async () => {
    if (!customerEmail || !customerEmail.includes('@')) {
      setPromoError('Please enter a valid email address in the delivery form first.');
      return;
    }
    setCircleBeansLoading(true);
    setPromoError(null);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'circle-member', email: customerEmail.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (data?.member) {
        setCircleBeansBalance(data.member.beansBalance || 0);
      } else {
        setCircleBeansBalance(0);
      }
    } catch {
      setCircleBeansBalance(0);
    } finally {
      setCircleBeansLoading(false);
    }
  };

  const handleApplyBeans = (beansCount: number) => {
    const maxDiscountAllowed = Math.round(subtotalINR * 0.3);
    const potentialDiscount = Math.round((beansCount / 100) * 50);
    if (potentialDiscount > maxDiscountAllowed) {
      const adjustedBeans = Math.floor((maxDiscountAllowed / 50) * 100);
      setCircleBeansRedeemed(adjustedBeans);
      setPromoSuccess(`Applied ${adjustedBeans} Beans (₹${Math.round((adjustedBeans / 100) * 50)} discount, maximum 30% per order).`);
    } else {
      setCircleBeansRedeemed(beansCount);
      setPromoSuccess(`Applied ${beansCount} Beans (₹${potentialDiscount} discount)!`);
    }
  };

  const validateForm = (): string | null => {
    const name = customerName.trim();
    const phone = customerPhone.trim();
    const email = customerEmail.trim();
    const address = shippingAddress.trim();
    const cityPin = cityPincode.trim();

    if (!name || !phone || !email || !address || !cityPin) {
      return 'Please fill in all delivery and contact fields.';
    }
    if (name.length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 15) {
      return 'Please enter a valid mobile phone number (at least 10 digits).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return 'Please enter a valid email address (e.g. yourname@example.com).';
    }
    if (address.length < 5) {
      return 'Please provide a complete delivery street or flat address.';
    }
    if (cityPin.length < 3) {
      return 'Please provide your delivery city and postal PIN code.';
    }
    return null;
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setCheckoutStep('error');
      setStepMessage(validationError);
      return;
    }

    const orderId = `CP-${Math.floor(100000 + Math.random() * 900000)}`;
    const cleanCustomerName = customerName.trim();
    const cleanCustomerPhone = customerPhone.trim();
    const cleanCustomerEmail = customerEmail.trim();
    const cleanShippingAddress = shippingAddress.trim();
    const cleanCityPincode = cityPincode.trim();

    if (paymentMethod === 'cod') {
      setIsSubmitting(true);
      setCheckoutStep('sending_emails');
      setStepMessage('Placing Cash on Delivery order & dispatching confirmation emails...');

      const codPaymentId = `COD-${Date.now().toString(36).toUpperCase()}`;

      const placedOrderData: PlacedOrder = {
        orderId,
        shippingType,
        shippingAddress: cleanShippingAddress,
        cityPincode: cleanCityPincode,
        customerName: cleanCustomerName,
        customerPhone: cleanCustomerPhone,
        customerEmail: cleanCustomerEmail,
        giftMessage: includeGiftWrap && giftMessage.trim() ? giftMessage.trim() : undefined,
        discountINR: appliedDiscount + beansDiscount,
        finalTotalINR,
        items: [...items],
        createdAt: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'Order Placed & Roasting',
        courierPartner: shippingType === 'express' ? 'BlueDart Air Express' : 'Delhivery Surface',
        trackingNumber: `BD-EXP-${Math.floor(10000000 + Math.random() * 90000000)}`,
        paymentStatus: 'Pending (COD)',
        paymentId: codPaymentId,
        paymentMethod: 'COD',
        emailSentSuccess: true,
      };

      try {
        await saveOrderAsync(placedOrderData);
      } catch (saveErr) {
        console.warn('[Checkout] Preliminary order save warning:', saveErr);
      }

      if (marketingEmailConsent) {
        fetch('/api/subscribers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanCustomerEmail, source: 'checkout_consent' }),
        }).catch(() => {});
      }
      if (circleBeansRedeemed > 0) {
        fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'circle-redeem',
            email: cleanCustomerEmail,
            beans: circleBeansRedeemed,
            orderId,
            orderTotal: finalTotalINR,
          }),
        }).catch(() => {});
      }

      try {
        const emailResult: EmailSendResult = await sendOrderEmails({
          orderId,
          items,
          customerName: cleanCustomerName,
          customerEmail: cleanCustomerEmail,
          customerPhone: cleanCustomerPhone,
          shippingAddress: cleanShippingAddress,
          cityPincode: cleanCityPincode,
          finalTotalINR,
          paymentMethod: 'COD',
          paymentStatus: 'Pending (COD)',
        });

        placedOrderData.emailSentSuccess = emailResult.success;
        placedOrderData.emailMessage = emailResult.message;
        await saveOrderAsync(placedOrderData);

        if (emailResult.success) {
          setCheckoutStep('success');
          setStepMessage('Cash on Delivery order placed & confirmation emails dispatched!');
        } else {
          setCheckoutStep('error');
          setStepMessage(emailResult.message || 'COD order placed, but confirmation email dispatch was incomplete.');
        }

        setTimeout(() => {
          setIsSubmitting(false);
          onOrderPlaced(placedOrderData);
        }, 500);
      } catch (err: any) {
        setIsSubmitting(false);
        setCheckoutStep('error');
        setStepMessage(err?.text || err?.message || 'Error sending confirmation email for COD order.');

        placedOrderData.emailSentSuccess = false;
        placedOrderData.emailMessage = 'Email delivery pending dispatch confirmation.';
        await saveOrderAsync(placedOrderData);
        onOrderPlaced(placedOrderData);
      }
      return;
    }

    setIsSubmitting(true);
    setCheckoutStep('payment_pending');
    setStepMessage('Opening secure Razorpay payment gateway...');

    let paymentResponse: any;
    try {
      paymentResponse = await openRazorpayCheckout({
        orderId,
        amountINR: finalTotalINR,
        customerName: cleanCustomerName,
        customerEmail: cleanCustomerEmail,
        customerPhone: cleanCustomerPhone,
        shippingAddress: `${cleanShippingAddress}, ${cleanCityPincode}`,
        description: `Order ${orderId} - Cà Phê (${items.length} items)`,
      });
      setCheckoutStep('payment_success');
      setStepMessage('Payment verified! Generating invoice & dispatching emails...');
    } catch {
      setIsSubmitting(false);
      setCheckoutStep('error');
      setStepMessage('Online payment is temporarily unavailable. Please choose Cash on Delivery.');
      setPaymentMethod('cod');
      return;
    }

    const onlineOrderData: PlacedOrder = {
      orderId,
      shippingType,
      shippingAddress: cleanShippingAddress,
      cityPincode: cleanCityPincode,
      customerName: cleanCustomerName,
      customerPhone: cleanCustomerPhone,
      customerEmail: cleanCustomerEmail,
      giftMessage: includeGiftWrap && giftMessage.trim() ? giftMessage.trim() : undefined,
      discountINR: appliedDiscount + beansDiscount,
      finalTotalINR,
      items: [...items],
      createdAt: Date.now(),
      timestamp: new Date().toISOString(),
      status: 'Order Placed & Roasting',
      courierPartner: shippingType === 'express' ? 'BlueDart Air Express' : 'Delhivery Surface',
      trackingNumber: `BD-EXP-${Math.floor(10000000 + Math.random() * 90000000)}`,
      paymentStatus: 'paid',
      paymentId: paymentResponse.razorpay_payment_id,
      paymentMethod: 'Razorpay Online (UPI/Cards/Wallets)',
      emailSentSuccess: true,
    };

    try {
      await saveOrderAsync(onlineOrderData);
    } catch {}

    if (marketingEmailConsent) {
      fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanCustomerEmail, source: 'checkout_consent' }),
      }).catch(() => {});
    }
    if (circleBeansRedeemed > 0) {
      fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'circle-redeem',
          email: cleanCustomerEmail,
          beans: circleBeansRedeemed,
          orderId,
          orderTotal: finalTotalINR,
        }),
      }).catch(() => {});
    }

    try {
      setCheckoutStep('sending_emails');
      const emailResult = await sendOrderEmails({
        orderId,
        items,
        customerName: cleanCustomerName,
        customerEmail: cleanCustomerEmail,
        customerPhone: cleanCustomerPhone,
        shippingAddress: cleanShippingAddress,
        cityPincode: cleanCityPincode,
        finalTotalINR,
        paymentMethod: 'Razorpay Online',
        paymentStatus: 'paid',
        paymentId: paymentResponse.razorpay_payment_id,
      });

      onlineOrderData.emailSentSuccess = emailResult.success;
      onlineOrderData.emailMessage = emailResult.message;
      await saveOrderAsync(onlineOrderData);

      if (emailResult.success) {
        setCheckoutStep('success');
        setStepMessage('Order confirmed & confirmation emails dispatched!');
      } else {
        setCheckoutStep('error');
        setStepMessage(emailResult.message || 'Payment confirmed, but confirmation email dispatch was incomplete.');
      }

      setTimeout(() => {
        setIsSubmitting(false);
        onOrderPlaced(onlineOrderData);
      }, 500);
    } catch (err: any) {
      setIsSubmitting(false);
      setCheckoutStep('error');
      setStepMessage(err?.text || err?.message || 'Error executing email notification service.');

      onlineOrderData.emailSentSuccess = false;
      onlineOrderData.emailMessage = 'Email delivery pending dispatch confirmation.';
      await saveOrderAsync(onlineOrderData);
      onOrderPlaced(onlineOrderData);
    }
  };

  const isDirectCheckoutEnabled = Boolean(siteSettings?.directCheckoutEnabled);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistPhone, setWaitlistPhone] = useState('');
  const [waitlistInterest, setWaitlistInterest] = useState(
    items.length > 0 ? items.map((i) => i.name).join(', ') : 'Vietnamese 3-in-1 Instant Coffee'
  );
  const [waitlistConsent, setWaitlistConsent] = useState(false);
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  const [waitlistSuccess, setWaitlistSuccess] = useState(false);
  const [waitlistError, setWaitlistError] = useState<string | null>(null);

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (waitlistSubmitting) return;
    setWaitlistError(null);

    const emailCheck = validateEmailAddress(waitlistEmail);
    if (!emailCheck.valid) {
      setWaitlistError(emailCheck.error || 'Please provide a valid email address.');
      return;
    }

    const phoneCheck = validateIndianPhoneOptional(waitlistPhone);
    if (!phoneCheck.valid) {
      setWaitlistError(
        phoneCheck.error ||
          'Please enter a valid 10-digit Indian mobile number (e.g. +91 98765 43210).'
      );
      return;
    }

    if (!waitlistConsent) {
      setWaitlistError('Please tick the consent checkbox to receive launch notices.');
      return;
    }

    setWaitlistSubmitting(true);
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailCheck.clean,
          phone: phoneCheck.normalized,
          interest: waitlistInterest.trim() || 'General Launch Collection',
          consent: true,
          consentTimestamp: new Date().toISOString(),
          source: 'checkout_waitlist_mode',
        }),
      });
      const rawText = await res.text();
      let data: any = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }
      if (res.ok && data?.success) {
        setWaitlistSuccess(true);
      } else if (res.status >= 400 && res.status < 500 && data?.error) {
        setWaitlistError(String(data.error));
      } else {
        setWaitlistError('Unable to register your waitlist entry at this moment. Please try again shortly.');
      }
    } catch {
      setWaitlistError('Unable to register your waitlist entry at this moment. Please try again shortly.');
    } finally {
      setWaitlistSubmitting(false);
    }
  };

  if (!isDirectCheckoutEnabled) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-16 sm:py-24 font-sans">
        <div className="bg-[#140d09] text-[#fcfbf7] border border-[#c5a880]/40 p-8 sm:p-12 shadow-2xl relative space-y-8">
          <div className="space-y-3 text-center border-b border-[#c5a880]/20 pb-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-medium block">
              Launching Soon in India
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#fcfbf7]">
              Checkout is in Waitlist Mode
            </h1>
            <p className="text-xs sm:text-sm text-[#dcd4cb] font-light max-w-lg mx-auto leading-relaxed">
              Online payments and Cash on Delivery will activate upon our official brand launch in India. Our planned range is currently in final evaluation.
            </p>
          </div>

          {waitlistSuccess ? (
            <div className="text-center py-8 space-y-5">
              <div className="w-14 h-14 bg-[#c5a880]/15 border border-[#c5a880]/50 text-[#c5a880] flex items-center justify-center mx-auto">
                <CheckCircle className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-[#fcfbf7]">
                  You are registered on the waitlist
                </h3>
                <p className="text-xs text-[#a3978f] font-light leading-relaxed max-w-md mx-auto">
                  We have recorded your details. You will receive private early-access notification at <span className="text-[#fcfbf7] underline">{waitlistEmail}</span> the moment orders open in India.
                </p>
              </div>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={onBackToShop}
                  className="px-8 py-3 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
                >
                  Return to Planned Range
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleWaitlistSubmit} className="space-y-5">
              {waitlistError && (
                <div className="p-3 bg-red-950/60 border border-red-800/60 text-red-200 text-xs">
                  {waitlistError}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#c5a880] mb-1.5">
                    Product / Selection of Interest
                  </label>
                  <input
                    type="text"
                    value={waitlistInterest}
                    onChange={(e) => setWaitlistInterest(e.target.value)}
                    className="w-full bg-[#1e1511] border border-[#c5a880]/30 text-[#fcfbf7] text-xs px-3.5 py-2.5 focus:border-[#c5a880] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#c5a880] mb-1.5">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    className="w-full bg-[#1e1511] border border-[#c5a880]/30 text-[#fcfbf7] text-xs px-3.5 py-2.5 placeholder-[#6f645e] focus:border-[#c5a880] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#a3978f] mb-1.5">
                    Phone Number <span className="text-[10px] text-[#6f645e] lowercase font-light">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={waitlistPhone}
                    onChange={(e) => setWaitlistPhone(e.target.value)}
                    className="w-full bg-[#1e1511] border border-[#c5a880]/30 text-[#fcfbf7] text-xs px-3.5 py-2.5 placeholder-[#6f645e] focus:border-[#c5a880] focus:outline-hidden"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#a3978f] font-light leading-relaxed select-none">
                    <input
                      type="checkbox"
                      checked={waitlistConsent}
                      onChange={(e) => setWaitlistConsent(e.target.checked)}
                      className="mt-0.5 border-[#c5a880]/40 bg-[#1e1511] text-[#c5a880] cursor-pointer accent-[#c5a880]"
                    />
                    <span>
                      I agree to receive launch updates and product availability notifications.
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={waitlistSubmitting}
                  className="w-full sm:flex-1 py-3.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.2em] font-medium transition-colors disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  {waitlistSubmitting ? (
                    <span>Registering...</span>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Join Launch Waitlist</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onBackToShop}
                  className="w-full sm:w-auto px-5 py-3.5 border border-[#c5a880]/40 text-[#dcd4cb] hover:text-[#fcfbf7] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Back
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-20 text-center space-y-5 font-sans">
        <div className="w-16 h-16 border border-[#c5a880]/40 bg-[#f8f5ee] flex items-center justify-center text-[#9c7e54] mx-auto">
          <ShoppingBag className="w-7 h-7 stroke-[1.5]" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#140d09]">
            Your Coffee Bag is Empty
          </h2>
          <p className="text-xs sm:text-sm text-[#5e524b] font-light max-w-md mx-auto leading-relaxed">
            Explore our Vietnamese Originals, Signature Flavours, and Discovery Packs to begin checkout.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] font-semibold text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Collections</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans text-[#140d09]">
      {/* Header & Free Shipping Indicator */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#c5a880]/25 pb-5">
        <div>
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#9c7e54] hover:text-[#140d09] font-medium transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Browsing</span>
          </button>
          <h1 className="font-serif font-normal text-3xl sm:text-4xl text-[#140d09]">
            Express One-Page Checkout
          </h1>
          <p className="text-xs sm:text-sm text-[#5e524b] font-light mt-1">
            Review your items, confirm Pan-India courier delivery details, and complete your order.
          </p>
        </div>

        <div className="bg-[#f8f5ee] border border-[#c5a880]/35 px-4 py-3 flex items-center gap-3 tabular-nums shrink-0">
          <Truck className="w-5 h-5 text-[#9c7e54] flex-shrink-0" />
          <div className="text-xs">
            {subtotalINR >= freeShippingThreshold ? (
              <span className="text-emerald-800 font-medium flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                Free All-India Delivery Unlocked
              </span>
            ) : (
              <span className="text-[#4a3f37]">
                Add <strong className="text-[#140d09]">{formatPrice(freeShippingThreshold - subtotalINR, currency)}</strong> more for <strong>Free Shipping</strong>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Single-Page Checkout Form */}
      <form onSubmit={handleSubmitOrder}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Section 1: Cart Items Summary */}
            <div className="bg-white border border-[#c5a880]/35 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#c5a880]/20 pb-3">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[#9c7e54]" />
                  <h2 className="font-serif text-lg text-[#140d09] tabular-nums">
                    1. Coffee Selection ({items.reduce((a, b) => a + b.quantity, 0)} items)
                  </h2>
                </div>
                <span className="text-xs font-medium text-[#9c7e54] tabular-nums">
                  Subtotal: {formatPrice(subtotalINR, currency)}
                </span>
              </div>

              <div className="divide-y divide-[#c5a880]/15">
                {items.map((item) => (
                  <div key={item.id} className="py-3.5 flex items-center gap-4 first:pt-0 last:pb-0">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 object-cover bg-[#140d09] flex-shrink-0 border border-[#c5a880]/30"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-sm sm:text-base text-[#140d09] truncate">
                            {item.name}
                          </h3>
                          <p className="text-[11px] text-[#9c7e54] italic truncate">{item.vietnameseName}</p>
                        </div>
                        <span className="font-serif font-medium text-sm text-[#140d09] whitespace-nowrap tabular-nums">
                          {formatPrice(item.unitPriceINR * item.quantity, currency)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-[#5e524b]">
                        <span>{item.selectedSize}</span>
                        {item.selectedGrind && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="truncate max-w-[170px]">{item.selectedGrind}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="flex items-center border border-[#c5a880]/35 bg-[#f8f5ee]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-7 h-7 hover:bg-[#efe9de] flex items-center justify-center text-[#140d09] transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-medium text-xs text-[#140d09] min-w-[26px] text-center tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-7 h-7 hover:bg-[#efe9de] flex items-center justify-center text-[#140d09] transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#8c827a] hover:text-rose-700 p-1 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Shipping & Contact */}
            <div className="bg-white border border-[#c5a880]/35 p-6 space-y-5">
              <div className="flex items-center gap-2 border-b border-[#c5a880]/20 pb-3">
                <MapPin className="w-4 h-4 text-[#9c7e54]" />
                <h2 className="font-serif text-lg text-[#140d09]">
                  2. Shipping & Contact Information
                </h2>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.16em] text-[#6e635d] block">
                  Delivery Speed (Pan-India Courier)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setShippingType('standard')}
                    className={`p-3.5 border text-left text-xs transition-colors cursor-pointer flex items-start gap-3 ${
                      shippingType === 'standard'
                        ? 'bg-[#140d09] text-[#fcfbf7] border-[#140d09]'
                        : 'bg-[#f8f5ee] text-[#4a3f37] border-[#c5a880]/30 hover:border-[#c5a880]'
                    }`}
                  >
                    <Package className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#c5a880]" />
                    <div>
                      <p className="font-medium">Standard Delivery</p>
                      <p className="text-[11px] opacity-80">3–5 business days (Free over ₹{freeShippingThreshold})</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingType('express')}
                    className={`p-3.5 border text-left text-xs transition-colors cursor-pointer flex items-start gap-3 ${
                      shippingType === 'express'
                        ? 'bg-[#140d09] text-[#fcfbf7] border-[#140d09]'
                        : 'bg-[#f8f5ee] text-[#4a3f37] border-[#c5a880]/30 hover:border-[#c5a880]'
                    }`}
                  >
                    <Truck className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#c5a880]" />
                    <div>
                      <p className="font-medium">Express Air Courier</p>
                      <p className="text-[11px] opacity-80">1–2 business days priority dispatch</p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label htmlFor="customerName" className="text-[10px] uppercase tracking-[0.16em] text-[#6e635d] block mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (checkoutStep === 'error') setStepMessage(null);
                    }}
                    placeholder="Enter your full name"
                    className="w-full min-h-[42px] bg-[#f8f5ee] border border-[#c5a880]/35 px-3.5 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                  />
                </div>

                <div>
                  <label htmlFor="customerPhone" className="text-[10px] uppercase tracking-[0.16em] text-[#6e635d] block mb-1.5">
                    Mobile Phone *
                  </label>
                  <input
                    id="customerPhone"
                    name="customerPhone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      if (checkoutStep === 'error') setStepMessage(null);
                    }}
                    placeholder="+91 98765 43210"
                    className="w-full min-h-[42px] bg-[#f8f5ee] border border-[#c5a880]/35 px-3.5 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="customerEmail" className="text-[10px] uppercase tracking-[0.16em] text-[#6e635d] block mb-1.5">
                    Email Address (Invoice & Order Verification) *
                  </label>
                  <input
                    id="customerEmail"
                    name="customerEmail"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => {
                      setCustomerEmail(e.target.value);
                      if (checkoutStep === 'error') setStepMessage(null);
                    }}
                    placeholder="your.email@example.com"
                    className="w-full min-h-[42px] bg-[#f8f5ee] border border-[#c5a880]/35 px-3.5 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="shippingAddress" className="text-[10px] uppercase tracking-[0.16em] text-[#6e635d] block mb-1.5">
                    Street Address / Flat / Building *
                  </label>
                  <input
                    id="shippingAddress"
                    name="shippingAddress"
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={(e) => {
                      setShippingAddress(e.target.value);
                      if (checkoutStep === 'error') setStepMessage(null);
                    }}
                    placeholder="Flat/House No., Building Name, Street"
                    className="w-full min-h-[42px] bg-[#f8f5ee] border border-[#c5a880]/35 px-3.5 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cityPincode" className="text-[10px] uppercase tracking-[0.16em] text-[#6e635d] block mb-1.5">
                    City, State & Postal PIN Code *
                  </label>
                  <input
                    id="cityPincode"
                    name="cityPincode"
                    type="text"
                    required
                    value={cityPincode}
                    onChange={(e) => {
                      setCityPincode(e.target.value);
                      if (checkoutStep === 'error') setStepMessage(null);
                    }}
                    placeholder="e.g. Bengaluru, Karnataka - 560001"
                    className="w-full min-h-[42px] bg-[#f8f5ee] border border-[#c5a880]/35 px-3.5 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09] tabular-nums"
                  />
                  {pinEstimate && (
                    <p
                      className={`text-[11px] mt-1.5 ${
                        pinEstimate.valid ? 'text-emerald-800 font-medium' : 'text-rose-700'
                      }`}
                    >
                      {pinEstimate.valid
                        ? `${pinEstimate.zoneLabel} · Estimated ${pinEstimate.estimatedDays} (UPI & COD serviceable)`
                        : pinEstimate.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-[#c5a880]/20">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-[#140d09]">
                  <input
                    type="checkbox"
                    checked={includeGiftWrap}
                    onChange={(e) => setIncludeGiftWrap(e.target.checked)}
                    className="border-[#c5a880] accent-[#140d09] cursor-pointer"
                  />
                  <Gift className="w-4 h-4 text-[#9c7e54]" />
                  <span>Complimentary Gift Packaging & Personal Note</span>
                </label>
                {includeGiftWrap && (
                  <textarea
                    rows={2}
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    className="w-full mt-2.5 bg-[#f8f5ee] border border-[#c5a880]/35 p-3 text-xs text-[#140d09] focus:outline-none focus:border-[#140d09]"
                    placeholder="Write your personal gift message..."
                  />
                )}
              </div>

              <div className="pt-3 border-t border-[#c5a880]/20 space-y-2">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#6e635d] block">
                  Communication Preferences
                </span>
                <label className="flex items-start gap-2 cursor-pointer text-xs text-[#4a3f37]">
                  <input
                    type="checkbox"
                    checked={marketingEmailConsent}
                    onChange={(e) => setMarketingEmailConsent(e.target.checked)}
                    className="mt-0.5 border-[#c5a880] accent-[#140d09] cursor-pointer"
                  />
                  <span>Receive new flavour releases and Cà Phê stories via Email.</span>
                </label>
                <label className="flex items-start gap-2 cursor-pointer text-xs text-[#4a3f37]">
                  <input
                    type="checkbox"
                    checked={marketingWhatsAppConsent}
                    onChange={(e) => setMarketingWhatsAppConsent(e.target.checked)}
                    className="mt-0.5 border-[#c5a880] accent-[#140d09] cursor-pointer"
                  />
                  <span>Receive courier dispatch and tracking updates via WhatsApp.</span>
                </label>
              </div>
            </div>

            {/* Section 3: Payment Method */}
            <div className="bg-white border border-[#c5a880]/35 p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-[#c5a880]/20 pb-3">
                <CreditCard className="w-4 h-4 text-[#9c7e54]" />
                <h2 className="font-serif text-lg text-[#140d09]">
                  3. Payment Method
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  id="checkout-payment-online"
                  onClick={() => {
                    setPaymentMethod('online');
                    if (checkoutStep === 'error') setStepMessage(null);
                  }}
                  className={`p-4 border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                    paymentMethod === 'online'
                      ? 'bg-[#f8f5ee] border-[#140d09] text-[#140d09] ring-1 ring-[#140d09]'
                      : 'bg-white border-[#c5a880]/35 text-[#4a3f37] hover:border-[#c5a880]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 bg-[#140d09] flex items-center justify-center text-[#c5a880]">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    {paymentMethod === 'online' && (
                      <span className="w-5 h-5 bg-[#140d09] text-[#c5a880] flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="font-medium text-xs block text-[#140d09]">Pay Online (Razorpay)</span>
                    <span className="text-[11px] text-[#6e635d] block mt-0.5">UPI, Cards, NetBanking, Wallets</span>
                  </div>
                </button>

                <button
                  type="button"
                  id="checkout-payment-cod"
                  onClick={() => {
                    setPaymentMethod('cod');
                    if (checkoutStep === 'error') setStepMessage(null);
                  }}
                  className={`p-4 border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                    paymentMethod === 'cod'
                      ? 'bg-[#f8f5ee] border-[#140d09] text-[#140d09] ring-1 ring-[#140d09]'
                      : 'bg-white border-[#c5a880]/35 text-[#4a3f37] hover:border-[#c5a880]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 bg-[#140d09] flex items-center justify-center text-[#c5a880]">
                      <Banknote className="w-4 h-4" />
                    </div>
                    {paymentMethod === 'cod' && (
                      <span className="w-5 h-5 bg-[#140d09] text-[#c5a880] flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="font-medium text-xs block text-[#140d09]">Cash on Delivery (COD)</span>
                    <span className="text-[11px] text-[#6e635d] block mt-0.5">Pay upon courier delivery</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white border border-[#c5a880]/40 p-6 shadow-md space-y-5">
              <h2 className="font-serif text-xl text-[#140d09] border-b border-[#c5a880]/20 pb-3">
                Order Summary
              </h2>

              <div className="space-y-1.5">
                <label htmlFor="promoCode" className="text-[10px] uppercase tracking-[0.16em] text-[#6e635d] block">
                  Promo Voucher
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8c827a]" />
                    <input
                      id="promoCode"
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="e.g. VIETNAM15"
                      className="w-full min-h-[42px] bg-[#f8f5ee] border border-[#c5a880]/35 pl-8 pr-3 py-2 text-xs font-mono text-[#140d09] uppercase placeholder:normal-case placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-5 py-2 bg-[#140d09] text-[#fcfbf7] text-xs uppercase tracking-wider font-medium hover:bg-[#241812] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoSuccess && (
                  <p className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    {promoSuccess}
                  </p>
                )}
                {promoError && (
                  <p className="text-[11px] font-medium text-rose-700 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {promoError}
                  </p>
                )}
              </div>

              {/* Circle Beans */}
              <div className="p-3.5 bg-[#f8f5ee] border border-[#c5a880]/30 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-[#9c7e54] uppercase tracking-[0.16em]">
                    Cà Phê Circle Beans
                  </span>
                  {circleBeansBalance !== null && (
                    <span className="text-xs font-mono font-medium text-[#140d09] tabular-nums">
                      Balance: {circleBeansBalance} Beans
                    </span>
                  )}
                </div>

                {circleBeansBalance === null ? (
                  <button
                    type="button"
                    onClick={handleLookupBeans}
                    disabled={circleBeansLoading}
                    className="w-full py-2 px-3 bg-white border border-[#c5a880]/40 hover:border-[#140d09] text-xs text-[#140d09] font-medium transition-colors cursor-pointer text-center"
                  >
                    {circleBeansLoading ? 'Checking Beans...' : 'Redeem Circle Beans with Email'}
                  </button>
                ) : circleBeansBalance > 0 ? (
                  <div className="space-y-2">
                    <p className="text-[11px] text-[#4a3f37] tabular-nums">
                      Available: <strong>{circleBeansBalance} Beans</strong> (Worth ₹{Math.round((circleBeansBalance / 100) * 50)} off).
                    </p>
                    {circleBeansRedeemed > 0 ? (
                      <div className="flex items-center justify-between text-xs text-emerald-800 font-medium bg-emerald-50 p-2 border border-emerald-200">
                        <span>Redeemed {circleBeansRedeemed} Beans (-₹{beansDiscount})</span>
                        <button
                          type="button"
                          onClick={() => setCircleBeansRedeemed(0)}
                          className="text-[11px] text-rose-700 underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleApplyBeans(circleBeansBalance)}
                        className="w-full py-2 px-3 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Apply Beans to Order
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="text-[11px] text-[#6e635d]">
                    No Beans found for this email yet.
                  </p>
                )}
              </div>

              {/* Price Calculation Breakdown */}
              <div className="space-y-2 text-xs text-[#4a3f37] border-t border-[#c5a880]/20 pt-3 tabular-nums">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="font-medium text-[#140d09]">{formatPrice(subtotalINR, currency)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Shipping & Handling</span>
                  <span>
                    {shippingFeeINR === 0 ? (
                      <span className="text-emerald-800 font-medium uppercase text-[10px]">
                        Free All-India
                      </span>
                    ) : (
                      <span className="font-medium text-[#140d09]">{formatPrice(shippingFeeINR, currency)}</span>
                    )}
                  </span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-800 font-medium">
                    <span>Promo Discount</span>
                    <span>-{formatPrice(appliedDiscount, currency)}</span>
                  </div>
                )}
                {beansDiscount > 0 && (
                  <div className="flex justify-between text-emerald-800 font-medium">
                    <span>Circle Beans</span>
                    <span>-{formatPrice(beansDiscount, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-medium text-[#140d09] pt-3 border-t border-[#c5a880]/20">
                  <span>Total Amount</span>
                  <span className="font-serif text-xl text-[#140d09]">
                    {formatPrice(finalTotalINR, currency)}
                  </span>
                </div>
                <p className="text-[11px] text-[#6e635d] text-center pt-1">
                  All prices include applicable Goods & Services Tax (GST).
                </p>
              </div>

              {(checkoutStep === 'payment_pending' || checkoutStep === 'sending_emails') && (
                <div className="p-3 bg-[#f8f5ee] border border-[#c5a880]/40 text-xs flex items-center gap-2.5 text-[#140d09]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#9c7e54] flex-shrink-0" />
                  <span>{stepMessage || 'Processing checkout...'}</span>
                </div>
              )}
              {checkoutStep === 'success' && (
                <div className="p-3 bg-emerald-50 border border-emerald-300 text-xs flex items-center gap-2.5 text-emerald-900">
                  <CheckCircle className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>{stepMessage || 'Order confirmed successfully!'}</span>
                </div>
              )}
              {checkoutStep === 'error' && (
                <div className="p-3 bg-rose-50 border border-rose-300 text-xs flex items-center gap-2.5 text-rose-900">
                  <AlertCircle className="w-4 h-4 text-rose-700 flex-shrink-0" />
                  <span>{stepMessage || 'An error occurred during checkout.'}</span>
                </div>
              )}

              <button
                type="submit"
                id="place-order-button"
                disabled={isSubmitting}
                className="w-full min-h-[50px] py-3.5 px-4 bg-[#140d09] hover:bg-[#241812] disabled:opacity-60 text-[#c5a880] font-semibold text-xs uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 cursor-pointer tabular-nums"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Order...</span>
                  </>
                ) : paymentMethod === 'cod' ? (
                  <>
                    <Banknote className="w-4 h-4" />
                    <span>Confirm COD Order ({formatPrice(finalTotalINR, currency)})</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pay & Place Order ({formatPrice(finalTotalINR, currency)})</span>
                  </>
                )}
              </button>

              {onOpenLegalDoc && (
                <div className="flex items-center justify-center gap-4 text-[11px] text-[#6e635d]">
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc('shipping')}
                    className="underline hover:text-[#140d09] cursor-pointer"
                  >
                    Shipping Policy
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc('refunds')}
                    className="underline hover:text-[#140d09] cursor-pointer"
                  >
                    Returns & Refunds
                  </button>
                </div>
              )}

              <div className="pt-2 border-t border-[#c5a880]/20 space-y-2 text-[11px] text-[#6e635d]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#9c7e54] flex-shrink-0" />
                  <span>Authentic Vietnamese Origin · FSSAI Compliant Packaging</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#9c7e54] flex-shrink-0" />
                  <span>256-bit Encrypted SSL Checkout · Razorpay Standard</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
