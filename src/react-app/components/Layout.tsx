import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import CustomCursor from '@/react-app/components/CustomCursor';
import VhsIntro from '@/react-app/components/VhsIntro';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import { scrollToId, scrollToTop } from '@/react-app/lib/scroll';

// Ao trocar de página: volta ao topo; se houver #âncora, rola até ela.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const t = setTimeout(() => {
        if (!scrollToId(id)) scrollToTop(true);
      }, 80);
      return () => clearTimeout(t);
    }
    scrollToTop(true);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <div className="app">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <ScrollManager />
      <CustomCursor />
      <VhsIntro />
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
