import { useId } from 'react';

/**
 * Dolel mark: a "D" cut from a lawn mown in diagonal stripes, with the last
 * stripe in flare. The same swath runs through the whole site.
 */
export function LogoMark({ className = 'h-10 w-10', tone = 'dark' }) {
  const id = useId().replace(/:/g, '');
  const body = tone === 'dark' ? '#F2ECE1' : '#101814';
  const stripe = tone === 'dark' ? '#C9C2B3' : '#2E3D35';
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`d-${id}`}>
          <path
            clipRule="evenodd"
            fillRule="evenodd"
            d="M3 3h18.5C31.2 3 37 10.4 37 20s-5.8 17-15.5 17H3V3Zm9 9v16h8.6c4.3 0 7.4-3.2 7.4-8s-3.1-8-7.4-8H12Z"
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#d-${id})`}>
        <rect width="40" height="40" fill={body} />
        <g transform="rotate(25 20 20)">
          {[-14, -4, 6, 16].map((x) => (
            <rect key={x} x={x} y="-10" width="5" height="60" fill={stripe} />
          ))}
          <rect x="26" y="-10" width="5" height="60" fill="#FF6B2C" />
        </g>
      </g>
    </svg>
  );
}

export default function Logo({ tone = 'dark', sub = true, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.45rem] font-bold tracking-[-0.04em] ${tone === 'dark' ? 'text-shell' : 'text-oak'}`}>Dolel</span>
        {sub && (
          <span className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.22em] ${tone === 'dark' ? 'text-sage' : 'text-moss'}`}>
            Lawn care · Jax
          </span>
        )}
      </span>
    </span>
  );
}
