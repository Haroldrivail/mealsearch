import { useEffect, useRef } from 'react';
import { Loader2, Search, X } from 'lucide-react';

export default function SearchForm({
  search,
  setSearch,
  onSearchSubmit,
  isSearching = false,
  placeholder = 'Search recipes…',
  variant = 'default',
  enableDebounce = true,
  inputId = 'recipe-search-input',
}) {
  const debounceRef = useRef(null);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const clearPendingDebounce = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    clearPendingDebounce();
    onSearchSubmit(search);
  };

  const handleChange = (event) => {
    const nextValue = event.target.value;
    setSearch(nextValue);
    clearPendingDebounce();
    if (enableDebounce) {
      debounceRef.current = setTimeout(() => {
        onSearchSubmit(nextValue);
      }, 350);
    }
  };

  const handleClear = () => {
    clearPendingDebounce();
    setSearch('');
    onSearchSubmit('');
  };

  if (variant === 'rail') {
    return (
      <form
        role="search"
        aria-label="Search recipes"
        onSubmit={handleSubmit}
        className="w-full"
      >
        <div className="relative flex items-center">
          <label htmlFor={inputId} className="sr-only">
            Search recipes
          </label>
          <Search
            className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id={inputId}
            type="search"
            name="q"
            enterKeyHint="search"
            autoComplete="off"
            value={search}
            onChange={handleChange}
            placeholder={placeholder}
            className="w-full min-h-[2.5rem] pl-9 pr-14 py-1.5 rounded-[2px] border border-[var(--border-control)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-colors"
          />
          <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
            {search && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search query"
                className="inline-flex items-center justify-center w-7 h-7 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="submit"
              disabled={isSearching}
              aria-label="Submit search"
              title="Search"
              className="inline-flex items-center justify-center w-7 h-7 rounded-[2px] text-[var(--accent-text)] hover:bg-[var(--accent-soft)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isSearching ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </form>
    );
  }

  return (
    <form
      role="search"
      aria-label="Search recipes"
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full max-w-2xl"
    >
      <div className="relative flex-1 min-w-0">
        <label htmlFor={inputId} className="sr-only">
          Search recipes
        </label>
        <Search
          className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          name="q"
          enterKeyHint="search"
          autoComplete="off"
          value={search}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full min-h-[2.75rem] pl-10 pr-10 py-2 rounded-[2px] border border-[var(--border-control)] bg-[var(--surface)] text-sm sm:text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-colors"
        />
        {search && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search query"
            className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)] absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <button
        type="submit"
        disabled={isSearching}
        className="inline-flex items-center justify-center gap-2 min-w-[6.75rem] min-h-[2.75rem] px-5 py-2 rounded-[2px] font-semibold text-sm bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] disabled:opacity-75 transition-colors cursor-pointer active:scale-[0.98] shrink-0"
      >
        {isSearching ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Searching</span>
          </>
        ) : (
          <span>Search</span>
        )}
      </button>
    </form>
  );
}
