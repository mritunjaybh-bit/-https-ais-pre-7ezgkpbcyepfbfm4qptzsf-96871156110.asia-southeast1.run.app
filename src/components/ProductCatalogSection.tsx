import React, { useState, useMemo, useEffect } from 'react';
import {
  ProductItem,
  ProductCategory,
  Currency,
  PackageSize,
  GrindOption,
  CartItem,
  SiteSettings,
  ActiveTab,
} from '../types';
import { PRODUCT_ITEMS, fetchLiveProducts } from '../data/coffeeData';
import { formatPrice } from '../utils/formatCurrency';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { WaitlistModal } from './WaitlistModal';
import { OptimizedImage } from './OptimizedImage';

interface ProductCatalogSectionProps {
  currency: Currency;
  onOpenProductModal: (item: ProductItem) => void;
  onOpenRecipeModal?: (item: ProductItem) => void;
  onAddToCart?: (item: CartItem) => void;
  onQuickAddToCart?: (item: ProductItem, size: PackageSize, grind?: GrindOption) => void;
  onOpenPreOrderModal?: (item: ProductItem) => void;
  onSelectTab?: (tab: ActiveTab) => void;
  siteSettings?: SiteSettings;
  defaultCategory?: ProductCategory;
  initialCategory?: ProductCategory;
}

export const ProductCatalogSection: React.FC<ProductCatalogSectionProps> = ({
  currency,
  onOpenProductModal,
  onAddToCart,
  onSelectTab,
  siteSettings,
  defaultCategory = 'all',
  initialCategory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(
    initialCategory || defaultCategory
  );
  const [productsList, setProductsList] = useState<ProductItem[]>(PRODUCT_ITEMS);
  const [waitlistModalState, setWaitlistModalState] = useState<{
    isOpen: boolean;
    product: ProductItem | null;
  }>({
    isOpen: false,
    product: null,
  });

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const [wishlist, setWishlist] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem('caphe_wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetchLiveProducts().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setProductsList(data);
      }
    });

    const handleUpdate = (e: CustomEvent<ProductItem[]>) => {
      if (Array.isArray(e.detail)) {
        setProductsList(e.detail);
      }
    };

    window.addEventListener('caphe_products_updated', handleUpdate as EventListener);
    return () => {
      window.removeEventListener('caphe_products_updated', handleUpdate as EventListener);
    };
  }, []);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const updated = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      try {
        localStorage.setItem('caphe_wishlist', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const activeProducts = useMemo(() => {
    return productsList.filter((item) => item.isActive !== false);
  }, [productsList]);

  const filteredProducts = useMemo(() => {
    return activeProducts.filter((item) => {
      const coll =
        item.collectionType ||
        (item.category === 'flavoured-coffee'
          ? 'signatures'
          : item.category === 'discovery'
          ? 'discovery'
          : 'originals');

      if (selectedCategory === 'originals' || selectedCategory === 'instant-coffee') {
        return coll === 'originals';
      }
      if (selectedCategory === 'signatures' || selectedCategory === 'flavoured-coffee') {
        return coll === 'signatures';
      }
      if (selectedCategory === 'discovery') {
        return coll === 'discovery';
      }
      return true;
    });
  }, [activeProducts, selectedCategory]);

  const canDirectOrder = Boolean(siteSettings?.directCheckoutEnabled);

  const handleCardAddToCart = (product: ProductItem) => {
    if (!onAddToCart) return;
    const defaultSize = product.availableSizes?.[0]?.size || 'Box of 20 Sachets';
    const unitPriceINR = product.basePriceINR;
    onAddToCart({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      vietnameseName: product.vietnameseName,
      unitPriceINR,
      quantity: 1,
      imageUrl: product.imageUrl,
      selectedSize: defaultSize,
      category: product.category,
    });
  };

  const collections = [
    {
      key: 'originals' as ProductCategory,
      tab: 'originals' as ActiveTab,
      eyebrow: '01 · Classic Formats',
      title: 'Vietnamese Originals',
      subtitle: 'Pure Vietnamese Instant Black Coffee & classic Vietnamese 3-in-1 Instant Coffee.',
      image: '/images/product-3in1.jpg',
      status: '2 Formats · Coming Soon',
    },
    {
      key: 'signatures' as ProductCategory,
      tab: 'signatures' as ActiveTab,
      eyebrow: '02 · Café Creatives',
      title: 'Signature Flavours',
      subtitle: 'Toasted Coconut Coffee, Chocolate Coffee, and chilled-ready Iced Mocha.',
      image: '/images/product-coconut.jpg',
      status: '3 Varieties · Coming Soon',
    },
    {
      key: 'discovery' as ProductCategory,
      tab: 'discovery' as ActiveTab,
      eyebrow: '03 · Tasting & Gifting',
      title: 'Discovery Collection',
      subtitle: 'Assorted tasting boxes designed for first-time exploration, offices, and gifting.',
      image: '/images/story-discovery.jpg',
      status: 'Coming Soon',
    },
  ];

  return (
    <section
      id="shop-catalog"
      className="w-full max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-6 lg:px-8 font-sans"
    >
      {/* Editorial Header: Shop by Collection */}
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#9c7e54] block">
          Shop by Collection
        </span>
        <h2 className="text-3xl sm:text-4xl font-normal text-[#140d09] tracking-tight font-serif">
          Crafted Vietnamese Coffee Collections
        </h2>
        <div className="w-12 h-px bg-[#c5a880]/70 mx-auto" />
        <p className="text-xs sm:text-sm text-[#5e524b] font-light leading-relaxed max-w-xl mx-auto">
          Whether you prefer pure black intensity, creamy 3-in-1 balance, or tropical and cocoa flavour directions—choose the collection tailored to your cup.
        </p>
      </div>

      {/* 3 Collection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
        {collections.map((col) => {
          const isSelected = selectedCategory === col.key;
          return (
            <button
              key={col.key}
              type="button"
              onClick={() => {
                setSelectedCategory(isSelected ? 'all' : col.key);
                if (onSelectTab && initialCategory) {
                  onSelectTab(col.tab);
                }
              }}
              className={`group text-left border transition-all duration-200 overflow-hidden cursor-pointer flex flex-col justify-between bg-white ${
                isSelected
                  ? 'border-[#140d09] ring-1 ring-[#140d09]'
                  : 'border-[#c5a880]/35 hover:border-[#c5a880]'
              }`}
            >
              <div className="relative aspect-16/10 w-full overflow-hidden bg-[#140d09]">
                <OptimizedImage
                  src={col.image}
                  alt={`${col.title} — ${col.subtitle}`}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#140d09]/90 text-[#c5a880] text-[10px] font-medium uppercase tracking-[0.18em] px-2.5 py-1 border border-[#c5a880]/40">
                  {col.status}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9c7e54] block">
                  {col.eyebrow}
                </span>
                <h3 className="text-xl font-serif text-[#140d09]">{col.title}</h3>
                <p className="text-xs text-[#5e524b] font-light leading-relaxed">
                  {col.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#140d09] font-medium pt-2">
                  <span>{isSelected ? 'Showing Collection' : 'View Collection'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#9c7e54]" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Clean Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-4 sm:gap-8 border-b border-[#c5a880]/25 pb-3">
        {[
          { key: 'all', label: 'All Coffees' },
          { key: 'originals', label: 'Vietnamese Originals' },
          { key: 'signatures', label: 'Signature Flavours' },
          { key: 'discovery', label: 'Discovery Packs' },
        ].map((tab) => {
          const isSelected =
            selectedCategory === tab.key ||
            (tab.key === 'originals' && selectedCategory === 'instant-coffee') ||
            (tab.key === 'signatures' && selectedCategory === 'flavoured-coffee');
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelectedCategory(tab.key as ProductCategory)}
              className={`py-2 px-2 text-xs tracking-[0.16em] uppercase transition-colors relative cursor-pointer ${
                isSelected
                  ? 'text-[#140d09] font-semibold'
                  : 'text-[#6e635d] hover:text-[#140d09] font-normal'
              }`}
            >
              {tab.label}
              {isSelected && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#c5a880]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => {
          const isWishlisted = wishlist.includes(product.id);
          const hasConfirmedPrice = product.basePriceINR > 0;
          const sachetsCount = product.availableSizes?.[0]?.sachets || 20;
          const perServingINR = hasConfirmedPrice
            ? Math.round(product.basePriceINR / sachetsCount)
            : 0;

          return (
            <article
              key={product.id}
              className="group bg-white border border-[#c5a880]/30 hover:border-[#c5a880] transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div
                  onClick={() => onOpenProductModal(product)}
                  className="relative aspect-4/3 w-full overflow-hidden bg-[#140d09] cursor-pointer"
                >
                  <OptimizedImage
                    src={product.imageUrl}
                    alt={`${product.name} — ${product.tagline}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                  />

                  <div className="absolute top-3 left-3">
                    <span className="bg-[#140d09]/90 text-[#c5a880] text-[10px] font-medium tracking-[0.18em] uppercase px-3 py-1 border border-[#c5a880]/40">
                      {hasConfirmedPrice ? 'Available' : product.badge || 'Coming soon'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                    className="absolute top-3 right-3 w-9 h-9 bg-white/90 hover:bg-white text-[#140d09] flex items-center justify-center border border-[#c5a880]/40 transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted ? 'fill-[#9c7e54] text-[#9c7e54]' : 'text-[#6e635d]'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-6 space-y-3">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#9c7e54] font-medium block">
                    {product.productFormatLabel || 'Vietnamese Instant Coffee'}
                  </span>

                  <a
                    href={`/product/${product.id}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.button === 1) return;
                      e.preventDefault();
                      onOpenProductModal(product);
                    }}
                    className="block group/link"
                  >
                    <h3 className="text-xl font-normal text-[#140d09] font-serif leading-snug group-hover/link:text-[#9c7e54] transition-colors">
                      {product.name}
                    </h3>
                  </a>

                  <p className="text-xs font-serif italic text-[#8c827a]">
                    {product.vietnameseName}
                  </p>

                  <p className="text-xs text-[#5e524b] font-light leading-relaxed line-clamp-2">
                    {product.tagline}
                  </p>

                  <div className="pt-2 border-t border-[#c5a880]/15 flex items-baseline justify-between gap-2 text-xs tabular-nums">
                    <span className="text-[#6e635d]">
                      {product.servingsInfo || 'Single-serve format'}
                    </span>
                    {hasConfirmedPrice ? (
                      <span className="font-serif font-semibold text-base text-[#140d09]">
                        {formatPrice(product.basePriceINR, currency)}
                        <span className="text-[11px] font-sans font-light text-[#6e635d] ml-1">
                          (~{formatPrice(perServingINR, currency)}/cup)
                        </span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-[#140d09]">
                        Price at launch
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#c5a880]/15 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenProductModal(product)}
                  className="flex-1 min-h-[42px] py-2.5 px-3 border border-[#140d09]/25 hover:border-[#140d09] text-[#140d09] text-[11px] uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer"
                >
                  Product Details
                </button>

                {canDirectOrder && hasConfirmedPrice ? (
                  <button
                    type="button"
                    onClick={() => handleCardAddToCart(product)}
                    className="flex-1 min-h-[42px] py-2.5 px-3 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-[11px] uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer"
                  >
                    Add to Cart
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setWaitlistModalState({
                        isOpen: true,
                        product,
                      })
                    }
                    className="flex-1 min-h-[42px] py-2.5 px-3 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-[11px] uppercase tracking-[0.15em] font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Join Waitlist</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}

        {/* Non-Product Horizon Pipeline Card when showing All */}
        {selectedCategory === 'all' && (
          <div className="bg-[#f8f5ee] border border-dashed border-[#c5a880]/60 p-8 flex flex-col justify-between space-y-6 text-center">
            <div className="space-y-3 my-auto">
              <div className="w-12 h-12 border border-[#c5a880]/60 mx-auto flex items-center justify-center text-[#9c7e54]">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#8c827a] block">
                Upcoming Varieties
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#140d09]">
                Future Flavour Explorations
              </h3>
              <p className="text-xs text-[#5e524b] font-light leading-relaxed max-w-xs mx-auto">
                Salted cream coffee, cold-brew instant sachets, and limited tasting boxes are under active evaluation for post-launch seasons.
              </p>
            </div>

            <div className="pt-4 border-t border-[#c5a880]/20">
              <button
                type="button"
                onClick={() =>
                  setWaitlistModalState({
                    isOpen: true,
                    product: null,
                  })
                }
                className="w-full min-h-[44px] py-2.5 border border-[#140d09] hover:bg-[#140d09] text-[#140d09] hover:text-[#c5a880] text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
              >
                Join General Waitlist
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Specification Notice */}
      <div className="mt-12 text-center py-5 px-4 bg-[#f8f5ee] border border-[#c5a880]/30 max-w-3xl mx-auto">
        <p className="text-xs sm:text-sm text-[#4a3f37] font-serif italic">
          Pack weights (evaluating 2g, 5g, and 10g sachets), exact ingredient percentages, and final INR box pricing will be confirmed before retail orders open.
        </p>
      </div>

      {/* Waitlist Modal */}
      <WaitlistModal
        isOpen={waitlistModalState.isOpen}
        onClose={() => setWaitlistModalState({ isOpen: false, product: null })}
        product={waitlistModalState.product}
        availableProducts={activeProducts}
      />
    </section>
  );
};
