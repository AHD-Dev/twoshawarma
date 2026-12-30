import { Reveal } from '../ui/Reveal';

/* ⚠️ UPDATE THESE with your exact shop address / plus code.
   The more specific the query, the more accurate the pin. */
const SHOP_QUERY = encodeURIComponent('Two Shawarma, Batticaloa, Sri Lanka');
const MAP_EMBED = `https://www.google.com/maps?q=${SHOP_QUERY}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${SHOP_QUERY}`;

export function MapSection() {
  return (
    <section id="find-us" className="w-full border-y border-outline bg-background py-section lg:py-24">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <Reveal className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
            FIND THE SPIT
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase tracking-tight">
            RIGHT IN BATTICALOA
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-gutter-lg">
          <Reveal className="h-full">
            <div className="h-full bg-surface border border-outline rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-lg">
                <div>
                  <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
                    Address
                  </span>
                  <p className="font-body text-body-md text-on-background mt-1">
                    Main Street, Batticaloa<br />
                    Eastern Province, Sri Lanka
                  </p>
                </div>
                <div>
                  <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
                    Landmark
                  </span>
                  <p className="font-body text-body-md text-on-background mt-1">
                    Close to the lagoon bridge — follow the smoke.
                  </p>
                </div>
                <div>
                  <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
                    Service
                  </span>
                  <p className="font-body text-body-md text-on-background mt-1">
                    Walk-in · Takeaway · Delivery across Batticaloa town
                  </p>
                </div>
              </div>

              <a
                href={MAP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-gutter-sm border border-outline px-gutter-md py-gutter-sm font-mono text-mono-sm uppercase tracking-widest text-on-surface transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                Get directions
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="map-frame relative min-h-[320px] lg:min-h-[480px] border border-outline rounded-sm overflow-hidden">
              <iframe
                title="Two Shawarma — Batticaloa map"
                src={MAP_EMBED}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="map-glass absolute inset-0 h-full w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}