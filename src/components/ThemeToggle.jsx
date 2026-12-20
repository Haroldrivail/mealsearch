import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

const THEME_STORAGE_KEY = 'mealsearch:theme';

function subscribe(callback) {
  if (typeof window === 'undefined') return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  window.addEventListener('storage', callback);
  return () => {
    observer.disconnect();
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot() {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function getServerSnapshot() {
  return 'light';
}

export default function ThemeToggle({ showLabel = false, className = '' }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDark = theme === 'dark';

  const handleToggle = () => {
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in private contexts.
    }
  };

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        className={`inline-flex items-center gap-2.5 w-full px-2.5 py-2 rounded-[2px] text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer ${className}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
        )}
        <span>{isDark ? 'Light edition' : 'Evening edition'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-[2px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer active:scale-[0.96] ${className}`}
    >
      {isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
    </button>
  );
}
