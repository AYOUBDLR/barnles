/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OfferCard, OFFER_CONFIG } from './components/OfferCard';
import { FaqCard } from './components/FaqCard';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <main className="mx-auto flex w-full max-w-[448px] flex-col items-center gap-6 px-4 py-10 sm:py-14">
        <OfferCard />
        <FaqCard />

        <footer className="w-full px-2 pt-1 pb-4 text-center">
          <p className="text-xs leading-relaxed text-stone-500">
            {OFFER_CONFIG.sponsoredByNote}
          </p>
        </footer>
      </main>
    </div>
  );
}
