import React, { useState, useRef, useEffect } from 'react';
import { Logo } from './Logo';
import { Currency, ActiveTab, SiteSettings } from '../types';
import {
  ShoppingBag,
  Globe,
  ChevronDown,
  Check,
  Clock,
  Menu,
  X,
} from 'lucide-react';
import { formatPrice } from '../utils/formatCurrency';
import { CURRENCY_RATES } from '../data/coffeeData';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  cartCount: number;
  cartTotalINR: number;
  onOpenCart: () => void;
  onOpenMatcher: () => void;
  onOpenTracker: () => void;
  onOpenContact?: () => void;
  activeOrdersCount?: number;
  siteSettings?: SiteSettings;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currency,
  setCurrency,
  cartCount,
  cartTotalINR,
  onOpenCart,
  onOpenTracker,
  onOpenContact,
  activeOrdersCount = 0,
  siteSettings,
}) => {
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const currencyMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (currencyMenuRef.current && !currencyMenuRef.current.contains(event.target as Node)) {
        setIsCurrencyDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currencies: Currency[] = ['INR', 'USD', 'EUR', 'GBP', 'AED', 'SGD', 'VND'];
  const supportEmail = (
    siteSettings?.publicContactEmail ||
    siteSettings?.supportEmail ||
    'mritunjay.bhardwaj@caphevietnam.in'
  ).trim();

  const navItems: Array<{
    id: string;
    label: string;
    href: string;
    action: () => void;
    matchTabs: ActiveTab[];
  }> = [
    {
      id: 'home',
      label: 'Home',
      href: '/',
      matchTabs: ['shop'],
      action: () => {
        setActiveTab('shop');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'shop',
      label: 'Shop',
      href: '/shop',
      matchTabs: ['shop'],
      action: () => {
        setActiveTab('shop');
        setTimeout(() => {
          document.getElementById('shop-catalog')?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      },
    },
    {
      id: 'originals',
      label: 'Vietnamese Originals',
      href: '/originals',
      matchTabs: ['originals', 'instant'],
      action: () => {
        setActiveTab('originals');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'signatures',
      label: 'Signature Flavours',
      href: '/signatures',
      matchTabs: ['signatures', 'flavoured'],
      action: () => {
        setActiveTab('signatures');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'discovery',
      label: 'Discovery Packs',
      href: '/discovery',
      matchTabs: ['discovery'],
      action: () => {
        setActiveTab('discovery');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'heritage',
      label: 'Our Story',
      href: '/heritage',
      matchTabs: ['heritage'],
      action: () => {
        setActiveTab('heritage');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'contact',
      label: 'Contact',
      href: '/contact',
      matchTabs: [],
      action: () => {
        if (onOpenContact) {
          onOpenContact();
        } else {
          document.getElementById('footer-contact')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full max-w-full bg-[#fcfbf7]/95 backdrop-blur-md border-b border-[#c5a880]/25 font-sans">
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#140d09] text-[#fcfbf7] text-[11px] py-1.5 px-4 font-light tracking-[0.18em] uppercase border-b border-[#c5a880]/20">
        <div className="sm:hidden text-center text-[#c5a880] tracking-[0.18em] font-normal leading-snug">
          Launching soon in India
        </div>
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-center leading-snug">
          <span className="text-[#c5a880] font-normal">
            Vietnamese-origin coffee · Launching soon in India
          </span>
          {supportEmail && (
            <>
              <span aria-hidden="true" className="text-[#c5a880]">·</span>
              <a
                href={`mailto:${supportEmail}`}
                className="text-[#e5ded8] hover:text-[#c5a880] underline underline-offset-2 transition-colors"
              >
                {supportEmail}
              </a>
            </>
          )}
        </div>
      </div>

      {/* Main Header Row */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Mobile Drawer Toggle + Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#c5a880]/30 text-[#140d09] hover:border-[#c5a880] transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Logo
            size="sm"
            showTagline={false}
            onClick={() => {
              setActiveTab('shop');
              setIsMobileMenuOpen(false);
            }}
            className="cursor-pointer"
          />
        </div>

        {/* Center: Desktop Primary Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-6 text-[11px] tracking-[0.14em] uppercase font-normal"
        >
          {navItems.map((item) => {
            const isActive =
              item.id === 'home'
                ? activeTab === 'shop'
                : item.id !== 'shop' && item.matchTabs.includes(activeTab);

            return (
              <a
                key={item.id}
                id={`nav-tab-${item.id}`}
                href={item.href}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.button === 1) return;
                  e.preventDefault();
                  item.action();
                }}
                className={`whitespace-nowrap py-1.5 relative transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#140d09] font-semibold'
                    : 'text-[#6e635d] hover:text-[#140d09]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#c5a880]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Currency, Track Order, Shopping Cart */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Currency Selector */}
          <div className="relative shrink-0 hidden sm:block" ref={currencyMenuRef}>
            <button
              id="currency-selector-button"
              type="button"
              onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
              className="flex items-center gap-1 bg-white hover:bg-[#f8f5ee] border border-[#c5a880]/30 hover:border-[#c5a880] px-2.5 min-h-[38px] text-[11px] font-medium tracking-wider text-[#140d09] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#9c7e54] shrink-0" />
              <span>{currency}</span>
              <ChevronDown
                className={`w-3 h-3 text-[#6e635d] transition-transform duration-200 ${
                  isCurrencyDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isCurrencyDropdownOpen && (
              <div
                id="currency-dropdown-menu"
                className="absolute right-0 mt-1.5 w-44 bg-[#fcfbf7] border border-[#c5a880]/40 shadow-xl py-1.5 z-50 text-xs"
              >
                <div className="px-3 py-1 text-[9px] font-semibold text-[#9c7e54] uppercase tracking-[0.2em] border-b border-[#c5a880]/20">
                  Currency
                </div>
                {currencies.map((curr) => {
                  const meta = CURRENCY_RATES[curr];
                  const isSelected = currency === curr;
                  return (
                    <button
                      key={curr}
                      id={`select-currency-${curr.toLowerCase()}`}
                      type="button"
                      onClick={() => {
                        setCurrency(curr);
                        setIsCurrencyDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left flex items-center justify-between hover:bg-[#f8f5ee] transition-colors cursor-pointer ${
                        isSelected ? 'font-semibold text-[#140d09] bg-[#c5a880]/15' : 'text-[#4a3f37]'
                      }`}
                    >
                      <span>{curr} ({meta?.symbol.trim()})</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#9c7e54]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Order Tracker Button */}
          <button
            id="header-track-order-btn"
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenTracker();
            }}
            aria-label="Track your order"
            className={`hidden md:flex items-center gap-1.5 px-3 min-h-[38px] text-[11px] font-medium tracking-wider uppercase transition-colors cursor-pointer border ${
              activeTab === 'track-order'
                ? 'bg-[#140d09] text-[#fcfbf7] border-[#140d09]'
                : 'text-[#140d09] bg-white hover:border-[#c5a880] border-[#c5a880]/30'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-[#9c7e54]" />
            <span>Track</span>
            {activeOrdersCount > 0 && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
            )}
          </button>

          {/* Visible Shopping Cart Icon (Always accessible) */}
          <button
            id="header-cart-button"
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenCart();
            }}
            aria-label={`Shopping bag with ${cartCount} items`}
            className="flex items-center gap-2 bg-[#140d09] hover:bg-[#241812] text-[#fcfbf7] px-3 sm:px-3.5 min-h-[44px] sm:min-h-[38px] transition-colors cursor-pointer border border-[#c5a880]/40"
          >
            <ShoppingBag className="w-4 h-4 text-[#c5a880]" />
            <span className="text-[11px] font-medium tracking-wider uppercase hidden sm:inline tabular-nums">
              {cartCount > 0 ? formatPrice(cartTotalINR, currency) : 'Cart'}
            </span>
            <span className="bg-[#c5a880] text-[#140d09] text-[10px] font-semibold px-1.5 py-0.5 leading-none tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#c5a880]/25 bg-[#fcfbf7] px-4 py-4 space-y-1 shadow-lg max-h-[75vh] overflow-y-auto"
        >
          {navItems.map((item) => {
            const isActive =
              item.id === 'home'
                ? activeTab === 'shop'
                : item.id !== 'shop' && item.matchTabs.includes(activeTab);

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  item.action();
                }}
                className={`flex items-center justify-between px-3 py-3 text-xs uppercase tracking-[0.18em] border-b border-[#c5a880]/15 ${
                  isActive ? 'text-[#140d09] font-semibold bg-[#f8f5ee]' : 'text-[#4a3f37]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 bg-[#c5a880]" />}
              </a>
            );
          })}

          <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenTracker();
              }}
              className="flex items-center gap-2 px-3 py-2.5 border border-[#c5a880]/40 text-xs uppercase tracking-wider text-[#140d09]"
            >
              <Clock className="w-3.5 h-3.5 text-[#9c7e54]" />
              <span>Track Order</span>
            </button>

            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                setActiveTab('blog');
              }}
              className="px-3 py-2.5 text-xs uppercase tracking-wider text-[#6e635d] hover:text-[#140d09]"
            >
              The Journal
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
