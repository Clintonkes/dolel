/**
 * Dolel mark: a bold "D" with a leaf cut out of the bowl and a marigold vein
 * through the leaf. The cut-out lets the background show through, so the mark
 * works on canvas and on ink without a separate inner colour.
 */
const MARK_D = 'M7 4h13c9.4 0 16 7 16 16s-6.6 16-16 16H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm6.5 24c0-9 5-15 15-16 0 10-6 16-15 16Z';
const MARK_VEIN = 'M14.5 27.5 23.5 18.5';

export function LogoMark({ className = 'h-10 w-10', tone = 'dark' }) {
  const fill = tone === 'dark' ? '#0A6A62' : '#7FD8CC';
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d={MARK_D} fill={fill} />
      <path d={MARK_VEIN} stroke="#F4B63F" strokeWidth="1.8" strokeLinecap="round" fill="none" />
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
        <span className={`font-display text-[1.45rem] font-extrabold tracking-[0.14em] ${dark ? 'text-ink' : 'text-canvas'}`}>DOLEL</span>
        {sub && (
          <span className={`mt-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.34em] ${dark ? 'text-lagoon' : 'text-lagoon-soft'}`}>
            Lawn care
          </span>
        )}
      </span>
    </span>
  );
}
