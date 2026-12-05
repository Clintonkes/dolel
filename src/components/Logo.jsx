import { useId } from 'react';

/**
 * Supernova mark: a cut-stone diamond holding diagonal mowing stripes, with a
 * four-point nova breaking out of the centre. Original artwork; also used as
 * public/favicon.svg.
 */
export function LogoMark({ className = 'h-10 w-10', title }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <clipPath id={`d${id}`}>
        <path d="M32 4 60 32 32 60 4 32Z" />
      </clipPath>
      <g clipPath={`url(#d${id})`}>
        <path d="M32 4 60 32 32 60 4 32Z" fill="#1D201A" />
        <g stroke="#D9F04E" strokeWidth="3.4" opacity=".92">
          <path d="M-6 66 40 20M2 74 48 28M10 82 56 36M18 90 64 44" />
        </g>
      </g>
      <path d="M32 4 60 32 32 60 4 32Z" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M32 12 35.2 28.8 52 32 35.2 35.2 32 52 28.8 35.2 12 32 28.8 28.8Z" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ compact = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-[1.55rem] tracking-[0.04em]">Supernova</span>
        {!compact && <span className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.3em] opacity-70">Grounds &amp; Landscape</span>}
      </span>
    </span>
  );
}
