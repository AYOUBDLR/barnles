import { useState } from 'react';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';

export const OFFER_CONFIG = {
  logoImage: '/barnes-noble-logo.svg',
  rewardAmount: '$750',
  towardsText: 'Barnes & Noble Promo Code',
  claimUrl: 'https://prizedirect.site/o/2n3ir3',
} as const;

const OFFER_STEPS = [
  'Click the Button Below',
  'Enter Email and Basic Info',
  'Complete 3-5 Recommended Deals',
  'Claim Promo Code in your Email',
] as const;

export function OfferCard() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      aria-label="Barnes & Noble Holiday Promo Offer"
      className="w-full overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-[0_24px_60px_-22px_rgba(30,77,56,0.18),0_4px_16px_-4px_rgba(28,25,27,0.06)]"
    >
      {/* Top Literary Forest Accent Band + Card Showcase */}
      <div className="bg-gradient-to-b from-brand-50/90 via-brand-50/40 to-white px-6 pt-7 pb-3 sm:px-8">
        <div className="flex h-44 w-full items-center justify-center">
          {!logoError ? (
            <img
              src={OFFER_CONFIG.logoImage}
              alt="Barnes & Noble Holiday Promo Card"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="mx-auto h-44 w-auto max-w-full object-contain select-none transition-transform duration-300 hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-36 w-full max-w-[280px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-200 bg-brand-50 px-4 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-serif text-base font-bold tracking-wide text-brand-500">
                BARNES &amp; NOBLE
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-7 sm:px-8 sm:pb-8">
        {/* Thin Gradient Divider */}
        <div
          className="mb-5 h-px w-full bg-gradient-to-r from-transparent via-brand-500/45 to-transparent"
          aria-hidden="true"
        />

        {/* Reward Value & Target */}
        <div className="text-center">
          <p className="animate-breathe font-serif text-6xl font-bold tracking-tight text-brand-500 tabular-nums">
            {OFFER_CONFIG.rewardAmount}
          </p>
          <h1 className="mt-2 font-serif text-xl font-bold tracking-tight text-stone-900 text-balance">
            {OFFER_CONFIG.towardsText}
          </h1>
          <p className="mt-1.5 text-xs font-medium text-stone-500">
            Holiday Promo Code <span aria-hidden="true">·</span> Delivered via Email
          </p>
        </div>

        {/* Clean Step Progression */}
        <ol className="mt-6 divide-y divide-stone-100 border-y border-stone-200/80">
          {OFFER_STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3.5 py-3.5">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white tabular-nums"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span className="text-[15px] font-medium leading-snug text-stone-800">
                {step}
              </span>
            </li>
          ))}
        </ol>

        {/* Primary CTA */}
        <div className="mt-6">
          <a
            href={OFFER_CONFIG.claimUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 text-base font-semibold text-white whitespace-nowrap shadow-[0_12px_28px_-8px_rgba(30,77,56,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-[0_16px_32px_-8px_rgba(30,77,56,0.55)] active:translate-y-0 active:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            <span>Start Promotion</span>
            <ArrowRight
              className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs text-stone-500">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" />
            <span>By continuing you accept the Terms &amp; Privacy</span>
          </p>
        </div>
      </div>
    </section>
  );
}
