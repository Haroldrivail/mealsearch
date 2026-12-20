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
        className="bg-[var(--accent-soft)] text-[var(--accent-text)] px-0.5 rounded-[2px]"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function MealCard({
  meal,
  highlightText = '',
  priority = false,
  as: HeadingTag = 'h2',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const metaParts = [meal.strArea, meal.strCategory].filter(Boolean);
  const metaLine = metaParts.join(' · ');

  return (
    <article className="editorial-card group flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[var(--surface-subtle)]">
        {meal.strMealThumb && !imgFailed ? (
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            loading={priority ? undefined : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)] p-4">
            <UtensilsCrossed className="w-8 h-8" aria-hidden="true" />
            <span className="text-xs font-medium">Preview unavailable</span>
          </div>
        )}

        <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch video tutorial for ${meal.strMeal}`}
              title="Watch video on YouTube"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--surface)]/90 backdrop-blur-sm text-[var(--signal)] hover:bg-[var(--surface)] transition-colors"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            </a>
          )}
          <FavoriteButton meal={meal} />
        </div>
      </div>

      <div className="pt-3.5 flex flex-col gap-1 min-w-0">
        {metaLine && (
          <p className="font-sans italic text-[0.8125rem] leading-snug text-[var(--herb)] [overflow-wrap:anywhere]">
            {metaLine}
          </p>
        )}

        <HeadingTag className="font-display text-[1.1875rem] font-semibold leading-[1.3] text-[var(--ink)] line-clamp-2 [overflow-wrap:anywhere]">
          <Link
            to={`/meal/${meal.idMeal}`}
            className="card-link transition-colors group-hover:text-[var(--accent-text)]"
          >
            <HighlightedTitle title={meal.strMeal} highlightText={highlightText} />
          </Link>
        </HeadingTag>
      </div>
    </article>
  );
}
