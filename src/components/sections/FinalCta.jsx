import { SHOP_CONFIG } from '../../data/shopData';
import { PhoneIcon } from '../ui/Icons';
import { Reveal } from '../ui/Reveal';

export function FinalCta() {
  return (
    <section className="w-full border-t border-outline bg-surface py-section lg:py-24">
      <Reveal className="max-w-4xl mx-auto px-gutter-md md:px-page-margin text-center flex flex-col items-center gap-gutter-lg">
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase tracking-tight">
          HUNGRY TONIGHT? ORDER BEFORE 10:00 PM
        </h2>
        <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
          Fresh off the grill with fast Batticaloa delivery
        </p>
        <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
          {SHOP_CONFIG.phones.map((phone) => (
            <a
              key={phone.raw}
              href={`tel:${phone.raw}`}
              className={
                phone.primary
                  ? 'inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover px-gutter-xl py-4 rounded-sm font-mono text-mono-lg tabular-nums transition-colors duration-state-change'
                  : 'inline-flex items-center justify-center gap-gutter-sm bg-background text-on-background border border-outline-strong hover:border-primary hover:text-primary px-gutter-xl py-4 rounded-sm font-mono text-mono-lg tabular-nums transition-colors duration-state-change'
              }
            >
              <PhoneIcon className="w-5 h-5" />
              <span>{phone.formatted}</span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}