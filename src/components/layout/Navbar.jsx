import { useState } from 'react';
import { SHOP_CONFIG } from '../../data/shopData';
import { CloseIcon, MenuIcon, PhoneIcon } from '../ui/Icons';
import { StatusPill } from '../ui/StatusPill';

const NAV_LINKS = [
  { href: '#story', label: 'Story' },
  { href: '#combos', label: 'Combos' },
  { href: '#menu', label: 'Menu' },
  { href: '#delivery', label: 'Delivery' },
  { href: '#find-us', label: 'Find Us' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-outline bg-background/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#"
          className="font-display text-headline-md text-on-background tracking-wider uppercase hover:text-primary transition-colors duration-state-change"
        >
          {SHOP_CONFIG.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-on-background transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
          <a
            href={`tel:${SHOP_CONFIG.phones[0].raw}`}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover px-gutter-lg py-2.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change"
          >
            <PhoneIcon className="w-4 h-4" />
            <span>Call to Order</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center p-2 border border-outline bg-surface text-on-background rounded-sm hover:border-primary"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-outline bg-surface px-gutter-md py-gutter-lg flex flex-col gap-gutter-md">
          <StatusPill className="self-start sm:hidden" />
          <nav className="flex flex-col gap-gutter-sm" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 font-label text-label-lg text-on-surface hover:text-primary border-b border-outline/60"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}