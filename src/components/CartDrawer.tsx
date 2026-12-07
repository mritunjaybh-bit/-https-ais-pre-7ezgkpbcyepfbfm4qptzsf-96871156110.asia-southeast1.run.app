import React, { useState, useMemo } from 'react';
import { CartItem, Currency, SiteSettings } from '../types';
import { formatPrice } from '../utils/formatCurrency';
import { sendOrderEmails, EmailSendResult } from '../utils/emailService';
import { openRazorpayCheckout } from '../utils/razorpayService';
import { saveOrderAsync } from '../utils/orderStorage';
import { checkIndianPincodeDelivery } from '../utils/deliveryIndia';
import { useModalEffects } from '../utils/useModalEffects';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Gift,
  ArrowRight,
  Tag,
  Check,
  Package,
  Truck,
  ShieldCheck,
  Loader2,
  CheckCircle,
  AlertCircle,
  CreditCard,
  Banknote,
  Clock,
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: Currency;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (orderDetails: {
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
  }) => void;
  siteSettings?: SiteSettings;
  onOpenFullCheckout?: () => void;
  onOpenWaitlist?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  siteSettings,
  onOpenFullCheckout,
  onOpenWaitlist,
}) => {
  const [shippingType, setShippingType] = useState<'standard' | 'express'>('standard');
  const [shippingAddress, setShippingAddress] = useState<string>('');
  const [cityPincode, setCityPincode] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);
  const [includeGiftWrap, setIncludeGiftWrap] = useState<boolean>(false);
  const [giftMessage, setGiftMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<
    'idle' | 'payment_pending' | 'payment_success' | 'sending_emails' | 'success' | 'error'
  >('idle');
  const [stepMessage, setStepMessage] = useState<string | null>(null);

  const pinEstimate = useMemo(() => {
    const digits = (cityPincode || '').replace(/\D/g, '');
    if (digits.length === 6) {
      return checkIndianPincodeDelivery(digits);
    }
    return null;
  }, [cityPincode]);

  useModalEffects(isOpen, onClose);

  if (!isOpen) return null;

  const subtotalINR = items.reduce((sum, item) => sum + item.unitPriceINR * item.quantity, 0);
  const freeShippingThreshold = siteSettings?.freeShippingThreshold || 799;
  const isFreeShipping = subtotalINR >= freeShippingThreshold;
  const isDirectCheckoutEnabled = Boolean(siteSettings?.directCheckoutEnabled);
  const shippingFeeINR = isFreeShipping
    ? shippingType === 'express'
      ? 120
      : 0
    : shippingType === 'express'
    ? 180
    : 80;

  const handleApplyPromo = () => {
    setPromoError(null);
    setPromoSuccess(null);
    const code = promoCode.trim().toUpperCase();
    if (code === 'VIETNAM15' || code === 'XINCHAO') {
      const discount = Math.round(subtotalINR * 0.15);
      setAppliedDiscount(discount);
      setPromoSuccess('15% Coffee discount applied.');
    } else if (code === 'FREESHIP') {
      setAppliedDiscount(shippingFeeINR);
      setPromoSuccess('Courier shipping discount applied.');
    } else {
      setPromoError('Invalid promo code.');
      setAppliedDiscount(0);
    }
  };

  const finalTotalINR = Math.max(0, subtotalINR + shippingFeeINR - appliedDiscount);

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
    if (items.length === 0 || isSubmitting || !isDirectCheckoutEnabled) return;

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

      const codOrderData: any = {
        orderId,
        shippingType,
        shippingAddress: cleanShippingAddress,
        cityPincode: cleanCityPincode,
        customerName: cleanCustomerName,
        customerPhone: cleanCustomerPhone,
        customerEmail: cleanCustomerEmail,
        giftMessage: includeGiftWrap && giftMessage.trim() ? giftMessage.trim() : undefined,
        discountINR: appliedDiscount,
        finalTotalINR,
        items: [...items],
        createdAt: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'Order Placed & Roasting',
        courierPartner: shippingType === 'express' ? 'BlueDart Air Express' : 'Delhivery Surface',
        trackingNumber: `BD-EXP-${Math.floor(10000000 + Math.random() * 90000000)}`,
        paymentStatus: 'Pending (COD)',
        paymentId: `COD-${Date.now().toString(36).toUpperCase()}`,
        paymentMethod: 'COD',
        emailSentSuccess: true,
      };

      try {
        saveOrderAsync(codOrderData).catch(() => {});
      } catch {}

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

        codOrderData.emailSentSuccess = emailResult.success;
        codOrderData.emailMessage = emailResult.message;
        saveOrderAsync(codOrderData).catch(() => {});

        if (emailResult.success) {
          setCheckoutStep('success');
          setStepMessage('Cash on Delivery order placed & confirmation emails dispatched!');
        } else {
          setCheckoutStep('error');
          setStepMessage(emailResult.message || 'COD order placed, but confirmation email dispatch was incomplete.');
        }

        setTimeout(() => {
          setIsSubmitting(false);
          onCheckout(codOrderData);
        }, 700);
      } catch (err: any) {
        setIsSubmitting(false);
        setCheckoutStep('error');
        setStepMessage(err?.text || err?.message || 'Error sending confirmation email for COD order.');

        codOrderData.emailSentSuccess = false;
        codOrderData.emailMessage = 'Email delivery pending dispatch confirmation.';
        saveOrderAsync(codOrderData).catch(() => {});
        onCheckout(codOrderData);
      }
      return;
    }

    setIsSubmitting(true);
    setCheckoutStep('payment_pending');
    setStepMessage('Opening secure Razorpay payment gateway (UPI, Cards, Wallets)...');

    let paymentResponse: {
      razorpay_payment_id: string;
      razorpay_order_id?: string;
      razorpay_signature?: string;
    };
    try {
      paymentResponse = await openRazorpayCheckout({
        orderId,
        amountINR: finalTotalINR,
        customerName: cleanCustomerName,
        customerEmail: cleanCustomerEmail,
        customerPhone: cleanCustomerPhone,
        shippingAddress: `${cleanShippingAddress}, ${cleanCityPincode}`,
      });
    } catch (paymentErr: any) {
      setIsSubmitting(false);
      setCheckoutStep('error');
      setStepMessage(
        paymentErr?.message || 'Payment transaction was declined or cancelled. Your order has not been placed.'
      );
      return;
    }

    const onlineOrderData: any = {
      orderId,
      shippingType,
      shippingAddress: cleanShippingAddress,
      cityPincode: cleanCityPincode,
      customerName: cleanCustomerName,
      customerPhone: cleanCustomerPhone,
      customerEmail: cleanCustomerEmail,
      giftMessage: includeGiftWrap && giftMessage.trim() ? giftMessage.trim() : undefined,
      discountINR: appliedDiscount,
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
      saveOrderAsync(onlineOrderData).catch(() => {});
    } catch {}

    setCheckoutStep('sending_emails');
    setStepMessage(`Payment verified (ID: ${paymentResponse.razorpay_payment_id}). Sending confirmation emails...`);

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
      });

      onlineOrderData.emailSentSuccess = emailResult.success;
      onlineOrderData.emailMessage = emailResult.message;
      saveOrderAsync(onlineOrderData).catch(() => {});

      if (emailResult.success) {
        setCheckoutStep('success');
        setStepMessage('Payment confirmed & confirmation emails dispatched!');
      } else {
        setCheckoutStep('error');
        setStepMessage(emailResult.message || 'Payment confirmed, but confirmation email dispatch was incomplete.');
      }

      setTimeout(() => {
        setIsSubmitting(false);
        onCheckout(onlineOrderData);
      }, 700);
    } catch (err: any) {
      setIsSubmitting(false);
      setCheckoutStep('error');
      setStepMessage(err?.text || err?.message || 'Error executing email notification service.');

      onlineOrderData.emailSentSuccess = false;
      onlineOrderData.emailMessage = 'Email delivery pending dispatch confirmation.';
      saveOrderAsync(onlineOrderData).catch(() => {});
      onCheckout(onlineOrderData);
    }
  };

  return (
    <div
      id="cart-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag drawer"
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex justify-end font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="cart-drawer-panel"
        className="w-[min(100vw,420px)] bg-[#fcfbf7] h-dvh max-h-dvh shadow-2xl flex flex-col justify-between border-l border-[#c5a880]/35 text-[#140d09] pb-[env(safe-area-inset-bottom,0px)]"
      >
        {/* Header */}
        <div className="bg-[#140d09] text-[#fcfbf7] px-5 py-3.5 pt-[max(0.875rem,env(safe-area-inset-top))] flex items-center justify-between border-b border-[#c5a880]/30 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShoppingBag className="w-5 h-5 text-[#c5a880] shrink-0" />
            <h3 className="font-serif text-lg font-normal text-[#fcfbf7] tabular-nums truncate">
              Your Coffee Bag ({items.reduce((a, b) => a + b.quantity, 0)})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="-mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#a3978f] hover:text-[#fcfbf7] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Indicator */}
        <div className="bg-[#f8f5ee] px-5 py-3 border-b border-[#c5a880]/25 text-xs shrink-0 tabular-nums">
          {subtotalINR >= freeShippingThreshold ? (
            <div className="flex items-center gap-2 text-emerald-800 font-medium">
              <Check className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Complimentary All-India Courier Shipping unlocked</span>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[#4a3f37]">
                <span>
                  {items.length === 0
                    ? `Free Pan-India shipping on orders above ${formatPrice(freeShippingThreshold, currency)}`
                    : `Add ${formatPrice(freeShippingThreshold - subtotalINR, currency)} more for complimentary shipping`}
                </span>
                {items.length > 0 && (
                  <span className="font-medium text-[#9c7e54]">
                    {Math.round((subtotalINR / freeShippingThreshold) * 100)}%
                  </span>
                )}
              </div>
              {items.length > 0 && (
                <div className="w-full bg-[#e6ded3] h-1 overflow-hidden">
                  <div
                    className="bg-[#c5a880] h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotalINR / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Cart Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-14 h-14 border border-[#c5a880]/40 bg-[#f8f5ee] flex items-center justify-center text-[#9c7e54]">
                <Package className="w-7 h-7 stroke-[1.5]" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif text-lg text-[#140d09]">Your coffee bag is empty</h4>
                <p className="text-xs text-[#5e524b] font-light max-w-xs leading-relaxed">
                  {isDirectCheckoutEnabled
                    ? 'Select Vietnamese Originals, Signature Flavours, or Discovery Packs to begin your order.'
                    : 'Our planned Vietnamese instant coffee range is currently in launch waitlist mode across India.'}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 w-full max-w-xs pt-2">
                {!isDirectCheckoutEnabled && onOpenWaitlist && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenWaitlist();
                    }}
                    className="w-full min-h-[44px] px-5 py-2.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] font-semibold text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    Join Launch Waitlist
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full min-h-[44px] px-5 py-2.5 bg-[#140d09] text-[#fcfbf7] font-medium text-xs uppercase tracking-[0.16em] hover:bg-[#241812] transition-colors cursor-pointer"
                >
                  Browse Coffee Collections
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Product Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-3.5 border border-[#c5a880]/30 flex gap-3 relative"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 object-cover flex-shrink-0 bg-[#140d09]"
                    />

                    <div className="flex-1 min-w-0 pr-6">
                      <h5 className="font-serif text-sm text-[#140d09] truncate">{item.name}</h5>
                      <p className="text-[11px] text-[#9c7e54] italic truncate">{item.vietnameseName}</p>

                      <div className="flex flex-wrap items-center gap-2 mt-1 text-[10px] text-[#5e524b]">
                        <span>{item.selectedSize}</span>
                        {item.selectedGrind && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="truncate max-w-[140px]">{item.selectedGrind}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[#c5a880]/15">
                        <div className="flex items-center border border-[#c5a880]/35 bg-[#f8f5ee]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#140d09] hover:bg-[#efe9de] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#140d09] hover:bg-[#efe9de] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-serif font-medium text-sm text-[#140d09] tabular-nums">
                          {formatPrice(item.unitPriceINR * item.quantity, currency)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="absolute top-3 right-3 text-[#8c827a] hover:text-rose-700 transition-colors p-1 cursor-pointer"
                      title="Remove item"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {!isDirectCheckoutEnabled ? (
                <div className="p-4 bg-[#140d09] text-[#fcfbf7] border border-[#c5a880]/40 space-y-3">
                  <div className="flex items-center gap-2 text-[#c5a880] text-[10px] uppercase tracking-[0.2em]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Waitlist Mode Active</span>
                  </div>
                  <p className="text-xs text-[#d7cfc7] font-light leading-relaxed">
                    Payments and shipping dispatch will open upon our official retail launch in India. Join the launch waitlist for priority first-batch notification.
                  </p>
                  {onOpenFullCheckout && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenFullCheckout();
                      }}
                      className="w-full min-h-[42px] py-2.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                    >
                      Open Waitlist Registration
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {/* Promo Code */}
                  <div className="bg-white p-3.5 border border-[#c5a880]/30 space-y-2">
                    <div className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-[#9c7e54]" />
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#140d09]">
                        Voucher Code
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter code (optional)"
                        className="flex-1 bg-[#f8f5ee] border border-[#c5a880]/35 px-3 py-2 text-xs uppercase text-[#140d09] placeholder:normal-case placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-4 py-2 bg-[#140d09] text-[#fcfbf7] text-xs uppercase tracking-wider font-medium hover:bg-[#241812] transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoSuccess && (
                      <p className="text-[11px] font-medium text-emerald-700">{promoSuccess}</p>
                    )}
                    {promoError && (
                      <p className="text-[11px] font-medium text-rose-700">{promoError}</p>
                    )}
                  </div>

                  {/* Quick Checkout Form */}
                  <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
                    <div className="bg-white p-4 border border-[#c5a880]/30 space-y-3.5">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c7e54] flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5" />
                        Shipping Details (Pan-India)
                      </span>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setShippingType('standard')}
                          className={`p-2.5 border text-left text-xs transition-colors cursor-pointer ${
                            shippingType === 'standard'
                              ? 'bg-[#140d09] text-[#fcfbf7] border-[#140d09]'
                              : 'bg-[#f8f5ee] text-[#4a3f37] border-[#c5a880]/30'
                          }`}
                        >
                          <p className="font-medium">Standard</p>
                          <p className="text-[10px] opacity-80">3–5 business days</p>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShippingType('express')}
                          className={`p-2.5 border text-left text-xs transition-colors cursor-pointer ${
                            shippingType === 'express'
                              ? 'bg-[#140d09] text-[#fcfbf7] border-[#140d09]'
                              : 'bg-[#f8f5ee] text-[#4a3f37] border-[#c5a880]/30'
                          }`}
                        >
                          <p className="font-medium">Express Air</p>
                          <p className="text-[10px] opacity-80">1–2 business days</p>
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        <div>
                          <label htmlFor="customer_name" className="text-[10px] uppercase tracking-wider text-[#6e635d] block mb-1">
                            Full Name
                          </label>
                          <input
                            id="customer_name"
                            name="customer_name"
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => {
                              setCustomerName(e.target.value);
                              if (checkoutStep === 'error') setStepMessage(null);
                            }}
                            placeholder="Your full name"
                            className="w-full bg-[#f8f5ee] border border-[#c5a880]/35 px-3 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label htmlFor="customer_phone" className="text-[10px] uppercase tracking-wider text-[#6e635d] block mb-1">
                              Mobile Phone
                            </label>
                            <input
                              id="customer_phone"
                              name="customer_phone"
                              type="tel"
                              required
                              value={customerPhone}
                              onChange={(e) => {
                                setCustomerPhone(e.target.value);
                                if (checkoutStep === 'error') setStepMessage(null);
                              }}
                              placeholder="+91 98765 43210"
                              className="w-full bg-[#f8f5ee] border border-[#c5a880]/35 px-3 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                            />
                          </div>
                          <div>
                            <label htmlFor="customer_email" className="text-[10px] uppercase tracking-wider text-[#6e635d] block mb-1">
                              Email
                            </label>
                            <input
                              id="customer_email"
                              name="customer_email"
                              type="email"
                              required
                              value={customerEmail}
                              onChange={(e) => {
                                setCustomerEmail(e.target.value);
                                if (checkoutStep === 'error') setStepMessage(null);
                              }}
                              placeholder="name@example.com"
                              className="w-full bg-[#f8f5ee] border border-[#c5a880]/35 px-3 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="shipping_address" className="text-[10px] uppercase tracking-wider text-[#6e635d] block mb-1">
                            Street / Flat / Building
                          </label>
                          <input
                            id="shipping_address"
                            name="shipping_address"
                            type="text"
                            required
                            value={shippingAddress}
                            onChange={(e) => {
                              setShippingAddress(e.target.value);
                              if (checkoutStep === 'error') setStepMessage(null);
                            }}
                            placeholder="Flat/House No., Street Name"
                            className="w-full bg-[#f8f5ee] border border-[#c5a880]/35 px-3 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                          />
                        </div>

                        <div>
                          <label htmlFor="city_pincode" className="text-[10px] uppercase tracking-wider text-[#6e635d] block mb-1">
                            City & PIN Code
                          </label>
                          <input
                            id="city_pincode"
                            name="city_pincode"
                            type="text"
                            required
                            value={cityPincode}
                            onChange={(e) => {
                              setCityPincode(e.target.value);
                              if (checkoutStep === 'error') setStepMessage(null);
                            }}
                            placeholder="Bengaluru, 560001"
                            className="w-full bg-[#f8f5ee] border border-[#c5a880]/35 px-3 py-2 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
                          />
                          {pinEstimate && (
                            <p
                              className={`text-[11px] mt-1 ${
                                pinEstimate.valid ? 'text-emerald-800' : 'text-rose-700'
                              }`}
                            >
                              {pinEstimate.valid
                                ? `${pinEstimate.zoneLabel} · ${pinEstimate.estimatedDays}`
                                : pinEstimate.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-[#c5a880]/15">
                        <span className="text-[10px] uppercase tracking-wider text-[#6e635d] block">
                          Payment Method
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            id="payment-method-online"
                            onClick={() => {
                              setPaymentMethod('online');
                              if (checkoutStep === 'error') setStepMessage(null);
                            }}
                            className={`p-2.5 border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                              paymentMethod === 'online'
                                ? 'bg-[#f8f5ee] border-[#140d09] text-[#140d09] ring-1 ring-[#140d09]'
                                : 'bg-white border-[#c5a880]/35 text-[#4a3f37]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <CreditCard className="w-3.5 h-3.5 text-[#9c7e54]" />
                              {paymentMethod === 'online' && <Check className="w-3.5 h-3.5 text-[#140d09]" />}
                            </div>
                            <span className="font-medium text-xs block">Pay Online</span>
                            <span className="text-[10px] text-[#6e635d] block">UPI, Cards, Wallets</span>
                          </button>

                          <button
                            type="button"
                            id="payment-method-cod"
                            onClick={() => {
                              setPaymentMethod('cod');
                              if (checkoutStep === 'error') setStepMessage(null);
                            }}
                            className={`p-2.5 border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                              paymentMethod === 'cod'
                                ? 'bg-[#f8f5ee] border-[#140d09] text-[#140d09] ring-1 ring-[#140d09]'
                                : 'bg-white border-[#c5a880]/35 text-[#4a3f37]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <Banknote className="w-3.5 h-3.5 text-[#9c7e54]" />
                              {paymentMethod === 'cod' && <Check className="w-3.5 h-3.5 text-[#140d09]" />}
                            </div>
                            <span className="font-medium text-xs block">Cash on Delivery</span>
                            <span className="text-[10px] text-[#6e635d] block">Pay on arrival</span>
                          </button>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#c5a880]/15">
                        <label className="flex items-center gap-2 cursor-pointer text-xs text-[#140d09]">
                          <input
                            type="checkbox"
                            checked={includeGiftWrap}
                            onChange={(e) => setIncludeGiftWrap(e.target.checked)}
                            className="border-[#c5a880] accent-[#140d09]"
                          />
                          <Gift className="w-3.5 h-3.5 text-[#9c7e54]" />
                          <span>Complimentary Gift Note</span>
                        </label>
                        {includeGiftWrap && (
                          <textarea
                            rows={2}
                            value={giftMessage}
                            onChange={(e) => setGiftMessage(e.target.value)}
                            className="w-full mt-2 bg-[#f8f5ee] border border-[#c5a880]/35 p-2 text-xs text-[#140d09] focus:outline-none focus:border-[#140d09]"
                            placeholder="Add your gift message..."
                          />
                        )}
                      </div>
                    </div>
                  </form>
                </>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && isDirectCheckoutEnabled && (
          <div className="bg-white p-5 border-t border-[#c5a880]/35 space-y-3 shrink-0">
            <div className="space-y-1.5 text-xs text-[#4a3f37] tabular-nums">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-[#140d09]">{formatPrice(subtotalINR, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span>Courier Shipping</span>
                <span className="font-medium">
                  {shippingFeeINR === 0 ? (
                    <span className="text-emerald-700 font-semibold uppercase text-[10px]">Free</span>
                  ) : (
                    formatPrice(shippingFeeINR, currency)
                  )}
                </span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-800 font-medium">
                  <span>Discount</span>
                  <span>-{formatPrice(appliedDiscount, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-medium text-[#140d09] pt-2 border-t border-[#c5a880]/20">
                <span>Total (incl. GST)</span>
                <span className="font-serif text-lg text-[#140d09]">
                  {formatPrice(finalTotalINR, currency)}
                </span>
              </div>
            </div>

            {(checkoutStep === 'payment_pending' || checkoutStep === 'sending_emails') && (
              <div className="p-2.5 bg-[#f8f5ee] border border-[#c5a880]/40 text-xs flex items-center gap-2 text-[#140d09]">
                <Loader2 className="w-4 h-4 animate-spin text-[#9c7e54] flex-shrink-0" />
                <span>{stepMessage || 'Processing checkout...'}</span>
              </div>
            )}
            {checkoutStep === 'success' && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-300 text-xs flex items-center gap-2 text-emerald-900">
                <CheckCircle className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>{stepMessage}</span>
              </div>
            )}
            {checkoutStep === 'error' && (
              <div className="p-2.5 bg-rose-50 border border-rose-300 text-xs flex items-center gap-2 text-rose-900">
                <AlertCircle className="w-4 h-4 text-rose-700 flex-shrink-0" />
                <span>{stepMessage}</span>
              </div>
            )}

            <button
              id="place-order-button"
              form="checkout-form"
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[46px] py-3 px-4 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] font-semibold text-xs uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>{paymentMethod === 'cod' ? 'Place COD Order' : 'Pay Online (Razorpay)'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {onOpenFullCheckout && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenFullCheckout();
                }}
                className="w-full min-h-[40px] py-2 border border-[#140d09]/25 hover:border-[#140d09] text-[#140d09] text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
              >
                Open Full One-Page Checkout
              </button>
            )}

            <div className="flex items-center justify-center gap-2 text-[10px] text-[#6e635d]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9c7e54]" />
              <span>SSL Encrypted Checkout · SuleVina International Ventures (OPC) Pvt Ltd</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
