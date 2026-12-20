import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import DetailedSkeletonLoader from '../components/DetailedSkeletonLoader';
import FullIngredientCard from '../components/FullIngredientCard';
import MealCard from '../components/MealCard';
import Pagination from '../components/Pagination';
import SkeletonLoader from '../components/SkeletonLoader';
import { fetchMealsByIngredient } from '../utils/api';

const PAGE_SIZE = 12;

export default function MealsByIngredient() {
  const { ingredient } = useParams();
  const decodedIngredient = decodeURIComponent(ingredient || '');
  const [ingredientDetails, setIngredientDetails] = useState(null);
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    fetchMealsByIngredient(decodedIngredient, { signal: controller.signal })
      .then((result) => {
        setIngredientDetails(result.ingredientDetails);
        setMeals(result.meals);
        setPage(1);
        setError(null);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Unable to load ingredient recipes.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [decodedIngredient]);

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

  const headingName = ingredientDetails?.strIngredient || decodedIngredient;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-7">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-1">
            By ingredient
          </p>
          <h1 className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">
            {headingName}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="ingredient-sort" className="text-sm font-medium text-[var(--ink-muted)]">
            Sort
          </label>
          <select
            id="ingredient-sort"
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
          <DetailedSkeletonLoader type="ingredient" />
          <SkeletonLoader type="grid" count={6} />
        </div>
      ) : (
        <>
          {ingredientDetails && <FullIngredientCard ingredient={ingredientDetails} />}

          <p className="text-sm italic tabular-nums text-[var(--ink-muted)]">
            {new Intl.NumberFormat('en-US').format(sortedMeals.length)}{' '}
            {sortedMeals.length === 1 ? 'recipe' : 'recipes'} featuring {headingName}
          </p>

          {paginatedMeals.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 enter-surface">
                {paginatedMeals.map((meal, index) => (
                  <MealCard
                    key={meal.idMeal}
                    meal={meal}
                    highlightText={headingName}
                    priority={safePage === 1 && index < 2}
                  />
                ))}
              </div>
              <Pagination
                page={safePage}
                totalPages={totalPages}
                onPageChange={setPage}
                ariaLabel="Ingredient recipes pagination"
              />
            </>
          ) : (
            <p className="text-sm text-[var(--ink-muted)]">
              No recipes found with {headingName}.
            </p>
          )}
        </>
      )}
    </div>
  );
}
