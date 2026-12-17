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
    <div>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
              Pantry Directory
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
              Cooking Ingredients
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
              Search by ingredient name or filter alphabetically to find matching recipes.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <label htmlFor="ingredient-filter-input" className="sr-only">
              Filter ingredients
            </label>
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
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
              className="w-full min-h-[2.625rem] pl-10 pr-9 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
            {(filterText || alphabetFilter) && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear ingredient filters"
                className="inline-flex items-center justify-center w-7 h-7 rounded text-[var(--ink-muted)] hover:text-[var(--ink)] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-[var(--danger)]/40 bg-[var(--danger-soft)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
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
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3"
            >
              <button
                type="button"
                onClick={() => {
                  setAlphabetFilter('');
                  setPage(1);
                }}
                aria-pressed={alphabetFilter === ''}
                className={`px-3 h-9 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  alphabetFilter === ''
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                    : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                ALL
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
                    className={`w-9 h-9 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                        : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>

            <p className="text-sm font-mono tabular-nums text-[var(--ink-muted)]">
              Showing {new Intl.NumberFormat('en-US').format(filteredIngredients.length)} of{' '}
              {new Intl.NumberFormat('en-US').format(ingredients.length)} ingredients
            </p>

            {paginatedIngredients.length > 0 ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 enter-surface">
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
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center max-w-md mx-auto">
                <p className="text-base font-semibold text-[var(--ink)]">
                  No ingredients match your filters
                </p>
                <button
                  type="button"
                  onClick={handleClear}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Clear filters</span>
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
