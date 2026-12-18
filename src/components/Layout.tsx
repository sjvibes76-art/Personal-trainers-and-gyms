import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { FreePassModal } from './FreePassModal';
import { FloatingWidgets } from './FloatingWidgets';

export function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FC] text-[#1B1B24]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[2000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#7C3AED] focus:text-white focus:text-sm"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1 pb-14 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <FloatingWidgets />
      <FreePassModal />
    </div>
  );
}
