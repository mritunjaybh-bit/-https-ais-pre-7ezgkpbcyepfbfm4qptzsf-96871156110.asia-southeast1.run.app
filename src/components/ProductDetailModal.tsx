import React, { useState } from 'react';
import { ProductItem, Currency, CartItem, SiteSettings } from '../types';
import { getProductById } from '../data/coffeeData';
import { formatPrice } from '../utils/formatCurrency';
import { X, ArrowRight, Droplets, ShoppingBag } from 'lucide-react';
import { WaitlistModal } from './WaitlistModal';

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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto font-sans">
        <div className="relative w-full max-w-2xl bg-[#140d09] text-[#fcfbf7] border border-[#c5a880]/40 shadow-2xl overflow-hidden my-8">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-[#a3978f] hover:text-[#c5a880] transition-colors p-2 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative aspect-16/9 w-full bg-[#1e1511] overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140d09] via-transparent to-black/30" />

            <div className="absolute top-4 left-4">
              <span className="bg-[#140d09]/90 text-[#c5a880] text-[10px] font-medium tracking-[0.2em] uppercase px-3 py-1 border border-[#c5a880]/50">
                {hasConfirmedPrice ? 'Available' : 'Coming soon'}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5 border-b border-[#c5a880]/20 pb-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#c5a880] font-medium block">
                {product.productFormatLabel || 'Vietnamese Instant Coffee'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#fcfbf7] font-normal">
                {product.name}
              </h2>
              <p className="text-sm font-serif italic text-[#c5a880]">
                {product.vietnameseName}
              </p>
              <p className="text-xs text-[#dcd4cb] font-light leading-relaxed pt-2">
                {product.description}
              </p>
            </div>

            {product.prepInstructions && (
              <div className="p-4 bg-white/5 border border-[#c5a880]/20 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-[#c5a880] font-medium">
                  <Droplets className="w-3.5 h-3.5" />
                  <span>{product.prepInstructions.mode}</span>
                </div>
                <p className="text-[#dcd4cb] font-light">
                  {product.prepInstructions.waterSpec} · {product.prepInstructions.steps[0]}
                </p>
              </div>
            )}

            <div className="p-4 bg-white/5 border border-[#c5a880]/20 text-xs text-[#c8bfb7] font-light">
              {product.servingsInfo || 'Pack sizes (2g, 5g, 10g sachets) are being evaluated and confirmed at launch.'}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#c5a880]/20">
              <div className="text-xs text-[#c5a880] font-light tracking-wider uppercase tabular-nums">
                {hasConfirmedPrice
                  ? `${formatPrice(product.basePriceINR, currency)} · ${defaultSize}`
                  : 'Launching Soon in India'}
              </div>

              {canCheckoutDirectly && hasConfirmedPrice ? (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="w-full sm:w-auto px-6 py-3 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setWaitlistOpen(true)}
                  className="w-full sm:w-auto px-6 py-3 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Join the Waitlist</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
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
