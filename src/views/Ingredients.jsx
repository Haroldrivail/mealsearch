import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import IngredientCard from '../components/IngredientCard';
import LoadingIndicator from '../components/LoadingIndicator';
import Pagination from '../components/Pagination';
import { fetchIngredients } from '../utils/api';

const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
const PAGE_SIZE = 24;

export default function Ingredients() {
  const [ingredients, setIngredients] = useState([]);
  const [filterText, setFilterText] = useState('');
  const [alphabetFilter, setAlphabetFilter] = useState('');
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchIngredients({ signal: controller.signal })
      .then((result) => {
        setIngredients(result.ingredients);
        setError(null);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Unable to load ingredients.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const filteredIngredients = useMemo(() => {
    const query = filterText.trim().toLowerCase();
    const letter = alphabetFilter.toLowerCase();

    return ingredients.filter((item) => {
      const name = (item.strIngredient || '').toLowerCase();
      if (query && !name.includes(query)) return false;
      if (letter && !name.startsWith(letter)) return false;
      return true;
    });
  }, [ingredients, filterText, alphabetFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredIngredients.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedIngredients = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredIngredients.slice(start, start + PAGE_SIZE);
  }, [filteredIngredients, safePage]);

  const handleClear = () => {
    setFilterText('');
    setAlphabetFilter('');
    setPage(1);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-7">
      <header className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-1">
            Pantry directory
          </p>
          <h1 className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold text-[var(--ink)]">
            Cooking Ingredients
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
            Browse by ingredient name or letter to discover matching recipes.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <label htmlFor="ingredient-filter-input" className="sr-only">
            Filter ingredients
          </label>
          <Search
            className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="ingredient-filter-input"
            type="search"
            value={filterText}
            onChange={(e) => {
              setFilterText(e.target.value);
              setPage(1);
            }}
            placeholder="Filter ingredients…"
            className="w-full min-h-[2.625rem] pl-9 pr-9 py-1.5 rounded-[2px] border border-[var(--border-control)] bg-[var(--surface)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
          />
          {(filterText || alphabetFilter) && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear ingredient filters"
              className="inline-flex items-center justify-center w-7 h-7 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink)] absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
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
        <LoadingIndicator label="Loading pantry ingredients…" />
      ) : (
        <>
          <div
            role="group"
            aria-label="Alphabetical ingredient filter"
            className="flex flex-wrap items-center gap-1 pb-4 border-b border-[var(--border)]"
          >
            <button
              type="button"
              onClick={() => {
                setAlphabetFilter('');
                setPage(1);
              }}
              aria-pressed={alphabetFilter === ''}
              className={`px-2.5 min-h-[2.25rem] rounded-[2px] text-sm font-semibold transition-colors cursor-pointer ${
                alphabetFilter === ''
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              All
            </button>
            {ALPHABET.map((letter) => {
              const selected = alphabetFilter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => {
                    setAlphabetFilter((current) => (current === letter ? '' : letter));
                    setPage(1);
                  }}
                  aria-pressed={selected}
                  className={`min-w-[2.25rem] min-h-[2.25rem] rounded-[2px] text-sm font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          <p className="text-sm italic tabular-nums text-[var(--ink-muted)]">
            Showing {new Intl.NumberFormat('en-US').format(filteredIngredients.length)} of{' '}
            {new Intl.NumberFormat('en-US').format(ingredients.length)} ingredients
          </p>

          {paginatedIngredients.length > 0 ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-5 gap-y-8 enter-surface">
                {paginatedIngredients.map((ingredient) => (
                  <IngredientCard
                    key={ingredient.idIngredient || ingredient.strIngredient}
                    ingredient={ingredient}
                  />
                ))}
              </div>
              <Pagination
                page={safePage}
                totalPages={totalPages}
                onPageChange={setPage}
                ariaLabel="Ingredients pagination"
              />
            </>
          ) : (
            <div className="py-12 text-center max-w-md mx-auto">
              <p className="font-display text-xl font-semibold text-[var(--ink)]">
                No ingredients match your filters
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
