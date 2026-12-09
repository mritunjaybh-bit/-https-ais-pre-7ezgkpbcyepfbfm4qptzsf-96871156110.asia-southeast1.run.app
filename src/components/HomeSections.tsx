import React, { useState, useMemo } from 'react';
import {
  ActiveTab,
  Currency,
  ProductItem,
  ProductReview,
  SiteSettings,
} from '../types';
import { PRODUCT_ITEMS } from '../data/coffeeData';
import { formatPrice } from '../utils/formatCurrency';
import { OptimizedImage } from './OptimizedImage';
import {
  ArrowRight,
  Check,
  Coffee,
  Droplets,
  Gift,
  Sparkles,
  Star,
} from 'lucide-react';

export const BrandIntroductionSection: React.FC = () => {
  return (
    <section className="w-full bg-[#fcfbf7] py-14 sm:py-20 border-b border-[#c5a880]/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#9c7e54] block">
          Accessible Luxury · Crafted for India
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#140d09] tracking-tight">
          A Little Taste of Vietnam. A Lot of Character.
        </h2>
        <div className="w-12 h-px bg-[#c5a880] mx-auto" />
        <p className="text-sm sm:text-base text-[#4a3f37] font-light leading-relaxed max-w-2xl mx-auto">
          Vietnam’s coffee culture is defined by unmistakable body, slow café patience, and memorable flavour pairings—from creamy condensed-milk cups to tropical coconut and dark cocoa notes. Cà Phê brings these distinct Vietnamese coffee styles into India in clean, single-serve rituals made for busy mornings, quiet breaks, travel, and sharing.
        </p>
      </div>
    </section>
  );
};

export const WhyCaPheSection: React.FC = () => {
  const pillars = [
    {
      index: '01',
      title: 'Vietnamese Coffee Heritage',
      description:
        'Rooted in Vietnam’s expressive café traditions—known for full-bodied coffee depth and memorable balance hot or over ice.',
    },
    {
      index: '02',
      title: 'Convenient Individual Servings',
      description:
        'Single-serve sachets crafted for Indian kitchens, offices, and travel bags with zero equipment required.',
    },
    {
      index: '03',
      title: 'Distinctive Coffee Experiences',
      description:
        'Thoughtfully structured options spanning pure black instant coffee, classic creamy 3-in-1, coconut, chocolate, and iced mocha.',
    },
    {
      index: '04',
      title: 'Crafted for Everyday Moments',
      description:
        'Quiet morning clarity, afternoon café breaks, or gifting something genuinely memorable to fellow coffee lovers.',
    },
  ];

  return (
    <section className="w-full bg-[#f8f5ee] py-14 sm:py-20 border-b border-[#c5a880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#9c7e54] block">
            The Cà Phê Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#140d09]">
            Why Cà Phê?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="bg-[#fcfbf7] border border-[#c5a880]/30 p-7 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-medium tracking-[0.22em] text-[#9c7e54] uppercase block tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="text-xl font-serif font-normal text-[#140d09] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5e524b] font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="w-8 h-px bg-[#c5a880]/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CaPheExperienceSection: React.FC = () => {
  const activeSkus = useMemo(
    () => PRODUCT_ITEMS.filter((p) => p.isActive !== false && p.prepInstructions && p.id !== 'vietnamese-coffee-discovery-pack'),
    []
  );
  const [selectedSkuId, setSelectedSkuId] = useState<string>(activeSkus[0]?.id || 'vietnamese-3in1-instant-coffee');
  const selectedProduct = activeSkus.find((p) => p.id === selectedSkuId) || activeSkus[0];

  const baseSteps = [
    {
      num: '1',
      title: 'Open your sachet.',
      desc: 'Select your cup size and empty one sealed sachet into a clean glass or mug.',
    },
    {
      num: '2',
      title: 'Add hot or cold water as instructed for that particular product.',
      desc: 'Pure black, creamy 3-in-1, coconut, chocolate, and iced mocha each taste best at specific water ratios.',
    },
    {
      num: '3',
      title: 'Stir and enjoy.',
      desc: 'Stir cleanly until velvety crystals dissolve—or pour over crisp ice for a café-style chill.',
    },
  ];

  return (
    <section className="w-full bg-[#140d09] text-[#fcfbf7] py-16 sm:py-22 border-b border-[#c5a880]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#c5a880] block">
            Effortless Ritual
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#fcfbf7]">
            The Cà Phê Experience
          </h2>
          <p className="text-xs sm:text-sm text-[#d7cfc7] font-light">
            Three quiet steps from sachet to cup—tailored clearly for pure instant black and flavoured premix formats.
          </p>
        </div>

        {/* 3 Core Ritual Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {baseSteps.map((step) => (
            <div
              key={step.num}
              className="border border-[#c5a880]/30 bg-[#1e140e] p-7 space-y-3"
            >
              <span className="text-2xl font-serif text-[#c5a880] tabular-nums block">
                0{step.num}
              </span>
              <h3 className="text-lg sm:text-xl font-serif text-[#fcfbf7] leading-snug">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#c8bfb7] font-light leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Product-Specific Preparation Guide */}
        {selectedProduct && selectedProduct.prepInstructions && (
          <div className="border border-[#c5a880]/35 bg-[#1b110c] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#c5a880]/20 pb-5">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#c5a880] block mb-1">
                  Product-Specific Preparation Guide
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-[#fcfbf7]">
                  Select a coffee to view its recommended cup method
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeSkus.map((sku) => {
                  const active = sku.id === selectedProduct.id;
                  return (
                    <button
                      key={sku.id}
                      type="button"
                      onClick={() => setSelectedSkuId(sku.id)}
                      className={`px-3.5 py-2 text-xs tracking-wider uppercase transition-colors cursor-pointer border ${
                        active
                          ? 'bg-[#c5a880] text-[#140d09] border-[#c5a880] font-semibold'
                          : 'bg-transparent text-[#d7cfc7] border-[#c5a880]/35 hover:border-[#c5a880]'
                      }`}
                    >
                      {sku.name.replace(' Instant Coffee', '').replace('Pure Vietnamese Instant ', 'Pure ')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-[#c5a880]/20 pb-4 lg:pb-0 lg:pr-6">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a880] block">
                  {selectedProduct.productFormatLabel}
                </span>
                <h4 className="font-serif text-xl text-[#fcfbf7]">
                  {selectedProduct.name}
                </h4>
                <p className="text-xs text-[#d7cfc7] font-light flex items-center gap-2 pt-1">
                  <Droplets className="w-3.5 h-3.5 text-[#c5a880] shrink-0" />
                  <span>{selectedProduct.prepInstructions.waterSpec}</span>
                </p>
                <p className="text-[11px] text-[#a3978f] italic pt-1">
                  Style: {selectedProduct.prepInstructions.mode}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-3">
                <ol className="space-y-2.5 text-xs sm:text-sm text-[#eae3dc] font-light">
                  {selectedProduct.prepInstructions.steps.map((instruction, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-xs font-serif text-[#c5a880] tabular-nums mt-0.5 shrink-0">
                        Step {i + 1}.
                      </span>
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ol>
                {selectedProduct.prepInstructions.note && (
                  <p className="text-[11px] text-[#c5a880] pt-2 border-t border-[#c5a880]/15">
                    Note: {selectedProduct.prepInstructions.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export const VietnameseStoryTeaser: React.FC<{ onSelectTab: (tab: ActiveTab) => void }> = ({
  onSelectTab,
}) => {
  return (
    <section className="w-full bg-[#fcfbf7] py-16 sm:py-22 border-b border-[#c5a880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-4/3 w-full overflow-hidden border border-[#c5a880]/30 bg-[#140d09]">
              <OptimizedImage
                src="/images/story-discovery.jpg"
                alt="Dark espresso-wood Vietnamese coffee discovery tasting box with champagne-gold and espresso-brown sachets beside a freshly brewed cup"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#9c7e54] block">
              Our Vietnamese Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#140d09] leading-tight">
              Vietnamese Café Culture, Shared With India.
            </h2>
            <p className="text-sm sm:text-base text-[#4a3f37] font-light leading-relaxed">
              Across Vietnam, coffee is both an everyday rhythm and an invitation to pause—whether sipped slowly over sweetened milk or enjoyed chilled beside coastal cafés. SuleVina International Ventures (OPC) Private Limited is building Cà Phê to introduce these authentic Vietnamese coffee profiles directly to discerning coffee lovers across India.
            </p>
            <p className="text-xs sm:text-sm text-[#6e635d] font-light leading-relaxed">
              No shortcuts, no invented farm stories—just honest appreciation for Vietnam’s distinctive coffee craft, formatted carefully for modern Indian routines.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectTab('heritage')}
                className="min-h-[48px] px-7 py-3.5 bg-[#140d09] hover:bg-[#241812] text-[#fcfbf7] text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer border border-[#c5a880]/40"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 text-[#c5a880]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface BestsellersSectionProps {
  products: ProductItem[];
  currency: Currency;
  siteSettings?: SiteSettings;
  onOpenProductModal: (product: ProductItem) => void;
  onOpenWaitlist: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem) => void;
}

export const BestsellersSection: React.FC<BestsellersSectionProps> = ({
  products,
  currency,
  siteSettings,
  onOpenProductModal,
  onOpenWaitlist,
  onAddToCart,
}) => {
  const featured = useMemo(() => {
    return products
      .filter((p) => p.isActive !== false && p.id !== 'vietnamese-coffee-discovery-pack')
      .slice(0, 4);
  }, [products]);

  const canCheckoutDirectly = Boolean(siteSettings?.directCheckoutEnabled);

  return (
    <section className="w-full bg-[#f8f5ee] py-16 sm:py-22 border-b border-[#c5a880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#c5a880]/25 pb-6">
          <div className="space-y-2">
            <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#9c7e54] block">
              Featured Range
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#140d09]">
              Signature Coffees in Evaluation
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5e524b] font-light max-w-md">
            Honest upfront pricing and per-serving visibility as each batch moves toward launch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => {
            const hasConfirmedPrice = product.basePriceINR > 0;
            const sachetsCount = product.availableSizes?.[0]?.sachets || 20;
            const perCupINR = hasConfirmedPrice ? Math.round(product.basePriceINR / sachetsCount) : 0;

            return (
              <div
                key={product.id}
                className="bg-[#fcfbf7] border border-[#c5a880]/30 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative aspect-4/3 w-full bg-[#140d09] overflow-hidden">
                    <OptimizedImage
                      src={product.imageUrl}
                      alt={`${product.name} — ${product.tagline}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#140d09]/90 text-[#c5a880] text-[10px] font-medium uppercase tracking-[0.18em] px-2.5 py-1 border border-[#c5a880]/40">
                      {product.badge || 'Coming soon'}
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#9c7e54] block font-medium">
                      {product.productFormatLabel || 'Vietnamese Instant'}
                    </span>
                    <h3 className="text-lg font-serif text-[#140d09] leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#5e524b] font-light leading-relaxed line-clamp-2">
                      {product.tastingNotes?.join(' · ') || product.tagline}
                    </p>
                    <p className="text-[11px] text-[#6e635d] tabular-nums">
                      {product.servingsInfo || 'Single-serve box planned'}
                    </p>

                    <div className="pt-2 border-t border-[#c5a880]/15">
                      {hasConfirmedPrice ? (
                        <div className="flex items-baseline justify-between gap-2 tabular-nums">
                          <span className="text-lg font-serif font-semibold text-[#140d09]">
                            {formatPrice(product.basePriceINR, currency)}
                          </span>
                          <span className="text-[11px] text-[#6e635d]">
                            ~{formatPrice(perCupINR, currency)} / serving
                          </span>
                        </div>
                      ) : (
                        <div className="text-xs text-[#4a3f37] font-medium tabular-nums">
                          Price confirmed at launch
                          <span className="block text-[11px] text-[#8c827a] font-light">
                            Target range: ~₹40–₹60 / serving
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenProductModal(product)}
                    className="w-full min-h-[40px] py-2 border border-[#140d09]/25 hover:border-[#140d09] text-[#140d09] text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
                  >
                    Product Details
                  </button>

                  {canCheckoutDirectly && hasConfirmedPrice ? (
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="w-full min-h-[42px] py-2.5 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenWaitlist(product)}
                      className="w-full min-h-[42px] py-2.5 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
                    >
                      Join Waitlist
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const GiftingDiscoverySection: React.FC<{ onSelectTab: (tab: ActiveTab) => void }> = ({
  onSelectTab,
}) => {
  return (
    <section className="w-full bg-[#fcfbf7] py-16 sm:py-22 border-b border-[#c5a880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#c5a880]/40 bg-[#140d09] text-[#fcfbf7] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-2 text-[#c5a880] text-[11px] uppercase tracking-[0.22em]">
              <Gift className="w-4 h-4" />
              <span>Discovery Packs & Gifting · Coming Soon</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#fcfbf7] leading-tight">
              Your Next Favourite Coffee Might Be in This Box.
            </h2>

            <p className="text-sm sm:text-base text-[#d7cfc7] font-light leading-relaxed max-w-xl">
              Built for first-time tasters, travel pouches, office desks, and thoughtful festive or corporate gifting. Explore multiple Vietnamese styles in one tasting box before choosing your daily staple.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onSelectTab('discovery')}
                className="min-h-[48px] px-7 py-3.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Explore Discovery Packs</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onSelectTab('partner')}
                className="min-h-[48px] px-6 py-3.5 border border-[#c5a880]/45 hover:border-[#c5a880] text-[#fcfbf7] text-xs uppercase tracking-[0.18em] font-normal transition-colors cursor-pointer"
              >
                Corporate & Hospitality Inquiries
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px]">
            <OptimizedImage
              src="/images/story-discovery.jpg"
              alt="Assorted single-serve Vietnamese coffee sachets arranged inside a dark timber Cà Phê discovery and gifting box"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export const CustomerTrustSection: React.FC<{
  reviews: ProductReview[];
  onJoinWaitlist: () => void;
}> = ({ reviews, onJoinWaitlist }) => {
  const approvedReviews = reviews.filter((r) => r.status === 'approved');

  return (
    <section className="w-full bg-[#f8f5ee] py-16 sm:py-20 border-b border-[#c5a880]/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
        <div className="space-y-2.5">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#9c7e54] block">
            Transparency & Trust
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#140d09]">
            {approvedReviews.length > 0
              ? 'From Coffee Lovers Across India'
              : 'Verified Customer Reviews Open at Launch'}
          </h2>
        </div>

        {approvedReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {approvedReviews.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="bg-[#fcfbf7] border border-[#c5a880]/30 p-6 space-y-3"
              >
                <div className="flex items-center gap-1 text-[#c5a880]">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                {rev.title && (
                  <h3 className="font-serif text-base text-[#140d09]">{rev.title}</h3>
                )}
                <p className="text-xs text-[#4a3f37] font-light leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <p className="text-[11px] text-[#8c827a] font-medium pt-2 border-t border-[#c5a880]/15">
                  {rev.customerName} · Verified Buyer
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-[#fcfbf7] border border-[#c5a880]/35 p-8 sm:p-10 space-y-5">
            <div className="w-11 h-11 border border-[#c5a880]/50 mx-auto flex items-center justify-center text-[#9c7e54]">
              <Coffee className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed">
              We do not publish synthetic testimonials or unverified star scores prior to retail release. Every customer review on Cà Phê will be published directly from verified Indian buyers after launch orders arrive.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#6e635d] pt-2">
              <span>SuleVina International Ventures (OPC) Private Limited</span>
              <span aria-hidden="true">·</span>
              <span>Pan-India Express Shipping Planned</span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onJoinWaitlist}
                className="px-6 py-3 border border-[#140d09] hover:bg-[#140d09] text-[#140d09] hover:text-[#fcfbf7] text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
              >
                Register for First-Batch Access
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setMessage('');
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: clean,
          consent: true,
          source: 'homepage_newsletter',
        }),
      });
      if (res.ok) {
        setStatus('success');
        setEmail('');
        setMessage('You are subscribed to the Cà Phê List. We will write when we launch.');
      } else {
        setStatus('error');
        setMessage('Unable to register right now. Please try again shortly.');
      }
    } catch {
      setStatus('error');
      setMessage('Connection error. Please try again.');
    }
  };

  return (
    <section className="w-full bg-[#140d09] text-[#fcfbf7] py-16 sm:py-20 border-b border-[#c5a880]/20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.25em] uppercase text-[#c5a880]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Early Access & Stories</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#fcfbf7]">
            Stay Close to the World of Vietnamese Coffee.
          </h2>
          <p className="text-xs sm:text-sm text-[#d7cfc7] font-light leading-relaxed">
            Be the first to discover new flavours, coffee stories and exclusive launches.
          </p>
        </div>

        {status === 'success' ? (
          <div className="p-4 border border-[#c5a880]/50 bg-white/5 text-[#c5a880] text-xs flex items-center justify-center gap-2">
            <Check className="w-4 h-4" />
            <span>{message}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for the Cà Phê List"
                className="flex-1 min-h-[48px] bg-[#1e140e] border border-[#c5a880]/40 px-4 py-3 text-xs sm:text-sm text-[#fcfbf7] placeholder:text-[#8c827a] focus:outline-none focus:border-[#c5a880]"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="min-h-[48px] px-6 py-3 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                {status === 'submitting' ? 'Joining...' : 'Join the Cà Phê List'}
              </button>
            </div>
            {status === 'error' && (
              <p className="text-xs text-rose-300">{message}</p>
            )}
            <p className="text-[11px] text-[#8c827a]">
              Thoughtful launch updates only. No spam.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
