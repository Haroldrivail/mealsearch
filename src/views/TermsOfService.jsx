export default function TermsOfService() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 enter-surface">
      <header className="border-b border-[var(--border)] pb-5">
        <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
          Legal Notice
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)] font-mono">
          Last updated: December 17, 2026
        </p>
      </header>

      <div className="space-y-6 text-sm sm:text-base text-[var(--ink)] leading-relaxed">
        <p className="text-[var(--ink-muted)]">
          By accessing MealSearch, you agree to use this application solely as a non-commercial
          culinary lookup and personal recipe bookmarking utility.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[var(--ink)]">
            1. Recipe & Allergen Disclaimer
          </h2>
          <p className="text-[var(--ink-muted)]">
            Recipe ingredients, measurements, and preparation instructions come from crowd-sourced
            TheMealDB entries. Always verify dietary restrictions, food allergies, and safe internal
            cooking temperatures independently before preparing food.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[var(--ink)]">
            2. Availability & Warranty
          </h2>
          <p className="text-[var(--ink-muted)]">
            The service is provided &ldquo;as is&rdquo; without warranties regarding uninterrupted
            upstream API availability or completeness of external recipe records.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[var(--ink)]">3. Contact</h2>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--ink-muted)]">
            <p>
              Maintainer: <strong className="text-[var(--ink)]">Harold Dongmo</strong>
            </p>
            <p className="mt-1 font-mono">Email: legal@mealsearch.demo</p>
          </div>
        </section>
      </div>
    </article>
  );
}
