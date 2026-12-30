import { MENU_ITEMS, SHOP_CONFIG } from '../../data/shopData';
import { SmartImage } from '../ui/SmartImage';
import { Reveal } from '../ui/Reveal';

export function SignatureSpotlight() {
  const mutton = MENU_ITEMS[0];
  const chicken = MENU_ITEMS[1];
  const chai = MENU_ITEMS[4];

  return (
    <section id="combos" className="w-full border-y border-outline bg-surface py-section lg:py-24">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <Reveal className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
            CHEF'S SELECTION
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase tracking-tight">
            SIGNATURE SPOTLIGHT & PAIRINGS
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <Reveal delay={100} className="lg:col-span-7">
            <article className="h-full bg-background border border-outline rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:border-primary">
              <div className="shot">
                <SmartImage
                  src={mutton.image}
                  alt="Slow-roasted spiced mutton shawarma platter on dark slate"
                  label="MUTTON SHAWARMA"
                  className="w-full h-72 object-cover"
                />
              </div>
              <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md flex-1 justify-between">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
                    CHEF&apos;S SIGNATURE
                  </span>
                  <span className="font-mono text-mono-lg text-primary tabular-nums">
                    Rs. {mutton.price}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-lg text-on-background uppercase">
                    {mutton.name}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                    Our flagship evening wrap—tender slow-roasted spiced mutton carved straight from the spit, layered with house garlic toum and warm toasted flatbread.
                  </p>
                </div>
                <div className="pt-gutter-sm">
                  <a
                    href={`tel:${SHOP_CONFIG.phones[0].raw}`}
                    className="inline-flex items-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover px-gutter-lg py-2.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change"
                  >
                    Order Mutton Shawarma
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={220} className="lg:col-span-5">
            <article className="h-full bg-background border border-outline rounded-sm p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-colors duration-300 hover:border-primary">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
                  THE CLASSIC EVENING PAIRING
                </span>
                <h3 className="font-headline text-headline-lg text-on-background uppercase">
                  Chicken Shawarma + Hot Spiced Chai
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Char-grilled marinated chicken wrap paired with a steaming cup of brewed evening milk tea.
                </p>
              </div>

              <div className="flex flex-col divide-y divide-outline border-y border-outline">
                {[chicken, chai].map((item) => (
                  <div key={item.id} className="py-gutter-md flex items-center justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-md">
                      <div className="shot rounded-sm shrink-0">
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          label={item.id}
                          className="w-14 h-14 object-cover rounded-sm shrink-0"
                        />
                      </div>
                      <span className="font-title text-title-lg text-on-background">{item.name}</span>
                    </div>
                    <span className="font-mono text-mono-lg text-primary tabular-nums shrink-0">
                      Rs. {item.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                <span className="font-mono text-mono-md text-on-surface-variant uppercase">
                  Pairing Total
                </span>
                <span className="font-mono text-headline-md text-primary tabular-nums">
                  Rs. {chicken.price + chai.price}
                </span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}