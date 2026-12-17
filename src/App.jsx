import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { AuthProvider } from './contexts/AuthContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { ToastProvider } from './contexts/ToastContext';
import Home from './views/Home';
import Ingredients from './views/Ingredients';
import MealsByIngredient from './views/MealsByIngredient';
import MealDetails from './views/MealDetails';
import Login from './views/Login';
import Categories from './views/Categories';
import CategoryMeals from './views/CategoryMeals';
import Areas from './views/Areas';
import AreaMeals from './views/AreaMeals';
import Favorites from './views/Favorites';
import Sitemap from './views/Sitemap';
import PrivacyPolicy from './views/PrivacyPolicy';
import TermsOfService from './views/TermsOfService';
import NotFound from './views/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <FavoritesProvider>
          <ScrollToTop />
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/ingredients" element={<Ingredients />} />
              <Route path="/ingredient/:ingredient" element={<MealsByIngredient />} />
              <Route path="/meal/:id" element={<MealDetails />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/category/:category" element={<CategoryMeals />} />
              <Route path="/cuisines" element={<Areas />} />
              <Route path="/area/:area" element={<AreaMeals />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/sitemap" element={<Sitemap />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </FavoritesProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
