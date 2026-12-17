import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Info,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import MealCard from '../components/MealCard';
import Pagination from '../components/Pagination';
import SearchForm from '../components/SearchForm';
import SkeletonLoader from '../components/SkeletonLoader';
import {
  fetchFeaturedMeals,
  fetchMealsByCategory,
  fetchRandomBatch,
  searchMeals,
} from '../utils/api';
import { WORST_CASE_MEALS, WORST_CASE_TOTAL_INDEX_COUNT } from '../utils/worstCaseFixture';

const QUICK_CATEGORIES = [
  'All',
  'Beef',
  'Chicken',
  'Dessert',
  'Pasta',
  'Seafood',
  'Vegetarian',
];

const PAGE_SIZE = 12;

function formatRecipeCount(count) {
  const formatted = new Intl.NumberFormat('en-US').format(count);
  return `${formatted} ${count === 1 ? 'recipe' : 'recipes'}`;
}

export default function Home() {
  const [searchParams] = useSearchParams();
  const useWorstCase = import.meta.env.DEV && searchParams.get('data') === 'worst';

  const [search, setSearch] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modeLabel, setModeLabel] = useState('Featured recipes');
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(() => !useWorstCase);
  const [isFallback, setIsFallback] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const abortRef = useRef(null);

  const startAbortableRequest = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;
    return controller.signal;
  }, []);

  const loadFeatured = useCallback(async () => {
    const signal = startAbortableRequest();
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchFeaturedMeals({ signal });
      setMeals(result.meals);
      setIsFallback(result.isFallback);
      setModeLabel('Featured recipes');
      setPage(1);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setError(err.message || 'Unable to load recipes.');
      }
    } finally {
      if (abortRef.current?.signal === signal) {
        setIsLoading(false);
      }
    }
  }, [startAbortableRequest]);

  useEffect(() => {
    if (useWorstCase) {
      return undefined;
    }
    const signal = startAbortableRequest();
    fetchFeaturedMeals({ signal })
      .then((result) => {
        setMeals(result.meals);
        setIsFallback(result.isFallback);
        setModeLabel('Featured recipes');
        setPage(1);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Unable to load recipes.');
        }
      })
      .finally(() => {
        if (abortRef.current?.signal === signal) {
          setIsLoading(false);
        }
      });

    return () => {
      abortRef.current?.abort();
    };
  }, [useWorstCase, startAbortableRequest]);

  const handleSearchSubmit = useCallback(
    async (rawQuery) => {
      const trimmed = rawQuery.trim();
      setActiveQuery(trimmed);
      setPage(1);

      if (useWorstCase) {
        return;
      }

      if (!trimmed) {
        if (selectedCategory !== 'All') {
          const signal = startAbortableRequest();
          setIsLoading(true);
          setError(null);
          try {
            const result = await fetchMealsByCategory(selectedCategory, { signal });
            setMeals(result.meals);
            setIsFallback(result.isFallback);
            setModeLabel(`${selectedCategory} recipes`);
          } catch (err) {
            if (err?.name !== 'AbortError') {
              setError(err.message || 'Unable to filter category.');
            }
          } finally {
            if (abortRef.current?.signal === signal) {
              setIsLoading(false);
            }
          }
          return;
        }
        await loadFeatured();
        return;
      }

      setSelectedCategory('All');
      const signal = startAbortableRequest();
      setIsLoading(true);
      setError(null);
      try {
        const result = await searchMeals(trimmed, { signal });
        setMeals(result.meals);
        setIsFallback(result.isFallback);
        setModeLabel(`Results for "${trimmed}"`);
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Failed to search recipes.');
        }
      } finally {
        if (abortRef.current?.signal === signal) {
          setIsLoading(false);
        }
      }
    },
    [useWorstCase, selectedCategory, startAbortableRequest, loadFeatured]
  );

  const handleCategorySelect = useCallback(
    async (category) => {
      setSelectedCategory(category);
      setPage(1);
      setSearch('');
      setActiveQuery('');

      if (useWorstCase) {
        return;
      }

      if (category === 'All') {
        await loadFeatured();
        return;
      }

      const signal = startAbortableRequest();
      setIsLoading(true);
      setError(null);
      try {
        const result = await fetchMealsByCategory(category, { signal });
        setMeals(result.meals);
        setIsFallback(result.isFallback);
        setModeLabel(`${category} recipes`);
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Unable to load category recipes.');
        }
      } finally {
        if (abortRef.current?.signal === signal) {
          setIsLoading(false);
        }
      }
    },
    [useWorstCase, startAbortableRequest, loadFeatured]
  );

  const handleShuffle = useCallback(async () => {
    setSearch('');
    setActiveQuery('');
    setSelectedCategory('All');
    setPage(1);

    if (useWorstCase) {
      return;
    }

    const signal = startAbortableRequest();
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchRandomBatch(12, { signal });
      setMeals(result.meals);
      setIsFallback(result.isFallback);
      setModeLabel('Chef shuffle selection');
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setError(err.message || 'Unable to shuffle recipes.');
      }
    } finally {
      if (abortRef.current?.signal === signal) {
        setIsLoading(false);
      }
    }
  }, [useWorstCase, startAbortableRequest]);

  const handleReset = useCallback(() => {
    setSearch('');
    setActiveQuery('');
    setSelectedCategory('All');
    setPage(1);
    if (!useWorstCase) {
      loadFeatured();
    }
  }, [useWorstCase, loadFeatured]);

  const effectiveMeals = useMemo(() => {
    const source = useWorstCase ? WORST_CASE_MEALS : meals;
    if (!useWorstCase) {
      return source;
    }

    const queryLower = activeQuery.trim().toLowerCase();
    return source.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.strCategory === selectedCategory;
      const matchesQuery =
        !queryLower ||
        item.strMeal.toLowerCase().includes(queryLower) ||
        (item.strArea && item.strArea.toLowerCase().includes(queryLower));
      return matchesCategory && matchesQuery;
    });
  }, [useWorstCase, meals, activeQuery, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(effectiveMeals.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedMeals = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return effectiveMeals.slice(start, start + PAGE_SIZE);
  }, [effectiveMeals, safePage]);

  const formattedTotalIndex = useWorstCase
    ? new Intl.NumberFormat('en-US').format(WORST_CASE_TOTAL_INDEX_COUNT)
    : null;

  return (
    <div>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
                Culinary Recipe Catalog
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
                MealSearch
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
                Search global dishes by name, filter by category, and save favorites directly in
                your browser cookbook.
              </p>
            </div>

            {import.meta.env.DEV && (
              <div className="flex items-center gap-2 shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-[var(--ink-muted)]" aria-hidden="true" />
                <span className="text-xs font-mono text-[var(--ink-muted)]">QA dataset:</span>
                <Link
                  to={useWorstCase ? '/' : '/?data=worst'}
                  className="inline-flex items-center px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                >
                  {useWorstCase ? 'Live API' : 'Worst-case'}
                </Link>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <SearchForm
              search={search}
              setSearch={setSearch}
              onSearchSubmit={handleSearchSubmit}
              isSearching={isLoading}
            />

            <button
              type="button"
              onClick={handleShuffle}
              disabled={isLoading || useWorstCase}
              className="inline-flex items-center justify-center gap-2 min-w-[7.5rem] min-h-[2.75rem] px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-50 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <Shuffle className="w-4 h-4" aria-hidden="true" />
              <span>Shuffle</span>
            </button>
          </div>

          <div
            role="group"
            aria-label="Quick category filter"
            className="mt-4 flex flex-wrap items-center gap-1.5"
          >
            {QUICK_CATEGORIES.map((category) => {
              const selected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                  aria-pressed={selected}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
        {isFallback && !useWorstCase && (
          <div
            role="status"
            className="mb-5 flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--ink)]"
          >
            <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Live API unreachable — showing built-in culinary catalog entries.
            </span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-[var(--danger)]/40 bg-[var(--danger-soft)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
          >
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
              {useWorstCase ? 'Stress-test catalog' : modeLabel}
            </h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--surface-subtle)] text-[var(--ink-muted)] border border-[var(--border)]">
              {formatRecipeCount(effectiveMeals.length)}
            </span>
            {formattedTotalIndex && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--accent-soft)] text-[var(--accent)]">
                Index: {formattedTotalIndex}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Link
              to="/categories"
              className="font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
            >
              All categories &rarr;
            </Link>
            <Link
              to="/cuisines"
              className="font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
            >
              By cuisine &rarr;
            </Link>
          </div>
        </div>

        {isLoading && !useWorstCase ? (
          <SkeletonLoader type="grid" count={8} />
        ) : paginatedMeals.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 enter-surface">
              {paginatedMeals.map((meal, index) => (
                <MealCard
                  key={meal.idMeal}
                  meal={meal}
                  highlightText={activeQuery}
                  priority={safePage === 1 && index < 2}
                />
              ))}
            </div>

            <Pagination
              page={safePage}
              totalPages={totalPages}
              onPageChange={setPage}
              ariaLabel="Recipe pagination"
            />
          </>
        ) : (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10 text-center max-w-lg mx-auto">
            <h3 className="font-display text-xl font-bold text-[var(--ink)]">
              No matching recipes found
            </h3>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Try another ingredient or dish name, or reset the active search and category filter.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset search</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
