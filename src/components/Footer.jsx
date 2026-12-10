import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Facebook, Home, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useOpenNow } from '@/lib/hooks';
import Logo from './Logo';

const socialIcons = { facebook: Facebook, instagram: Instagram, home: Home };

export default function Footer() {
  const { address: a } = site;
  const { open } = useOpenNow(site.hours, site.timeZone);
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative mt-auto overflow-hidden pb-28 md:pb-10">
      <div aria-hidden="true" className="fronds-dark absolute -right-24 -top-24 h-72 w-72 rounded-[0_100%_0_100%] opacity-70" />
      <div className="frame relative pt-16 sm:pt-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand tile */}
          <div className="leaf leaf-xl p-8 md:col-span-2 lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[1.05rem] text-mist">{site.promise}</p>
            <Link to="/quote" className="btn-marigold mt-8">
              Book a free walk-through <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
          </div>

          {/* Contact tile */}
          <div className="leaf leaf-lg p-8 lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-tag text-lagoon-soft">Reach us</h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 text-xl font-bold hover:text-marigold">
                  <Phone className="h-5 w-5 text-marigold" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-center gap-3 break-all hover:text-marigold">
                  <Mail className="h-5 w-5 shrink-0 text-marigold" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-marigold">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-marigold" aria-hidden="true" />
                  <span>
                    {a.street}, {a.city}, {a.region} {a.postal}
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours tile */}
          <div className="leaf leaf-lg p-8 lg:col-span-4" style={{ '--c': '#F4B63F' }}>
            <div className="text-ink focus-on-accent">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-tag">
                <Clock className="h-4 w-4" aria-hidden="true" /> Office hours
              </h2>
              <dl className="mt-5 space-y-2 text-[0.92rem]">
                {site.hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-3 border-b border-ink/20 pb-2">
                    <dt className="font-semibold">{h.short}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm font-bold">{open ? 'Open now' : 'Closed now'}</p>
              {site.hoursPlaceholder && <p className="mt-2 inline-block rounded-sm border border-dashed border-ink/60 px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.08em]">Hours to confirm</p>}
            </div>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-3">
          {site.footerNav.map((col) => (
            <div key={col.heading}>
              <h2 className="text-xs font-bold uppercase tracking-tag text-lagoon-soft">{col.heading}</h2>
              <ul className="mt-4 space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="inline-flex min-h-[36px] items-center text-[0.95rem] text-mist hover:text-canvas">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-14 flex flex-col gap-6 border-t border-line-dark pt-8 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-2" aria-label="Social profiles">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.icon] || Home;
              const cls = 'grid h-11 w-11 place-items-center rounded-[0.8rem_0.2rem_0.8rem_0.2rem] bg-ink-2';
              return (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-marigold hover:text-ink`} aria-label={`Dolel on ${s.label}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className={`${cls} text-mist/70`} title={`${s.label} profile coming soon`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <span className="sr-only">{s.label} profile coming soon</span>
                    </span>
                  )}
                </li>
              );
            })}
            {site.socials.every((s) => !s.url) && <li className="ph ml-2">Add social links</li>}
          </ul>
          <p className="text-sm text-mist">
            © {year} {site.legalName}. Lawn care in Jacksonville, Florida.{' '}
            <Link to="/privacy" className="underline-offset-4 hover:text-canvas hover:underline">Privacy</Link> ·{' '}
            <Link to="/terms" className="underline-offset-4 hover:text-canvas hover:underline">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
