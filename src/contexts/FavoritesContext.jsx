import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';

const GUEST_STORAGE_KEY = 'mealsearch:favorites:guest';
const FavoritesContext = createContext(null);

function getUserStorageKey(userId) {
  return userId ? `mealsearch:favorites:${userId}` : GUEST_STORAGE_KEY;
}

function readFavoritesList(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeFavoritesList(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors.
  }
}

function mergeFavorites(primary, secondary) {
  const map = new Map();
  for (const item of [...primary, ...secondary]) {
    if (item?.idMeal && !map.has(item.idMeal)) {
      map.set(item.idMeal, item);
    }
  }
  return Array.from(map.values());
}

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const storageKey = getUserStorageKey(user?.id);

  const [storeByKey, setStoreByKey] = useState(() => {
    const initial = readFavoritesList(storageKey);
    const guestItems = user?.id ? readFavoritesList(GUEST_STORAGE_KEY) : [];
    const merged = user?.id ? mergeFavorites(initial, guestItems) : initial;
    return { [storageKey]: merged };
  });

  const favorites = useMemo(() => {
    if (Object.hasOwn(storeByKey, storageKey)) {
      return storeByKey[storageKey];
    }
    const diskItems = readFavoritesList(storageKey);
    const guestItems = user?.id ? readFavoritesList(GUEST_STORAGE_KEY) : [];
    return user?.id && guestItems.length > 0
      ? mergeFavorites(diskItems, guestItems)
      : diskItems;
  }, [storeByKey, storageKey, user?.id]);

  // Persist favorites side-effect outside render
  useEffect(() => {
    writeFavoritesList(storageKey, favorites);
  }, [storageKey, favorites]);

  const isFavorite = useCallback(
    (mealId) => favorites.some((fav) => fav.idMeal === mealId),
    [favorites]
  );

  const addFavorite = useCallback(
    (meal) => {
      if (!meal?.idMeal) return false;
      if (favorites.some((item) => item.idMeal === meal.idMeal)) {
        return false;
      }

      const nextEntry = {
        idMeal: meal.idMeal,
        strMeal: meal.strMeal || 'Untitled recipe',
        strMealThumb: meal.strMealThumb || '',
        strCategory: meal.strCategory || '',
        strArea: meal.strArea || '',
        strInstructions: meal.strInstructions || '',
        strYoutube: meal.strYoutube || '',
        dateAdded: new Date().toISOString(),
      };

      setStoreByKey((prev) => {
        const current = Object.hasOwn(prev, storageKey) ? prev[storageKey] : favorites;
        if (current.some((item) => item.idMeal === meal.idMeal)) {
          return prev;
        }
        return { ...prev, [storageKey]: [nextEntry, ...current] };
      });
      return true;
    },
    [favorites, storageKey]
  );

  const removeFavorite = useCallback(
    (mealId) => {
      setStoreByKey((prev) => {
        const current = Object.hasOwn(prev, storageKey) ? prev[storageKey] : favorites;
        return {
          ...prev,
          [storageKey]: current.filter((item) => item.idMeal !== mealId),
        };
      });
      return true;
    },
    [favorites, storageKey]
  );

  const toggleFavorite = useCallback(
    (meal) => {
      if (!meal?.idMeal) return false;
      if (favorites.some((item) => item.idMeal === meal.idMeal)) {
        removeFavorite(meal.idMeal);
        return false;
      }
      addFavorite(meal);
      return true;
    },
    [favorites, addFavorite, removeFavorite]
  );

  const value = useMemo(
    () => ({
      favorites,
      isFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      hasFavorites: favorites.length > 0,
    }),
    [favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
