import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Copy, Play, UtensilsCrossed } from 'lucide-react';
import FavoriteButton from '../components/FavoriteButton';
import LoadingIndicator from '../components/LoadingIndicator';
import { fetchMealById, getIngredientThumbUrl } from '../utils/api';
import { useToast } from '../contexts/ToastContext';

function extractIngredients(meal) {
  if (!meal) return [];
  const list = [];
  for (let i = 1; i <= 20; i += 1) {
    const rawName = meal[`strIngredient${i}`];
    const rawMeasure = meal[`strMeasure${i}`];
    if (rawName && rawName.trim()) {
      list.push({
        id: `${i}-${rawName.trim()}`,
        name: rawName.trim(),
        measure: rawMeasure ? rawMeasure.trim() : '',
      });
    }
  }
  return list;
}

export default function MealDetails() {
  const { id } = useParams();
  const toast = useToast();
  const [meal, setMeal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState(() => new Set());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetchMealById(id, { signal: controller.signal })
      .then((result) => {
        if (!result.meal) {
          setError('Recipe not found.');
          setMeal(null);
        } else {
          setMeal(result.meal);
          setError(null);
          setImgFailed(false);
          setCheckedIngredients(new Set());
        }
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Unable to load recipe details.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [id]);

  const ingredients = useMemo(() => extractIngredients(meal), [meal]);

  const instructions = useMemo(() => {
    if (!meal?.strInstructions) return [];
    return meal.strInstructions
      .split(/\r?\n+/)
      .map((line) => line.trim())
      .filter((line) => line && !/^(?:step\s*)?\d+[.):-]?$/i.test(line))
      .map((line) => line.replace(/^(?:step\s*)?\d+\s*[.):-]\s+/i, '').trim())
      .filter(Boolean);
  }, [meal]);

  const tags = useMemo(() => {
    if (!meal?.strTags) return [];
    return meal.strTags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
  }, [meal]);

  const toggleIngredientCheck = (itemId) => {
    setCheckedIngredients((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  };

  const handleCopyIngredients = async () => {
    if (ingredients.length === 0) return;
    const text = ingredients
      .map((item) => (item.measure ? `${item.measure} ${item.name}` : item.name))
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast?.success('Ingredients copied to clipboard', { duration: 2200 });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast?.error('Unable to copy ingredients from this browser context');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      {isLoading ? (
        <LoadingIndicator label="Loading recipe card…" />
      ) : error ? (
        <div className="rounded-lg border border-[var(--danger)]/40 bg-[var(--danger-soft)] p-6 text-center max-w-lg mx-auto">
          <p className="text-base font-semibold text-[var(--danger)]">{error}</p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
          >
            Back to recipes
          </Link>
        </div>
      ) : (
        meal && (
          <article className="space-y-8 enter-surface">
            <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]">
                {meal.strMealThumb && !imgFailed ? (
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    fetchPriority="high"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)]">
                    <UtensilsCrossed className="w-10 h-10" aria-hidden="true" />
                    <span className="text-xs font-medium">Preview unavailable</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {meal.strCategory && (
                    <Link
                      to={`/category/${encodeURIComponent(meal.strCategory)}`}
                      className="px-2.5 py-1 rounded text-xs font-mono font-medium bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                    >
                      {meal.strCategory}
                    </Link>
                  )}
                  {meal.strArea && (
                    <Link
                      to={`/area/${encodeURIComponent(meal.strArea)}`}
                      className="px-2.5 py-1 rounded text-xs font-mono border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                    >
                      {meal.strArea} Cuisine
                    </Link>
                  )}
                </div>

                <div className="flex items-start justify-between gap-4">
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)] leading-tight [overflow-wrap:anywhere]">
                    {meal.strMeal}
                  </h1>
                  <FavoriteButton meal={meal} className="shrink-0" />
                </div>

                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-xs border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] [overflow-wrap:anywhere] max-w-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyIngredients}
                    disabled={ingredients.length === 0}
                    className="inline-flex items-center justify-center gap-2 min-w-[10.5rem] px-4 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] disabled:opacity-50 transition-colors cursor-pointer active:scale-[0.98]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Copied list</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy ingredients</span>
                      </>
                    )}
                  </button>

                  {meal.strYoutube && (
                    <a
                      href={meal.strYoutube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-sm font-semibold text-[var(--signal)] hover:border-[var(--signal)] hover:bg-[var(--signal-soft)] transition-colors"
                    >
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>Watch tutorial</span>
                    </a>
                  )}
                </div>
              </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[var(--border)]">
              <section className="lg:col-span-5" aria-labelledby="ingredients-heading">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2
                    id="ingredients-heading"
                    className="font-display text-2xl font-bold text-[var(--ink)]"
                  >
                    Ingredients
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-[var(--ink-muted)]">
                    {checkedIngredients.size} / {ingredients.length} prepped
                  </span>
                </div>

                {ingredients.length > 0 ? (
                  <ul className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                    {ingredients.map((item) => {
                      const isChecked = checkedIngredients.has(item.id);
                      return (
                        <li key={item.id} className="p-3 flex items-center gap-3">
                          <label className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleIngredientCheck(item.id)}
                              className="w-4 h-4 accent-[var(--accent)] rounded shrink-0 cursor-pointer"
                            />
                            <img
                              src={getIngredientThumbUrl(item.name)}
                              alt=""
                              loading="lazy"
                              className="w-9 h-9 rounded bg-[var(--surface-subtle)] object-contain shrink-0 p-0.5"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                            <span
                              className={`text-sm flex-1 min-w-0 [overflow-wrap:anywhere] ${
                                isChecked
                                  ? 'line-through text-[var(--ink-muted)]'
                                  : 'font-medium text-[var(--ink)]'
                              }`}
                            >
                              {item.name}
                              {item.measure && (
                                <span className="block text-xs font-mono text-[var(--ink-muted)] no-underline">
                                  {item.measure}
                                </span>
                              )}
                            </span>
                          </label>
                          <Link
                            to={`/ingredient/${encodeURIComponent(item.name)}`}
                            className="text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] shrink-0"
                            aria-label={`Find more recipes with ${item.name}`}
                          >
                            Recipes &rarr;
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-[var(--ink-muted)]">
                    No ingredient breakdown available for this entry.
                  </p>
                )}
              </section>

              <section className="lg:col-span-7" aria-labelledby="instructions-heading">
                <h2
                  id="instructions-heading"
                  className="font-display text-2xl font-bold text-[var(--ink)] mb-4"
                >
                  Preparation Method
                </h2>

                {instructions.length > 0 ? (
                  <ol className="space-y-4">
                    {instructions.map((step, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
                      >
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-xs font-bold tabular-nums shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed [overflow-wrap:anywhere]">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-sm text-[var(--ink-muted)]">
                    No written preparation instructions provided.
                  </p>
                )}
              </section>
            </div>
          </article>
        )
      )}
    </div>
  );
}
