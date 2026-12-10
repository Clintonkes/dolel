import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { useFocusTrap, useOpenNow, useScrollLock, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

const allLinks = [{ label: 'Home', href: '/' }, ...site.nav, ...site.navMore];

/** Announcement strip above the navigation. Dismissible. */
export function AnnouncementBar() {
  const { announcement: a } = site;
  const [dismissed, setDismissed] = useStoredState(`dolel-announce-${a.id}`, false);
  if (dismissed) return null;
  return (
    <div className="focus-on-accent bg-marigold text-ink">
      <div className="frame flex items-center justify-between gap-3 py-2 text-[0.85rem] font-semibold">
        <p className="min-w-0">
          <span className="max-sm:hidden">{a.text} </span>
          <span className="sm:hidden">Westside mowing routes are open. </span>
          <Link to={a.href} className="whitespace-nowrap underline decoration-2 underline-offset-4">
            {a.linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="-mr-2 grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-ink/10"
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function NavList({ onNavigate }) {
  return (
    <ul className="space-y-1">
      {allLinks.map((l, i) => (
        <li key={l.href}>
          <NavLink
            to={l.href}
            end={l.href === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex min-h-[52px] items-center gap-4 border-b border-line-dark py-2 text-[1.5rem] font-bold tracking-tight ${isActive ? 'text-marigold' : 'text-canvas'}`
            }
          >
            <span className="w-6 text-xs font-bold text-mist">{String(i + 1).padStart(2, '0')}</span>
            {l.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

const topLinkClass = ({ isActive }) =>
  `relative flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-[0.8rem_0.2rem_0.8rem_0.2rem] px-2.5 text-[0.93rem] font-semibold transition-colors xl:px-3 ${
    isActive ? 'bg-canvas text-ink' : 'text-mist hover:bg-ink-2 hover:text-canvas'
  }`;

/** Desktop "More" dropdown for the secondary links. Closes on Escape, outside click or navigation. */
function MoreMenu() {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const button = useRef(null);
  const { pathname } = useLocation();
  const active = site.navMore.some((l) => pathname.startsWith(l.href));
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="more-menu"
        className={topLinkClass({ isActive: active })}
      >
        More
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <ul
          id="more-menu"
          className="leaf absolute right-0 top-full mt-3 w-56 animate-fade space-y-0.5 border border-line-dark p-2 shadow-2xl"
          style={{ '--c': '#2B2F55', '--r': '1.25rem' }}
        >
          {site.navMore.map((l) => (
            <li key={l.href}>
              <NavLink to={l.href} className={topLinkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Desktop: full-width sticky navigation bar on ink, above the page. */
function DesktopBar() {
  const { open } = useOpenNow(site.hours, site.timeZone);
  return (
    <div className="on-dark sticky top-0 z-40 hidden border-b border-line-dark lg:block">
      <div className="frame flex h-[4.75rem] items-center gap-4 xl:gap-6">
        <Link to="/" aria-label="Dolel LLC, home" className="shrink-0">
          <Logo tone="light" />
        </Link>
        <nav aria-label="Main" className="mx-auto">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {site.nav.map((l) => (
              <li key={l.href}>
                <NavLink to={l.href} className={topLinkClass}>
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <MoreMenu />
            </li>
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-5">
          <a href={site.phoneHref} className="hidden items-center gap-2.5 text-[0.93rem] font-bold hover:text-marigold xl:flex">
            <span className="relative grid h-9 w-9 place-items-center rounded-[0.7rem_0.15rem_0.7rem_0.15rem] bg-ink-2 text-marigold">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span
                aria-hidden="true"
                className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink ${open ? 'bg-lagoon-soft' : 'bg-mist/50'}`}
              />
            </span>
            <span className="flex flex-col leading-tight">
              {site.phoneDisplay}
              <span className="text-[0.7rem] font-semibold text-mist">{open ? 'Office open now' : 'Office closed now'}</span>
            </span>
          </a>
          <Link to="/quote" className="btn-marigold !min-h-[46px] !px-5 !text-[0.9rem]">
            <span>Get a <span className="max-xl:hidden">free </span>quote</span> <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose }) {
  const panel = useRef(null);
  useScrollLock(open);
  useFocusTrap(panel, open, onClose);
  if (!open) return null;
  return (
    <div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="on-dark fixed inset-0 z-[70] flex animate-fade flex-col overflow-y-auto lg:hidden"
    >
      <div className="flex items-center justify-between px-5 pt-4">
        <Link to="/" onClick={onClose} aria-label="Dolel LLC, home">
          <Logo tone="light" />
        </Link>
        <button type="button" onClick={onClose} data-autofocus className="grid h-12 w-12 place-items-center rounded-full bg-ink-2" aria-label="Close menu">
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Mobile" className="flex-1 px-5 pb-8 pt-6">
        <NavList onNavigate={onClose} />
        <div className="mt-8 grid gap-3">
          <Link to="/quote" onClick={onClose} className="btn-marigold w-full">
            Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <a href={site.phoneHref} className="btn-light !px-3">
              <Phone aria-hidden="true" /> Call
            </a>
            <a href={site.emailHref} className="btn-light !px-3">
              <Mail aria-hidden="true" /> Email
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}

/** Mobile and tablet: sticky top bar with a menu sheet. */
function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenuOpen(false), [pathname]);
  return (
    <>
      <div className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
          <Link to="/" aria-label="Dolel LLC, home">
            <Logo sub={false} />
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/quote" className="btn-primary !min-h-[44px] !px-4 !text-[0.85rem] max-sm:hidden">
              Get a quote
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-[0.9rem_0.2rem_0.9rem_0.2rem] bg-ink text-canvas"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

export default function Header() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[80] -translate-y-24 rounded-md bg-marigold px-5 py-3 font-bold text-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <DesktopBar />
      <TopBar />
    </>
  );
}
