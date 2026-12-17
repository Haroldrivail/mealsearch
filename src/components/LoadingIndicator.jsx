import { Loader2 } from 'lucide-react';

export default function LoadingIndicator({ label = 'Loading culinary catalog…' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-14 gap-3 text-[var(--ink-muted)]"
    >
      <Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" aria-hidden="true" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
