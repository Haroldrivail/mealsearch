import { useState } from 'react';
import { ChevronDown, ChevronUp, UtensilsCrossed } from 'lucide-react';
import { getIngredientThumbUrl } from '../utils/api';

export default function FullIngredientCard({ ingredient }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const CHARACTER_LIMIT = 240;

  const description =
    ingredient?.strDescription?.trim() || 'No detailed culinary notes available for this ingredient.';
  const hasLongDescription = description.length > CHARACTER_LIMIT;

  const displayedDescription =
    hasLongDescription && !isExpanded
      ? `${description.slice(0, CHARACTER_LIMIT).trimEnd()}…`
      : description;

  return (
    <section
      aria-label={`About ${ingredient?.strIngredient || 'ingredient'}`}
      className="pb-6 border-b border-[var(--border)]"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-36 sm:w-44 aspect-square shrink-0 rounded-[2px] bg-[var(--surface-subtle)] flex items-center justify-center p-4">
          {!imgFailed && ingredient?.strIngredient ? (
            <img
              src={getIngredientThumbUrl(ingredient.strIngredient)}
              alt={ingredient.strIngredient}
              fetchPriority="high"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <UtensilsCrossed className="w-10 h-10 text-[var(--ink-muted)]" aria-hidden="true" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-display italic text-sm text-[var(--herb)] mb-1">
            Pantry note
          </p>
          <h2 className="font-display text-2xl font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">
            {ingredient?.strIngredient}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-[65ch] [overflow-wrap:anywhere]">
            {displayedDescription}
          </p>
          {hasLongDescription && (
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-text)] hover:underline underline-offset-4 cursor-pointer"
            >
              <span>{isExpanded ? 'Show less' : 'Read full notes'}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
