import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BrickWall, Building2, Leaf, Minus, PencilRuler, Plus, Scissors, Shovel, Trees, Wind } from 'lucide-react';
import { useReveal } from '@/lib/hooks';

// Explicit map (not `import *`) so unused icons are tree-shaken out.
const ICONS = { BrickWall, Building2, Leaf, PencilRuler, Scissors, Shovel, Trees, Wind };

/** Renders a lucide icon by name (names stored in data files). */
export function Icon({ name, className = 'h-6 w-6', strokeWidth = 1.4 }) {
  const C = ICONS[name] || Leaf;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

/** Dashed chip marking content the owner must confirm before launch. */
export function Ph({ children = 'Placeholder', className = '' }) {
  return (
    <span className={`chip-ph ${className}`} title="Placeholder: replace before launch">
      {children}
    </span>
  );
}

/** Wraps children in an element that fades up when scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={delay ? { '--d': `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

/** Photo frame whose cover wipes away when it scrolls into view. */
export function WipeFrame({ className = '', delay = 0, children }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`wipe overflow-hidden ${className}`} style={delay ? { '--d': `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/** Lemon nova glyph: the signature motif. */
export function Nova({ className = 'h-5 w-5' }) {
  return <span aria-hidden="true" className={`clip-star inline-block shrink-0 bg-lemon ${className}`} />;
}

/** The signature divider: a lemon nova on a hairline. */
export function StripeRule({ className = '', tone = 'lemon' }) {
  if (tone === 'ink') return <div aria-hidden="true" className={`h-1.5 bg-graphite ${className}`} />;
  return (
    <div aria-hidden="true" className={`flex items-center gap-2 ${className}`}>
      <Nova className="h-5 w-5" />
      <span className="h-px flex-1 bg-graphite/25" />
    </div>
  );
}

export function ArrowLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.16em] ${className}`}>
      <span className="border-b border-current pb-1">{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export function Arrow() {
  return <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />;
}

/**
 * Inner-page opening: a rounded ash panel with a lemon halo and a large
 * outlined nova; each page passes its own aside content.
 */
export function PageHead({ label, title, intro, children, className = '' }) {
  return (
    <header className={`frame pt-4 sm:pt-6 ${className}`}>
      <div className="halo relative overflow-hidden rounded-[2rem] bg-ash sm:rounded-[2.5rem]">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute -right-16 -top-16 hidden h-80 w-80 animate-spin-slow text-graphite/10 lg:block">
          <path d="M50 2 56 44 98 50 56 56 50 98 44 56 2 50 44 44Z" fill="none" stroke="currentColor" strokeWidth=".6" />
          <path d="M50 18 53 47 82 50 53 53 50 82 47 53 18 50 47 47Z" fill="none" stroke="currentColor" strokeWidth=".6" transform="rotate(45 50 50)" />
        </svg>
        <div className="relative grid gap-10 px-6 pb-12 pt-12 sm:px-12 sm:pb-16 sm:pt-16 lg:grid-cols-12 lg:px-16 lg:pb-20 lg:pt-20">
          <div className="lg:col-span-8">
            <p className="label animate-enter text-stone">{label}</p>
            <h1 className="mt-6 animate-enter text-huge [animation-delay:80ms]">{title}</h1>
            {intro && <p className="mt-6 max-w-2xl animate-enter text-lg text-graphite/75 [animation-delay:160ms] sm:text-xl">{intro}</p>}
          </div>
          {children && <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:items-end">{children}</div>}
        </div>
      </div>
    </header>
  );
}

/** Accessible accordion item (button + region). */
export function AccordionItem({ q, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`mb-3 rounded-2xl border transition-colors ${open ? 'border-graphite/15 bg-paper shadow-[0_10px_30px_-18px_rgba(44,45,42,0.35)]' : 'border-line bg-ash-2'}`}>
      <h3 className="font-sans text-base font-semibold sm:text-lg">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-start justify-between gap-6 rounded-2xl px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span>{q}</span>
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${open ? 'bg-lemon text-graphite' : 'bg-paper text-graphite ring-1 ring-line'}`}>
            {open ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} hidden={!open} className="px-5 pb-6 pr-14 text-graphite/75 sm:px-6">
        {children}
      </div>
    </div>
  );
}

/** Small spinner-free loading text used in submit buttons. */
export function Loading({ children = 'Sending…' }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="sn-loader !h-5 !w-5" aria-hidden="true" />
      {children}
    </span>
  );
}
