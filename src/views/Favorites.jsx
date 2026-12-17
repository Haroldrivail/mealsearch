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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
            Personal Cookbook
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
            Saved Favorites
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ink-muted)] flex items-center gap-2">
            <User className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
            {user ? (
              <span>Stored locally for Chef Profile {user.name}.</span>
            ) : (
              <span>
                Stored locally in this browser.{' '}
                <Link to="/login" className="font-semibold text-[var(--accent)] hover:underline">
                  Create or switch Chef Profile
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
              className="min-h-[2.5rem] px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] cursor-pointer"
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
          <p className="text-sm font-mono tabular-nums text-[var(--ink-muted)]">
            {new Intl.NumberFormat('en-US').format(sortedMeals.length)}{' '}
            {sortedMeals.length === 1 ? 'saved recipe' : 'saved recipes'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 enter-surface">
            {sortedMeals.map((meal, index) => (
              <MealCard key={meal.idMeal} meal={meal} priority={index < 2} />
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12 text-center max-w-lg mx-auto">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] mb-4">
            <Bookmark className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
            Your cookbook is empty
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Tap the heart icon on any recipe card to save dishes here for quick kitchen reference.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex items-center px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
          >
            Browse recipes &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
