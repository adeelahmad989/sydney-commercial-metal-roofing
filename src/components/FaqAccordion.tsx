import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Restrained accordion. Renders open-editorial (all expanded) when
 * `variant="editorial"`, otherwise an accessible disclosure accordion.
 */
export function FaqAccordion({ items, variant = 'accordion' }: { items: FaqItem[]; variant?: 'accordion' | 'editorial' }) {
  const [open, setOpen] = useState<number | null>(0);

  if (variant === 'editorial') {
    return (
      <div className="divide-y divide-brand-border border-y border-brand-border">
        {items.map((item) => (
          <div key={item.question} className="py-7">
            <h3 className="h3-fluid font-bold text-brand-black max-w-2xl">{item.question}</h3>
            <p className="mt-4 body-fluid text-brand-grey max-w-3xl">{item.answer}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="divide-y divide-brand-border border-y border-brand-border">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-[17px] font-bold text-brand-black hover:text-brand-orange transition-colors sm:text-[19px]"
              >
                {item.question}
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </h3>
            {isOpen && (
              <p className="pb-7 body-fluid text-brand-grey max-w-3xl">{item.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
