import { useEffect, useState } from 'react';

export function ScrollTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={[
        // bottom-24 on mobile keeps it above the MobileCallBar
        'fixed z-40 right-4 bottom-24 md:right-8 md:bottom-8',
        'h-11 w-11 rounded-sm border border-outline bg-surface text-on-surface',
        'flex items-center justify-center shadow-lg shadow-black/20',
        'transition-all duration-300 hover:border-primary hover:text-primary',
        show
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none',
      ].join(' ')}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 13V3M8 3 3.5 7.5M8 3l4.5 4.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
    </button>
  );
}