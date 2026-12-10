import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { useFocusTrap, useScrollLock, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

function AnnouncementBar({ hidden }) {
  const { announcement: a } = site;
  const [dismissed, setDismissed] = useStoredState(`dolel-announce-${a.id}`, false);
  if (dismissed) return null;
  return (
    <div
      className={`focus-ink overflow-hidden bg-flare text-oak transition-[max-height] duration-300 ${hidden ? 'max-h-0' : 'max-h-24'}`}
      aria-hidden={hidden || undefined}
      inert={hidden ? '' : undefined}
    >
      <div className="frame flex items-center justify-between gap-3 py-2 text-[0.9rem] font-medium">
        <p className="min-w-0">
          <span className="max-sm:hidden">{a.text} </span>
          <span className="sm:hidden">Westside mowing routes are open. </span>
          <Link to={a.href} className="whitespace-nowrap font-semibold underline decoration-2 underline-offset-4">
            {a.linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="-mr-2 grid h-9 w-9 shrink-0 place-items-center hover:bg-oak/10"
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

const linkBase = 'relative inline-flex min-h-[44px] items-center px-3 text-[0.95rem] font-medium transition-colors';
const linkClass = ({ isActive }) =>
  `${linkBase} ${isActive ? 'text-flare-soft after:absolute after:inset-x-3 after:bottom-1.5 after:h-[3px] after:swath-flare' : 'text-shell/85 hover:text-shell'}`;

function MoreMenu() {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const { pathname } = useLocation();
  const active = site.navMore.some((l) => pathname.startsWith(l.href));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (!wrap.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        wrap.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative" onBlur={(e) => !wrap.current?.contains(e.relatedTarget) && setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="more-menu"
        onClick={() => setOpen((o) => !o)}
        className={`${linkBase} gap-1 ${active ? 'text-flare-soft' : 'text-shell/85 hover:text-shell'}`}
      >
        More <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <ul
        id="more-menu"
        hidden={!open}
        className="cut absolute left-1/2 top-full mt-3 w-56 -translate-x-1/2 p-2 shadow-2xl shadow-black/50"
      >
        {site.navMore.map((l) => (
          <li key={l.href}>
            <NavLink
              to={l.href}
              className={({ isActive }) =>
                `flex min-h-[44px] items-center justify-between px-4 text-[0.95rem] font-medium hover:bg-fern-2 ${isActive ? 'text-flare-soft' : 'text-shell'}`
              }
            >
              {l.label}
              <ArrowRight className="h-4 w-4 opacity-60" aria-hidden="true" />
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileMenu({ open, onClose }) {
  const panel = useRef(null);
  useScrollLock(open);
  useFocusTrap(panel, open, onClose);
  if (!open) return null;
  const links = [{ label: 'Home', href: '/' }, ...site.nav, ...site.navMore];
  return (
    <div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[70] flex animate-fade flex-col overflow-y-auto bg-oak lg:hidden"
    >
      <div aria-hidden="true" className="swath pointer-events-none absolute -right-20 top-0 h-full w-1/2 skew-x-[-18deg] opacity-40" />
      <div className="relative flex items-center justify-between px-5 pt-5">
        <Link to="/" onClick={onClose} aria-label="Dolel LLC, home">
          <Logo />
        </Link>
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          className="grid h-12 w-12 place-items-center bg-fern text-shell"
          aria-label="Close menu"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Mobile" className="relative flex-1 px-5 pb-8 pt-8">
        <ul className="space-y-1">
          {links.map((l, i) => (
            <li key={l.href}>
              <NavLink
                to={l.href}
                end={l.href === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex min-h-[52px] items-baseline gap-4 border-b border-rule py-2 font-display text-[1.75rem] font-semibold tracking-tight ${isActive ? 'text-flare' : 'text-shell'}`
                }
              >
                <span className="w-7 font-sans text-xs font-semibold text-sage">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          <Link to="/quote" onClick={onClose} className="btn-flare w-full">
            Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <a href={site.phoneHref} className="btn-shell !px-3">
              <Phone aria-hidden="true" /> Call
            </a>
            <a href={site.emailHref} className="btn-shell !px-3">
              <Mail aria-hidden="true" /> Email
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[80] -translate-y-24 bg-flare px-5 py-3 font-semibold text-oak transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="fixed inset-x-0 top-0 z-50">
        <AnnouncementBar hidden={scrolled} />
        <div className="px-3 pt-3 sm:px-5">
          <header
            className={`mx-auto flex max-w-frame items-center justify-between gap-3 rounded-full border py-1.5 pl-4 pr-1.5 backdrop-blur-md transition-colors duration-300 sm:pl-6 ${
              scrolled ? 'border-rule bg-oak/90 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)]' : 'border-shell/10 bg-oak/60'
            }`}
          >
            <Link to="/" aria-label="Dolel LLC, home" className="shrink-0">
              <Logo />
            </Link>
            <nav aria-label="Main" className="max-lg:hidden">
              <ul className="flex items-center">
                {site.nav.map((l) => (
                  <li key={l.href}>
                    <NavLink to={l.href} className={linkClass}>
                      {l.label}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <MoreMenu />
                </li>
              </ul>
            </nav>
            <div className="flex items-center gap-1.5">
              <a
                href={site.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 px-3 text-[0.95rem] font-semibold text-shell hover:text-flare max-xl:hidden"
              >
                <Phone className="h-4 w-4 text-flare" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <Link to="/quote" className="btn-flare !min-h-[44px] !px-5 !text-[0.95rem] max-sm:hidden">
                Get a quote
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="grid h-11 w-11 place-items-center rounded-full bg-shell text-oak lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </header>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
