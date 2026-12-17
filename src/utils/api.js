import {
  FALLBACK_AREAS,
  FALLBACK_CATEGORIES,
  FALLBACK_INGREDIENTS,
  FALLBACK_MEALS,
} from './fallbackData';

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://www.themealdb.com/api/json/v1/1'
).replace(/\/+$/, '');

export function apiUrl(endpoint) {
  return `${API_BASE_URL}/${endpoint.replace(/^\/+/, '')}`;
}

const CACHE_DURATION = 15 * 60 * 1000;
const apiCache = new Map();

function isAbortError(error) {
  return error?.name === 'AbortError';
}

export async function fetchWithRetry(url, { retries = 2, delay = 500, signal } = {}) {
  let lastError;
  let currentDelay = delay;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    try {
      const response = await fetch(url, { signal });
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      if (isAbortError(error)) {
        throw error;
      }
      lastError = error;
      if (attempt < retries) {
        await new Promise((resolve) => {
          const timer = setTimeout(resolve, currentDelay);
          signal?.addEventListener(
            'abort',
            () => {
              clearTimeout(timer);
              resolve();
            },
            { once: true }
          );
        });
        currentDelay *= 2;
      }
    }
  }

  throw lastError;
}

export async function fetchWithCache(url, { forceRefresh = false, signal } = {}) {
  const now = Date.now();
  if (!forceRefresh && apiCache.has(url)) {
    const cached = apiCache.get(url);
    if (now - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
  }

  const data = await fetchWithRetry(url, { signal });
  if (!forceRefresh) {
    apiCache.set(url, { data, timestamp: now });
  }
  return data;
}

export function getIngredientThumbUrl(ingredientName) {
  if (!ingredientName) return '';
  return `https://www.themealdb.com/images/ingredients/${encodeURIComponent(ingredientName)}-Medium.png`;
}

export async function fetchFeaturedMeals({ signal } = {}) {
  try {
    const data = await fetchWithCache(apiUrl('search.php?s='), { signal });
    const meals = Array.isArray(data?.meals) ? data.meals : [];
    if (meals.length > 0) {
      return { meals, isFallback: false };
    }
    return { meals: FALLBACK_MEALS, isFallback: true };
  } catch (error) {
    if (isAbortError(error)) throw error;
    return { meals: FALLBACK_MEALS, isFallback: true };
  }
}

export async function fetchRandomBatch(count = 8, { signal } = {}) {
  const uniqueMap = new Map();
  const maxAttempts = count * 2;
  let attempts = 0;

  try {
    const firstBatch = await Promise.all(
      Array.from({ length: count }, () => {
        attempts += 1;
        return fetchWithRetry(apiUrl('random.php'), { retries: 1, signal });
      })
    );

    for (const payload of firstBatch) {
      const meal = payload?.meals?.[0];
      if (meal?.idMeal && !uniqueMap.has(meal.idMeal)) {
        uniqueMap.set(meal.idMeal, meal);
      }
    }

    while (uniqueMap.size < count && attempts < maxAttempts) {
      const remaining = Math.min(count - uniqueMap.size, maxAttempts - attempts);
      const topUp = await Promise.all(
        Array.from({ length: remaining }, () => {
          attempts += 1;
          return fetchWithRetry(apiUrl('random.php'), { retries: 1, signal });
        })
      );
      for (const payload of topUp) {
        const meal = payload?.meals?.[0];
        if (meal?.idMeal && !uniqueMap.has(meal.idMeal)) {
          uniqueMap.set(meal.idMeal, meal);
        }
      }
    }

    if (uniqueMap.size > 0) {
      return { meals: Array.from(uniqueMap.values()).slice(0, count), isFallback: false };
    }
    return { meals: FALLBACK_MEALS.slice(0, count), isFallback: true };
  } catch (error) {
    if (isAbortError(error)) throw error;
    const shuffled = [...FALLBACK_MEALS].sort(() => Math.random() - 0.5);
    return { meals: shuffled.slice(0, count), isFallback: true };
  }
}

export async function searchMeals(query, { signal } = {}) {
  const trimmed = query.trim();
  if (!trimmed) {
    return fetchFeaturedMeals({ signal });
  }

  try {
    const data = await fetchWithCache(
      apiUrl(`search.php?s=${encodeURIComponent(trimmed)}`),
      { signal }
    );
    return { meals: Array.isArray(data?.meals) ? data.meals : [], isFallback: false };
  } catch (error) {
    if (isAbortError(error)) throw error;
    const lower = trimmed.toLowerCase();
    const localMatches = FALLBACK_MEALS.filter((meal) =>
      meal.strMeal.toLowerCase().includes(lower)
    );
    return { meals: localMatches, isFallback: true };
  }
}

export async function fetchMealById(id, { signal } = {}) {
  try {
    const data = await fetchWithCache(
      apiUrl(`lookup.php?i=${encodeURIComponent(id)}`),
      { signal }
    );
    const meal = data?.meals?.[0] || null;
    if (meal) {
      return { meal, isFallback: false };
    }
    const localMeal = FALLBACK_MEALS.find((item) => item.idMeal === id) || null;
    return { meal: localMeal, isFallback: false };
  } catch (error) {
    if (isAbortError(error)) throw error;
    const localMeal = FALLBACK_MEALS.find((item) => item.idMeal === id) || null;
    return { meal: localMeal, isFallback: Boolean(localMeal) };
  }
}

export async function fetchCategories({ signal } = {}) {
  try {
    const data = await fetchWithCache(apiUrl('categories.php'), { signal });
    const categories = Array.isArray(data?.categories) ? data.categories : [];
    if (categories.length > 0) {
      return { categories, isFallback: false };
    }
    return { categories: FALLBACK_CATEGORIES, isFallback: true };
  } catch (error) {
    if (isAbortError(error)) throw error;
    return { categories: FALLBACK_CATEGORIES, isFallback: true };
  }
}

export async function fetchMealsByCategory(category, { signal } = {}) {
  try {
    const [categoriesResult, filterData] = await Promise.all([
      fetchCategories({ signal }),
      fetchWithCache(apiUrl(`filter.php?c=${encodeURIComponent(category)}`), { signal }),
    ]);

    const categoryDetails =
      categoriesResult.categories.find(
        (item) => item.strCategory.toLowerCase() === category.toLowerCase()
      ) || null;

    const meals = Array.isArray(filterData?.meals)
      ? filterData.meals.map((meal) => ({
          ...meal,
          strCategory: meal.strCategory || categoryDetails?.strCategory || category,
        }))
      : [];

    return {
      categoryDetails,
      meals,
      isFallback: categoriesResult.isFallback,
    };
  } catch (error) {
    if (isAbortError(error)) throw error;
    const lower = category.toLowerCase();
    return {
      categoryDetails:
        FALLBACK_CATEGORIES.find((c) => c.strCategory.toLowerCase() === lower) || null,
      meals: FALLBACK_MEALS.filter((m) => m.strCategory?.toLowerCase() === lower),
      isFallback: true,
    };
  }
}

export async function fetchAreas({ signal } = {}) {
  try {
    const data = await fetchWithCache(apiUrl('list.php?a=list'), { signal });
    const areas = Array.isArray(data?.meals)
      ? Array.from(new Set(data.meals.map((item) => item.strArea?.trim()).filter(Boolean)))
      : [];
    if (areas.length > 0) {
      return { areas, isFallback: false };
    }
    return { areas: FALLBACK_AREAS, isFallback: true };
  } catch (error) {
    if (isAbortError(error)) throw error;
    return { areas: FALLBACK_AREAS, isFallback: true };
  }
}

export async function fetchMealsByArea(area, { signal } = {}) {
  try {
    const data = await fetchWithCache(
      apiUrl(`filter.php?a=${encodeURIComponent(area)}`),
      { signal }
    );
    const meals = Array.isArray(data?.meals)
      ? data.meals.map((meal) => ({
          ...meal,
          strArea: meal.strArea || area,
        }))
      : [];
    return { meals, isFallback: false };
  } catch (error) {
    if (isAbortError(error)) throw error;
    const lower = area.toLowerCase();
    return {
      meals: FALLBACK_MEALS.filter((m) => m.strArea?.toLowerCase() === lower),
      isFallback: true,
    };
  }
}

export async function fetchIngredients({ signal } = {}) {
  try {
    const data = await fetchWithCache(apiUrl('list.php?i=list'), { signal });
    const rawIngredients = Array.isArray(data?.meals) ? data.meals : [];
    const seenNames = new Set();
    const ingredients = rawIngredients.filter((item) => {
      const key = item?.strIngredient?.trim().toLowerCase();
      if (!key || seenNames.has(key)) return false;
      seenNames.add(key);
      return true;
    });
    if (ingredients.length > 0) {
      return { ingredients, isFallback: false };
    }
    return { ingredients: FALLBACK_INGREDIENTS, isFallback: true };
  } catch (error) {
    if (isAbortError(error)) throw error;
    return { ingredients: FALLBACK_INGREDIENTS, isFallback: true };
  }
}

export async function fetchMealsByIngredient(ingredientName, { signal } = {}) {
  try {
    const [ingredientsResult, filterData] = await Promise.all([
      fetchIngredients({ signal }),
      fetchWithCache(apiUrl(`filter.php?i=${encodeURIComponent(ingredientName)}`), {
        signal,
      }),
    ]);

    const lower = ingredientName.toLowerCase();
    const matched = ingredientsResult.ingredients.find(
      (item) => item.strIngredient?.toLowerCase() === lower
    );

    const meals = Array.isArray(filterData?.meals) ? filterData.meals : [];
    const fallbackDescription =
      meals.length > 0
        ? `${matched?.strIngredient || ingredientName} appears across ${meals.length} recipes including ${meals
            .slice(0, 3)
            .map((m) => m.strMeal)
            .join(', ')}.`
        : `${matched?.strIngredient || ingredientName} is a versatile culinary ingredient.`;

    return {
      ingredientDetails: {
        strIngredient: matched?.strIngredient || ingredientName,
        strDescription: matched?.strDescription?.trim() || fallbackDescription,
      },
      meals,
      isFallback: ingredientsResult.isFallback,
    };
  } catch (error) {
    if (isAbortError(error)) throw error;
    const lower = ingredientName.toLowerCase();
    const matched = FALLBACK_INGREDIENTS.find(
      (item) => item.strIngredient.toLowerCase() === lower
    );
    return {
      ingredientDetails: matched || {
        strIngredient: ingredientName,
        strDescription: `${ingredientName} is a culinary ingredient.`,
      },
      meals: FALLBACK_MEALS,
      isFallback: true,
    };
  }
}
