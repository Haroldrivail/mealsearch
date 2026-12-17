import { Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display text-lg font-bold text-[var(--ink)]"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)]">
                <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>MealSearch</span>
            </Link>
            <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed">
              Practical culinary index for browsing global dishes, exploring regional cuisines,
              checking ingredient pairings, and keeping a personal cookbook.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
              Browse
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  All Recipes
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/cuisines" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Global Cuisines
                </Link>
              </li>
              <li>
                <Link to="/ingredients" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Ingredients
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Saved Favorites
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
              Popular Categories
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/category/Breakfast" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Breakfast
                </Link>
              </li>
              <li>
                <Link to="/category/Dessert" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Dessert
                </Link>
              </li>
              <li>
                <Link to="/category/Vegetarian" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Vegetarian
                </Link>
              </li>
              <li>
                <Link to="/category/Seafood" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Seafood
                </Link>
              </li>
              <li>
                <Link to="/category/Pasta" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Pasta
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
              Project & Legal
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/sitemap" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Sitemap
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Haroldrivail/react-test"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[var(--ink-muted)]">
          <p>
            &copy; {currentYear} MealSearch. Recipe catalog sourced from TheMealDB.
          </p>
          <p>Developed by Harold Dongmo · Local browser cookbook storage</p>
        </div>
      </div>
    </footer>
  );
}
