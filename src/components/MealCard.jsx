import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, UtensilsCrossed } from 'lucide-react';
import FavoriteButton from './FavoriteButton';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedTitle({ title, highlightText }) {
  if (!highlightText || !title.toLowerCase().includes(highlightText.toLowerCase())) {
    return title;
  }
  const safePattern = new RegExp(`(${escapeRegExp(highlightText)})`, 'gi');
  const parts = title.split(safePattern);

  return parts.map((part, index) =>
    part.toLowerCase() === highlightText.toLowerCase() ? (
      <mark
        key={`${part}-${index}`}
        className="bg-[var(--accent-soft)] text-[var(--accent)] px-0.5 rounded"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function MealCard({ meal, highlightText = '', priority = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  const excerpt = meal.strInstructions
    ? meal.strInstructions.replace(/\s+/g, ' ').trim().slice(0, 110)
    : '';

  return (
    <article className="card-interactive flex flex-col overflow-hidden h-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-subtle)] border-b border-[var(--border)]">
        {meal.strMealThumb && !imgFailed ? (
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            loading={priority ? undefined : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)] p-4">
            <UtensilsCrossed className="w-8 h-8" aria-hidden="true" />
            <span className="text-xs font-medium">Recipe preview unavailable</span>
          </div>
        )}

        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch video tutorial for ${meal.strMeal}`}
              title="Watch video on YouTube"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 text-[var(--signal)] hover:bg-[var(--signal)] hover:text-white transition-colors"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            </a>
          )}
          <FavoriteButton meal={meal} />
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        {(meal.strCategory || meal.strArea) && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            {meal.strCategory && (
              <span className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
                {meal.strCategory}
              </span>
            )}
            {meal.strArea && (
              <span className="px-2 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink-muted)] border border-[var(--border)]">
                {meal.strArea}
              </span>
            )}
          </div>
        )}

        <h2 className="font-display text-lg font-bold leading-snug text-[var(--ink)] line-clamp-2 [overflow-wrap:anywhere]">
          <Link to={`/meal/${meal.idMeal}`} className="card-link hover:text-[var(--accent)]">
            <HighlightedTitle title={meal.strMeal} highlightText={highlightText} />
          </Link>
        </h2>

        {excerpt ? (
          <p className="text-sm text-[var(--ink-muted)] line-clamp-2 [overflow-wrap:anywhere]">
            {excerpt}
            {meal.strInstructions && meal.strInstructions.length > 110 ? '…' : ''}
          </p>
        ) : (
          <p className="text-sm text-[var(--ink-muted)]">
            Open recipe card for ingredients and preparation steps.
          </p>
        )}

        <div className="mt-auto pt-2 text-xs font-semibold text-[var(--accent)]">
          View recipe &rarr;
        </div>
      </div>
    </article>
  );
}
