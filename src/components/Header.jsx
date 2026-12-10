import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { useFocusTrap, useOpenNow, useScrollLock, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

const allLinks = [{ label: 'Home', href: '/' }, ...site.nav, ...site.navMore];

/** Announcement strip at the top of the content column. Dismissible. */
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

function NavList({ onNavigate, size = 'rail' }) {
  return (
    <ul className={size === 'rail' ? 'space-y-0.5' : 'space-y-1'}>
      {allLinks.map((l, i) => (
        <li key={l.href}>
          <NavLink
            to={l.href}
            end={l.href === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              size === 'rail'
                ? `group flex min-h-[40px] items-center gap-3 rounded-[0.8rem_0.2rem_0.8rem_0.2rem] px-3 text-[0.93rem] font-semibold transition-colors ${
                    isActive ? 'bg-canvas text-ink' : 'text-mist hover:bg-ink-2 hover:text-canvas'
                  }`
                : `flex min-h-[52px] items-center gap-4 border-b border-line-dark py-2 text-[1.5rem] font-bold tracking-tight ${isActive ? 'text-marigold' : 'text-canvas'}`
            }
          >
            {({ isActive }) => (
              <>
                {size === 'rail' ? (
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-[0_100%_0_100%] transition-colors ${isActive ? 'bg-lagoon' : 'bg-line-dark group-hover:bg-marigold'}`}
                  />
                ) : (
                  <span className="w-6 text-xs font-bold text-mist">{String(i + 1).padStart(2, '0')}</span>
                )}
                {l.label}
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

/** Desktop: fixed side rail on ink. */
function SideRail() {
  const { open } = useOpenNow(site.hours, site.timeZone);
  return (
    <aside className="on-dark fixed inset-y-0 left-0 z-40 hidden w-72 flex-col overflow-y-auto border-r border-line-dark lg:flex">
      <div className="px-6 pb-6 pt-7">
        <Link to="/" aria-label="Dolel LLC, home" className="inline-block">
          <Logo tone="light" />
        </Link>
      </div>
      <nav aria-label="Main" className="flex-1 px-3">
        <NavList />
      </nav>
      <div className="space-y-4 px-6 pb-7 pt-6">
        <Link to="/quote" className="btn-marigold w-full">
          Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
        </Link>
        <a href={site.phoneHref} className="flex items-center gap-3 text-[0.95rem] font-bold hover:text-marigold">
          <span className="grid h-9 w-9 place-items-center rounded-[0.7rem_0.15rem_0.7rem_0.15rem] bg-ink-2 text-marigold">
            <Phone className="h-4 w-4" aria-hidden="true" />
          </span>
          {site.phoneDisplay}
        </a>
        <p className="flex items-center gap-2 text-xs font-semibold text-mist">
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${open ? 'bg-lagoon-soft' : 'bg-mist/50'}`} />
          {open ? 'Office open now' : 'Office closed now'}
        </p>
      </div>
    </aside>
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
        <NavList onNavigate={onClose} size="sheet" />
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
      <SideRail />
      <TopBar />
    </>
  );
}
