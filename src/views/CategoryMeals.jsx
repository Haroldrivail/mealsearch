import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import DetailedSkeletonLoader from '../components/DetailedSkeletonLoader';
import MealCard from '../components/MealCard';
import Pagination from '../components/Pagination';
import SkeletonLoader from '../components/SkeletonLoader';
import { fetchMealsByCategory } from '../utils/api';

const PAGE_SIZE = 12;

export default function CategoryMeals() {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category || '');
  const [meals, setMeals] = useState([]);
  const [categoryDetails, setCategoryDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    fetchMealsByCategory(decodedCategory, { signal: controller.signal })
      .then((result) => {
        setCategoryDetails(result.categoryDetails);
        setMeals(result.meals);
        setPage(1);
        setError(null);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Unable to load category meals.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [decodedCategory]);

  const sortedMeals = useMemo(() => {
    if (sortBy === 'name-asc') {
      return [...meals].sort((a, b) => a.strMeal.localeCompare(b.strMeal));
    }
    if (sortBy === 'name-desc') {
      return [...meals].sort((a, b) => b.strMeal.localeCompare(a.strMeal));
    }
    return meals;
  }, [meals, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sortedMeals.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedMeals = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return sortedMeals.slice(start, start + PAGE_SIZE);
  }, [sortedMeals, safePage]);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-7">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-1">
            Category index
          </p>
          <h1 className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">
            {decodedCategory}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="category-sort" className="text-sm font-medium text-[var(--ink-muted)]">
            Sort
          </label>
          <select
            id="category-sort"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className="min-h-[2.5rem] px-3 py-1.5 rounded-[2px] border border-[var(--border-control)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] cursor-pointer"
          >
            <option value="default">Default order</option>
            <option value="name-asc">Name (A–Z)</option>
            <option value="name-desc">Name (Z–A)</option>
          </select>
        </div>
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
        <div className="space-y-6">
          <DetailedSkeletonLoader type="category" />
          <SkeletonLoader type="grid" count={6} />
        </div>
      ) : (
        <>
          {categoryDetails && (
            <section
              aria-label={`About ${categoryDetails.strCategory}`}
              className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              {categoryDetails.strCategoryThumb && (
                <img
                  src={categoryDetails.strCategoryThumb}
                  alt={categoryDetails.strCategory}
                  className="w-28 aspect-[4/3] object-contain rounded-[2px] bg-[var(--surface-subtle)] p-2 shrink-0"
                />
              )}
              <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-[65ch]">
                {categoryDetails.strCategoryDescription}
              </p>
            </section>
          )}

          <p className="text-sm italic tabular-nums text-[var(--ink-muted)]">
            {new Intl.NumberFormat('en-US').format(sortedMeals.length)}{' '}
            {sortedMeals.length === 1 ? 'recipe' : 'recipes'} in {decodedCategory}
          </p>

          {paginatedMeals.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 enter-surface">
                {paginatedMeals.map((meal, index) => (
                  <MealCard key={meal.idMeal} meal={meal} priority={safePage === 1 && index < 2} />
                ))}
              </div>

              <Pagination
                page={safePage}
                totalPages={totalPages}
                onPageChange={setPage}
                ariaLabel="Category pagination"
              />
            </>
          ) : (
            <p className="text-sm text-[var(--ink-muted)]">No meals found in this category.</p>
          )}
        </>
      )}
    </div>
  );
}
