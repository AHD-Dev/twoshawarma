import { useEffect, useRef, useState } from 'react';

export function SmartImage({ src, alt, className = '', eager = false, label = 'TWOSHWARMA' }) {
  const imgRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // cached images sometimes never fire onLoad — check manually
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) setLoaded(true);
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-surface-variant border border-outline flex items-center justify-center text-center p-4 ${className}`}
      >
        <span className="font-mono text-mono-sm text-primary uppercase tracking-widest">
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`smart-img ${loaded ? 'smart-img--loaded' : ''} ${className}`}
    />
  );
}