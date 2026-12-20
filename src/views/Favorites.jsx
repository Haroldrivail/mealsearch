import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, User } from 'lucide-react';
import MealCard from '../components/MealCard';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';

export default function Favorites() {
  const { favorites } = useFavorites();
  const { user } = useAuth();
  const [sortBy, setSortBy] = useState('date-desc');

  const sortedMeals = useMemo(() => {
    const items = [...favorites];
    switch (sortBy) {
      case 'name-asc':
        return items.sort((a, b) => a.strMeal.localeCompare(b.strMeal));
      case 'name-desc':
        return items.sort((a, b) => b.strMeal.localeCompare(a.strMeal));
      case 'date-asc':
        return items.sort((a, b) => new Date(a.dateAdded) - new Date(b.dateAdded));
      case 'date-desc':
      default:
        return items.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    }
  }, [favorites, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-7">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-1">
            Personal cookbook
          </p>
          <h1 className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold text-[var(--ink)]">
            Saved Favorites
          </h1>
          <p className="mt-2 text-sm text-[var(--ink-muted)] flex items-center gap-2">
            <User className="w-4 h-4 text-[var(--herb)] shrink-0" aria-hidden="true" />
            {user ? (
              <span>Saved locally for Chef Profile {user.name}.</span>
            ) : (
              <span>
                Saved locally in this browser.{' '}
                <Link
                  to="/login"
                  className="font-semibold text-[var(--accent-text)] hover:underline underline-offset-4"
                >
                  Create or switch profile
                </Link>
              </span>
            )}
          </p>
        </div>

        {sortedMeals.length > 0 && (
          <div className="flex items-center gap-2.5">
            <label htmlFor="favorites-sort" className="text-sm font-medium text-[var(--ink-muted)]">
              Sort
            </label>
            <select
              id="favorites-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-h-[2.5rem] px-3 py-1.5 rounded-[2px] border border-[var(--border-control)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] cursor-pointer"
            >
              <option value="date-desc">Newest saved</option>
              <option value="date-asc">Oldest saved</option>
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
            </select>
          </div>
        )}
      </header>

      {sortedMeals.length > 0 ? (
        <>
          <p className="text-sm italic tabular-nums text-[var(--ink-muted)]">
            {new Intl.NumberFormat('en-US').format(sortedMeals.length)}{' '}
            {sortedMeals.length === 1 ? 'saved recipe' : 'saved recipes'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 enter-surface">
            {sortedMeals.map((meal, index) => (
              <MealCard key={meal.idMeal} meal={meal} priority={index < 2} />
            ))}
          </div>
        </>
      ) : (
        <div className="py-14 text-center max-w-md mx-auto">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)] mb-4">
            <Bookmark className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
            Your cookbook is empty
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Save any recipe with the heart icon to keep it close for cooking.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center px-5 py-2.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
          >
            Browse recipes &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
