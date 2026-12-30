import { CRAFT_PILLARS } from '../../data/shopData';
import { Reveal } from '../ui/Reveal';

export function CraftHeritage() {
  return (
    <section id="story" className="w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section lg:py-24">
      <Reveal className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
          CRAFT & HERITAGE
        </span>
        <h2 className="font-display text-display-md-mobile md:text-display-md text-on-background uppercase tracking-tight">
          BUILT ON EVENING DISCIPLINE
        </h2>
      </Reveal>

      <Reveal delay={120}>
        <div className="grid grid-cols-1 md:grid-cols-3 border border-outline bg-surface divide-y md:divide-y-0 md:divide-x divide-outline">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.num} className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-display text-display-md-mobile md:text-display-md text-primary tabular-nums">
                {pillar.num}
              </span>
              <h3 className="font-headline text-headline-md text-on-surface uppercase">
                {pillar.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">{pillar.body}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}