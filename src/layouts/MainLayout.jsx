import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTopButton from '../components/BackToTopButton';
import ToastContainer from '../components/ToastContainer';
import Breadcrumbs from '../components/Breadcrumbs';

export default function MainLayout() {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <Breadcrumbs />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTopButton />
      <ToastContainer />
    </div>
  );
}
