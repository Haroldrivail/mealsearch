import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { LogOut, Menu, User, UtensilsCrossed, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';
import SearchForm from './SearchForm';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { to: '/', label: 'Discover', match: (path) => path === '/' || path.startsWith('/meal/') },
  {
    to: '/categories',
    label: 'Categories',
    match: (path) => path.startsWith('/categories') || path.startsWith('/category/'),
  },
  {
    to: '/cuisines',
    label: 'Cuisines',
    match: (path) => path.startsWith('/cuisines') || path.startsWith('/area/'),
  },
  {
    to: '/ingredients',
    label: 'Ingredients',
    match: (path) => path.startsWith('/ingredients') || path.startsWith('/ingredient/'),
  },
  {
    to: '/favorites',
    label: 'Favorites',
    match: (path) => path.startsWith('/favorites'),
    showCount: true,
  },
];

const QUICK_CUISINES = ['Italian', 'Japanese', 'Mexican', 'Moroccan', 'French'];

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [menuOpen, setMenuOpen] = useState(false);

  const routeKey = `${location.pathname}${location.search}`;
  const urlQuery = location.pathname === '/' ? searchParams.get('q') || '' : '';
  const [railSearch, setRailSearch] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);

  if (prevUrlQuery !== urlQuery) {
    setPrevUrlQuery(urlQuery);
    setRailSearch(urlQuery);
  }

  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const favCount = favorites.length;
  const formattedFavCount = new Intl.NumberFormat('en-US').format(favCount);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const handleSearchSubmit = (rawQuery) => {
    const trimmed = rawQuery.trim();
    const nextParams = new URLSearchParams();
    if (trimmed) {
      nextParams.set('q', trimmed);
    }
    if (import.meta.env.DEV && searchParams.get('data') === 'worst') {
      nextParams.set('data', 'worst');
    }
    const qs = nextParams.toString();
    setMenuOpen(false);
    navigate(qs ? `/?${qs}` : '/');
  };

  const activeArea = location.pathname.startsWith('/area/')
    ? decodeURIComponent(location.pathname.slice('/area/'.length))
    : '';

  return (
    <>
      {/* Desktop Sticky Left Culinary Rail (lg+) */}
      <aside
        aria-label="Primary sidebar"
        className="hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:overscroll-contain border-r border-[var(--border)] bg-[var(--surface)] px-5 py-7"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[var(--ink)] font-display italic text-[1.5rem] font-semibold leading-none shrink-0"
        >
          <UtensilsCrossed
            className="w-5 h-5 text-[var(--accent)] shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>MealSearch</span>
        </Link>

        <div className="mt-6">
          <SearchForm
            variant="rail"
            inputId="rail-recipe-search"
            search={railSearch}
            setSearch={setRailSearch}
            onSearchSubmit={handleSearchSubmit}
            enableDebounce={location.pathname === '/'}
            placeholder="Search recipes…"
          />
        </div>

        <nav aria-label="Primary" className="mt-7">
          <p className="font-display italic text-[0.8125rem] text-[var(--ink-muted)] px-2.5 mb-2">
            Index
          </p>
          <ul className="flex flex-col gap-0.5">
            {NAV_ITEMS.map((item) => {
              const active = item.match(location.pathname);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`editorial-rail-link flex items-center justify-between gap-2 pl-2.5 pr-2 py-2 border-l-2 text-[0.9375rem] transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]'
                        : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.showCount && (
                      <span className="text-xs font-semibold tabular-nums text-[var(--ink-muted)]">
                        {formattedFavCount}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-7 pt-5 border-t border-[var(--border)]">
          <p className="font-display italic text-[0.8125rem] text-[var(--ink-muted)] px-2.5 mb-2">
            Quick cuisines
          </p>
          <ul className="flex flex-col gap-0.5">
            {QUICK_CUISINES.map((cuisine) => {
              const isSelected = activeArea.toLowerCase() === cuisine.toLowerCase();
              return (
                <li key={cuisine}>
                  <Link
                    to={`/area/${encodeURIComponent(cuisine)}`}
                    aria-current={isSelected ? 'page' : undefined}
                    className={`block pl-2.5 pr-2 py-1.5 text-sm transition-colors ${
                      isSelected
                        ? 'font-semibold text-[var(--accent-text)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--accent-text)]'
                    }`}
                  >
                    {cuisine}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-auto pt-6 border-t border-[var(--border)] flex flex-col gap-2">
          <ThemeToggle showLabel />

          {isAuthenticated ? (
            <div className="flex items-center justify-between gap-2 px-2.5 pt-1">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] min-w-0">
                <User className="w-4 h-4 text-[var(--herb)] shrink-0" aria-hidden="true" />
                <span className="truncate">{user.name}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                title="Sign out"
                className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger-soft)] transition-colors cursor-pointer shrink-0"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-[2px] text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors active:scale-[0.98]"
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span>Chef sign in</span>
            </Link>
          )}
        </div>
      </aside>

      {/* Mobile Compact Editorial Top Bar (< lg) */}
      <header className="lg:hidden sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm">
        <div className="px-4 h-14 flex items-center justify-between gap-3">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2 text-[var(--ink)] font-display italic text-[1.25rem] font-semibold leading-none shrink-0"
          >
            <UtensilsCrossed
              className="w-[1.125rem] h-[1.125rem] text-[var(--accent)] shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>MealSearch</span>
          </Link>

          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-[2px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-nav-panel"
            className="border-t border-[var(--border)] bg-[var(--surface)] max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain enter-surface"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              <SearchForm
                variant="rail"
                inputId="mobile-recipe-search"
                search={railSearch}
                setSearch={setRailSearch}
                onSearchSubmit={handleSearchSubmit}
                enableDebounce={false}
                placeholder="Search recipes…"
              />

              <nav aria-label="Primary">
                <ul className="flex flex-col gap-0.5">
                  {NAV_ITEMS.map((item) => {
                    const active = item.match(location.pathname);
                    return (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={`editorial-rail-link flex items-center justify-between gap-2 pl-3 pr-2.5 py-2.5 border-l-2 text-base transition-colors ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]'
                              : 'border-transparent text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.showCount && (
                            <span className="text-xs font-semibold tabular-nums text-[var(--ink-muted)]">
                              {formattedFavCount}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="pt-3 border-t border-[var(--border)]">
                <p className="font-display italic text-[0.8125rem] text-[var(--ink-muted)] mb-2">
                  Quick cuisines
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {QUICK_CUISINES.map((cuisine) => {
                    const isSelected = activeArea.toLowerCase() === cuisine.toLowerCase();
                    return (
                      <Link
                        key={cuisine}
                        to={`/area/${encodeURIComponent(cuisine)}`}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isSelected ? 'page' : undefined}
                        className={`text-sm ${
                          isSelected
                            ? 'font-semibold text-[var(--accent-text)] underline underline-offset-4'
                            : 'text-[var(--ink-muted)] hover:text-[var(--accent-text)]'
                        }`}
                      >
                        {cuisine}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border)]">
                {isAuthenticated ? (
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] truncate">
                      <User className="w-4 h-4 text-[var(--herb)] shrink-0" aria-hidden="true" />
                      <span className="truncate">{user.name}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[2px] text-sm font-semibold border border-[var(--border)] text-[var(--danger)] hover:bg-[var(--danger-soft)] transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" aria-hidden="true" />
                      <span>Sign out</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-[2px] text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    <User className="w-4 h-4" aria-hidden="true" />
                    <span>Chef sign in</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
