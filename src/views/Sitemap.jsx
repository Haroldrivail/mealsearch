import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  FileText,
  Globe,
  Home as HomeIcon,
  Layers,
  Scale,
  User,
  Utensils,
} from 'lucide-react';

const SITEMAP_SECTIONS = [
  {
    title: 'Primary Views',
    links: [
      {
        Icon: HomeIcon,
        name: 'Recipes Catalog',
        path: '/',
        description: 'Search meals, filter by quick categories, or shuffle random recipes.',
      },
      {
        Icon: Bookmark,
        name: 'Saved Favorites',
        path: '/favorites',
        description: 'Personal browser cookbook stored locally for quick kitchen access.',
      },
    ],
  },
  {
    title: 'Browse Directories',
    links: [
      {
        Icon: Layers,
        name: 'All Categories',
        path: '/categories',
        description: 'Explore dishes organized by course and main culinary category.',
        example: '/category/Dessert',
      },
      {
        Icon: Globe,
        name: 'Global Cuisines',
        path: '/cuisines',
        description: 'Browse regional repertoires and culinary traditions.',
        example: '/area/Italian',
      },
      {
        Icon: Utensils,
        name: 'Ingredients Directory',
        path: '/ingredients',
        description: 'Look up culinary ingredients and find recipes featuring them.',
        example: '/ingredient/Chicken',
      },
    ],
  },
  {
    title: 'Recipe & Profile',
    links: [
      {
        Icon: BookOpen,
        name: 'Sample Recipe Details',
        path: '/meal/52772',
        description: 'Ingredients checklist, preparation method, and quick copy action.',
      },
      {
        Icon: User,
        name: 'Chef Profile Sign In',
        path: '/login',
        description: 'Create or switch between local browser cookbook profiles.',
      },
    ],
  },
  {
    title: 'Documentation & Legal',
    links: [
      {
        Icon: FileText,
        name: 'Privacy Policy',
        path: '/privacy-policy',
        description: 'How MealSearch handles local storage and external API requests.',
      },
      {
        Icon: Scale,
        name: 'Terms of Service',
        path: '/terms-of-service',
        description: 'Terms governing use of recipe reference information.',
      },
    ],
  },
];

export default function Sitemap() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <header className="border-b border-[var(--border)] pb-5">
        <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
          Directory
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          Site Map
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
          Complete index of routes available across MealSearch.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 enter-surface">
        {SITEMAP_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface-subtle)]">
              <h2 className="font-display text-lg font-bold text-[var(--ink)]">
                {section.title}
              </h2>
            </div>

            <ul className="divide-y divide-[var(--border)]">
              {section.links.map((item) => {
                const Icon = item.Icon;
                return (
                  <li key={item.path} className="p-5 flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <Link
                        to={item.path}
                        className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      <p className="mt-1 text-sm text-[var(--ink-muted)]">{item.description}</p>
                      {item.example && (
                        <p className="mt-1.5 text-xs font-mono text-[var(--ink-muted)]">
                          Example:{' '}
                          <Link
                            to={item.example}
                            className="text-[var(--accent)] hover:underline"
                          >
                            {item.example}
                          </Link>
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
