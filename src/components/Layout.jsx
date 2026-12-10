import { Outlet, useLocation } from 'react-router-dom';
import Header, { AnnouncementBar } from './Header';
import Footer from './Footer';
import { BackToTop, CookieBanner, MobileCallButton, ScrollManager } from './Chrome';
import { LocalBusinessSchema } from './Seo';

/** Side rail on the left (desktop), content column on the right. */
export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen lg:pl-72">
      <LocalBusinessSchema />
      <ScrollManager />
      <Header />
      <div className="flex min-h-screen flex-col">
        <AnnouncementBar />
        {/* Keyed on the path so each route plays the page transition: a marigold line grows across, then the page rises in. */}
        <main id="main" tabIndex={-1} key={pathname} className="relative flex-1 outline-none">
          <div aria-hidden="true" className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-1 origin-left animate-grow bg-marigold lg:left-72" />
          <div className="animate-rise">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
      <MobileCallButton />
      <BackToTop />
      <CookieBanner />
    </div>
  );
}
