import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import LoadingIndicator from '../components/LoadingIndicator';
import { fetchAreas } from '../utils/api';

const AREA_CODES = {
  American: 'US',
  British: 'GB',
  Canadian: 'CA',
  Chinese: 'CN',
  Croatian: 'HR',
  Dutch: 'NL',
  Egyptian: 'EG',
  Filipino: 'PH',
  French: 'FR',
  Greek: 'GR',
  Indian: 'IN',
  Irish: 'IE',
  Italian: 'IT',
  Jamaican: 'JM',
  Japanese: 'JP',
  Kenyan: 'KE',
  Malaysian: 'MY',
  Mexican: 'MX',
  Moroccan: 'MA',
  Norwegian: 'NO',
  Polish: 'PL',
  Portuguese: 'PT',
  Russian: 'RU',
  Spanish: 'ES',
  Thai: 'TH',
  Tunisian: 'TN',
  Turkish: 'TR',
  Ukrainian: 'UA',
  Uruguayan: 'UY',
  Vietnamese: 'VN',
};

export default function Areas() {
  const [areas, setAreas] = useState([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchAreas({ signal: controller.signal })
      .then((result) => {
        setAreas(result.areas);
        setError(null);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setError(err.message || 'Unable to load cuisines.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const filteredAreas = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return areas;
    return areas.filter((area) => area.toLowerCase().includes(normalized));
  }, [areas, query]);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-8">
      <header className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-display italic text-[0.9375rem] text-[var(--accent-text)] mb-1">
            Culinary atlas
          </p>
          <h1 className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold text-[var(--ink)]">
            Global Cuisines
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
            Regional specialties and classic home-cooking traditions from around the world.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <label htmlFor="cuisine-filter" className="sr-only">
            Filter cuisines
          </label>
          <Search
            className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="cuisine-filter"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter region…"
            className="w-full min-h-[2.625rem] pl-9 pr-3 py-1.5 rounded-[2px] border border-[var(--border-control)] bg-[var(--surface)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
          />
        </div>
      </header>

      {error && (
        <div
          role="alert"
          className="border-l-2 border-[var(--danger)] bg-[var(--danger-soft)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
        >
          {error}
        </div>
      )}

      {isLoading ? (
        <LoadingIndicator label="Loading culinary regions…" />
      ) : filteredAreas.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2 enter-surface">
          {filteredAreas.map((area) => {
            const code = AREA_CODES[area] || area.slice(0, 2);
            return (
              <article
                key={area}
                className="card-interactive group py-5 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display italic text-sm text-[var(--herb)]">
                    {code}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--ink-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-display text-xl font-semibold text-[var(--ink)] [overflow-wrap:anywhere]">
                  <Link
                    to={`/area/${encodeURIComponent(area)}`}
                    className="card-link transition-colors group-hover:text-[var(--accent-text)]"
                  >
                    {area}
                  </Link>
                </h2>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-[var(--ink-muted)]">
          No cuisines match &ldquo;{query}&rdquo;.
        </p>
      )}
    </div>
  );
}
