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
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 lg:pt-12 pb-16">
      {isLoading ? (
        <LoadingIndicator label="Loading recipe…" />
      ) : error ? (
        <div className="border-l-2 border-[var(--danger)] bg-[var(--danger-soft)] p-6 max-w-lg mx-auto">
          <p className="text-base font-semibold text-[var(--danger)]">{error}</p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center px-5 py-2.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
          >
            Back to recipes
          </Link>
        </div>
      ) : (
        meal && (
          <article className="space-y-10 enter-surface">
            <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-6 aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[var(--surface-subtle)]">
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

              <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
                {(meal.strArea || meal.strCategory) && (
                  <div className="flex flex-wrap items-center gap-2 font-display italic text-[0.9375rem]">
                    {meal.strArea && (
                      <Link
                        to={`/area/${encodeURIComponent(meal.strArea)}`}
                        className="text-[var(--herb)] hover:underline underline-offset-4"
                      >
                        {meal.strArea} cuisine
                      </Link>
                    )}
                    {meal.strArea && meal.strCategory && (
                      <span className="text-[var(--ink-muted)]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    {meal.strCategory && (
                      <Link
                        to={`/category/${encodeURIComponent(meal.strCategory)}`}
                        className="text-[var(--accent-text)] hover:underline underline-offset-4"
                      >
                        {meal.strCategory}
                      </Link>
                    )}
                  </div>
                )}

                <div className="flex items-start justify-between gap-4">
                  <h1 className="font-display text-[clamp(1.75rem,1.25rem+1.8vw,2.75rem)] font-semibold text-[var(--ink)] leading-[1.15] [overflow-wrap:anywhere]">
                    {meal.strMeal}
                  </h1>
                  <FavoriteButton meal={meal} className="shrink-0 border border-[var(--border)]" />
                </div>

                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-[var(--ink-muted)]">
                    {tags.map((tag) => (
                      <span key={tag} className="italic [overflow-wrap:anywhere] max-w-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyIngredients}
                    disabled={ingredients.length === 0}
                    className="inline-flex items-center justify-center gap-2 min-w-[10.5rem] px-5 py-2.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] disabled:opacity-50 transition-colors cursor-pointer active:scale-[0.98]"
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
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] border border-[var(--border-control)] bg-transparent text-sm font-semibold text-[var(--signal)] hover:border-[var(--signal)] hover:bg-[var(--signal-soft)] transition-colors"
                    >
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>Watch tutorial</span>
                    </a>
                  )}
                </div>
              </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-[var(--border)]">
              <section className="lg:col-span-5" aria-labelledby="ingredients-heading">
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[var(--border)] mb-2">
                  <h2
                    id="ingredients-heading"
                    className="font-display text-2xl font-semibold text-[var(--ink)]"
                  >
                    Ingredients
                  </h2>
                  <span className="text-sm italic tabular-nums text-[var(--ink-muted)]">
                    {checkedIngredients.size} of {ingredients.length} prepped
                  </span>
                </div>

                {ingredients.length > 0 ? (
                  <ul className="divide-y divide-[var(--border)]">
                    {ingredients.map((item) => {
                      const isChecked = checkedIngredients.has(item.id);
                      return (
                        <li key={item.id} className="py-3 flex items-center gap-3">
                          <label className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleIngredientCheck(item.id)}
                              className="w-4 h-4 accent-[var(--herb)] rounded-[2px] shrink-0 cursor-pointer"
                            />
                            <img
                              src={getIngredientThumbUrl(item.name)}
                              alt=""
                              loading="lazy"
                              className="w-9 h-9 rounded-[2px] bg-[var(--surface-subtle)] object-contain shrink-0 p-0.5"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                            <span
                              className={`text-sm flex-1 min-w-0 [overflow-wrap:anywhere] ${
                                isChecked
                                  ? 'line-through text-[var(--ink-muted)]'
                                  : 'font-semibold text-[var(--ink)]'
                              }`}
                            >
                              {item.name}
                              {item.measure && (
                                <span className="block text-xs font-normal italic text-[var(--ink-muted)] no-underline">
                                  {item.measure}
                                </span>
                              )}
                            </span>
                          </label>
                          <Link
                            to={`/ingredient/${encodeURIComponent(item.name)}`}
                            className="text-xs font-semibold text-[var(--accent-text)] hover:underline underline-offset-4 shrink-0"
                            aria-label={`Find more recipes with ${item.name}`}
                          >
                            More &rarr;
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-[var(--ink-muted)] pt-3">
                    No ingredient breakdown available for this entry.
                  </p>
                )}
              </section>

              <section className="lg:col-span-7" aria-labelledby="instructions-heading">
                <h2
                  id="instructions-heading"
                  className="font-display text-2xl font-semibold text-[var(--ink)] pb-3 border-b border-[var(--border)] mb-2"
                >
                  Preparation Method
                </h2>

                {instructions.length > 0 ? (
                  <ol className="divide-y divide-[var(--border)]">
                    {instructions.map((step, index) => (
                      <li key={index} className="py-5 flex items-start gap-5">
                        <span className="font-display italic text-xl font-semibold tabular-nums text-[var(--accent-text)] w-8 shrink-0 leading-snug">
                          {index + 1}.
                        </span>
                        <p className="text-[0.9375rem] sm:text-base text-[var(--ink)] leading-relaxed max-w-[62ch] [overflow-wrap:anywhere]">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-sm text-[var(--ink-muted)] pt-3">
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
