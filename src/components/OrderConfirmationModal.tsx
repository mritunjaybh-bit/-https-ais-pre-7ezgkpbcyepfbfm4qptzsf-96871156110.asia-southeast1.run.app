import React, { useState, useEffect } from 'react';
import { Currency, CartItem } from '../types';
import { formatPrice } from '../utils/formatCurrency';
import {
  CheckCircle,
  Truck,
  MapPin,
  Printer,
  ArrowRight,
  Copy,
  Check,
  Clock,
  ExternalLink,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useModalEffects } from '../utils/useModalEffects';

interface OrderConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderDetails: {
    orderId: string;
    shippingType: 'standard' | 'express' | 'same-day';
    shippingAddress: string;
    cityPincode: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    giftMessage?: string;
    discountINR: number;
    finalTotalINR: number;
    items: CartItem[];
    paymentStatus?: 'paid' | 'pending' | 'Pending (COD)' | 'failed' | string;
    paymentId?: string;
    paymentMethod?: string;
    emailSentSuccess?: boolean;
    emailMessage?: string;
  } | null;
  currency: Currency;
  onTrackOrder?: (orderId: string, contact?: string) => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  isOpen,
  onClose,
  orderDetails,
  currency,
  onTrackOrder,
}) => {
  const [copiedId, setCopiedId] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.5 },
        colors: ['#c5a880', '#9c7e54', '#140d09', '#fcfbf7'],
      });
    }
  }, [isOpen]);

  useModalEffects(Boolean(isOpen && orderDetails), onClose);

  if (!isOpen || !orderDetails) return null;

  const siteOrigin =
    typeof window !== 'undefined' &&
    window.location.origin &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.includes('127.0.0.1')
      ? window.location.origin
      : 'https://www.caphevietnam.in';

  const trackingUrl = `${siteOrigin}/track-order?orderId=${encodeURIComponent(orderDetails.orderId)}`;

  const handleCopyOrderId = () => {
    navigator.clipboard?.writeText(orderDetails.orderId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleCopyTrackingLink = () => {
    navigator.clipboard?.writeText(trackingUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleTrackClick = () => {
    if (onTrackOrder) {
      onTrackOrder(orderDetails.orderId, orderDetails.customerEmail || orderDetails.customerPhone);
    }
    onClose();
  };

  return (
    <div
      id="order-confirmation-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-confirmation-title"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="order-confirmation-modal"
        className="bg-[#fcfbf7] w-[min(92vw,500px)] max-h-[min(90dvh,calc(100dvh-1.5rem))] border border-[#c5a880]/40 shadow-2xl flex flex-col overflow-hidden text-xs text-[#140d09]"
      >
        {/* Pinned Receipt Header with Top-Right Close */}
        <div className="bg-[#140d09] text-[#fcfbf7] px-5 py-4 text-center space-y-1.5 border-b border-[#c5a880]/30 relative shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order confirmation"
            className="absolute top-2.5 right-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#a3978f] hover:text-[#fcfbf7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-10 h-10 bg-[#c5a880]/15 border border-[#c5a880]/50 text-[#c5a880] flex items-center justify-center mx-auto">
            <CheckCircle className="w-5 h-5" />
          </div>
          <h3 id="order-confirmation-title" className="text-xl sm:text-2xl font-normal text-[#fcfbf7] font-serif px-8">
            Your order has been placed
          </h3>
          <p className="text-xs text-[#d7cfc7] font-light max-w-sm mx-auto">
            A confirmation email has been sent to{' '}
            <strong className="text-[#c5a880] font-mono break-all">{orderDetails.customerEmail}</strong>.
          </p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">

        {/* Order Metadata */}
        <div className="bg-[#f8f5ee] p-4 border-b border-[#c5a880]/25 grid grid-cols-2 sm:grid-cols-3 gap-3 tabular-nums">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6e635d] block">Order ID</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="font-mono font-semibold text-sm text-[#140d09]">{orderDetails.orderId}</span>
              <button
                type="button"
                onClick={handleCopyOrderId}
                title="Copy Order ID"
                className="text-[#8c827a] hover:text-[#140d09] p-0.5 transition-colors cursor-pointer"
              >
                {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6e635d] block">Estimated Delivery</span>
            <span className="font-medium text-xs text-[#140d09] block mt-0.5">
              {orderDetails.shippingType === 'express' ? '1–2 Business Days' : '3–5 Business Days'}
            </span>
            <span className="text-[10px] text-[#8c827a]">Pan-India Dispatch</span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="text-[10px] uppercase tracking-wider text-[#6e635d] block">Fulfillment</span>
            <span className="font-medium text-xs text-emerald-800 flex items-center gap-1 mt-0.5">
              <Truck className="w-3.5 h-3.5" />
              Express Courier
            </span>
            <span className="text-[10px] text-[#8c827a]">Sealed pouch protection</span>
          </div>
        </div>

        {/* Tracking Summary */}
        <div className="bg-white p-4 border-b border-[#c5a880]/25 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#140d09] uppercase tracking-[0.14em] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#9c7e54]" />
              Order Status
            </span>
            <span className="bg-[#f8f5ee] text-[#9c7e54] border border-[#c5a880]/40 font-medium text-[10px] px-2.5 py-0.5 uppercase tracking-wider">
              Order Placed
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] pt-1">
            <div className="space-y-1">
              <div className="h-1 bg-[#140d09]" />
              <span className="font-medium text-[#140d09] block text-[9px]">Placed</span>
            </div>
            <div className="space-y-1">
              <div className="h-1 bg-[#e6ded3]" />
              <span className="text-[#8c827a] block text-[9px]">Confirmed</span>
            </div>
            <div className="space-y-1">
              <div className="h-1 bg-[#e6ded3]" />
              <span className="text-[#8c827a] block text-[9px]">In Transit</span>
            </div>
            <div className="space-y-1">
              <div className="h-1 bg-[#e6ded3]" />
              <span className="text-[#8c827a] block text-[9px]">Delivered</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-1">
            <button
              type="button"
              id="track-order-button"
              onClick={handleTrackClick}
              className="px-4 py-2.5 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Track Order</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleCopyTrackingLink}
              className="text-[11px] text-[#4a3f37] hover:text-[#140d09] flex items-center justify-center gap-1.5 px-3 py-2 border border-[#c5a880]/40 bg-[#f8f5ee] transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3 h-3 text-emerald-700" />
                  <span className="text-emerald-800 font-medium">Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-[#9c7e54]" />
                  <span>Copy Tracking Link</span>
                </>
              )}
            </button>
          </div>

          <div className="p-2.5 bg-[#f8f5ee] border border-[#c5a880]/25 space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-[#6e635d] block">
              Direct Tracking Link
            </span>
            <a
              href={`/track-order?orderId=${encodeURIComponent(orderDetails.orderId)}`}
              onClick={(e) => {
                e.preventDefault();
                handleTrackClick();
              }}
              className="text-[11px] font-mono text-[#9c7e54] hover:text-[#140d09] hover:underline flex items-center gap-1 truncate cursor-pointer"
            >
              <ExternalLink className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{trackingUrl}</span>
            </a>
          </div>
        </div>

        {/* Shipping Destination */}
        <div className="p-4 bg-white border-b border-[#c5a880]/25 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[#9c7e54] font-medium text-[11px] uppercase tracking-[0.14em]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Shipping Destination</span>
          </div>
          <p className="font-medium text-xs text-[#140d09]">
            {orderDetails.customerName} · {orderDetails.customerPhone}
          </p>
          <p className="text-xs text-[#4a3f37] font-light">
            {orderDetails.shippingAddress}, {orderDetails.cityPincode}
          </p>
          {orderDetails.giftMessage && (
            <div className="mt-2 p-2.5 bg-[#f8f5ee] border border-[#c5a880]/25 text-xs italic text-[#4a3f37]">
              &ldquo;{orderDetails.giftMessage}&rdquo;
            </div>
          )}
        </div>

        {/* Items */}
        <div className="p-4 space-y-3 bg-[#fcfbf7]">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#6e635d] border-b border-[#c5a880]/20 pb-1">
            <span>Order Items</span>
            <span>Subtotal</span>
          </div>
          {orderDetails.items.map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-10 h-10 object-cover bg-[#140d09] flex-shrink-0"
                />
                <div>
                  <p className="font-serif text-[#140d09]">{item.name}</p>
                  <p className="text-[10px] text-[#9c7e54] italic">{item.selectedSize}</p>
                  <span className="text-[10px] text-[#6e635d] tabular-nums">Qty: {item.quantity}</span>
                </div>
              </div>
              <span className="font-serif font-medium text-xs text-[#140d09] tabular-nums">
                {formatPrice(item.unitPriceINR * item.quantity, currency)}
              </span>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="bg-[#f8f5ee] p-4 border-t border-[#c5a880]/25 space-y-1.5 text-xs text-[#4a3f37] tabular-nums">
          {orderDetails.discountINR > 0 && (
            <div className="flex justify-between text-emerald-800 font-medium">
              <span>Discount Applied</span>
              <span>-{formatPrice(orderDetails.discountINR, currency)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-medium text-[#140d09] pt-1 border-t border-[#c5a880]/20">
            <span>
              {orderDetails.paymentMethod === 'COD'
                ? 'Amount Due on Delivery (COD)'
                : 'Total Paid (Razorpay Online)'}
            </span>
            <span className="font-serif text-base text-[#140d09]">
              {formatPrice(orderDetails.finalTotalINR, currency)}
            </span>
          </div>
          {orderDetails.paymentId && orderDetails.paymentMethod !== 'COD' && (
            <div className="flex justify-between text-[11px] text-[#6e635d]">
              <span>Payment Reference</span>
              <span className="font-mono text-[#140d09]">{orderDetails.paymentId}</span>
            </div>
          )}
        </div>
        </div>

        {/* Pinned Footer */}
        <div className="bg-white p-4 border-t border-[#c5a880]/30 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2.5 border border-[#c5a880]/40 text-[#4a3f37] hover:text-[#140d09] hover:bg-[#f8f5ee] transition-colors flex items-center gap-1.5 font-medium text-xs cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={handleTrackClick}
            className="px-4 py-2.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Track Order</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 px-4 bg-[#140d09] hover:bg-[#241812] text-[#fcfbf7] font-medium text-xs uppercase tracking-wider transition-colors text-center cursor-pointer"
          >
            Continue Browsing
          </button>
        </div>
      </div>
    </div>
  );
};
