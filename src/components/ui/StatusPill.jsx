import { useShopStatus } from '../../hooks/useShopStatus';

export function StatusPill({ className = '' }) {
  const status = useShopStatus();

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-gutter-sm bg-surface border border-outline px-gutter-md py-1.5 rounded-full text-on-surface ${className}`}
    >
      <span
        className={`w-2 h-2 rounded-full shrink-0 ${
          status.isOpen ? 'bg-primary animate-pulse' : status.isFriday ? 'bg-error' : 'bg-primary'
        }`}
        aria-hidden="true"
      />
      <span className="font-mono text-mono-sm tabular-nums">{status.text}</span>
    </span>
  );
}