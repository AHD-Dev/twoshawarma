import { SHOP_CONFIG, WEEKLY_SCHEDULE } from '../../data/shopData';
import { Reveal } from '../ui/Reveal';

/* Text-only coverage list — no map image needed */
const SERVICE_AREAS = [
  'Batticaloa Town',
  'Kallady',
  'Puliyantivu',
  'Chenkalady',
  'Kattankudy',
  'Eravur',
];

export function HoursAndZone() {
  return (
    <section className="w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        {/* LEFT — Weekly Schedule */}
        <Reveal className="lg:col-span-6 h-full">
          <div className="h-full card-lift bg-surface border border-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg rounded-sm transition-colors duration-300 hover:border-primary">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-on-surface uppercase">
                WEEKLY SCHEDULE
              </h2>
              <span className="inline-flex items-center bg-primary/10 text-primary border border-primary/30 px-gutter-md py-1 rounded-sm">
                <span className="font-mono text-mono-sm uppercase">FRIDAY: CLOSED</span>
              </span>
            </div>

            <ul className="divide-y divide-outline border-y border-outline">
              {WEEKLY_SCHEDULE.map((row) => (
                <li key={row.day} className="py-3 flex items-center justify-between gap-gutter-md">
                  <span
                    className={`font-body text-body-md ${
                      row.closed ? 'text-on-surface-variant' : 'text-on-surface'
                    }`}
                  >
                    {row.day}
                  </span>
                  {row.closed ? (
                    <span className="inline-flex items-center bg-primary/10 text-primary border border-primary/30 px-gutter-sm py-0.5 rounded-sm">
                      <span className="font-mono text-mono-sm uppercase">CLOSED</span>
                    </span>
                  ) : (
                    <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                      {row.hours}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* RIGHT — Service coverage (text only, NO image) */}
        <Reveal delay={120} className="lg:col-span-6 h-full">
          <div className="h-full card-lift bg-surface border border-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg rounded-sm transition-colors duration-300 hover:border-primary">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
                SERVICE COVERAGE
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface uppercase">
                BATTICALOA SERVICE ZONE
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {SHOP_CONFIG.deliveryAreas}
              </p>
            </div>

            {/* Optional chips — delete this div if you want pure text */}
            <div className="flex flex-wrap gap-gutter-sm">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="font-mono text-mono-sm uppercase tracking-widest text-on-surface border border-outline px-gutter-md py-1.5 rounded-full transition-colors duration-300 hover:border-primary hover:text-primary"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline pt-gutter-md">
              <span className="font-body text-body-sm text-on-surface-variant">
                {SHOP_CONFIG.corridor}
              </span>
              <a
                href={`tel:${SHOP_CONFIG.phones[1].raw}`}
                className="font-mono text-mono-md text-primary hover:underline tabular-nums"
              >
                {SHOP_CONFIG.phones[1].formatted}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}