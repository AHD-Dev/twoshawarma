import { useEffect, useRef, useState } from 'react';

// If the preloader event never arrives, reveal anyway within 700ms — no more multi-second blanks
const SAFETY_MS = 700;

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }

    let observer = null;
    let started = false;
    let safety = null;

    const observe = () => {
      if (started) return;
      started = true;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        },
        // lower threshold + smaller margin = fires the moment a section peeks in
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      observer.observe(node);
    };

    if (document.documentElement.classList.contains('is-loaded')) {
      observe();
    } else {
      window.addEventListener('app:loaded', observe, { once: true });
      safety = setTimeout(observe, SAFETY_MS);
    }

    return () => {
      window.removeEventListener('app:loaded', observe);
      if (safety) clearTimeout(safety);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'reveal--in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}