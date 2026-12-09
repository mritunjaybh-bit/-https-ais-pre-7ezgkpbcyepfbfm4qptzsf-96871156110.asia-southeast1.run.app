import React, { useState, useCallback } from 'react';
import { ProductItem, Currency, CartItem, SiteSettings } from '../types';
import { getProductById } from '../data/coffeeData';
import { formatPrice } from '../utils/formatCurrency';
import { X, ArrowRight, Droplets, ShoppingBag } from 'lucide-react';
import { WaitlistModal } from './WaitlistModal';
import { useModalEffects } from '../utils/useModalEffects';
import { OptimizedImage } from './OptimizedImage';

interface ProductDetailModalProps {
  isOpen?: boolean;
  onClose: () => void;
  product?: ProductItem | null;
  item?: ProductItem | null;
  currency: Currency;
  onAddToCart?: (item: CartItem) => void;
  onOpenRecipeModal?: (item: ProductItem) => void;
  onOpenPreOrderModal?: (item: ProductItem) => void;
  siteSettings?: SiteSettings;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  isOpen,
  onClose,
  product: productProp,
  item: itemProp,
  currency,
  onAddToCart,
  siteSettings,
}) => {
  const rawProduct = productProp || itemProp;
  const isVisible = isOpen !== undefined ? isOpen : !!rawProduct;
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  const handleClose = useCallback(() => {
    if (waitlistOpen) return;
    onClose();
  }, [onClose, waitlistOpen]);

  useModalEffects(Boolean(isVisible && rawProduct), handleClose);

  if (!isVisible || !rawProduct) return null;

  const product = getProductById(rawProduct.id) || rawProduct;
  const canCheckoutDirectly = Boolean(siteSettings?.directCheckoutEnabled);
  const hasConfirmedPrice = product.basePriceINR > 0;
  const defaultSize = product.availableSizes?.[0]?.size || 'Box of 20 Sachets';

  const handleQuickAdd = () => {
    if (!onAddToCart || !hasConfirmedPrice) return;
    onAddToCart({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      vietnameseName: product.vietnameseName,
      unitPriceINR: product.basePriceINR,
      quantity: 1,
      imageUrl: product.imageUrl,
      selectedSize: defaultSize,
      category: product.category,
    });
    onClose();
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] font-sans"
      >
        <div className="relative w-[min(92vw,540px)] max-h-[min(88dvh,calc(100dvh-1.5rem))] bg-[#140d09] text-[#fcfbf7] border border-[#c5a880]/40 shadow-2xl flex flex-col overflow-hidden">
          {/* Pinned Top Bar with Status Badge & Always-Visible Close Button */}
          <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 border-b border-[#c5a880]/20 bg-[#140d09]">
            <span className="bg-[#1e1511] text-[#c5a880] text-[10px] font-medium tracking-[0.2em] uppercase px-2.5 py-1 border border-[#c5a880]/40">
              {hasConfirmedPrice ? 'Available' : 'Coming soon'}
            </span>
            <button
              type="button"
              onClick={handleClose}
              className="-mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#a3978f] hover:text-[#c5a880] transition-colors cursor-pointer shrink-0"
              aria-label="Close product quick view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Product Body */}
          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
            <div className="relative h-44 sm:h-52 w-full bg-[#1e1511] overflow-hidden">
              <OptimizedImage
                src={product.imageUrl}
                alt={`${product.name} — ${product.tagline}`}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140d09] via-transparent to-black/20" />
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="space-y-1 border-b border-[#c5a880]/20 pb-3.5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#c5a880] font-medium block">
                  {product.productFormatLabel || 'Vietnamese Instant Coffee'}
                </span>
                <h2
                  id="product-modal-title"
                  className="text-xl sm:text-2xl font-serif text-[#fcfbf7] font-normal leading-snug"
                >
                  {product.name}
                </h2>
                <p className="text-sm font-serif italic text-[#c5a880]">
                  {product.vietnameseName}
                </p>
                <p className="text-xs text-[#dcd4cb] font-light leading-relaxed pt-1.5">
                  {product.description}
                </p>
              </div>

              {product.prepInstructions && (
                <div className="p-3.5 bg-white/5 border border-[#c5a880]/20 space-y-1 text-xs">
                  <div className="flex items-center gap-2 text-[#c5a880] font-medium">
                    <Droplets className="w-3.5 h-3.5 shrink-0" />
                    <span>{product.prepInstructions.mode}</span>
                  </div>
                  <p className="text-[#dcd4cb] font-light">
                    {product.prepInstructions.waterSpec} · {product.prepInstructions.steps[0]}
                  </p>
                </div>
              )}

              <div className="p-3.5 bg-white/5 border border-[#c5a880]/20 text-xs text-[#c8bfb7] font-light">
                {product.servingsInfo ||
                  'Pack sizes (2g, 5g, 10g sachets) are being evaluated and confirmed at launch.'}
              </div>
            </div>
          </div>

          {/* Pinned Footer CTA */}
          <div className="shrink-0 px-5 sm:px-6 py-3.5 bg-[#1a110c] border-t border-[#c5a880]/20 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-[#c5a880] font-light tracking-wider uppercase tabular-nums">
              {hasConfirmedPrice
                ? `${formatPrice(product.basePriceINR, currency)} · ${defaultSize}`
                : 'Launching Soon in India'}
            </div>

            {canCheckoutDirectly && hasConfirmedPrice ? (
              <button
                type="button"
                onClick={handleQuickAdd}
                className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setWaitlistOpen(true)}
                className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Join the Waitlist</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        product={product}
      />
    </>
  );
};
