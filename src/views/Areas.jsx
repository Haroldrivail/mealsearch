import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Search } from 'lucide-react';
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
    <div>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
              Culinary Atlas
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
              Global Cuisines
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
              Discover regional specialties and traditional culinary repertoires around the world.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <label htmlFor="cuisine-filter" className="sr-only">
              Filter cuisines
            </label>
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="cuisine-filter"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter region…"
              className="w-full min-h-[2.625rem] pl-10 pr-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-[var(--danger)]/40 bg-[var(--danger-soft)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
          >
            {error}
          </div>
        )}

        {isLoading ? (
          <LoadingIndicator label="Loading culinary regions…" />
        ) : filteredAreas.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 enter-surface">
            {filteredAreas.map((area) => {
              const code = AREA_CODES[area] || area.slice(0, 2).toUpperCase();
              return (
                <article
                  key={area}
                  className="card-interactive p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-sm font-bold">
                      {code}
                    </span>
                    <Globe className="w-4 h-4 text-[var(--ink-muted)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-[var(--ink)] [overflow-wrap:anywhere]">
                      <Link
                        to={`/area/${encodeURIComponent(area)}`}
                        className="card-link hover:text-[var(--accent)]"
                      >
                        {area}
                      </Link>
                    </h2>
                    <span className="text-xs font-semibold text-[var(--accent)]">
                      Browse recipes &rarr;
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-[var(--ink-muted)]">
            No cuisines match &ldquo;{query}&rdquo;.
          </p>
        )}
      </section>
    </div>
  );
}
