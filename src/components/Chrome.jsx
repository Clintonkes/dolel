import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Phone } from 'lucide-react';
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

/** Thumb-reach call button on small screens (square, nova, bottom-left). */
export function MobileCallButton() {
  return (
    <a
      href={site.phoneHref}
      className="fixed bottom-4 left-4 z-40 flex h-14 items-center gap-2 rounded-full bg-lemon px-6 text-[0.95rem] font-semibold text-graphite shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] md:hidden"
      aria-label={`Call Supernova at ${site.phoneDisplay}`}
    >
      <Phone className="h-5 w-5" aria-hidden="true" /> Call
    </a>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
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
      className={`fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full border border-line bg-paper shadow-lg text-graphite transition duration-300 hover:border-graphite hover:text-lemon-ink md:bottom-8 md:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

/** Cookie notice. The site sets no tracking cookies; this records the visitor's choice only. */
export function CookieBanner() {
  const [choice, setChoice] = useStoredState('sn-cookies-v1', null);
  if (choice) return null;
  return (
    <section
      aria-label="Cookie notice"
      className="fixed inset-x-3 bottom-3 z-50 animate-enter rounded-card border border-line bg-paper text-graphite shadow-[0_20px_60px_-20px_rgba(44,45,42,0.45)] sm:inset-x-6 sm:bottom-6"
    >
      <div className="frame flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-3xl text-sm sm:text-[0.95rem]">
          <strong className="font-semibold">Cookies, briefly.</strong> This site uses your browser’s storage only to remember small choices, like closing
          this notice. No advertising trackers. See the <Link to="/privacy" className="link-u">privacy policy</Link>.
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => setChoice('accepted')} className="btn-ink !min-h-[44px] !py-2">Accept</button>
          <button type="button" onClick={() => setChoice('essential')} className="btn-line !min-h-[44px] !py-2">Essential only</button>
        </div>
      </div>
    </section>
  );
}
