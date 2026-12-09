import React from 'react';
import { ActiveTab } from '../types';
import { ArrowRight } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';

interface HeroBannerProps {
  onSelectTab: (tab: ActiveTab) => void;
  onOpenMatcher?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onSelectTab,
}) => {
  const handleExploreCoffee = () => {
    onSelectTab('shop');
    setTimeout(() => {
      document.getElementById('shop-catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <section className="relative w-full max-w-full overflow-hidden bg-[#140d09] text-[#fcfbf7] border-b border-[#c5a880]/25 py-12 sm:py-16 lg:py-20 font-sans">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Clear Brand Positioning (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#c5a880]">
              Cà Phê · From Vietnam With Love
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.08] font-serif text-[#fcfbf7]">
              Discover the Taste of Vietnam.
            </h1>

            <p className="text-sm sm:text-base text-[#d7cfc7] max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              From the heart of Vietnam to your everyday coffee ritual. Discover premium coffee crafted for those who appreciate character in every cup.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                id="hero-shop-coffee-btn"
                type="button"
                onClick={handleExploreCoffee}
                className="min-h-[48px] px-7 py-3.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] font-semibold text-xs uppercase tracking-[0.18em] transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Our Coffee</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-story-btn"
                type="button"
                onClick={() => onSelectTab('heritage')}
                className="min-h-[48px] px-7 py-3.5 bg-transparent hover:bg-white/5 text-[#fcfbf7] border border-[#c5a880]/50 hover:border-[#c5a880] font-normal text-xs uppercase tracking-[0.18em] transition-colors duration-200 flex items-center justify-center cursor-pointer"
              >
                Our Vietnamese Story
              </button>
            </div>

            {/* Concise Credo Strip */}
            <div className="pt-6 border-t border-[#c5a880]/20 grid grid-cols-3 gap-4 text-left max-w-lg mx-auto lg:mx-0">
              <div>
                <span className="text-[10px] text-[#c5a880] uppercase tracking-[0.18em] block mb-0.5">
                  Heritage
                </span>
                <p className="text-xs font-serif text-[#fcfbf7]">Vietnamese Coffee</p>
              </div>
              <div>
                <span className="text-[10px] text-[#c5a880] uppercase tracking-[0.18em] block mb-0.5">
                  Crafted For
                </span>
                <p className="text-xs font-serif text-[#fcfbf7]">Indian Coffee Lovers</p>
              </div>
              <div>
                <span className="text-[10px] text-[#c5a880] uppercase tracking-[0.18em] block mb-0.5">
                  Format
                </span>
                <p className="text-xs font-serif text-[#fcfbf7]">Single-Serve Convenience</p>
              </div>
            </div>
          </div>

          {/* Right Column: Bespoke Hero Visual (6 cols) */}
          <div className="lg:col-span-6">
            <div className="relative border border-[#c5a880]/30 bg-[#1e140e] overflow-hidden shadow-2xl">
              <div className="aspect-4/3 sm:aspect-16/10 w-full overflow-hidden">
                <OptimizedImage
                  src="/images/hero-ritual.jpg"
                  alt="Warm ceramic cup of Vietnamese coffee beside a dark espresso-brown and champagne-gold single-serve sachet on rustic timber table"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-5 py-3.5 bg-[#140d09]/95 border-t border-[#c5a880]/20 flex items-center justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#c5a880]">
                  Premium Vietnamese Coffee · India Launch Collection
                </span>
                <span className="text-[11px] font-serif italic text-[#d7cfc7]">
                  From Vietnam With Love
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
