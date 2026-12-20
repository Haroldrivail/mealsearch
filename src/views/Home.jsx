import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Info, RotateCcw, Shuffle, SlidersHorizontal, UtensilsCrossed } from 'lucide-react';
import FavoriteButton from '../components/FavoriteButton';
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

function getTastingNote(instructions, maxLength = 190) {
  if (!instructions) {
    return 'Fresh pantry ingredients, clear technique, and step-by-step kitchen notes.';
  }
  const cleaned = instructions.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  const slice = cleaned.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(' ');
  return `${(lastSpace > 80 ? slice.slice(0, lastSpace) : slice).trimEnd()}…`;
}

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const useWorstCase = import.meta.env.DEV && searchParams.get('data') === 'worst';
  const urlQuery = (searchParams.get('q') || '').trim();

  const [search, setSearch] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modeLabel, setModeLabel] = useState('From the kitchen');
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(() => !useWorstCase);
  const [isFallback, setIsFallback] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activeQuery = urlQuery;
  const abortRef = useRef(null);
  const isShuffledRef = useRef(false);

  if (prevUrlQuery !== urlQuery) {
    setPrevUrlQuery(urlQuery);
    setSearch(urlQuery);
    setPage(1);
    if (urlQuery) {
      setSelectedCategory('All');
      setIsLoading(!useWorstCase);
      setError(null);
    } else if (!useWorstCase && selectedCategory === 'All') {
      setIsLoading(true);
      setError(null);
    }
  }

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
    isShuffledRef.current = false;
    try {
      const result = await fetchFeaturedMeals({ signal });
      setMeals(result.meals);
      setIsFallback(result.isFallback);
      setModeLabel('From the kitchen');
      setHeroImgFailed(false);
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

  // Keep remote data synchronized with ?q= (from left rail or direct link)
  useEffect(() => {
    if (useWorstCase) {
      return undefined;
    }

    if (urlQuery) {
      isShuffledRef.current = false;
      const signal = startAbortableRequest();
      searchMeals(urlQuery, { signal })
        .then((result) => {
          setMeals(result.meals);
          setIsFallback(result.isFallback);
          setModeLabel(`Results for “${urlQuery}”`);
          setHeroImgFailed(false);
          setError(null);
        })
        .catch((err) => {
          if (err?.name !== 'AbortError') {
            setError(err.message || 'Failed to search recipes.');
          }
        })
        .finally(() => {
          if (abortRef.current?.signal === signal) {
            setIsLoading(false);
          }
        });
      return () => abortRef.current?.abort();
    }

    if (selectedCategory !== 'All' || isShuffledRef.current) {
      return undefined;
    }

    const signal = startAbortableRequest();
    fetchFeaturedMeals({ signal })
      .then((result) => {
        setMeals(result.meals);
        setIsFallback(result.isFallback);
        setModeLabel('From the kitchen');
        setHeroImgFailed(false);
        setError(null);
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

    return () => abortRef.current?.abort();
  }, [urlQuery, useWorstCase, startAbortableRequest, selectedCategory]);

  const updateQueryParam = useCallback(
    (nextQuery) => {
      const nextParams = new URLSearchParams();
      if (nextQuery) {
        nextParams.set('q', nextQuery);
      }
      if (useWorstCase) {
        nextParams.set('data', 'worst');
      }
      setSearchParams(nextParams, { replace: true });
    },
    [setSearchParams, useWorstCase]
  );

  const handleSearchSubmit = useCallback(
    (rawQuery) => {
      const trimmed = rawQuery.trim();
      setPage(1);
      if (trimmed) {
        setSelectedCategory('All');
        isShuffledRef.current = false;
      }
      updateQueryParam(trimmed);
    },
    [updateQueryParam]
  );

  const handleCategorySelect = useCallback(
    async (category) => {
      setSelectedCategory(category);
      setPage(1);
      setSearch('');
      isShuffledRef.current = false;
      if (urlQuery) {
        updateQueryParam('');
      }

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
        setModeLabel(`${category} dishes`);
        setHeroImgFailed(false);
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
    [urlQuery, useWorstCase, startAbortableRequest, loadFeatured, updateQueryParam]
  );

  const handleShuffle = useCallback(async () => {
    setSearch('');
    setSelectedCategory('All');
    setPage(1);
    isShuffledRef.current = true;
    if (urlQuery) {
      updateQueryParam('');
    }

    if (useWorstCase) {
      return;
    }

    const signal = startAbortableRequest();
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchRandomBatch(13, { signal });
      setMeals(result.meals);
      setIsFallback(result.isFallback);
      setModeLabel('Kitchen selection');
      setHeroImgFailed(false);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setError(err.message || 'Unable to shuffle recipes.');
      }
    } finally {
      if (abortRef.current?.signal === signal) {
        setIsLoading(false);
      }
    }
  }, [urlQuery, useWorstCase, startAbortableRequest, updateQueryParam]);

  const handleReset = useCallback(() => {
    setSearch('');
    setSelectedCategory('All');
    setPage(1);
    isShuffledRef.current = false;
    updateQueryParam('');
    if (!useWorstCase) {
      loadFeatured();
    }
  }, [useWorstCase, loadFeatured, updateQueryParam]);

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

  const showFeaturedSpread = !activeQuery && !isLoading && effectiveMeals.length > 0;
  const featuredMeal = showFeaturedSpread ? effectiveMeals[0] : null;
  const catalogMeals = showFeaturedSpread ? effectiveMeals.slice(1) : effectiveMeals;

  const totalPages = Math.max(1, Math.ceil(catalogMeals.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedMeals = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return catalogMeals.slice(start, start + PAGE_SIZE);
  }, [catalogMeals, safePage]);

  const formattedTotalIndex = useWorstCase
    ? new Intl.NumberFormat('en-US').format(WORST_CASE_TOTAL_INDEX_COUNT)
    : null;

  const featuredMeta = featuredMeal
    ? [featuredMeal.strArea, featuredMeal.strCategory].filter(Boolean).join(' · ')
    : '';

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-8 lg:py-8">
      {/* Asymmetric Editorial "Dish of the Moment" Spread */}
      {featuredMeal && safePage === 1 ? (
        <section
          aria-label="Dish of the moment"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-8 lg:pb-9 border-b border-[var(--border)] enter-surface"
        >
          <div className="lg:col-span-7 relative group">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[var(--surface-subtle)]">
              <Link to={`/meal/${featuredMeal.idMeal}`} className="block w-full h-full">
                {featuredMeal.strMealThumb && !heroImgFailed ? (
                  <img
                    src={featuredMeal.strMealThumb}
                    alt={featuredMeal.strMeal}
                    fetchPriority="high"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)] p-6">
                    <UtensilsCrossed className="w-10 h-10" aria-hidden="true" />
                    <span className="text-sm font-medium">Preview unavailable</span>
                  </div>
                )}
              </Link>
            </div>
            <div className="absolute top-3 right-3 z-10">
              <FavoriteButton meal={featuredMeal} />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start min-w-0">
            <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)]">
              Dish of the moment
              {featuredMeta && (
                <span className="text-[var(--herb)]"> &nbsp;·&nbsp; {featuredMeta}</span>
              )}
            </p>

            <h1 className="mt-2.5 font-display text-[clamp(1.75rem,1.25rem+1.8vw,2.75rem)] font-semibold leading-[1.15] text-[var(--ink)] [overflow-wrap:anywhere]">
              <Link
                to={`/meal/${featuredMeal.idMeal}`}
                className="hover:text-[var(--accent-text)] transition-colors"
              >
                {featuredMeal.strMeal}
              </Link>
            </h1>

            <p className="mt-4 text-[0.9375rem] sm:text-base leading-relaxed text-[var(--ink-muted)] max-w-[44ch] [overflow-wrap:anywhere]">
              {getTastingNote(featuredMeal.strInstructions)}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={`/meal/${featuredMeal.idMeal}`}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors active:scale-[0.98]"
              >
                View recipe
              </Link>
              <button
                type="button"
                onClick={handleShuffle}
                disabled={isLoading || useWorstCase}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[2px] border border-[var(--border-control)] bg-transparent text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] disabled:opacity-45 transition-colors cursor-pointer active:scale-[0.98]"
              >
                <Shuffle className="w-4 h-4" aria-hidden="true" />
                <span>Surprise dish</span>
              </button>
            </div>
          </div>
        </section>
      ) : (
        <header className="pb-6 border-b border-[var(--border)]">
          <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-1">
            {activeQuery ? 'Search archive' : 'MealSearch journal'}
          </p>
          <h1 className="font-display text-[clamp(1.75rem,1.25rem+1.6vw,2.5rem)] font-semibold leading-[1.15] text-[var(--ink)] [overflow-wrap:anywhere]">
            {activeQuery ? `Results for “${activeQuery}”` : modeLabel}
          </h1>
          {activeQuery && (
            <button
              type="button"
              onClick={handleReset}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] hover:underline underline-offset-4 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to all recipes</span>
            </button>
          )}
        </header>
      )}

      {/* Mobile-only inline search bar (desktop uses sticky left rail) */}
      <div className="lg:hidden mt-5">
        <SearchForm
          variant="rail"
          inputId="mobile-home-search"
          search={search}
          setSearch={setSearch}
          onSearchSubmit={handleSearchSubmit}
          isSearching={isLoading}
          placeholder="Search dishes, ingredients…"
        />
      </div>

      {/* Editorial Catalog Section */}
      <section aria-label="Recipe collection" className="pt-6 lg:pt-8">
        {isFallback && !useWorstCase && (
          <div
            role="status"
            className="mb-6 flex items-start gap-2.5 border-l-2 border-[var(--herb)] bg-[var(--herb-soft)] px-4 py-3 text-sm text-[var(--ink)]"
          >
            <Info className="w-4 h-4 text-[var(--herb)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Showing curated local recipes while the live catalog is unreachable.</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 border-l-2 border-[var(--danger)] bg-[var(--danger-soft)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
          >
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="font-display text-[clamp(1.375rem,1.2rem+0.6vw,1.75rem)] font-semibold text-[var(--ink)]">
              {useWorstCase ? 'Stress-test edition' : modeLabel}
            </h2>
            <span className="text-sm italic tabular-nums text-[var(--ink-muted)]">
              {formatRecipeCount(effectiveMeals.length)}
            </span>
            {formattedTotalIndex && (
              <span className="text-xs font-semibold tabular-nums text-[var(--accent-text)]">
                Index: {formattedTotalIndex}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            {import.meta.env.DEV && (
              <div className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                <Link
                  to={useWorstCase ? '/' : '/?data=worst'}
                  className="text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--accent-text)] underline underline-offset-4 transition-colors"
                >
                  {useWorstCase ? 'Live API' : 'Worst-case'}
                </Link>
              </div>
            )}
            <Link
              to="/categories"
              className="font-semibold text-[var(--accent-text)] hover:underline underline-offset-4"
            >
              All categories &rarr;
            </Link>
            <Link
              to="/cuisines"
              className="font-semibold text-[var(--accent-text)] hover:underline underline-offset-4"
            >
              By cuisine &rarr;
            </Link>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--border)]"
        >
          {QUICK_CATEGORIES.map((category) => {
            const selected = selectedCategory === category && !activeQuery;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategorySelect(category)}
                aria-pressed={selected}
                className={`category-tab -mb-px pb-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  selected
                    ? 'border-[var(--accent)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {isLoading && !useWorstCase ? (
          <SkeletonLoader type="grid" count={6} />
        ) : paginatedMeals.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 enter-surface">
              {paginatedMeals.map((meal, index) => (
                <MealCard
                  key={meal.idMeal}
                  meal={meal}
                  as="h3"
                  highlightText={activeQuery}
                  priority={safePage === 1 && !featuredMeal && index < 2}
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
        ) : !featuredMeal ? (
          <div className="py-12 text-center max-w-md mx-auto">
            <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
              No matching recipes found
            </h3>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Try another ingredient or dish name, or return to the full recipe index.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset search</span>
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
