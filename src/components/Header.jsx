import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { useOpenNow, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

function AnnouncementBar() {
  const [dismissed, setDismissed] = useStoredState('sn-announce-v1', false);
  if (dismissed) return null;
  const a = site.announcement;
  return (
    <div className="relative bg-nova text-night">
      <div className="frame flex min-h-[40px] items-center justify-center gap-3 py-2 pr-12 text-center text-[0.82rem] font-medium">
        <p>
          {a.text}{' '}
          <Link to={a.href} className="whitespace-nowrap font-semibold underline decoration-1 underline-offset-4 hover:no-underline">
            {a.linkLabel} →
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center hover:bg-night/10 focus-visible:outline-night"
        aria-label="Dismiss announcement"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function OpenStatus() {
  const { open } = useOpenNow(site.hours, site.timeZone);
  return (
    <span className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-lichen">
      <span className={`h-1.5 w-1.5 ${open ? 'bg-nova' : 'bg-lichen/60'}`} aria-hidden="true" />
      {open ? 'Office open' : 'Office closed'}
    </span>
  );
}

/** Two offset bars, like stripes in a lawn, become an X when open. */
function MenuGlyph({ open }) {
  return (
    <span className="relative block h-3 w-7" aria-hidden="true">
      <span className={`absolute left-0 h-[2px] w-7 bg-current transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
      <span className={`absolute h-[2px] bg-current transition-all duration-300 ${open ? 'left-0 top-[5px] w-7 -rotate-45' : 'left-2 top-[10px] w-5'}`} />
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const overlayRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Overlay: lock scroll, trap focus, close on Escape, restore focus.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const toggle = toggleRef.current;
    const focusables = () => [toggle, ...overlayRef.current.querySelectorAll('a[href], button')];
    overlayRef.current.querySelector('a[href]')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const els = focusables();
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only z-[100] bg-nova px-4 py-3 font-semibold text-night focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <AnnouncementBar />
      <header className={`sticky top-0 transition-colors duration-300 ${open ? 'z-[70]' : 'z-50'} ${scrolled || open ? 'border-b border-rule bg-night/95 backdrop-blur' : 'border-b border-transparent bg-night'}`}>
        <div className="frame flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="text-bone" aria-label={`${site.shortName}, home`}>
            <Logo />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <nav aria-label="Quick links" className="flex items-center gap-7 text-[0.8rem] font-semibold uppercase tracking-[0.16em]">
              {site.nav.slice(0, 3).map((n) => (
                <NavLink key={n.href} to={n.href} className={({ isActive }) => `py-2 transition-colors hover:text-nova ${isActive ? 'text-nova' : ''}`}>
                  {n.label}
                </NavLink>
              ))}
            </nav>
            <div className="h-8 w-px bg-rule" aria-hidden="true" />
            <a href={site.phoneHref} className="group flex flex-col items-start">
              <OpenStatus />
              <span className="mt-0.5 font-semibold transition-colors group-hover:text-nova">{site.phoneDisplay}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/quote" className="btn-nova hidden !min-h-[44px] !px-5 sm:inline-flex">
              Request estimate
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="flex min-h-[44px] items-center gap-3 border border-bone/30 px-4 text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-nova hover:text-nova"
            >
              <span className="hidden xs:inline">{open ? 'Close' : 'Menu'}</span>
              <span className="sr-only xs:hidden">{open ? 'Close menu' : 'Open menu'}</span>
              <MenuGlyph open={open} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="site-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] animate-fade overflow-y-auto bg-night pt-[112px]"
        >
          <div className="mow pointer-events-none fixed inset-0" aria-hidden="true" />
          <div className="frame relative grid gap-12 py-10 lg:grid-cols-12 lg:py-16">
            <nav aria-label="Main" className="lg:col-span-7">
              <ol className="border-t border-rule">
                <li className="border-b border-rule">
                  <NavLink to="/" end className={({ isActive }) => `group flex items-baseline gap-5 py-4 ${isActive ? 'text-nova' : ''}`}>
                    <span className="w-8 text-xs font-semibold tracking-[0.18em] text-lichen">00</span>
                    <span className="font-display text-4xl transition-colors group-hover:text-nova sm:text-5xl">Home</span>
                  </NavLink>
                </li>
                {site.nav.map((n, i) => (
                  <li key={n.href} className="border-b border-rule" style={{ animationDelay: `${(i + 1) * 40}ms` }}>
                    <NavLink to={n.href} className={({ isActive }) => `group flex flex-wrap items-baseline gap-x-5 py-4 ${isActive ? 'text-nova' : ''}`}>
                      <span className="w-8 text-xs font-semibold tracking-[0.18em] text-lichen">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-4xl transition-colors group-hover:text-nova sm:text-5xl">{n.label}</span>
                      <span className="ml-auto hidden text-sm text-lichen md:inline">{n.note}</span>
                    </NavLink>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="grid content-start gap-10 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
              <div>
                <p className="label text-nova">Services</p>
                <ul className="mt-4 space-y-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="group inline-flex items-center gap-2 text-bone/85 hover:text-nova">
                        {s.name}
                        <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label text-nova">Talk to us</p>
                <a href={site.phoneHref} className="mt-4 flex items-center gap-3 font-display text-3xl hover:text-nova">
                  <Phone className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
                <dl className="mt-5 space-y-1 text-sm text-bone/75">
                  {site.hours.map((h) => (
                    <div key={h.label} className="flex justify-between gap-4 border-b border-rule py-1.5">
                      <dt>{h.short}</dt>
                      <dd>{h.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/quote" className="btn-nova">Request estimate</Link>
                  <Link to="/faq" className="btn-ghost">FAQ</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
