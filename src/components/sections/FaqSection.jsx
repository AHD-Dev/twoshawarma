import { useState } from 'react';
import { FAQS } from '../../data/shopData';
import { ChevronDownIcon } from '../ui/Icons';
import { Reveal } from '../ui/Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(() => FAQS.findIndex((f) => f.defaultOpen));

  return (
    <section id="faq" className="w-full max-w-4xl mx-auto px-gutter-md md:px-page-margin py-section lg:py-24">
      <Reveal className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
          FREQUENT QUESTIONS
        </span>
        <h2 className="font-display text-display-md-mobile md:text-display-md text-on-background uppercase tracking-tight">
          GOOD TO KNOW BEFORE YOU CALL
        </h2>
      </Reveal>

      <Reveal delay={120}>
        <div className="flex flex-col divide-y divide-outline border-y border-outline">
          {FAQS.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  id={`faq-trigger-${i}`}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  className="group w-full flex items-center justify-between gap-gutter-md py-gutter-lg text-left cursor-pointer"
                >
                  <span
                    className={`font-title text-title-lg transition-colors duration-300 ${
                      open ? 'text-primary' : 'text-on-background group-hover:text-primary'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 text-primary transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                      open ? 'rotate-180' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDownIcon className="w-5 h-5" />
                  </span>
                </button>

                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-body text-body-md text-on-surface-variant pb-gutter-lg pr-10 max-w-prose">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}