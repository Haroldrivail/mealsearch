# MealSearch

Culinary recipe explorer built with React 19, React Router 7, Tailwind CSS v4, Lucide icons, and TheMealDB API.

## Features

- **Instant Recipe Discovery**: Immediate recipe grid with search debounce (`AbortController` cancellation), quick category chips, and bounded shuffle batches.
- **Categories, Cuisines & Pantry Directories**: Fast single-call filtered views with client sorting, A-Z ingredient directory pagination, and offline fallback dataset.
- **Interactive Recipe Cards**: Checked-off ingredient prep list, clipboard copy, tags, and preparation steps without forced login walls.
- **Local Cookbook & Profiles**: Favorites persisted reliably in `localStorage` for guests and named chef profiles, paired with accessible light/dark theming.
- **Dev QA Mode**: Pass `?data=worst` in development (`npm run dev`) to inspect long titles, unbreakable tokens, non-Latin scripts, missing fields, and pagination.

## Getting Started

```bash
npm install
cp .env.example .env   # optional — defaults to TheMealDB v1 endpoint
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint checks
