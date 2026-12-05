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

/** The signature divider: a short band of diagonal mowing stripes. */
export function StripeRule({ className = '', tone = 'nova' }) {
  return <div aria-hidden="true" className={`h-2.5 ${tone === 'ink' ? 'mow-ink' : 'mow-nova'} ${className}`} />;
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
 * Inner-page opening. Big serif title over a striped ground with a running
 * index number on the right; each page passes its own aside content.
 */
export function PageHead({ index, label, title, intro, children, className = '' }) {
  return (
    <header className={`relative overflow-hidden border-b border-rule ${className}`}>
      <div className="mow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="frame relative grid gap-10 pb-14 pt-14 sm:pt-20 lg:grid-cols-12 lg:pb-20 lg:pt-28">
        <div className="lg:col-span-8">
          <p className="label animate-enter text-nova">{label}</p>
          <h1 className="mt-6 animate-enter text-huge [animation-delay:80ms]">{title}</h1>
          {intro && <p className="mt-7 max-w-2xl animate-enter text-lg text-bone/80 [animation-delay:160ms] sm:text-xl">{intro}</p>}
        </div>
        <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:items-end">
          {index && (
            <span aria-hidden="true" className="text-outline hidden font-display text-[9rem] leading-none opacity-40 lg:block">
              {index}
            </span>
          )}
          {children}
        </div>
      </div>
    </header>
  );
}

/** Accessible accordion item (button + region). */
export function AccordionItem({ q, children, defaultOpen = false, tone = 'dark' }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const light = tone === 'light';
  return (
    <div className={`border-b ${light ? 'border-rule-light' : 'border-rule'}`}>
      <h3 className="font-sans text-base font-semibold sm:text-lg">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-start justify-between gap-6 py-5 text-left"
        >
          <span>{q}</span>
          <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center border transition-colors ${open ? (light ? 'border-night bg-night text-bone' : 'border-nova bg-nova text-night') : light ? 'border-night/40' : 'border-bone/30'}`}>
            {open ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} hidden={!open} className={`pb-6 pr-12 ${light ? 'text-night/80' : 'text-bone/75'}`}>
        {children}
      </div>
    </div>
  );
}

/** Small spinner-free loading text used in submit buttons. */
export function Loading({ children = 'Sending…' }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="sn-loader !h-2 !w-8" aria-hidden="true" />
      {children}
    </span>
  );
}
