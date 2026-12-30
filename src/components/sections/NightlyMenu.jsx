import { useState } from 'react';
import { MENU_ITEMS } from '../../data/shopData';
import { SmartImage } from '../ui/SmartImage';
import { Reveal } from '../ui/Reveal';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'wraps', label: 'Wraps' },
  { id: 'burgers', label: 'Burgers & Sandwiches' },
  { id: 'chai', label: 'Chai' },
];

export function NightlyMenu() {
  const [activeTab, setActiveTab] = useState('all');
  const visibleItems =
    activeTab === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="menu" className="w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section lg:py-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
            01 — 05 NIGHTLY MENU
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-background uppercase tracking-tight">
            COMPLETE NIGHTLY MENU
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter menu categories">
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors duration-state-change ${
                  selected
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface text-on-surface-variant border border-outline hover:border-primary hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={120}>
        {/* key re-triggers the fade whenever the tab changes */}
        <ul key={activeTab} className="menu-fade divide-y divide-outline border-y border-outline">
          {visibleItems.map((item) => (
            <li
              key={item.id}
              className="py-gutter-lg flex items-center justify-between gap-gutter-md hover:bg-surface px-gutter-sm transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-md md:gap-gutter-lg">
                <span className="font-mono text-mono-md text-primary tabular-nums shrink-0">
                  {item.id}
                </span>
                <div className="shot rounded-sm shrink-0">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    label={item.id}
                    className="w-14 h-14 object-cover rounded-sm shrink-0"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-lg text-on-background">{item.name}</span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </span>
                </div>
              </div>
              <span className="font-mono text-mono-lg text-primary tabular-nums shrink-0">
                Rs. {item.price}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}