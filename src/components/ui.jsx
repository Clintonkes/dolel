import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, CalendarClock, ChevronDown, ShieldCheck, Star } from 'lucide-react';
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

/** Signature divider: a band of mowing stripes ending in a flare swath. */
export function SwathBand({ light = false, className = '' }) {
  return (
    <div aria-hidden="true" className={`relative h-4 w-full overflow-hidden ${light ? 'swath-light' : 'swath'} ${className}`}>
      <span className="swath-flare absolute inset-y-0 right-0 w-1/4 sm:w-40" />
    </div>
  );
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
 * Interior page header. Large type on the left, an optional aside on the
 * right, and the diagonal swath running off the bottom edge.
 */
export function PageHeader({ eyebrow, title, lede, aside, children }) {
  return (
    <header className="relative overflow-hidden border-b border-rule pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div aria-hidden="true" className="swath absolute -right-24 top-0 h-full w-[38%] origin-top-right skew-x-[-18deg] opacity-60 max-lg:hidden" />
      <div className="frame relative grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          {eyebrow && <Eyebrow className="animate-rise">{eyebrow}</Eyebrow>}
          <h1 className="mt-5 animate-rise text-mega">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl animate-rise text-lg text-sage sm:text-xl">{lede}</p>}
          {children}
        </div>
        {aside && <div className="animate-rise lg:col-span-4">{aside}</div>}
      </div>
    </header>
  );
}

const trustIcons = { insured: ShieldCheck, guarantee: BadgeCheck, years: CalendarClock, stars: Star };

/** Trust signals from site.trust. All are placeholders until confirmed. */
export function TrustBar({ className = '' }) {
  return (
    <section aria-labelledby="trust-heading" className={`border-y border-rule bg-oak-deep ${className}`}>
      <h2 id="trust-heading" className="sr-only">Why homeowners trust Dolel</h2>
      <ul className="frame grid grid-cols-2 divide-rule lg:grid-cols-4 lg:divide-x">
        {site.trust.map((t) => {
          const Icon = trustIcons[t.key] || BadgeCheck;
          return (
            <li key={t.key} className="flex items-start gap-3 py-6 lg:px-6 lg:first:pl-0">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-flare" aria-hidden="true" />
              <div>
                <p className="font-display text-[1.05rem] font-semibold leading-tight">{t.label}</p>
                <p className="mt-1 text-sm text-sage">{t.detail}</p>
                {t.placeholder && <span className="ph mt-2">Placeholder</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Closing call to action. Copy is passed in so each page says something different. */
export function CtaPanel({ title, body, primary = { to: '/quote', label: 'Get a free quote' }, secondary = true }) {
  return (
    <section className="frame py-20 sm:py-28">
      <Reveal className="focus-ink cut cut-xl relative overflow-hidden px-6 py-14 sm:px-12 sm:py-20 lg:px-20" style={{ '--c': '#FF6B2C' }}>
        <div aria-hidden="true" className="absolute -right-10 bottom-0 top-0 w-1/3 skew-x-[-18deg] opacity-25 max-md:hidden" style={{ background: 'repeating-linear-gradient(115deg, #101814 0 6px, transparent 6px 22px)' }} />
        <div className="relative max-w-3xl text-oak">
          <h2 className="text-huge">{title}</h2>
          {body && <p className="mt-5 max-w-xl text-lg">{body}</p>}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={primary.to} className="btn-oak">
              {primary.label} <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            {secondary && (
              <a href={site.phoneHref} className="inline-flex min-h-[44px] items-center border-b-2 border-oak font-display font-semibold">
                or call {site.phoneDisplay}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Accessible accordion item (button + region). */
export function Disclosure({ q, children, defaultOpen = false, light = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`border-b ${light ? 'border-rule-light' : 'border-rule'}`}>
      <h3 className="font-sans text-base">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-start justify-between gap-6 py-5 text-left font-display text-[1.15rem] font-semibold leading-snug sm:text-[1.25rem]"
        >
          <span>{q}</span>
          <span
            aria-hidden="true"
            className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center transition-transform duration-300 ${open ? 'rotate-180 bg-flare text-oak' : light ? 'bg-oak text-shell' : 'bg-fern text-shell'}`}
          >
            <ChevronDown className="h-4 w-4" />
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} hidden={!open} className={`pb-6 pr-12 ${light ? 'text-moss' : 'text-sage'}`}>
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
        {label} {optional && <span className="font-normal opacity-70">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-sm opacity-75">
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
