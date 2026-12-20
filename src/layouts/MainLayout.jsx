import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTopButton from '../components/BackToTopButton';
import ToastContainer from '../components/ToastContainer';
import Breadcrumbs from '../components/Breadcrumbs';

export default function MainLayout() {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[260px_minmax(0,1fr)] bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <div className="min-w-0 flex flex-col min-h-dvh">
        <Breadcrumbs />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <BackToTopButton />
      <ToastContainer />
    </div>
  );
}
