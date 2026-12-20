import { Heart } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import { useToast } from '../contexts/ToastContext';

export default function FavoriteButton({ meal, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const toast = useToast();

  if (!meal?.idMeal) return null;

  const isMealFavorite = isFavorite(meal.idMeal);

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const nowSaved = toggleFavorite(meal);
    if (nowSaved) {
      toast?.success(`Saved "${meal.strMeal}" to Favorites`, { duration: 2400 });
    } else {
      toast?.info(`Removed "${meal.strMeal}" from Favorites`, { duration: 2200 });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isMealFavorite}
      aria-label={
        isMealFavorite
          ? `Remove ${meal.strMeal} from favorites`
          : `Save ${meal.strMeal} to favorites`
      }
      title={isMealFavorite ? 'Remove from favorites' : 'Save to favorites'}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-150 cursor-pointer active:scale-[0.94] backdrop-blur-sm ${
        isMealFavorite
          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
          : 'bg-[var(--surface)]/90 text-[var(--ink)] hover:bg-[var(--surface)] hover:text-[var(--accent-text)]'
      } ${className}`}
    >
      <Heart
        className={`w-4 h-4 ${isMealFavorite ? 'fill-current' : ''}`}
        aria-hidden="true"
      />
    </button>
  );
}
