import { SHOP_CONFIG } from '../../data/shopData';

export function TickerBand() {
  return (
    <div
      className="w-full border-y border-outline bg-surface overflow-hidden py-3"
      aria-label="Service announcements"
    >
      <div className="ticker-track items-center gap-gutter-xl whitespace-nowrap">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="flex items-center gap-gutter-xl" aria-hidden={idx > 0}>
            <span className="font-mono text-mono-sm text-on-surface-variant tracking-widest uppercase">
              {SHOP_CONFIG.tickerText}
            </span>
            <span className="text-primary font-mono text-mono-sm" aria-hidden="true">
              •
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}