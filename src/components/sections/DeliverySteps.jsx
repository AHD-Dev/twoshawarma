import { DELIVERY_STEPS } from '../../data/shopData';
import { Reveal } from '../ui/Reveal';

export function DeliverySteps() {
  return (
    <section id="delivery" className="w-full border-y border-outline bg-surface py-section lg:py-24">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <Reveal className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
            DIRECT ORDERING
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase tracking-tight">
            HOW DELIVERY & PICKUP WORK
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {DELIVERY_STEPS.map((item, i) => (
            <Reveal key={item.step} delay={i * 100} className="h-full">
              <div className="h-full bg-background border border-outline p-gutter-lg flex flex-col gap-gutter-md rounded-sm transition-colors duration-300 hover:border-primary">
                <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
                  {item.step}
                </span>
                <h3 className="font-headline text-headline-md text-on-background uppercase">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}