import { Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] mt-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display italic text-[1.25rem] font-semibold text-[var(--ink)]"
            >
              <UtensilsCrossed
                className="w-4 h-4 text-[var(--accent)]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>MealSearch</span>
            </Link>
            <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed">
              Seasonal dishes, regional cuisines, pantry ingredients, and saved recipes stored
              right in your browser.
            </p>
          </div>

          <div>
            <h2 className="font-display italic text-sm font-semibold text-[var(--ink)] mb-3">
              Browse
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  All Recipes
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/cuisines" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Global Cuisines
                </Link>
              </li>
              <li>
                <Link to="/ingredients" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Ingredients
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Saved Favorites
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display italic text-sm font-semibold text-[var(--ink)] mb-3">
              Popular Courses
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/category/Breakfast" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Breakfast
                </Link>
              </li>
              <li>
                <Link to="/category/Dessert" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Dessert
                </Link>
              </li>
              <li>
                <Link to="/category/Vegetarian" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Vegetarian
                </Link>
              </li>
              <li>
                <Link to="/category/Seafood" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Seafood
                </Link>
              </li>
              <li>
                <Link to="/category/Pasta" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Pasta
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display italic text-sm font-semibold text-[var(--ink)] mb-3">
              Directory & Legal
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/sitemap" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Sitemap
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Haroldrivail/react-test"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[var(--ink-muted)]">
          <p>&copy; {currentYear} MealSearch. Recipe catalog sourced from TheMealDB.</p>
          <p>Developed by Harold Dongmo</p>
        </div>
      </div>
    </footer>
  );
}
