/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OfferCard } from './components/OfferCard';
import { FaqCard } from './components/FaqCard';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF9F4] text-stone-900">
      {/* Subtle Top Forest Accent Strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-brand-700 via-brand-500 to-gold-500" />

      {/* Clean Minimal Editorial Header */}
      <header className="border-b border-stone-200/80 bg-white/80 backdrop-blur-xs">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <span className="font-serif text-lg font-bold tracking-tight text-brand-500 whitespace-nowrap">
            Barnes &amp; Noble
          </span>
          <span className="text-xs font-medium text-stone-500 whitespace-nowrap">
            Holiday Reward <span aria-hidden="true">·</span> Instant Email Delivery
          </span>
        </div>
      </header>

      {/* Responsive Landing Content */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Primary Conversion Column */}
          <div className="mx-auto w-full max-w-[448px] lg:col-span-6 lg:max-w-none">
            <OfferCard />
          </div>

          {/* Editorial Context & Common Questions Column */}
          <div className="mx-auto flex w-full max-w-[448px] flex-col gap-6 lg:col-span-6 lg:max-w-none lg:pt-2">
            <div className="space-y-4 px-1">
              <p className="text-sm font-semibold text-brand-500">
                Seasonal Reader Reward
              </p>
              <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-stone-900 text-balance sm:text-4xl">
                Curated stories and holiday gifts, on us.
              </h2>
              <p className="text-[15px] leading-relaxed text-stone-600">
                Follow the four quick steps to unlock your $750 Barnes &amp; Noble
                Holiday Reward. Valid toward hardcover bestsellers, Nook eReaders,
                vinyl, and gifts online or in stores nationwide.
              </p>

              {/* Clean Unboxed Highlights */}
              <div className="grid grid-cols-3 gap-4 border-y border-stone-200/80 py-4 pt-5">
                <div>
                  <p className="font-serif text-2xl font-bold text-brand-500 tabular-nums">
                    $750
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">Reward value</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-stone-900 tabular-nums">
                    3–5
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">Partner deals</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-stone-900">
                    Email
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">Fast delivery</p>
                </div>
              </div>
            </div>

            <FaqCard />
          </div>
        </div>
      </main>
    </div>
  );
}
