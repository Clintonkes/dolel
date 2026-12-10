/**
 * Dolel mark: a lagoon leaf with a cream midrib and veins, and a small
 * marigold leaf tucked against it. The leaf shape repeats across the site.
 */
export function LogoMark({ className = 'h-10 w-10', tone = 'dark' }) {
  const leaf = tone === 'dark' ? '#0A6A62' : '#7FD8CC';
  const rib = tone === 'dark' ? '#F6F2EA' : '#1E2140';
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path d="M4 36C4 17 15 4 36 4C36 23 25 36 4 36Z" fill={leaf} />
      <path d="M6 34L31 9M13 27h7.5M13 27v-7.5M20 20h7M20 20v-7" stroke={rib} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M24 38C24 31.5 28.5 27 35 27C35 33.5 30.5 38 24 38Z" fill="#F4B63F" />
    </svg>
  );
}

/** tone="dark" for use on light backgrounds, tone="light" on ink. */
export default function Logo({ tone = 'dark', sub = true, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.5rem] font-extrabold tracking-[-0.03em] ${tone === 'dark' ? 'text-ink' : 'text-canvas'}`}>Dolel</span>
        {sub && (
          <span className={`mt-1 text-[0.58rem] font-bold uppercase tracking-[0.2em] ${tone === 'dark' ? 'text-muted' : 'text-mist'}`}>
            Lawn care · Jacksonville
          </span>
        )}
      </span>
    </span>
  );
}
