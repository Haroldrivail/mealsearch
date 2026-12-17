export default function PrivacyPolicy() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 enter-surface">
      <header className="border-b border-[var(--border)] pb-5">
        <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
          Legal Notice
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)] font-mono">
          Last updated: December 17, 2026
        </p>
      </header>

      <div className="space-y-6 text-sm sm:text-base text-[var(--ink)] leading-relaxed">
        <p className="text-[var(--ink-muted)]">
          MealSearch runs entirely in your browser as a front-end culinary reference application. We
          do not transmit personal profiles or saved favorites to proprietary backend servers.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[var(--ink)]">
            1. Local Browser Storage
          </h2>
          <p className="text-[var(--ink-muted)]">
            Your theme preference, optional local chef profile name, and saved favorite recipes are
            stored exclusively in your browser&apos;s <code>localStorage</code>. Clearing browser
            site data removes this information immediately.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[var(--ink)]">
            2. Third-Party Recipe Requests
          </h2>
          <p className="text-[var(--ink-muted)]">
            Recipe searches, categories, cuisines, and ingredient references are fetched directly from
            TheMealDB public API. Standard HTTP request metadata (such as IP address and user agent)
            may be processed by TheMealDB and linked YouTube video embeds according to their own
            privacy terms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[var(--ink)]">3. Contact</h2>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--ink-muted)]">
            <p>
              Maintainer: <strong className="text-[var(--ink)]">Harold Dongmo</strong>
            </p>
            <p className="mt-1 font-mono">Email: support@mealsearch.demo</p>
          </div>
        </section>
      </div>
    </article>
  );
}
