import { useId } from 'react';

/**
 * Dolel emblem: a marigold sun rising over a mown lawn, with the mowing
 * stripes running toward the horizon, all inside a disc.
 * Paths are shared with public/favicon.svg; keep them in step.
 */
const HILL = 'M0 26C9 21 31 21 40 26V40H0Z';
const STRIPES = 'M-11.5 40L10.55 23H13.25L-2.5 40ZM6.5 40L15.95 23H18.65L15.5 40ZM24.5 40L21.35 23H24.05L33.5 40ZM42.5 40L26.75 23H29.45L51.5 40Z';

export function LogoMark({ className = 'h-10 w-10', tone = 'dark' }) {
  const id = useId().replace(/:/g, '');
  const onInk = tone === 'light';
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${id}-disc`}>
          <circle cx="20" cy="20" r="19" />
        </clipPath>
        <clipPath id={`${id}-hill`}>
          <path d={HILL} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-disc)`}>
        <rect width="40" height="40" fill={onInk ? '#2B2F55' : '#1E2140'} />
        <circle cx="20" cy="23" r="8" fill="#F4B63F" />
        <path d={HILL} fill="#0A6A62" />
        <path d={STRIPES} fill="#14897E" clipPath={`url(#${id}-hill)`} />
      </g>
      {onInk && <circle cx="20" cy="20" r="19.1" fill="none" stroke="#7FD8CC" strokeOpacity="0.55" strokeWidth="1" />}
    </svg>
  );
}

/** tone="dark" for use on light backgrounds, tone="light" on ink. */
export default function Logo({ tone = 'dark', sub = true, className = '' }) {
  const dark = tone === 'dark';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark tone={tone} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.45rem] font-extrabold tracking-[0.16em] ${dark ? 'text-ink' : 'text-canvas'}`}>DOLEL</span>
        {sub && (
          <span className={`mt-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.38em] ${dark ? 'text-lagoon' : 'text-lagoon-soft'}`}>
            Lawn care
          </span>
        )}
      </span>
    </span>
  );
}
