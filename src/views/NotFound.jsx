import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center enter-surface">
      <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-2">
        Error 404
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[var(--ink-muted)]">
        The recipe or directory page you requested does not exist or has moved.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
        >
          Back to recipes
        </Link>
        <Link
          to="/sitemap"
          className="px-5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors"
        >
          Open sitemap
        </Link>
      </div>
    </div>
  );
}
