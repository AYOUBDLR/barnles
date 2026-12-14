/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OfferCard } from './components/OfferCard';
import { FaqCard } from './components/FaqCard';

export default function App() {
  return (
    <div className="bg-paw-pattern min-h-screen text-slate-900">
      <main className="mx-auto flex w-full max-w-[448px] flex-col items-center gap-6 px-4 py-10 sm:py-14">
        <OfferCard />
        <FaqCard />
      </main>
    </div>
  );
}
