import { useEffect, useState } from 'react';

const MIN_MS = 900;  // minimum visible time
const MAX_MS = 2800; // hard cap so it can never hang

export function Preloader() {
  const [phase, setPhase] = useState('hold'); // hold → exit → gone

  useEffect(() => {
    const start = performance.now();
    const timer = setInterval(() => {
      const elapsed = performance.now() - start;
      const ready = document.readyState === 'complete';
      if ((ready && elapsed >= MIN_MS) || elapsed >= MAX_MS) {
        clearInterval(timer);
        setPhase('exit');
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (phase !== 'exit') return;
    // unlock Reveal animations exactly as the loader fades
    document.documentElement.classList.add('is-loaded');
    window.dispatchEvent(new Event('app:loaded'));
    const t = setTimeout(() => setPhase('gone'), 650);
    return () => clearTimeout(t);
  }, [phase]);

  // lock scroll while loader is visible
  useEffect(() => {
    document.body.style.overflow = phase === 'gone' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      role="status"
      aria-label="Loading Two Shawarma"
      className={`preloader fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-5 bg-background ${
        phase === 'exit' ? 'preloader--exit' : ''
      }`}
    >
      <div
        className="h-14 w-14 rounded-full border-2 border-outline border-t-primary animate-spin"
        aria-hidden="true"
      />
      <span className="font-display text-2xl md:text-3xl uppercase tracking-tight text-on-surface">
        Two Shawarma
      </span>
      <div className="relative h-px w-28 overflow-hidden bg-outline" aria-hidden="true">
        <span className="preloader__beam bg-primary" />
      </div>
      <span className="font-mono text-mono-sm uppercase tracking-widest text-on-surface-variant">
        Firing up the spit…
      </span>
    </div>
  );
}