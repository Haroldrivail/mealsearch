import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';
import { getIngredientThumbUrl } from '../utils/api';

export default function IngredientCard({ ingredient }) {
  const [imgFailed, setImgFailed] = useState(false);
  const name = ingredient?.strIngredient || '';

  return (
    <article className="editorial-card group flex flex-col">
      <div className="aspect-square w-full rounded-[2px] bg-[var(--surface-subtle)] flex items-center justify-center p-4 overflow-hidden">
        {!imgFailed && name ? (
          <img
            src={getIngredientThumbUrl(name)}
            alt={name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <UtensilsCrossed className="w-9 h-9 text-[var(--ink-muted)]" aria-hidden="true" />
        )}
      </div>

      <div className="pt-2.5 flex flex-col gap-0.5 min-w-0">
        <h2 className="font-display text-base font-semibold leading-snug text-[var(--ink)] [overflow-wrap:anywhere] line-clamp-2">
          <Link
            to={`/ingredient/${encodeURIComponent(name)}`}
            className="card-link transition-colors group-hover:text-[var(--accent-text)]"
          >
            {name}
          </Link>
        </h2>
      </div>
    </article>
  );
}
