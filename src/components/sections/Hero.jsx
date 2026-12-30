import { SHOP_CONFIG } from '../../data/shopData';
import { PhoneIcon } from '../ui/Icons';
import { SmartImage } from '../ui/SmartImage';

export function Hero() {
  return (
    <section className="w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl lg:py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background uppercase tracking-tight">
            FIRE-ROASTED.
            <br />
            BATTICALOA'S FINEST.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            For more than four years, TwoShwarma has been Batticaloa&apos;s trusted evening ritual—slow-spit marinated meats, toasted flatbread, house garlic toum, and hot spiced chai served nightly from 6:00 PM.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href={`tel:${SHOP_CONFIG.phones[0].raw}`}
              className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change"
            >
              <PhoneIcon className="w-4 h-4" />
              <span>Order Now</span>
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-gutter-sm bg-background text-on-background border border-outline-strong hover:border-primary hover:text-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change"
            >
              <span>Explore Menu</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative bg-surface border border-outline p-gutter-sm rounded-sm">
            <SmartImage
              src="/images/hero-shawarma.jpg"
              alt="Freshly sliced spiced shawarma on a dark slate board under warm ember lighting"
              eager
              label="FIRE-ROASTED SHAWARMA"
              className="w-full aspect-[3/4] object-cover rounded-none"
            />
            <div className="absolute bottom-gutter-lg left-0 lg:-left-gutter-lg z-10">
              <span
                role="status"
                className="inline-flex items-center justify-center bg-surface text-primary border border-primary px-gutter-md py-gutter-sm rounded-sm"
              >
                <span className="font-label text-label-sm uppercase tracking-widest">
                  {SHOP_CONFIG.yearsRunning}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}