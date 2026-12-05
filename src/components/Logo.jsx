/**
 * Supernova mark: a lemon disc (the burst of light) with a graphite
 * eight-ray nova at its centre. Original artwork; also public/favicon.svg.
 */
export function LogoMark({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#F5E04A" />
      <circle cx="32" cy="32" r="30" fill="none" stroke="#2C2D2A" strokeOpacity=".12" strokeWidth="1.5" />
      <path d="M32 9 35.4 28.6 55 32 35.4 35.4 32 55 28.6 35.4 9 32 28.6 28.6Z" fill="#2C2D2A" />
      <path d="M32 20 33.6 30.4 44 32 33.6 33.6 32 44 30.4 33.6 20 32 30.4 30.4Z" fill="#2C2D2A" transform="rotate(45 32 32)" />
    </svg>
  );
}

export default function Logo({ className = '', tone = 'dark' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className={`font-display text-[1.5rem] leading-none tracking-[-0.01em] ${tone === 'light' ? 'text-paper' : 'text-graphite'}`}>
        Supernova <span className="font-sans text-[0.8rem] font-semibold uppercase tracking-[0.18em] opacity-70">LLC</span>
      </span>
    </span>
  );
}
