import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, totalPages, onPageChange, ariaLabel = 'Pagination' }) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={ariaLabel}
      className="mt-10 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4"
    >
      <p className="font-display italic text-sm tabular-nums text-[var(--ink-muted)]">
        Page {page} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-[var(--border-control)] bg-[var(--surface)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] disabled:opacity-40 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-[var(--border-control)] bg-[var(--surface)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] disabled:opacity-40 transition-colors cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
