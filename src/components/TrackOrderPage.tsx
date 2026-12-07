import React, { useState, useEffect } from 'react';
import { Currency, PlacedOrder, OrderState } from '../types';
import { formatPrice } from '../utils/formatCurrency';
import { verifyAndGetOrder, fetchOrderFromServer } from '../utils/orderStorage';
import {
  Search,
  Package,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  Mail,
  ShieldCheck,
  AlertCircle,
  Copy,
  Check,
  ArrowLeft,
  XCircle,
  Coffee,
  Lock,
} from 'lucide-react';

interface TrackOrderPageProps {
  currency: Currency;
  initialOrderId?: string;
  initialContact?: string;
  onBackToShop: () => void;
}

export const TrackOrderPage: React.FC<TrackOrderPageProps> = ({
  currency,
  initialOrderId = '',
  initialContact = '',
  onBackToShop,
}) => {
  const [orderIdInput, setOrderIdInput] = useState<string>(() => {
    if (initialOrderId) return initialOrderId;
    if (typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
      const fromQuery =
        search.get('orderId') ||
        search.get('order_id') ||
        search.get('orderID') ||
        search.get('order') ||
        search.get('id');
      if (fromQuery) return fromQuery.trim();

      const match = window.location.pathname.match(/^\/(?:order|track|track-order)\/([^/?#]+)/i);
      if (match && match[1]) return decodeURIComponent(match[1]).trim();
    }
    return '';
  });

  const [contactInput, setContactInput] = useState<string>(() => {
    if (initialContact) return initialContact;
    if (typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
      const fromQuery = search.get('contact') || search.get('email') || search.get('phone');
      if (fromQuery) return fromQuery.trim();
    }
    return '';
  });

  const [verifiedOrder, setVerifiedOrder] = useState<PlacedOrder | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [copiedTracking, setCopiedTracking] = useState<boolean>(false);
  const contactInputRef = React.useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let effectiveOrderId = initialOrderId;
    let effectiveContact = initialContact;

    if (!effectiveOrderId && typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
      effectiveOrderId =
        search.get('orderId') ||
        search.get('order_id') ||
        search.get('orderID') ||
        search.get('order') ||
        search.get('id') ||
        '';

      if (!effectiveOrderId) {
        const match = window.location.pathname.match(/^\/(?:order|track|track-order)\/([^/?#]+)/i);
        if (match && match[1]) effectiveOrderId = decodeURIComponent(match[1]);
      }
    }

    if (!effectiveContact && typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
      effectiveContact = search.get('contact') || search.get('email') || search.get('phone') || '';
    }

    if (effectiveOrderId) {
      setOrderIdInput(effectiveOrderId);
    }
    if (effectiveContact) {
      setContactInput(effectiveContact);
    }

    if (effectiveOrderId && effectiveContact) {
      const match = verifyAndGetOrder(effectiveOrderId, effectiveContact);
      if (match) {
        setVerifiedOrder(match);
        setHasSearched(true);
      } else {
        fetchOrderFromServer(effectiveOrderId, effectiveContact).then((serverOrder) => {
          if (serverOrder) {
            setVerifiedOrder(serverOrder);
            setHasSearched(true);
          }
        });
      }
    } else if (effectiveOrderId && !effectiveContact) {
      setTimeout(() => {
        contactInputRef.current?.focus();
      }, 100);
    }
  }, [initialOrderId, initialContact]);

  const handleVerifyAndTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);
    setHasSearched(true);

    const cleanId = orderIdInput.trim();
    const cleanContact = contactInput.trim();

    if (!cleanId || !cleanContact) {
      setSearchError('Please provide both your Order ID and contact details.');
      setVerifiedOrder(null);
      return;
    }

    const order = verifyAndGetOrder(cleanId, cleanContact);
    if (order) {
      setVerifiedOrder(order);
      setSearchError(null);
    } else {
      fetchOrderFromServer(cleanId, cleanContact).then((serverOrder) => {
        if (serverOrder) {
          setVerifiedOrder(serverOrder);
          setSearchError(null);
        } else {
          setVerifiedOrder(null);
          setSearchError("Order ID and contact details do not match — please check and try again.");
        }
      });
    }
  };

  const handleCopyTrackingNumber = (trackingNumber: string) => {
    navigator.clipboard.writeText(trackingNumber);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  const getStageIndex = (status: OrderState): number => {
    if (status === 'Cancelled') return -1;
    if (status === 'Delivered') return 3;
    if (status === 'In Transit') return 2;
    if (status === 'Confirmed' || status === 'Packaged & Sealed') return 1;
    return 0;
  };

  const currentStageIndex = verifiedOrder ? getStageIndex(verifiedOrder.status) : 0;
  const isCancelled = verifiedOrder?.status === 'Cancelled';

  const stages: { label: string; sub: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'Order Placed', sub: 'Received & Queued for Dispatch', icon: Clock },
    { label: 'Confirmed', sub: 'Sealed & Quality Checked', icon: Package },
    { label: 'In Transit', sub: 'Dispatched via Courier Partner', icon: Truck },
    { label: 'Delivered', sub: 'Delivered to Doorstep', icon: CheckCircle },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans text-[#140d09]">
      {/* Header Bar */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#c5a880]/25 pb-5">
        <div>
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#9c7e54] hover:text-[#140d09] font-medium transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Shop</span>
          </button>
          <h1 className="font-serif font-normal text-3xl sm:text-4xl text-[#140d09]">
            Track Your Order
          </h1>
          <p className="text-xs sm:text-sm text-[#5e524b] font-light mt-1">
            Enter your Order ID and the email or phone number used during checkout to verify delivery progress.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#4a3f37] bg-[#f8f5ee] border border-[#c5a880]/30 px-3.5 py-2.5 shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#9c7e54] flex-shrink-0" />
          <span>Verified Customer Access · Read-Only Tracking</span>
        </div>
      </div>

      {/* Verification Search Box */}
      <div className="bg-white border border-[#c5a880]/35 p-6 sm:p-8 mb-8">
        {orderIdInput && !verifiedOrder && (
          <div className="mb-5 p-3.5 bg-[#f8f5ee] border border-[#c5a880]/40 flex items-center gap-2.5 text-xs text-[#140d09]">
            <CheckCircle className="w-4 h-4 text-emerald-700 flex-shrink-0" />
            <span>
              Order ID <strong className="font-mono text-[#9c7e54] font-semibold tabular-nums">{orderIdInput}</strong> loaded from your tracking link. Enter your email or phone below to view live status.
            </span>
          </div>
        )}

        <form onSubmit={handleVerifyAndTrack} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="orderIdInput" className="text-[11px] font-medium text-[#6e635d] uppercase tracking-[0.16em] mb-1.5 flex items-center justify-between">
                <span>Order ID *</span>
                {orderIdInput && (
                  <span className="text-[10px] text-emerald-800 font-medium bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                    Pre-filled
                  </span>
                )}
              </label>
              <input
                id="orderIdInput"
                type="text"
                required
                value={orderIdInput}
                onChange={(e) => {
                  setOrderIdInput(e.target.value);
                  if (searchError) setSearchError(null);
                }}
                placeholder="e.g. CP-849201"
                className="w-full min-h-[44px] bg-[#f8f5ee] border border-[#c5a880]/35 px-3.5 py-2.5 text-xs font-mono uppercase text-[#140d09] placeholder:normal-case placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09] tabular-nums"
              />
              <span className="text-[11px] text-[#8c827a] mt-1 block">
                Found in your order confirmation email.
              </span>
            </div>

            <div>
              <label htmlFor="contactInput" className="text-[11px] font-medium text-[#6e635d] uppercase tracking-[0.16em] block mb-1.5">
                Email Address or Phone Number *
              </label>
              <input
                id="contactInput"
                ref={contactInputRef}
                type="text"
                required
                value={contactInput}
                onChange={(e) => {
                  setContactInput(e.target.value);
                  if (searchError) setSearchError(null);
                }}
                placeholder="e.g. yourname@example.com or 9876543210"
                className="w-full min-h-[44px] bg-[#f8f5ee] border border-[#c5a880]/35 px-3.5 py-2.5 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
              />
              <span className="text-[11px] text-[#8c827a] mt-1 block">
                Must match the contact entered at checkout.
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2 text-[11px] text-[#6e635d]">
              <Lock className="w-3.5 h-3.5 text-[#9c7e54]" />
              <span>Two-factor verification protects customer privacy and delivery details.</span>
            </div>
            <button
              type="submit"
              id="verify-track-button"
              className="w-full sm:w-auto min-h-[46px] px-7 py-2.5 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] font-semibold text-xs uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Verify & Track Order</span>
            </button>
          </div>
        </form>

        {searchError && (
          <div className="mt-5 p-3.5 bg-rose-50 border border-rose-300 text-xs text-rose-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-700 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">{searchError}</p>
              <p className="text-[11px] text-rose-800 mt-0.5">
                Double-check your Order ID (e.g. CP-XXXXXX) or verify the exact email or phone number used during checkout.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Verified Order Read-Only Details */}
      {verifiedOrder ? (
        <div className="space-y-6">
          <div className="bg-white border border-[#c5a880]/35 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#c5a880]/20 pb-4">
              <div>
                <span className="text-[10px] font-mono text-[#8c827a] uppercase tracking-wider block">
                  Verified Order Record
                </span>
                <div className="flex flex-wrap items-center gap-3 mt-1">
                  <h2 className="font-mono font-semibold text-xl text-[#140d09] tabular-nums">
                    {verifiedOrder.orderId}
                  </h2>
                  <span
                    className={`px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] border ${
                      isCancelled
                        ? 'bg-rose-50 text-rose-800 border-rose-200'
                        : verifiedOrder.status === 'Delivered'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-[#f8f5ee] text-[#9c7e54] border-[#c5a880]/45'
                    }`}
                  >
                    {verifiedOrder.status}
                  </span>
                </div>
              </div>

              <div className="text-left sm:text-right tabular-nums">
                <span className="text-[10px] text-[#8c827a] uppercase tracking-wider block">Order Placed On</span>
                <span className="text-xs font-medium text-[#140d09]">
                  {verifiedOrder.timestamp
                    ? new Date(verifiedOrder.timestamp).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : 'Recently'}
                </span>
              </div>
            </div>

            {isCancelled ? (
              <div className="p-4 bg-rose-50 border border-rose-300 text-xs text-rose-900 flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-700 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-sm">This order has been cancelled</h3>
                  <p className="mt-1 text-[#4a3f37]">
                    If an online payment was captured, refunds are routed automatically to your original payment source within 3–5 business days.
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-2">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {stages.map((stg, idx) => {
                    const Icon = stg.icon;
                    const isCompleted = currentStageIndex >= idx;
                    const isCurrent = currentStageIndex === idx;

                    return (
                      <div
                        key={stg.label}
                        className={`p-4 border transition-all text-left flex flex-col justify-between ${
                          isCurrent
                            ? 'bg-[#140d09] text-[#fcfbf7] border-[#140d09]'
                            : isCompleted
                            ? 'bg-emerald-50 text-emerald-950 border-emerald-300'
                            : 'bg-[#f8f5ee] text-[#8c827a] border-[#c5a880]/25'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={`w-7 h-7 flex items-center justify-center ${
                              isCurrent
                                ? 'bg-[#c5a880] text-[#140d09]'
                                : isCompleted
                                ? 'bg-emerald-700 text-white'
                                : 'bg-[#efe9de] text-[#8c827a]'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-[10px] font-medium uppercase tracking-wider tabular-nums">
                            {isCurrent ? 'Active' : isCompleted ? 'Done' : `0${idx + 1}`}
                          </span>
                        </div>

                        <div>
                          <p
                            className={`font-serif text-sm ${
                              isCurrent ? 'text-[#fcfbf7]' : isCompleted ? 'text-emerald-950' : 'text-[#4a3f37]'
                            }`}
                          >
                            {stg.label}
                          </p>
                          <p
                            className={`text-[11px] mt-0.5 leading-snug ${
                              isCurrent ? 'text-[#c5a880]' : isCompleted ? 'text-emerald-800' : 'text-[#8c827a]'
                            }`}
                          >
                            {stg.sub}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Courier Info */}
            <div className="bg-[#f8f5ee] p-4 border border-[#c5a880]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#140d09] text-[#c5a880] flex items-center justify-center flex-shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-[#8c827a] uppercase tracking-wider block">
                    Courier Partner & Dispatch
                  </span>
                  <p className="text-xs font-medium text-[#140d09]">
                    {verifiedOrder.courierPartner || (verifiedOrder.shippingType === 'express' ? 'BlueDart Air Express' : 'Delhivery Surface')}
                  </p>
                  <p className="text-[11px] font-mono text-[#9c7e54] tabular-nums">
                    AWB Tracking: {verifiedOrder.trackingNumber || 'Pending Courier Scan'}
                  </p>
                </div>
              </div>

              {verifiedOrder.trackingNumber && (
                <button
                  type="button"
                  onClick={() => handleCopyTrackingNumber(verifiedOrder.trackingNumber!)}
                  className="px-3.5 py-2 border border-[#c5a880]/40 bg-white hover:bg-[#fcfbf7] text-[#140d09] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedTracking ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#9c7e54]" />
                      <span>Copy AWB</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Destination & Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <div className="bg-[#f8f5ee] p-5 border border-[#c5a880]/25 space-y-2">
                <div className="flex items-center gap-1.5 text-[#9c7e54] font-medium text-[11px] uppercase tracking-[0.16em]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Destination Address</span>
                </div>
                <p className="font-medium text-xs text-[#140d09]">{verifiedOrder.customerName}</p>
                <p className="text-xs text-[#4a3f37] font-light leading-relaxed">
                  {verifiedOrder.shippingAddress}, {verifiedOrder.cityPincode}
                </p>
                <div className="text-[11px] text-[#6e635d] pt-1 space-y-0.5 tabular-nums">
                  <p>Phone: {verifiedOrder.customerPhone}</p>
                  <p>Email: {verifiedOrder.customerEmail}</p>
                </div>
                {verifiedOrder.giftMessage && (
                  <div className="mt-2 p-2.5 bg-white border border-[#c5a880]/25 text-[11px] text-[#9c7e54] italic">
                    &ldquo;{verifiedOrder.giftMessage}&rdquo;
                  </div>
                )}
              </div>

              <div className="bg-[#f8f5ee] p-5 border border-[#c5a880]/25 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[#9c7e54] font-medium text-[11px] uppercase tracking-[0.16em] pb-2">
                    <div className="flex items-center gap-1.5">
                      <Coffee className="w-3.5 h-3.5" />
                      <span>Order Items</span>
                    </div>
                    <span className="text-[10px] text-[#6e635d] tabular-nums">
                      ({verifiedOrder.items?.length || 0} items)
                    </span>
                  </div>

                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    {verifiedOrder.items?.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-xs py-1 border-b border-[#c5a880]/15 last:border-0">
                        <div className="min-w-0 pr-2">
                          <span className="text-[#140d09] font-medium block truncate tabular-nums">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="text-[10px] text-[#6e635d] block">
                            {item.selectedSize}
                            {item.selectedGrind ? ` · ${item.selectedGrind}` : ''}
                          </span>
                        </div>
                        <span className="font-mono font-medium text-[#140d09] text-xs whitespace-nowrap tabular-nums">
                          {formatPrice(item.unitPriceINR * item.quantity, currency)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#c5a880]/25 flex items-center justify-between text-xs tabular-nums">
                  <div>
                    <span className="text-[10px] text-[#6e635d] block">Payment Method</span>
                    <span className="font-medium text-[#140d09]">{verifiedOrder.paymentMethod}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#6e635d] block">Total Amount</span>
                    <span className="font-serif font-medium text-base text-[#140d09]">
                      {formatPrice(verifiedOrder.finalTotalINR, currency)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 border border-[#c5a880]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#4a3f37]">
                <Mail className="w-4 h-4 text-[#9c7e54] flex-shrink-0" />
                <span>
                  Questions about dispatch? Contact{' '}
                  <strong className="text-[#140d09] font-medium">mritunjay.bhardwaj@caphevietnam.in</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setVerifiedOrder(null);
                  setOrderIdInput('');
                  setContactInput('');
                  setHasSearched(false);
                }}
                className="text-[#9c7e54] hover:text-[#140d09] font-medium text-xs underline cursor-pointer self-end sm:self-auto"
              >
                Track Another Order
              </button>
            </div>
          </div>
        </div>
      ) : hasSearched && !searchError ? (
        <div className="text-center py-12 bg-white border border-[#c5a880]/30 p-6 space-y-3">
          <Package className="w-10 h-10 text-[#9c7e54] mx-auto stroke-[1.5]" />
          <h3 className="font-serif text-lg text-[#140d09]">No Order Record Found</h3>
          <p className="text-xs text-[#5e524b] font-light max-w-sm mx-auto">
            Please ensure both your Order ID and checkout contact details match accurately.
          </p>
        </div>
      ) : null}
    </div>
  );
};
