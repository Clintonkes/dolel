import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, CalendarClock, Minus, Phone, Plus, ShieldCheck, Star } from 'lucide-react';
import { site } from '@/config/site';
import { useReveal } from '@/lib/hooks';

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({ as: Tag = 'div', delay, className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} data-delay={delay} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, className = '', as: Tag = 'p' }) {
  return <Tag className={`tag ${className}`}>{children}</Tag>;
}

/** Owner-to-confirm marker. */
export function Ph({ children = 'Placeholder' }) {
  return <span className="ph">{children}</span>;
}

/** Decorative leaf, the signature motif. */
export function LeafGlyph({ className = 'h-6 w-6', color = 'bg-marigold' }) {
  return <span aria-hidden="true" className={`inline-block rounded-[0_100%_0_100%] ${color} ${className}`} />;
}

export function ArrowLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`btn-ghost ${className}`}>
      {children}
      <ArrowRight className="arrow" aria-hidden="true" />
    </Link>
  );
}

/**
 * Interior page header: a bento pair. A large title tile on paper, and an
 * aside tile (custom, or a default walk-through card on a leaf pattern).
 */
export function PageHeader({ eyebrow, title, lede, aside, children }) {
  return (
    <header className="frame pb-4 pt-8 sm:pt-12">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="leaf leaf-xl animate-rise p-7 sm:p-12 lg:col-span-8">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-mega">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl text-lg text-muted">{lede}</p>}
          {children}
        </div>
        <div className="fronds leaf-xl flex animate-rise items-end rounded-[3.25rem_0.3rem_3.25rem_0.3rem] p-4 sm:p-6 lg:col-span-4">
          {aside || (
            <div className="on-dark leaf leaf-lg w-full p-6" style={{ '--c': '#1E2140' }}>
              <p className="font-display text-lg font-bold">Free walk-through.</p>
              <p className="mt-1 text-[0.95rem] text-mist">A flat price in writing within one business day.</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link to="/quote" className="btn-marigold !min-h-[44px] !px-4 !text-[0.9rem]">
                  Get a quote
                </Link>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 text-[0.9rem] font-bold hover:text-marigold">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

const trustIcons = { insured: ShieldCheck, guarantee: BadgeCheck, years: CalendarClock, stars: Star };

/** Trust signals from site.trust, as a row of leaf tiles. All are placeholders until confirmed. */
export function TrustBar({ className = '' }) {
  return (
    <section aria-labelledby="trust-heading" className={`frame ${className}`}>
      <h2 id="trust-heading" className="sr-only">Why homeowners trust Dolel</h2>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {site.trust.map((t) => {
          const Icon = trustIcons[t.key] || BadgeCheck;
          return (
            <li key={t.key} className="leaf flex items-start gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[0.8rem_0.2rem_0.8rem_0.2rem] bg-sand text-lagoon">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold leading-tight">{t.label}</p>
                <p className="mt-1 text-sm text-muted">{t.detail}</p>
                {t.placeholder && <span className="ph mt-2">Placeholder</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Closing call to action on marigold. Copy is passed in so each page says something different. */
export function CtaPanel({ title, body, primary = { to: '/quote', label: 'Get a free quote' }, secondary = true }) {
  return (
    <section className="frame py-16 sm:py-24">
      <Reveal className="focus-on-accent leaf leaf-xl relative overflow-hidden px-7 py-12 text-ink sm:px-12 sm:py-16 lg:px-16" style={{ '--c': '#F4B63F' }}>
        <span aria-hidden="true" className="absolute -bottom-16 -right-10 h-64 w-64 rounded-[0_100%_0_100%] bg-ink/[0.07] max-sm:hidden" />
        <span aria-hidden="true" className="absolute -top-10 right-40 h-28 w-28 rounded-[0_100%_0_100%] bg-paper/40 max-md:hidden" />
        <div className="relative max-w-2xl">
          <h2 className="text-huge">{title}</h2>
          {body && <p className="mt-5 max-w-xl text-lg">{body}</p>}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={primary.to} className="btn-ink">
              {primary.label} <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            {secondary && (
              <a href={site.phoneHref} className="inline-flex min-h-[44px] items-center gap-2 font-bold underline decoration-2 underline-offset-4">
                <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Accessible accordion item (button + region), drawn as a leaf card. */
export function Disclosure({ q, children, defaultOpen = false, light = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`mb-2 rounded-[1.1rem_0.25rem_1.1rem_0.25rem] ${light ? 'bg-ink-2' : 'bg-paper'}`}>
      <h3 className="font-sans text-base">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-start justify-between gap-6 px-5 py-4 text-left text-[1.02rem] font-bold leading-snug sm:px-6 sm:text-[1.08rem]"
        >
          <span>{q}</span>
          <span
            aria-hidden="true"
            className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors ${open ? 'bg-marigold text-ink' : light ? 'bg-ink text-canvas' : 'bg-sand text-lagoon'}`}
          >
            {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} hidden={!open} className={`px-5 pb-5 pr-14 sm:px-6 ${light ? 'text-mist' : 'text-muted'}`}>
        {children}
      </div>
    </div>
  );
}

/** Labelled form field with error and hint wiring. */
export function Field({ id, label, error, hint, optional, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal opacity-75">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-sm opacity-80">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
