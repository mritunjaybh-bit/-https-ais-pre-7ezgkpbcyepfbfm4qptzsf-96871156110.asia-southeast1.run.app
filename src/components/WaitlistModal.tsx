import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ProductItem } from '../types.ts';
import { X, CheckCircle2, Clock, Sparkles, Loader2 } from 'lucide-react';
import { validateEmailAddress, validateIndianPhoneOptional } from '../utils/validation.ts';
import { useModalEffects } from '../utils/useModalEffects.ts';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: ProductItem | null;
  availableProducts?: ProductItem[];
  onSuccess?: () => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({
  isOpen,
  onClose,
  product,
  availableProducts = [],
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('');
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isDuplicateUpdate, setIsDuplicateUpdate] = useState(false);
  const [submittedDetails, setSubmittedDetails] = useState<{
    email: string;
    phone?: string;
    interest: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const inFlightRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setIsSuccess(false);
    setIsDuplicateUpdate(false);
    setSubmittedDetails(null);
    if (product) {
      setInterest(product.name);
    } else if (availableProducts.length > 0) {
      setInterest((prev) => prev || availableProducts[0].name);
    } else {
      setInterest((prev) => prev || 'Vietnamese 3-in-1 Instant Coffee');
    }
  }, [isOpen, product, availableProducts]);

  const handleResetAndClose = useCallback(() => {
    if (inFlightRef.current) return;
    setIsSuccess(false);
    setIsDuplicateUpdate(false);
    setSubmittedDetails(null);
    setError(null);
    setEmail('');
    setPhone('');
    setConsent(false);
    onClose();
  }, [onClose]);

  useModalEffects(isOpen, handleResetAndClose);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || isSubmitting) return;
    setError(null);

    const emailCheck = validateEmailAddress(email);
    if (!emailCheck.valid) {
      setError(emailCheck.error || 'Please enter a valid email address.');
      return;
    }

    const phoneCheck = validateIndianPhoneOptional(phone);
    if (!phoneCheck.valid) {
      setError(
        phoneCheck.error ||
          'Please enter a valid 10-digit Indian mobile number (e.g. +91 98765 43210).'
      );
      return;
    }

    if (!consent) {
      setError('Please tick the consent box to receive launch notifications.');
      return;
    }

    const chosenInterest = interest.trim() || product?.name || 'General Launch Range';
    const consentTimestamp = new Date().toISOString();

    inFlightRef.current = true;
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailCheck.clean,
          phone: phoneCheck.normalized,
          interest: chosenInterest,
          consent: true,
          consentTimestamp,
          source: 'waitlist_modal',
        }),
      });

      const rawText = await res.text();
      let data: any = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }

      if (res.ok && data?.success) {
        setIsDuplicateUpdate(data.isNew === false);
        setSubmittedDetails({
          email: data.subscriber?.email || emailCheck.clean,
          phone: data.subscriber?.phone || phoneCheck.normalized,
          interest: data.subscriber?.interest || chosenInterest,
        });
        setIsSuccess(true);
        if (onSuccess) onSuccess();
      } else if (res.status >= 400 && res.status < 500 && data?.error) {
        setError(String(data.error));
      } else {
        setError('Unable to register your waitlist entry at this moment. Please try again shortly.');
      }
    } catch {
      setError('Unable to register your waitlist entry at this moment. Please try again shortly.');
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] animate-in fade-in duration-200"
    >
      <div className="w-[min(92vw,440px)] max-h-[min(88dvh,calc(100dvh-1.5rem))] bg-[#140d09] text-[#fcfbf7] rounded-none border border-[#c5a880]/40 shadow-2xl flex flex-col overflow-hidden">
        {/* Pinned Header with Always-Visible Close Button */}
        <div className="shrink-0 flex items-start justify-between gap-3 px-5 pt-4 pb-3 border-b border-[#c5a880]/20 bg-[#140d09]">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-[#c5a880] text-[10px] uppercase tracking-[0.22em]">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>Launching Soon in India</span>
            </div>
            <h3
              id="waitlist-modal-title"
              className="font-serif text-xl sm:text-2xl font-normal text-[#fcfbf7] tracking-wide leading-snug"
            >
              {isSuccess ? 'You are on the list' : 'Join the Waitlist'}
            </h3>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            disabled={isSubmitting}
            className="-mr-2 -mt-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#a3978f] hover:text-[#c5a880] transition-colors cursor-pointer shrink-0 disabled:opacity-50"
            aria-label="Close waitlist popup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-5 py-4">
          {isSuccess ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/50 text-[#c5a880] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-[#fcfbf7] font-serif">
                  {isDuplicateUpdate
                    ? 'Your waitlist preferences have been updated.'
                    : 'Your early-access invitation is confirmed.'}
                </p>
                <p className="text-xs text-[#dcd4cb] font-light leading-relaxed max-w-sm mx-auto">
                  Thank you for your interest in{' '}
                  <span className="text-[#c5a880] font-medium">
                    {submittedDetails?.interest || interest}
                  </span>
                  . We will notify you at{' '}
                  <span className="underline text-[#fcfbf7] break-all">
                    {submittedDetails?.email || email}
                  </span>
                  {submittedDetails?.phone ? ` (${submittedDetails.phone})` : ''} the moment launch batches open in India.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full min-h-[44px] py-3 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer"
                >
                  Return to Shop
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <p className="text-xs text-[#a3978f] font-light leading-relaxed">
                Be among the first to experience our initial release batches. Priority allocation and private invitation at launch.
              </p>

              {error && (
                <div
                  role="alert"
                  className="p-3 bg-red-950/60 border border-red-800/60 text-red-200 text-xs rounded-none leading-relaxed"
                >
                  {error}
                </div>
              )}

              <div className="space-y-3">
                {/* Product of Interest */}
                <div>
                  <label
                    htmlFor="waitlist-interest"
                    className="block text-[10px] uppercase tracking-[0.18em] text-[#c5a880] mb-1"
                  >
                    Product of Interest
                  </label>
                  {availableProducts.length > 0 ? (
                    <select
                      id="waitlist-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-[#1e1511] border border-[#c5a880]/30 text-[#fcfbf7] text-xs px-3 py-2.5 focus:border-[#c5a880] focus:outline-hidden"
                    >
                      {availableProducts.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Complete Collection">Full Range (All Varieties)</option>
                    </select>
                  ) : (
                    <input
                      id="waitlist-interest"
                      type="text"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-[#1e1511] border border-[#c5a880]/30 text-[#fcfbf7] text-xs px-3 py-2.5 focus:border-[#c5a880] focus:outline-hidden"
                    />
                  )}
                </div>

                {/* Email (Required) */}
                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="block text-[10px] uppercase tracking-[0.18em] text-[#c5a880] mb-1"
                  >
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    className="w-full bg-[#1e1511] border border-[#c5a880]/30 text-[#fcfbf7] text-xs px-3 py-2.5 placeholder-[#6f645e] focus:border-[#c5a880] focus:outline-hidden"
                  />
                </div>

                {/* Phone (Optional, validated when entered) */}
                <div>
                  <label
                    htmlFor="waitlist-phone"
                    className="block text-[10px] uppercase tracking-[0.18em] text-[#a3978f] mb-1"
                  >
                    Phone Number{' '}
                    <span className="text-[10px] text-[#6f645e] lowercase font-light">
                      (optional for SMS / WhatsApp notice)
                    </span>
                  </label>
                  <input
                    id="waitlist-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError(null);
                    }}
                    className="w-full bg-[#1e1511] border border-[#c5a880]/30 text-[#fcfbf7] text-xs px-3 py-2.5 placeholder-[#6f645e] focus:border-[#c5a880] focus:outline-hidden"
                  />
                </div>

                {/* Unticked Consent Checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#a3978f] font-light leading-relaxed select-none">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (error) setError(null);
                      }}
                      className="mt-0.5 w-4 h-4 shrink-0 rounded-none border-[#c5a880]/40 bg-[#1e1511] text-[#c5a880] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#c5a880]"
                    />
                    <span>
                      I agree to receive launch updates and product availability notifications.
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[44px] py-3 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Registering...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Join the Waitlist</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
