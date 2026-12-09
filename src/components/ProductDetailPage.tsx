import React, { useState, useEffect } from 'react';
import {
  ProductItem,
  Currency,
  SiteSettings,
  CartItem,
  ProductReview,
} from '../types';
import { getProductById, PRODUCT_ITEMS } from '../data/coffeeData';
import { formatPrice } from '../utils/formatCurrency';
import { checkIndianPincodeDelivery, PinDeliveryEstimate } from '../utils/deliveryIndia';
import { LegalDocType } from './LegalPagesModal';
import { WaitlistModal } from './WaitlistModal';
import { OptimizedImage } from './OptimizedImage';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Droplets,
  MapPin,
  Minus,
  Package,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';

interface ProductDetailPageProps {
  product: ProductItem;
  currency: Currency;
  onAddToCart?: (item: CartItem) => void;
  onBuyNow?: (item: CartItem) => void;
  onBackToShop: () => void;
  onSelectRelatedProduct?: (product: ProductItem) => void;
  onOpenBrewStudio?: () => void;
  onOpenLegalDoc?: (doc: LegalDocType) => void;
  siteSettings?: SiteSettings;
  reviews?: ProductReview[];
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  currency,
  onAddToCart,
  onBuyNow,
  onBackToShop,
  onSelectRelatedProduct,
  onOpenLegalDoc,
  siteSettings,
  reviews = [],
}) => {
  const liveProduct = getProductById(product.id) || product;
  const sizes = liveProduct.availableSizes?.length
    ? liveProduct.availableSizes
    : [{ size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 }];

  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pinEstimate, setPinEstimate] = useState<PinDeliveryEstimate | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedSizeIndex(0);
    setQuantity(1);
    setOpenFaqIndex(0);
    setAddedFeedback(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product.id]);

  const activeSize = sizes[selectedSizeIndex] || sizes[0];
  const canCheckoutDirectly = Boolean(siteSettings?.directCheckoutEnabled);
  const computedUnitPriceINR =
    liveProduct.basePriceINR > 0
      ? Math.round(liveProduct.basePriceINR * (activeSize.priceMultiplier || 1))
      : 0;
  const hasConfirmedPrice = computedUnitPriceINR > 0;
  const sachetsPerBox = activeSize.sachets || 20;
  const perServingINR = hasConfirmedPrice
    ? Math.round(computedUnitPriceINR / sachetsPerBox)
    : 0;

  const relatedProducts = PRODUCT_ITEMS.filter(
    (p) => p.isActive !== false && p.id !== liveProduct.id
  ).slice(0, 3);

  const productReviews = reviews.filter(
    (r) =>
      r.status === 'approved' &&
      (!r.productId || r.productId === liveProduct.id)
  );

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleCheckPin = (e: React.FormEvent) => {
    e.preventDefault();
    setPinEstimate(checkIndianPincodeDelivery(pincode));
  };

  const buildCartItem = (): CartItem => ({
    id: `${liveProduct.id}-${activeSize.size}-${Date.now()}`,
    productId: liveProduct.id,
    name: liveProduct.name,
    vietnameseName: liveProduct.vietnameseName,
    unitPriceINR: computedUnitPriceINR,
    quantity,
    imageUrl: liveProduct.imageUrl,
    selectedSize: activeSize.size,
    category: liveProduct.category,
  });

  const handleAddToBag = () => {
    if (!onAddToCart || !hasConfirmedPrice) return;
    onAddToCart(buildCartItem());
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleImmediateBuy = () => {
    if (!onBuyNow || !hasConfirmedPrice) return;
    onBuyNow(buildCartItem());
  };

  return (
    <div className="min-h-screen bg-[#fcfbf7] text-[#140d09] font-sans pb-24 lg:pb-16">
      {/* Top Breadcrumb Bar */}
      <div className="w-full border-b border-[#c5a880]/25 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#5e524b] hover:text-[#140d09] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Collection</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs text-[#6e635d] hover:text-[#140d09] transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#9c7e54]" />
                <span className="text-[#9c7e54] font-medium">Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Product Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Sticky High-Res Gallery & Ingredients Transparency (6 cols) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div className="relative aspect-4/3 w-full bg-[#140d09] overflow-hidden border border-[#c5a880]/30">
              <OptimizedImage
                src={liveProduct.imageUrl}
                alt={`${liveProduct.name} (${liveProduct.vietnameseName}) — ${liveProduct.tagline}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-[#140d09]/90 text-[#c5a880] text-[10px] font-medium tracking-[0.2em] uppercase px-3 py-1.5 border border-[#c5a880]/50">
                  {hasConfirmedPrice ? 'Available' : liveProduct.badge || 'Coming soon'}
                </span>
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="bg-[#140d09]/85 text-[#fcfbf7] text-[10px] tracking-[0.14em] uppercase px-2.5 py-1">
                  Illustrative product serving
                </span>
              </div>
            </div>

            {/* Net Quantity, Servings & Ingredients Spec Sheet */}
            <div className="bg-white border border-[#c5a880]/30 p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#c5a880]/20">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#9c7e54] block font-medium">
                    Net Quantity
                  </span>
                  <p className="text-xs sm:text-sm text-[#140d09] mt-1 tabular-nums">
                    {liveProduct.netQuantity || 'Confirmed at launch'}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#9c7e54] block font-medium">
                    Servings Info
                  </span>
                  <p className="text-xs sm:text-sm text-[#140d09] mt-1 tabular-nums">
                    {liveProduct.servingsInfo || 'Single-serve convenience sachets'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9c7e54] block font-medium">
                  Ingredients & Label Transparency
                </span>
                <p className="text-xs text-[#4a3f37] font-light leading-relaxed">
                  {liveProduct.ingredientsNote ||
                    'Full ingredient list, nutritional panel, and FSSAI declarations will be published on the confirmed launch label.'}
                </p>
              </div>

              {(liveProduct.storageInstructions || liveProduct.caffeineNote) && (
                <div className="pt-3 border-t border-[#c5a880]/20 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5e524b] font-light">
                  {liveProduct.storageInstructions && (
                    <div>
                      <span className="font-medium text-[#140d09] block text-[11px] mb-0.5">
                        Storage
                      </span>
                      {liveProduct.storageInstructions}
                    </div>
                  )}
                  {liveProduct.caffeineNote && (
                    <div>
                      <span className="font-medium text-[#140d09] block text-[11px] mb-0.5">
                        Profile & Strength
                      </span>
                      {liveProduct.caffeineNote}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contiguous Purchase / Waitlist Module + Preparation + Shipping (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            {/* Title, Format Classification & Tasting Notes */}
            <div className="space-y-3 border-b border-[#c5a880]/25 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9c7e54] font-medium">
                <span>{liveProduct.productFormatLabel || 'Vietnamese Instant Coffee'}</span>
                <span aria-hidden="true">·</span>
                <span>Origin: {liveProduct.originRegion || 'Vietnam'}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-normal text-[#140d09] font-serif leading-tight">
                {liveProduct.name}
              </h1>

              <p className="text-base text-[#9c7e54] font-serif italic">
                {liveProduct.vietnameseName}
              </p>

              <p className="text-sm text-[#4a3f37] font-light leading-relaxed pt-1">
                {liveProduct.description}
              </p>

              {liveProduct.tastingNotes && liveProduct.tastingNotes.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#140d09]">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#8c827a] font-medium">
                    Tasting Notes:
                  </span>
                  <span>{liveProduct.tastingNotes.join(' · ')}</span>
                </div>
              )}
            </div>

            {/* Price & Variant Selector Module */}
            <div className="bg-white border border-[#c5a880]/35 p-6 space-y-5">
              {/* Price Display */}
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#c5a880]/20">
                {hasConfirmedPrice ? (
                  <div className="tabular-nums">
                    <span className="text-3xl font-serif text-[#140d09]">
                      {formatPrice(computedUnitPriceINR, currency)}
                    </span>
                    <span className="text-xs text-[#6e635d] ml-2">
                      Inclusive of GST · ~{formatPrice(perServingINR, currency)} / cup
                    </span>
                  </div>
                ) : (
                  <div className="tabular-nums">
                    <span className="text-xl sm:text-2xl font-serif text-[#140d09] block">
                      Price confirmed at launch
                    </span>
                    <span className="text-xs text-[#6e635d]">
                      Target accessible range: ~₹40–₹60 per single-serve cup
                    </span>
                  </div>
                )}
              </div>

              {/* Pack Size Selector */}
              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-[0.18em] text-[#6e635d] font-medium block">
                  Pack Configuration
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {sizes.map((s, idx) => {
                    const isSelected = selectedSizeIndex === idx;
                    return (
                      <button
                        key={s.size}
                        type="button"
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`px-4 py-2.5 text-xs border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#140d09] text-[#c5a880] border-[#140d09] font-medium'
                            : 'bg-[#fcfbf7] text-[#140d09] border-[#c5a880]/40 hover:border-[#140d09]'
                        }`}
                      >
                        {s.size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & CTA Buttons */}
              {canCheckoutDirectly && hasConfirmedPrice ? (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#6e635d] font-medium">
                      Quantity
                    </span>
                    <div className="inline-flex items-center border border-[#c5a880]/40 bg-[#fcfbf7]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-10 h-10 flex items-center justify-center hover:bg-[#f8f5ee] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-xs font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        aria-label="Increase quantity"
                        className="w-10 h-10 flex items-center justify-center hover:bg-[#f8f5ee] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleAddToBag}
                      className="min-h-[48px] px-6 py-3.5 border border-[#140d09] bg-white hover:bg-[#f8f5ee] text-[#140d09] text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {addedFeedback ? (
                        <>
                          <Check className="w-4 h-4 text-[#9c7e54]" />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleImmediateBuy}
                      className="min-h-[48px] px-6 py-3.5 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer border border-[#c5a880]/50"
                    >
                      <span>Buy Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setWaitlistOpen(true)}
                    className="w-full min-h-[48px] py-3.5 px-6 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-xs font-medium uppercase tracking-[0.2em] transition-colors border border-[#c5a880]/60 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Join the Waitlist</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-center text-[#6e635d] font-light">
                    Receive a private early-access invitation as soon as this batch launches in India.
                  </p>
                </div>
              )}

              {/* Indian PIN Code Delivery Estimator */}
              <div className="pt-4 border-t border-[#c5a880]/20 space-y-2.5">
                <label
                  htmlFor="pdp-pincode-input"
                  className="text-[11px] uppercase tracking-[0.18em] text-[#6e635d] font-medium flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#9c7e54]" />
                  <span>Check Indian Delivery PIN Code</span>
                </label>
                <form onSubmit={handleCheckPin} className="flex gap-2">
                  <input
                    id="pdp-pincode-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit PIN (e.g. 560001)"
                    className="flex-1 bg-[#fcfbf7] border border-[#c5a880]/40 px-3.5 py-2.5 text-xs text-[#140d09] tabular-nums focus:outline-none focus:border-[#140d09]"
                  />
                  <button
                    id="pdp-pincode-check-btn"
                    type="submit"
                    className="px-4 py-2.5 bg-[#f8f5ee] hover:bg-[#140d09] text-[#140d09] hover:text-[#c5a880] border border-[#c5a880]/50 text-xs uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer"
                  >
                    Check
                  </button>
                </form>

                {pinEstimate && (
                  <div
                    id="pdp-pincode-result"
                    className={`p-3 border text-xs leading-relaxed ${
                      pinEstimate.valid
                        ? 'bg-[#f8f5ee] border-[#c5a880]/50 text-[#140d09]'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                    }`}
                  >
                    <p className="font-medium">
                      {pinEstimate.valid ? pinEstimate.zoneLabel : 'Invalid PIN Code'}
                    </p>
                    <p className="text-[11px] font-light mt-0.5">{pinEstimate.message}</p>
                  </div>
                )}
              </div>

              {/* Delivery, Returns & Payment Trust Links */}
              <div className="pt-3 border-t border-[#c5a880]/20 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-[#5e524b]">
                <button
                  type="button"
                  onClick={() => onOpenLegalDoc?.('shipping')}
                  className="flex items-center gap-1.5 text-left hover:text-[#140d09] cursor-pointer"
                >
                  <Truck className="w-3.5 h-3.5 text-[#9c7e54] shrink-0" />
                  <span className="underline underline-offset-2">All-India Delivery</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegalDoc?.('refunds')}
                  className="flex items-center gap-1.5 text-left hover:text-[#140d09] cursor-pointer"
                >
                  <Package className="w-3.5 h-3.5 text-[#9c7e54] shrink-0" />
                  <span className="underline underline-offset-2">Food Safety & Returns</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegalDoc?.('faq')}
                  className="flex items-center gap-1.5 text-left hover:text-[#140d09] cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9c7e54] shrink-0" />
                  <span className="underline underline-offset-2">UPI · Cards · COD</span>
                </button>
              </div>
            </div>

            {/* Product-Specific Preparation Guide */}
            {liveProduct.prepInstructions && (
              <div className="bg-[#140d09] text-[#fcfbf7] border border-[#c5a880]/35 p-6 space-y-4">
                <div className="border-b border-[#c5a880]/20 pb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a880] block">
                      Recommended Cup Preparation
                    </span>
                    <h2 className="text-xl font-serif text-[#fcfbf7] mt-0.5">
                      {liveProduct.prepInstructions.mode}
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#d7cfc7]">
                    <Droplets className="w-3.5 h-3.5 text-[#c5a880]" />
                    <span>{liveProduct.prepInstructions.waterSpec}</span>
                  </span>
                </div>

                <ol className="space-y-2.5 text-xs sm:text-sm text-[#e5ded8] font-light">
                  {liveProduct.prepInstructions.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-xs font-serif text-[#c5a880] tabular-nums shrink-0 mt-0.5">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                {liveProduct.prepInstructions.note && (
                  <p className="text-[11px] text-[#c5a880] border-t border-[#c5a880]/15 pt-3">
                    {liveProduct.prepInstructions.note}
                  </p>
                )}
              </div>
            )}

            {/* Product-Specific FAQs Accordion */}
            {liveProduct.faqs && liveProduct.faqs.length > 0 && (
              <div className="bg-white border border-[#c5a880]/30 p-6 space-y-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9c7e54] font-medium block">
                  Questions About This Coffee
                </span>
                <div className="divide-y divide-[#c5a880]/20">
                  {liveProduct.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx} className="py-3 first:pt-1 last:pb-0">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-medium text-[#140d09] cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#9c7e54] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="text-xs text-[#5e524b] font-light leading-relaxed pt-2">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Verified Reviews Section (Honest empty state before launch) */}
        <section className="border-t border-[#c5a880]/25 pt-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#9c7e54] block">
                Customer Feedback
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#140d09]">
                Verified Customer Reviews
              </h2>
            </div>
            <span className="text-xs text-[#6e635d] tabular-nums">
              {productReviews.length} {productReviews.length === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          {productReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {productReviews.map((rev) => (
                <div key={rev.id} className="bg-white border border-[#c5a880]/30 p-6 space-y-3">
                  <div className="flex items-center gap-1 text-[#c5a880]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  {rev.title && <h3 className="font-serif text-base text-[#140d09]">{rev.title}</h3>}
                  <p className="text-xs text-[#4a3f37] font-light leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <p className="text-[11px] text-[#8c827a] pt-2 border-t border-[#c5a880]/15">
                    {rev.customerName} · Verified Buyer
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#f8f5ee] border border-[#c5a880]/30 p-6 sm:p-8 text-xs text-[#4a3f37] font-light leading-relaxed max-w-2xl">
              Customer reviews will appear here after launch deliveries begin. We never publish placeholder ratings or unverified feedback.
            </div>
          )}
        </section>

        {/* Related Coffees */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-[#c5a880]/25 pt-12 space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#9c7e54] block">
                Pair or Explore Further
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#140d09]">
                More From Cà Phê
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectRelatedProduct?.(rel)}
                  className="bg-white border border-[#c5a880]/30 hover:border-[#140d09] text-left transition-colors overflow-hidden cursor-pointer group"
                >
                  <div className="aspect-4/3 w-full bg-[#140d09] overflow-hidden">
                    <OptimizedImage
                      src={rel.imageUrl}
                      alt={`${rel.name} — ${rel.tagline}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#9c7e54] block">
                      {rel.productFormatLabel || 'Vietnamese Instant'}
                    </span>
                    <h3 className="font-serif text-lg text-[#140d09]">{rel.name}</h3>
                    <p className="text-xs text-[#5e524b] font-light line-clamp-2">
                      {rel.tagline}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Compact Sticky Mobile Action Bar (<= 15% mobile height) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#140d09] text-[#fcfbf7] border-t border-[#c5a880]/35 px-4 py-2 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-serif truncate text-[#fcfbf7]">{liveProduct.name}</p>
          <p className="text-[11px] text-[#c5a880] tabular-nums">
            {hasConfirmedPrice ? formatPrice(computedUnitPriceINR, currency) : 'Launching soon in India'}
          </p>
        </div>

        {canCheckoutDirectly && hasConfirmedPrice ? (
          <button
            type="button"
            onClick={handleImmediateBuy}
            className="shrink-0 min-h-[44px] px-5 py-2.5 bg-[#c5a880] text-[#140d09] text-xs uppercase tracking-[0.15em] font-semibold cursor-pointer"
          >
            Buy Now
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setWaitlistOpen(true)}
            className="shrink-0 min-h-[44px] px-5 py-2.5 bg-[#c5a880] text-[#140d09] text-xs uppercase tracking-[0.15em] font-semibold cursor-pointer"
          >
            Join Waitlist
          </button>
        )}
      </div>

      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        product={liveProduct}
      />
    </div>
  );
};
