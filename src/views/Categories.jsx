import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';
import LoadingIndicator from '../components/LoadingIndicator';
import { fetchCategories } from '../utils/api';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchCategories({ signal: controller.signal })
      .then((result) => {
        setCategories(result.categories);
        setError(null);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Unable to load categories.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <div>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
            Browse Directory
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
            Recipe Categories
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
            Explore curated collections organized by course, protein, or preparation style.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-[var(--danger)]/40 bg-[var(--danger-soft)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
          >
            {error}
          </div>
        )}

        {isLoading ? (
          <LoadingIndicator label="Loading recipe categories…" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 enter-surface">
            {categories.map((category, index) => (
              <article
                key={category.idCategory}
                className="card-interactive flex flex-col overflow-hidden"
              >
                <div className="aspect-[16/10] w-full bg-[var(--surface-subtle)] border-b border-[var(--border)] flex items-center justify-center p-4 overflow-hidden">
                  {category.strCategoryThumb ? (
                    <img
                      src={category.strCategoryThumb}
                      alt={category.strCategory}
                      loading={index < 3 ? undefined : 'lazy'}
                      fetchPriority={index < 2 ? 'high' : undefined}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <UtensilsCrossed className="w-10 h-10 text-[var(--ink-muted)]" aria-hidden="true" />
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1 gap-2">
                  <h2 className="font-display text-xl font-bold text-[var(--ink)]">
                    <Link
                      to={`/category/${encodeURIComponent(category.strCategory)}`}
                      className="card-link hover:text-[var(--accent)]"
                    >
                      {category.strCategory}
                    </Link>
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] line-clamp-3 [overflow-wrap:anywhere]">
                    {category.strCategoryDescription}
                  </p>
                  <span className="mt-auto pt-2 text-xs font-semibold text-[var(--accent)]">
                    Explore {category.strCategory} &rarr;
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
