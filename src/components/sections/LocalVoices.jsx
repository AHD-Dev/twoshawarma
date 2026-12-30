import { REVIEWS } from '../../data/shopData';
import { Reveal } from '../ui/Reveal';

export function LocalVoices() {
  return (
    <section className="w-full border-y border-outline bg-surface py-section lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <Reveal className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
            LOCAL REGULARS
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase tracking-tight">
            VOICES FROM BATTICALOA
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            {REVIEWS.length} honest reviews from our evening regulars. The strip auto-slides —
            hover or focus to pause and read.
          </p>
        </Reveal>
      </div>

      <Reveal delay={120}>
        <div className="voices-mask relative">
          <div className="voices-track">
            {[...REVIEWS, ...REVIEWS].map((review, i) => (
              <blockquote
                key={`${review.author}-${i}`}
                aria-hidden={i >= REVIEWS.length || undefined}
                className="card-lift w-[86vw] sm:w-[420px] shrink-0 mr-gutter-lg bg-background border border-outline p-gutter-lg flex flex-col justify-between gap-gutter-lg rounded-sm hover:border-primary"
              >
                <p className="font-body text-body-md text-on-background">{review.quote}</p>
                <footer className="border-t border-outline pt-gutter-md flex items-center justify-between">
                  <span className="font-label text-label-lg text-on-background">{review.author}</span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">{review.area}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}