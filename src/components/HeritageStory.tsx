import React, { useState } from 'react';
import { Currency, CartItem, ProductItem } from '../types';
import {
  HERITAGE_STORIES,
  VIETNAM_COFFEE_TIMELINE,
  REGIONAL_COFFEE_TRADITIONS,
} from '../data/coffeeData';
import { HeritageDivider } from './HeritageDivider';
import { BrewingGuidesSection } from './BrewingGuidesSection';
import { OptimizedImage } from './OptimizedImage';
import { MapPin, Clock, Sparkles, Leaf } from 'lucide-react';

interface HeritageStoryProps {
  currency?: Currency;
  onAddToCart?: (item: CartItem) => void;
  onOpenProductModal?: (item: ProductItem) => void;
}

export const HeritageStory: React.FC<HeritageStoryProps> = ({
  currency = 'INR',
  onAddToCart,
  onOpenProductModal,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('hanoi');

  const currentRegion =
    REGIONAL_COFFEE_TRADITIONS.find((r) => r.id === selectedRegion) ||
    REGIONAL_COFFEE_TRADITIONS[0];

  return (
    <section id="heritage-story-section" className="w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 font-sans text-[#140d09]">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#9c7e54] block">
          The Living Heritage · 1857 to Present
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#140d09] tracking-tight leading-tight font-serif">
          The Soul of Vietnamese Coffee: Patience & Craft
        </h2>
        <div className="w-12 h-px bg-[#c5a880] mx-auto" />
        <p className="text-sm sm:text-base text-[#4a3f37] font-light leading-relaxed">
          From sunlit café tables in Saigon to serene Old Quarter mornings in Hanoi, Vietnamese coffee is a cultural ritual of deep body, mindful stillness, and memorable flavour pairing.
        </p>
      </div>

      {/* Featured Narrative Block */}
      <div className="bg-white border border-[#c5a880]/30 overflow-hidden mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative aspect-4/3 lg:aspect-auto bg-[#140d09]">
            <OptimizedImage
              src="/images/vietnamese-phin-drip.jpg"
              alt="Traditional stainless steel Vietnamese Phin filter dripping rich espresso slowly onto sweetened condensed milk beside dense ice cubes"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-2 text-[11px] font-medium text-[#9c7e54] uppercase tracking-[0.2em]">
              <Clock className="w-4 h-4" />
              <span>The Philosophy of Patience</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-normal text-[#140d09] font-serif leading-snug">
              Why Vietnamese Coffee Stays With You
            </h3>
            <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed">
              Vietnamese coffee culture celebrates bold character paired with unhurried satisfaction. Traditionally brewed slowly through a Phin dripper or blended into silky condensed milk and coconut creations, it rewards people who enjoy rich taste without unnecessary fuss.
            </p>
            <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed">
              Cà Phê brings that unmistakable Vietnamese café warmth into convenient single-serve formats tailored for Indian routines—whether brewed hot at dawn or poured over ice mid-afternoon.
            </p>
            <div className="pt-3 border-t border-[#c5a880]/20 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#9c7e54] uppercase tracking-[0.16em]">
              <span>Authentic Inspiration</span>
              <span>Indian Everyday Ritual</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Regional Coffee Traditions */}
      <div className="mb-16">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9c7e54] block">
            Regional Traditions
          </span>
          <h3 className="text-2xl sm:text-3xl font-normal text-[#140d09] font-serif">
            Four Cities, Four Iconic Coffee Cultures
          </h3>
          <p className="text-xs sm:text-sm text-[#5e524b] font-light">
            Explore how geography and everyday hospitality shaped distinctive Vietnamese styles.
          </p>
        </div>

        {/* Region Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {REGIONAL_COFFEE_TRADITIONS.map((reg) => {
            const isSelected = selectedRegion === reg.id;
            return (
              <button
                key={reg.id}
                type="button"
                onClick={() => setSelectedRegion(reg.id)}
                className={`p-4 border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#140d09] text-[#fcfbf7] border-[#140d09]'
                    : 'bg-white text-[#140d09] border-[#c5a880]/30 hover:border-[#c5a880]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] uppercase tracking-[0.18em] opacity-75">
                    {reg.id === 'hanoi' ? 'North' : reg.id === 'hue' ? 'Central' : reg.id === 'dalat' ? 'Highlands' : 'South'}
                  </span>
                  <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-[#c5a880]' : 'text-[#9c7e54]'}`} />
                </div>
                <p className="text-xs sm:text-sm font-serif">{reg.city}</p>
                <p className={`text-[11px] truncate mt-0.5 font-light ${isSelected ? 'text-[#c5a880]' : 'text-[#5e524b]'}`}>
                  {reg.specialty}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Region Showcase Card */}
        <div className="bg-[#f8f5ee] border border-[#c5a880]/35 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 aspect-4/3 overflow-hidden bg-[#140d09] border border-[#c5a880]/30">
              <OptimizedImage
                src={currentRegion.imageUrl}
                alt={`${currentRegion.city}: ${currentRegion.specialty} — ${currentRegion.title}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#9c7e54] text-[11px] uppercase tracking-[0.18em] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Specialty · {currentRegion.specialty}</span>
              </div>
              <h4 className="text-2xl sm:text-3xl font-normal text-[#140d09] font-serif">
                {currentRegion.city}: {currentRegion.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed">
                {currentRegion.description}
              </p>
              <div className="bg-white p-4 border border-[#c5a880]/30 text-xs text-[#140d09] font-light">
                <span className="font-medium">Atmosphere & Essence:</span> {currentRegion.mood}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Historical Timeline */}
      <div className="mb-16">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9c7e54] block">
            Historical Milestones
          </span>
          <h3 className="text-2xl sm:text-3xl font-normal text-[#140d09] font-serif">
            Chronicles of Vietnamese Coffee
          </h3>
          <p className="text-xs sm:text-sm text-[#5e524b] font-light">
            From early plantings to an unmistakable global café tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {VIETNAM_COFFEE_TIMELINE.map((item, idx) => (
            <div key={idx} className="bg-white border border-[#c5a880]/30 p-5 space-y-2">
              <span className="text-xs font-serif text-[#9c7e54] tracking-wider uppercase block tabular-nums">
                {item.year}
              </span>
              <h4 className="text-base font-serif text-[#140d09] leading-snug">
                {item.title}
              </h4>
              <p className="text-xs text-[#5e524b] font-light leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Story: Vietnamese Coffee Tradition */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white border border-[#c5a880]/30 overflow-hidden">
          <div className="aspect-16/9 w-full bg-[#140d09] relative">
            <OptimizedImage
              src="/images/product-black.jpg"
              alt="Pure unsweetened Vietnamese black coffee with natural dark crema in a fluted clear glass"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-6 sm:p-8 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#9c7e54] font-medium block">
              Vietnamese Coffee Tradition
            </span>
            <h3 className="text-2xl font-normal text-[#140d09] font-serif">
              Bold Character & Deep Balance
            </h3>
            <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed">
              Full-bodied Vietnamese coffee styles offer natural cocoa and toasted nut warmth that stands up gracefully to dairy creamer, condensed milk, and ice.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#c5a880]/30 overflow-hidden">
          <div className="aspect-16/9 w-full bg-[#140d09] relative">
            <OptimizedImage
              src="/images/product-3in1.jpg"
              alt="Creamy Vietnamese 3-in-1 milk coffee in an ivory ceramic cup next to a single-serve sachet and roasted beans"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-6 sm:p-8 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#9c7e54] font-medium block">
              Everyday Format
            </span>
            <h3 className="text-2xl font-normal text-[#140d09] font-serif">
              Crafted for Modern Routines
            </h3>
            <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed">
              Clean individual sachets bring Vietnamese café flavour character into home kitchens, office desks, and travel bags across India with zero specialised equipment.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Heritage Chapters */}
      <div className="space-y-12 mb-16">
        {HERITAGE_STORIES.map((story, idx) => (
          <div
            key={story.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="aspect-16/10 overflow-hidden bg-[#140d09] border border-[#c5a880]/30">
                <OptimizedImage
                  src={story.imageUrl}
                  alt={`${story.title} — ${story.subtitle}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9c7e54] block">
                {story.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal text-[#140d09] font-serif leading-tight">
                {story.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#140d09] font-normal leading-relaxed">
                {story.excerpt}
              </p>
              <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed">
                {story.content}
              </p>
              <div className="bg-[#f8f5ee] p-4 border border-[#c5a880]/35 text-xs text-[#140d09] font-serif italic">
                &ldquo;{story.highlight}&rdquo;
              </div>
            </div>
          </div>
        ))}
      </div>

      <HeritageDivider variant="coffee-bean" />

      {/* Interactive Brewing Guides */}
      <div className="mb-16">
        <BrewingGuidesSection
          currency={currency}
          onAddToCart={onAddToCart}
          onOpenProductModal={onOpenProductModal}
        />
      </div>

      <HeritageDivider variant="geometric" />

      {/* Brand Commitment Panel */}
      <div className="bg-[#140d09] text-[#fcfbf7] border border-[#c5a880]/35 p-8 sm:p-12">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#c5a880]">
            <Leaf className="w-3.5 h-3.5" />
            <span>Vietnamese Origin · Indian Launch</span>
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#fcfbf7] font-serif">
            From Vietnam With Love
          </h3>
          <p className="text-xs sm:text-sm text-[#d7cfc7] font-light leading-relaxed">
            Developed by SuleVina International Ventures (OPC) Private Limited to share authentic Vietnamese coffee culture and distinctive instant formats with discerning coffee drinkers across India.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#c5a880]/20">
            <div className="p-4 border border-[#c5a880]/25 bg-white/5 text-center">
              <p className="text-2xl font-serif text-[#c5a880]">100%</p>
              <p className="text-[11px] text-[#fcfbf7] font-medium mt-1">Authentic Heritage</p>
              <p className="text-[10px] text-[#a3978f] mt-0.5">Inspired by Vietnamese cafés</p>
            </div>
            <div className="p-4 border border-[#c5a880]/25 bg-white/5 text-center">
              <p className="text-2xl font-serif text-[#c5a880]">India</p>
              <p className="text-[11px] text-[#fcfbf7] font-medium mt-1">Launching Soon</p>
              <p className="text-[10px] text-[#a3978f] mt-0.5">Clean single-serve sachets</p>
            </div>
            <div className="p-4 border border-[#c5a880]/25 bg-white/5 text-center">
              <p className="text-2xl font-serif text-[#c5a880]">Curated</p>
              <p className="text-[11px] text-[#fcfbf7] font-medium mt-1">Signature Range</p>
              <p className="text-[10px] text-[#a3978f] mt-0.5">Pure black, 3-in-1, coconut & mocha</p>
            </div>
          </div>
        </div>
      </div>

      <HeritageDivider variant="coffee-bean" />
    </section>
  );
};
