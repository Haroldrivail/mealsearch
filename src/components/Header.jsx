import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, User, UtensilsCrossed, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { to: '/', label: 'Recipes', match: (path) => path === '/' || path.startsWith('/meal/') },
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
];

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const favCount = favorites.length;
  const formattedFavCount = new Intl.NumberFormat('en-US').format(favCount);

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

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-2.5 text-[var(--ink)] font-display text-xl font-bold tracking-normal shrink-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)]">
            <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
          </span>
          <span>MealSearch</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = item.match(location.pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
              }`
            }
          >
            <span>Favorites</span>
            <span className="inline-flex items-center justify-center min-w-[1.5rem] px-1.5 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--surface-subtle)] text-[var(--ink)] border border-[var(--border)]">
              {formattedFavCount}
            </span>
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />

          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <div className="inline-flex items-center gap-2 pl-2 border-l border-[var(--border)]">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] max-w-[9rem] truncate">
                  <User className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <span className="truncate">{user.name}</span>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Sign out"
                  title="Sign out"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--danger)] hover:border-[var(--danger)] transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors active:scale-[0.98]"
              >
                <User className="w-4 h-4" aria-hidden="true" />
                <span>Sign in</span>
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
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
          className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] enter-surface"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = item.match(location.pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <NavLink
              to="/favorites"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                }`
              }
            >
              <span>Favorites</span>
              <span className="inline-flex items-center justify-center min-w-[1.75rem] px-2 py-0.5 rounded-full text-xs font-mono tabular-nums bg-[var(--surface-subtle)] border border-[var(--border)]">
                {formattedFavCount}
              </span>
            </NavLink>

            <div className="pt-2 mt-2 border-t border-[var(--border)]">
              {isAuthenticated ? (
                <div className="flex items-center justify-between gap-3 px-2 py-1">
                  <span className="text-sm font-medium text-[var(--ink)] truncate">
                    Profile: {user.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold border border-[var(--border)] text-[var(--danger)] hover:bg-[var(--danger-soft)] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                  <span>Sign in to Chef Profile</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
