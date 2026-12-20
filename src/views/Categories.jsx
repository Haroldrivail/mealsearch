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
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-8">
      <header className="pb-6 border-b border-[var(--border)]">
        <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-1">
          Course directory
        </p>
        <h1 className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold text-[var(--ink)]">
          Recipe Categories
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
          Curated collections organized by course, main protein, and cooking style.
        </p>
      </header>

      {error && (
        <div
          role="alert"
          className="border-l-2 border-[var(--danger)] bg-[var(--danger-soft)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
        >
          {error}
        </div>
      )}

      {isLoading ? (
        <LoadingIndicator label="Loading recipe categories…" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 enter-surface">
          {categories.map((category, index) => (
            <article key={category.idCategory} className="editorial-card group flex flex-col">
              <div className="aspect-[16/10] w-full rounded-[2px] bg-[var(--surface-subtle)] flex items-center justify-center p-4 overflow-hidden">
                {category.strCategoryThumb ? (
                  <img
                    src={category.strCategoryThumb}
                    alt={category.strCategory}
                    loading={index < 3 ? undefined : 'lazy'}
                    fetchPriority={index < 2 ? 'high' : undefined}
                    className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <UtensilsCrossed className="w-10 h-10 text-[var(--ink-muted)]" aria-hidden="true" />
                )}
              </div>

              <div className="pt-3.5 flex flex-col gap-1.5 min-w-0">
                <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                  <Link
                    to={`/category/${encodeURIComponent(category.strCategory)}`}
                    className="card-link transition-colors group-hover:text-[var(--accent-text)]"
                  >
                    {category.strCategory}
                  </Link>
                </h2>
                <p className="text-sm text-[var(--ink-muted)] line-clamp-3 [overflow-wrap:anywhere]">
                  {category.strCategoryDescription}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
