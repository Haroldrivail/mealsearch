import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';
import { getIngredientThumbUrl } from '../utils/api';

export default function IngredientCard({ ingredient }) {
  const [imgFailed, setImgFailed] = useState(false);
  const name = ingredient?.strIngredient || '';

  return (
    <article className="card-interactive flex flex-col overflow-hidden h-full">
      <div className="aspect-square w-full bg-[var(--surface-subtle)] border-b border-[var(--border)] flex items-center justify-center p-4">
        {!imgFailed && name ? (
          <img
            src={getIngredientThumbUrl(name)}
            alt={name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain"
          />
        ) : (
          <UtensilsCrossed className="w-10 h-10 text-[var(--ink-muted)]" aria-hidden="true" />
        )}
      </div>

      <div className="p-4 flex flex-col flex-1 gap-1.5">
        <h2 className="font-display text-lg font-bold text-[var(--ink)] [overflow-wrap:anywhere] line-clamp-2">
          <Link
            to={`/ingredient/${encodeURIComponent(name)}`}
            className="card-link hover:text-[var(--accent)]"
          >
            {name}
          </Link>
        </h2>
        <span className="mt-auto pt-1 text-xs font-semibold text-[var(--accent)]">
          Browse recipes &rarr;
        </span>
      </div>
    </article>
  );
}
