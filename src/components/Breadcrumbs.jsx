import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

function formatSegment(segment) {
  return decodeURIComponent(segment)
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function Breadcrumbs() {
  const { pathname } = useLocation();

  if (pathname === '/') {
    return null;
  }

  let crumbs;

  if (pathname.startsWith('/category/')) {
    const category = decodeURIComponent(pathname.slice('/category/'.length));
    crumbs = [
      { path: '/', label: 'Discover', isLast: false },
      { path: '/categories', label: 'Categories', isLast: false },
      { path: pathname, label: category, isLast: true },
    ];
  } else if (pathname.startsWith('/ingredient/')) {
    const ingredient = decodeURIComponent(pathname.slice('/ingredient/'.length));
    crumbs = [
      { path: '/', label: 'Discover', isLast: false },
      { path: '/ingredients', label: 'Ingredients', isLast: false },
      { path: pathname, label: ingredient, isLast: true },
    ];
  } else if (pathname.startsWith('/area/')) {
    const area = decodeURIComponent(pathname.slice('/area/'.length));
    crumbs = [
      { path: '/', label: 'Discover', isLast: false },
      { path: '/cuisines', label: 'Cuisines', isLast: false },
      { path: pathname, label: area, isLast: true },
    ];
  } else if (pathname.startsWith('/meal/')) {
    crumbs = [
      { path: '/', label: 'Discover', isLast: false },
      { path: pathname, label: 'Recipe Details', isLast: true },
    ];
  } else {
    let acc = '';
    const parts = pathname.split('/').filter(Boolean);
    crumbs = [
      { path: '/', label: 'Discover', isLast: parts.length === 0 },
      ...parts.map((part, index) => {
        acc += `/${part}`;
        return {
          path: acc,
          label: formatSegment(part),
          isLast: index === parts.length - 1,
        };
      }),
    ];
  }

  return (
    <nav aria-label="Breadcrumb" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <ol className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        {crumbs.map((crumb, index) => (
          <li key={crumb.path} className="inline-flex items-center gap-1.5 min-w-0">
            {index > 0 && (
              <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
            )}
            {crumb.isLast ? (
              <span
                aria-current="page"
                className="font-display italic font-medium text-[var(--ink)] truncate max-w-[16rem] sm:max-w-xs"
              >
                {crumb.label}
              </span>
            ) : (
              <Link
                to={crumb.path}
                className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors"
              >
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
