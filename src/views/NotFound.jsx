import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-5 py-20 text-center enter-surface">
      <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-2">
        Error 404
      </p>
      <h1 className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold text-[var(--ink)]">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[var(--ink-muted)]">
        The recipe or directory page you requested does not exist or has moved.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
        >
          Back to recipes
        </Link>
        <Link
          to="/sitemap"
          className="px-5 py-2.5 rounded-[2px] border border-[var(--border-control)] bg-transparent text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors"
        >
          Open sitemap
        </Link>
      </div>
    </div>
  );
}
