export default function TermsOfService() {
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 py-8 lg:py-12 space-y-6 enter-surface">
      <header className="border-b border-[var(--border)] pb-6">
        <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-1">
          Legal notice
        </p>
        <h1 className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold text-[var(--ink)]">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm italic text-[var(--ink-muted)]">
          Last updated: December 17, 2026
        </p>
      </header>

      <div className="space-y-6 text-sm sm:text-base text-[var(--ink)] leading-relaxed">
        <p className="text-[var(--ink-muted)]">
          By accessing MealSearch, you agree to use this application solely as a non-commercial
          culinary lookup and personal recipe bookmarking utility.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
            1. Recipe & Allergen Disclaimer
          </h2>
          <p className="text-[var(--ink-muted)]">
            Recipe ingredients, measurements, and preparation instructions come from crowd-sourced
            TheMealDB entries. Always verify dietary restrictions, food allergies, and safe internal
            cooking temperatures independently before preparing food.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
            2. Availability & Warranty
          </h2>
          <p className="text-[var(--ink-muted)]">
            The service is provided &ldquo;as is&rdquo; without warranties regarding uninterrupted
            upstream API availability or completeness of external recipe records.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">3. Contact</h2>
          <div className="border-t border-[var(--border)] pt-4 text-sm text-[var(--ink-muted)]">
            <p>
              Maintainer: <strong className="text-[var(--ink)]">Harold Dongmo</strong>
            </p>
            <p className="mt-1">Email: legal@mealsearch.demo</p>
          </div>
        </section>
      </div>
    </article>
  );
}
