import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { useOpenNow, useStoredState } from '@/lib/hooks';
import Logo from './Logo';
import { Nova } from './ui';

function AnnouncementBar() {
  const [dismissed, setDismissed] = useStoredState('sn-announce-v1', false);
  if (dismissed) return null;
  const a = site.announcement;
  return (
    <div className="on-dark relative bg-graphite text-paper">
      <div className="frame flex min-h-[42px] items-center justify-center gap-3 py-2 pr-12 text-center text-[0.85rem]">
        <Nova className="hidden h-3.5 w-3.5 sm:inline-block" />
        <p>
          {a.text}{' '}
          <Link to={a.href} className="whitespace-nowrap font-semibold text-lemon underline decoration-1 underline-offset-4 hover:no-underline">
            {a.linkLabel} →
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full hover:bg-paper/10"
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
    <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-stone">
      <span className={`h-2 w-2 rounded-full ${open ? 'bg-lemon ring-2 ring-lemon-soft' : 'bg-ash-3'}`} aria-hidden="true" />
      {open ? 'Open now' : 'Closed now'}
    </span>
  );
}

const linkCls = ({ isActive }) =>
  `relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors hover:bg-ash ${isActive ? 'bg-ash text-graphite' : 'text-graphite/80'}`;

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
      <a href="#main" className="sr-only z-[100] rounded-full bg-lemon px-5 py-3 font-semibold text-graphite focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <AnnouncementBar />
      <header
        className={`sticky top-0 transition-[background-color,box-shadow] duration-300 ${open ? 'z-[70] bg-paper' : 'z-50'} ${
          scrolled && !open ? 'bg-paper/90 shadow-[0_1px_0_#E2E0D9] backdrop-blur-md' : 'bg-paper'
        }`}
      >
        {/* Split navigation: links left, logo centred, contact right. */}
        <div className="frame grid h-[80px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {site.nav.slice(0, 4).map((n) => (
              <NavLink key={n.href} to={n.href} className={linkCls}>
                {n.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/" className="justify-self-start lg:justify-self-center" aria-label={`${site.name}, home`}>
            <Logo />
          </Link>

          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <a href={site.phoneHref} className="mr-2 hidden flex-col items-end xl:flex">
              <OpenStatus />
              <span className="text-[0.95rem] font-semibold hover:underline">{site.phoneDisplay}</span>
            </a>
            <Link to="/quote" className="btn-lemon hidden !min-h-[46px] !px-6 sm:inline-flex">
              Free estimate
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-[46px] w-[46px] place-items-center rounded-full bg-graphite text-paper transition-colors hover:bg-lemon hover:text-graphite"
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-transform duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="site-menu" ref={overlayRef} role="dialog" aria-modal="true" aria-label="Site menu" className="fixed inset-0 z-[60] animate-fade overflow-y-auto bg-paper pt-[122px]">
          <div className="halo pointer-events-none fixed inset-0" aria-hidden="true" />
          <div className="frame relative grid gap-10 pb-12 lg:grid-cols-12">
            <nav aria-label="Main" className="lg:col-span-7">
              <ul className="grid gap-1">
                {[{ label: 'Home', href: '/', note: 'Start here' }, ...site.nav].map((n) => (
                  <li key={n.href}>
                    <NavLink
                      to={n.href}
                      end={n.href === '/'}
                      className={({ isActive }) => `group flex items-center gap-x-5 rounded-2xl px-4 py-3 transition-colors hover:bg-ash ${isActive ? 'bg-ash' : ''}`}
                    >
                      <span className="font-display text-4xl sm:text-5xl">{n.label}</span>
                      <span className="ml-auto hidden text-sm text-stone md:inline">{n.note}</span>
                      <ArrowUpRight className="ml-auto h-6 w-6 shrink-0 text-stone transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:ml-0" aria-hidden="true" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="grid content-start gap-6 lg:col-span-4 lg:col-start-9">
              <div className="rounded-card bg-ash p-6">
                <p className="label text-stone">Services</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="inline-block rounded-full bg-paper px-3.5 py-1.5 text-sm hover:bg-lemon">
                        {s.short}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="on-dark rounded-card bg-graphite p-6 text-paper">
                <p className="label text-paper/70">Talk to us</p>
                <a href={site.phoneHref} className="mt-4 flex items-center gap-3 font-display text-3xl hover:text-lemon">
                  <Phone className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
                <dl className="mt-5 space-y-1 text-sm text-paper/75">
                  {site.hours.map((h) => (
                    <div key={h.label} className="flex justify-between gap-4 border-b border-paper/10 py-1.5">
                      <dt>{h.short}</dt>
                      <dd>{h.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Link to="/quote" className="btn-lemon">Free estimate</Link>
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
