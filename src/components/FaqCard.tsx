import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How long do offers take?',
    answer:
      'Offers vary in time to complete. Depending on the partner offer, some may require a brief sign-up or trial period.',
  },
  {
    question: 'How many offers do I need to complete?',
    answer:
      'You will need to complete between 3 and 5 sponsored partner offers to qualify for your holiday reward.',
  },
  {
    question: 'When will I receive my reward?',
    answer:
      'Once all required offers are verified as complete, your holiday reward will be delivered to you via email.',
  },
];

export function FaqCard() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full rounded-3xl border border-stone-200/90 bg-white p-6 shadow-[0_16px_44px_-20px_rgba(30,77,56,0.12)] sm:p-8"
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-stone-100 pb-4">
        <h2
          id="faq-heading"
          className="font-serif text-xl font-bold tracking-tight text-stone-900"
        >
          Common Questions
        </h2>
        <span className="text-xs font-medium text-stone-400">
          3 answers
        </span>
      </div>

      <div className="divide-y divide-stone-100">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;

          return (
            <div key={item.question}>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-stone-800 transition-colors hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset rounded-lg"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-180 text-brand-500' : 'text-stone-400'
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-4 pr-2 text-sm leading-relaxed text-stone-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
