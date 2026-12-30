import { SHOP_CONFIG } from '../../data/shopData';

export function Footer() {
  return (
    <footer className="w-full border-t border-outline bg-surface pb-20 sm:pb-0">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-outline">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-display text-headline-md text-on-surface uppercase tracking-wider">
              {SHOP_CONFIG.name}
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              Evening charcoal shawarma, burgers, toasted sandwiches, and spiced chai in Batticaloa, Sri Lanka.
            </p>
            <div>
              <span className="inline-flex items-center bg-background border border-primary text-primary px-gutter-sm py-1 rounded-sm">
                <span className="font-mono text-mono-sm uppercase">4+ YEARS ESTABLISHED</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
              NAVIGATION
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              {[
                ['#story', 'Story'],
                ['#combos', 'Combos'],
                ['#menu', 'Menu'],
                ['#delivery', 'Delivery'],
                ['#find-us', 'Find Us'],
                ['#faq', 'FAQ'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="font-body text-body-md text-on-surface hover:text-primary transition-colors duration-state-change"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
              HOURS
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-body-md text-on-surface">Mon–Thu, Sat–Sun</span>
              <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                {SHOP_CONFIG.hoursText}
              </span>
              <span className="font-mono text-mono-sm text-primary uppercase pt-gutter-xs">
                Friday: Closed
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
              BATTICALOA HOTLINES
            </span>
            <div className="flex flex-col gap-gutter-xs">
              {SHOP_CONFIG.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={`tel:${phone.raw}`}
                  className="font-mono text-mono-md text-primary hover:underline tabular-nums"
                >
                  {phone.formatted}
                </a>
              ))}
              <span className="font-body text-body-sm text-on-surface-variant pt-gutter-xs">
                Delivery available across Batticaloa
              </span>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-on-surface-variant">
            © 2026 TwoShwarma Batticaloa. All rights reserved.
          </span>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            Fictional demo brand • Not a real shop • MIT Open Source — adapt freely
          </span>
        </div>
      </div>
    </footer>
  );
}