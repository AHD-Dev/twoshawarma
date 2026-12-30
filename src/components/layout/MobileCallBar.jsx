import { SHOP_CONFIG } from '../../data/shopData';
import { PhoneIcon } from '../ui/Icons';

export function MobileCallBar() {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 border-t border-outline bg-background/95 backdrop-blur-sm px-gutter-md py-3 flex items-center gap-gutter-sm">
      <a
        href={`tel:${SHOP_CONFIG.phones[0].raw}`}
        className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary py-3 rounded-sm font-label text-label-lg uppercase tracking-wider"
      >
        <PhoneIcon className="w-4 h-4" />
        <span>Call {SHOP_CONFIG.phones[0].formatted}</span>
      </a>
      <a
        href="#menu"
        className="inline-flex items-center justify-center px-gutter-md py-3 border border-outline-strong bg-surface text-on-background rounded-sm font-label text-label-lg uppercase"
      >
        Menu
      </a>
    </div>
  );
}