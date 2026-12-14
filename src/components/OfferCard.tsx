import { useState } from 'react';
import { ArrowRight, PawPrint } from 'lucide-react';

export const OFFER_CONFIG = {
  logoImage: '/petsmart-logo.svg',
  eyebrowText: 'Holiday Promo Reward',
  rewardAmount: '$750',
  towardsText: 'Towards PetSmart',
  claimUrl: 'https://linkthem.net/?offer_id=4901&aff_id=144361',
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
      aria-label="PetSmart Holiday Promo Reward Offer"
      className="w-full rounded-3xl bg-white p-6 shadow-[0_14px_40px_-14px_rgba(0,93,170,0.14),0_4px_12px_-4px_rgba(15,23,42,0.05)] ring-1 ring-[#CFE4F6] sm:p-8"
    >
      {/* Top Logo Area (176px / h-44 tall, centered) */}
      <div className="flex h-44 w-full items-center justify-center">
        {!logoError ? (
          <img
            src={OFFER_CONFIG.logoImage}
            alt="PetSmart Holiday Promo Reward"
            referrerPolicy="no-referrer"
            onError={() => setLogoError(true)}
            className="mx-auto h-44 w-auto max-w-full object-contain select-none"
          />
        ) : (
          <div className="flex h-36 w-full max-w-[280px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-200 bg-brand-50 px-4 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white">
              <PawPrint className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-brand-500">
              Pet<span className="text-accent-500">Smart</span>
            </span>
          </div>
        )}
      </div>

      {/* Gradient Divider */}
      <div
        className="my-5 h-px w-full bg-gradient-to-r from-transparent via-brand-500 to-transparent"
        aria-hidden="true"
      />

      {/* Eyebrow, Reward Value & Target */}
      <div className="text-center">
        <p className="text-sm font-semibold text-accent-500">
          {OFFER_CONFIG.eyebrowText}
        </p>
        <p className="animate-breathe mt-1 text-6xl font-bold tracking-tight text-brand-500 tabular-nums">
          {OFFER_CONFIG.rewardAmount}
        </p>
        <h1 className="mt-2 text-lg font-medium text-slate-900 text-balance">
          {OFFER_CONFIG.towardsText}
        </h1>
      </div>

      {/* Numbered Steps Box */}
      <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/60 p-4 sm:p-5">
        <ol className="space-y-3.5">
          {OFFER_STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3.5">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white tabular-nums shadow-xs"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span className="text-[15px] font-medium leading-snug text-slate-800">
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
          <span>Continue</span>
          <ArrowRight
            className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
