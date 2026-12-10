import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Cookie, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useStoredState } from '@/lib/hooks';

/** Scrolls to top (or to a hash target) on route change, and moves focus to main. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}

/** Thumb-reach call button on phones. */
export function MobileCallButton() {
  return (
    <a
      href={site.phoneHref}
      className="btn-primary fixed bottom-4 left-4 z-40 !min-h-[54px] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.9)] md:hidden"
      aria-label={`Call Dolel at ${site.phoneDisplay}`}
    >
      <Phone aria-hidden="true" /> Call now
    </a>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`leaf fixed bottom-4 right-4 z-40 grid h-[54px] w-[54px] place-items-center text-ink shadow-lg transition duration-300 hover:text-lagoon md:bottom-8 md:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      style={{ '--r': '10px', '--c': '#ECE4D4' }}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

/** Cookie notice. The site sets no tracking cookies; this records the visitor's choice only. */
export function CookieBanner() {
  const [choice, setChoice] = useStoredState('dolel-cookies-v1', null);
  if (choice) return null;
  return (
    <section
      aria-label="Cookie notice"
      className="on-dark fixed bottom-24 left-3 right-3 z-50 max-w-md animate-rise border-l-4 border-lagoon p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] sm:bottom-6 sm:left-6 sm:right-auto md:bottom-8 md:left-8"
    >
      <div className="flex items-start gap-3">
        <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-marigold" aria-hidden="true" />
        <p className="text-[0.95rem]">
          <strong className="font-semibold">Small print, kept small.</strong> We store only your choices on this device, like closing this notice. No
          ad trackers. Read the <Link to="/privacy" className="link-u">privacy policy</Link>.
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 pl-8">
        <button type="button" onClick={() => setChoice('accepted')} className="btn-light !min-h-[44px] !px-5 !py-2 !text-[0.95rem]">
          Accept
        </button>
        <button type="button" onClick={() => setChoice('essential')} className="min-h-[44px] border-b-2 border-canvas px-2 text-[0.95rem] font-semibold hover:text-marigold">
          Essential only
        </button>
      </div>
    </section>
  );
}
