import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { BackToTop, CookieBanner, MobileCallButton, ScrollManager } from './Chrome';
import { LocalBusinessSchema } from './Seo';

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <LocalBusinessSchema />
      <ScrollManager />
      <Header />
      {/* Keyed on the path so each route plays the page transition: a swath wipes across, then the page rises in. */}
      <main id="main" tabIndex={-1} key={pathname} className="relative flex-1 outline-none">
        <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1.5 overflow-hidden">
          <div className="swath-flare h-full w-full animate-swipe" />
        </div>
        <div className="animate-rise">
          <Outlet />
        </div>
      </main>
      <Footer />
      <MobileCallButton />
      <BackToTop />
      <CookieBanner />
    </div>
  );
}
