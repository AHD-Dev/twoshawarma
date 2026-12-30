import { SHOP_CONFIG } from '../../data/shopData';
import { StatusPill } from '../ui/StatusPill';

export function TopBar() {
  return (
    <div className="w-full border-b border-outline bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-2 flex items-center justify-between gap-gutter-md">
        <StatusPill />
        <span className="hidden md:inline-flex font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
          {SHOP_CONFIG.hoursText} • Friday Closed • {SHOP_CONFIG.city}
        </span>
      </div>
    </div>
  );
}