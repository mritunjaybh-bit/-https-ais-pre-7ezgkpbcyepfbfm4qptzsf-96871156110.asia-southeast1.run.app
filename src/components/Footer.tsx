import React, { useState } from 'react';
import { Logo } from './Logo';
import { ActiveTab, SiteSettings } from '../types';
import { LegalDocType } from './LegalPagesModal';
import { Check, MessageCircle } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: ActiveTab) => void;
  onOpenTracker?: () => void;
  siteSettings?: SiteSettings;
  onOpenLegalDoc?: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  siteSettings,
  onOpenLegalDoc,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    try {
      await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent: true, source: 'footer_caphe_list' }),
      });
    } catch {
      // Fallback
    }
    setSubscribed(true);
    setEmail('');
  };

  const supportEmail =
    siteSettings?.publicContactEmail ||
    siteSettings?.supportEmail ||
    'mritunjay.bhardwaj@caphevietnam.in';
  const whatsapp = siteSettings?.whatsappNumber;
  const legalName =
    siteSettings?.legalName?.trim() || 'SuleVina International Ventures (OPC) Private Limited';
  const cin = siteSettings?.cin?.trim() || 'U46307RJ2026OPC119787';
  const fssai = siteSettings?.fssaiNumber?.trim();
  const gstin = siteSettings?.gstin?.trim();
  const iec = siteSettings?.iec?.trim();
  const udyam = siteSettings?.udyamNumber?.trim();
  const registeredOffice =
    siteSettings?.showPartnerAddressPublicly && siteSettings?.partnerAddress?.trim()
      ? siteSettings.partnerAddress.trim()
      : '';

  return (
    <>
      <footer
        id="footer-contact"
        className="w-full max-w-full overflow-hidden bg-[#140d09] text-[#fcfbf7] pt-16 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] border-t border-[#c5a880]/20 font-sans"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#c5a880]/20">
            {/* Brand Intro & Contact (4 cols) */}
            <div className="lg:col-span-4 space-y-5">
              <div className="inline-block bg-[#fcfbf7] rounded-lg p-2.5">
                <Logo
                  size="md"
                  showTagline={true}
                  onClick={() => {
                    onSelectTab('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
              <p className="text-xs text-[#c8bfb7] font-light leading-relaxed max-w-sm">
                From Vietnam With Love — bringing Vietnamese coffee culture, balanced flavour character, and everyday sachet convenience to coffee lovers across India.
              </p>

              <div className="p-4 border border-[#c5a880]/25 bg-white/5 space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a880] block font-medium">
                  Customer Care & Inquiries
                </span>
                <a
                  href={`mailto:${supportEmail}`}
                  className="text-xs font-mono text-[#fcfbf7] hover:text-[#c5a880] transition-colors block break-all"
                >
                  {supportEmail}
                </a>
                {whatsapp && (
                  <p className="text-[11px] text-[#c8bfb7] font-mono">
                    WhatsApp: {whatsapp}
                  </p>
                )}
              </div>
            </div>

            {/* Shop Collections (2 cols) */}
            <div className="lg:col-span-2 space-y-4 text-xs font-light">
              <h4 className="text-[11px] font-medium text-[#c5a880] uppercase tracking-[0.22em]">
                Shop Coffee
              </h4>
              <ul className="space-y-2.5 text-[#c8bfb7]">
                {[
                  { label: 'All Coffees', tab: 'shop', href: '/shop' },
                  { label: 'Vietnamese Originals', tab: 'originals', href: '/originals' },
                  { label: 'Signature Flavours', tab: 'signatures', href: '/signatures' },
                  { label: 'Discovery Packs', tab: 'discovery', href: '/discovery' },
                  { label: 'Taste Matcher', tab: 'flavor-matcher', href: '/taste-matcher' },
                ].map((link) => (
                  <li key={link.tab}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.button === 1) return;
                        e.preventDefault();
                        onSelectTab(link.tab as ActiveTab);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-[#fcfbf7] transition-colors cursor-pointer inline-block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brand & Policies (3 cols) */}
            <div className="lg:col-span-3 space-y-4 text-xs font-light">
              <h4 className="text-[11px] font-medium text-[#c5a880] uppercase tracking-[0.22em]">
                Story & Policies
              </h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[#c8bfb7]">
                <a
                  href="/heritage"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('heritage');
                  }}
                  className="hover:text-[#fcfbf7] transition-colors cursor-pointer"
                >
                  Our Story
                </a>
                <a
                  href="/track"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('track-order');
                  }}
                  className="hover:text-[#fcfbf7] transition-colors cursor-pointer"
                >
                  Track Order
                </a>
                <button
                  type="button"
                  onClick={() => onOpenLegalDoc?.('shipping')}
                  className="text-left hover:text-[#fcfbf7] transition-colors cursor-pointer"
                >
                  Shipping Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegalDoc?.('refunds')}
                  className="text-left hover:text-[#fcfbf7] transition-colors cursor-pointer"
                >
                  Returns & Refunds
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegalDoc?.('privacy')}
                  className="text-left hover:text-[#fcfbf7] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegalDoc?.('terms')}
                  className="text-left hover:text-[#fcfbf7] transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegalDoc?.('faq')}
                  className="text-left hover:text-[#fcfbf7] transition-colors cursor-pointer"
                >
                  FAQs
                </button>
                <a
                  href="/partner"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('partner');
                  }}
                  className="hover:text-[#fcfbf7] transition-colors cursor-pointer"
                >
                  Partner with us
                </a>
              </div>
            </div>

            {/* Newsletter Dispatch (3 cols) */}
            <div className="lg:col-span-3 space-y-4 text-xs font-light">
              <h4 className="text-[11px] font-medium text-[#c5a880] uppercase tracking-[0.22em]">
                Join the Cà Phê List
              </h4>
              <p className="text-[#c8bfb7] leading-relaxed">
                Receive launch dates, new flavour stories, and early-batch invitations.
              </p>

              {subscribed ? (
                <div className="p-3.5 border border-[#c5a880]/40 bg-white/5 flex items-center gap-2 text-xs text-[#c5a880]">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>You are subscribed to the Cà Phê List.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Footer newsletter email"
                      className="flex-1 bg-white/5 border border-[#c5a880]/30 px-3.5 py-2.5 text-xs text-[#fcfbf7] placeholder:text-[#8c827a] focus:outline-none focus:border-[#c5a880]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] font-semibold text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Join
                    </button>
                  </div>
                </form>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] text-[#8c827a]">
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('blog');
                  }}
                  className="hover:text-[#fcfbf7] transition-colors"
                >
                  Journal
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="/circle"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab('circle');
                  }}
                  className="hover:text-[#fcfbf7] transition-colors"
                >
                  Cà Phê Circle
                </a>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onSelectTab('circle-terms')}
                  className="hover:text-[#c5a880] transition-colors cursor-pointer"
                >
                  Circle Terms
                </button>
              </div>
            </div>
          </div>

          {/* Conditional Statutory Registrations */}
          {(gstin || iec || fssai || udyam || registeredOffice) && (
            <div className="py-4 border-b border-[#c5a880]/15 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] text-[#c8bfb7] font-mono">
              {gstin && (
                <div>
                  <span className="text-[#c5a880] mr-1.5">GSTIN:</span>
                  <span>{gstin}</span>
                </div>
              )}
              {iec && (
                <div>
                  <span className="text-[#c5a880] mr-1.5">IEC:</span>
                  <span>{iec}</span>
                </div>
              )}
              {fssai && (
                <div>
                  <span className="text-[#c5a880] mr-1.5">FSSAI:</span>
                  <span>{fssai}</span>
                </div>
              )}
              {udyam && (
                <div>
                  <span className="text-[#c5a880] mr-1.5">Udyam:</span>
                  <span>{udyam}</span>
                </div>
              )}
              {registeredOffice && (
                <div className="font-sans">
                  <span className="text-[#c5a880] font-mono mr-1.5">Registered Office:</span>
                  <span>{registeredOffice}</span>
                </div>
              )}
            </div>
          )}

          {/* Legal Entity Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a3978f] font-light">
            <p className="text-center sm:text-left">
              Cà Phê is a brand of {legalName}. CIN: {cin}.
            </p>
            <div className="flex items-center gap-3 text-[11px]">
              <span>From Vietnam With Love</span>
              <span aria-hidden="true">·</span>
              <span>www.caphevietnam.in</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Conditional Floating WhatsApp Support */}
      {whatsapp && (
        <aside aria-label="Customer Support">
          <a
            href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Customer Care on WhatsApp"
            className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] right-[calc(1rem+env(safe-area-inset-right,0px))] z-40 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] p-3.5 rounded-full shadow-2xl transition-all duration-300 flex items-center gap-2 group cursor-pointer border border-[#c5a880]/60"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-xs font-medium tracking-wide max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
              WhatsApp Care
            </span>
          </a>
        </aside>
      )}
    </>
  );
};
