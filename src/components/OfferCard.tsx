import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

export const OFFER_CONFIG = {
  logoImage: '/barnes-noble-logo.svg',
  rewardAmount: '$750',
  towardsText: 'Towards Barnes & Noble',
  claimUrl: 'https://linkthem.net/?offer_id=4348&aff_id=144361',
  sponsoredByNote:
    'This site is not affiliated with, endorsed by, or sponsored by Barnes & Noble',
} as const;

const OFFER_STEPS = [
  'Click the Button Below',
  'Enter Email and Basic Info',
  'Complete 3-5 Recommended Deals',
  'Claim Reward in your Email',
] as const;

export function OfferCard() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      aria-label="Barnes & Noble Gift Card Offer"
      className="w-full rounded-3xl bg-white p-6 shadow-[0_14px_40px_-14px_rgba(30,77,56,0.12),0_4px_12px_-4px_rgba(28,25,23,0.05)] ring-1 ring-stone-200/90 sm:p-8"
    >
      {/* Top Logo Area (176px / h-44 tall, centered) */}
      <div className="flex h-44 w-full items-center justify-center">
        {!logoError ? (
          <img
            src={OFFER_CONFIG.logoImage}
            alt="Barnes & Noble logo"
            referrerPolicy="no-referrer"
            onError={() => setLogoError(true)}
            className="mx-auto h-44 w-auto max-w-full object-contain select-none"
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

      {/* Gradient Divider */}
      <div
        className="my-5 h-px w-full bg-gradient-to-r from-transparent via-brand-500 to-transparent"
        aria-hidden="true"
      />

      {/* Reward Value & Target */}
      <div className="text-center">
        <p className="animate-breathe font-serif text-6xl font-bold tracking-tight text-brand-500 tabular-nums">
          {OFFER_CONFIG.rewardAmount}
        </p>
        <h1 className="mt-2 text-lg font-medium text-stone-900 text-balance">
          {OFFER_CONFIG.towardsText}
        </h1>
      </div>

      {/* Numbered Steps */}
      <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/80 p-4 sm:p-5">
        <ol className="space-y-3.5">
          {OFFER_STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3.5">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white tabular-nums shadow-xs ring-2 ring-gold-100"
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
      </div>

      {/* Primary CTA */}
      <div className="mt-6">
        <a
          href={OFFER_CONFIG.claimUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 text-base font-semibold text-white whitespace-nowrap shadow-md shadow-brand-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/30 active:translate-y-0 active:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          <span>Claim Now</span>
          <ArrowRight
            className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>

        <p className="mt-3 text-center text-xs text-stone-500">
          By continuing you accept the Terms &amp; Privacy
        </p>
      </div>
    </section>
  );
}
