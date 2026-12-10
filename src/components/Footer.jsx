import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Facebook, Home, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useOpenNow } from '@/lib/hooks';
import { LogoMark } from './Logo';
import { SwathBand } from './ui';

const socialIcons = { facebook: Facebook, instagram: Instagram, home: Home };

function OpenNow() {
  const { open } = useOpenNow(site.hours, site.timeZone);
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold">
      <span aria-hidden="true" className={`h-2.5 w-2.5 ${open ? 'bg-flare' : 'bg-sage/60'}`} />
      {open ? 'Office open now' : 'Office closed now'}
    </span>
  );
}

export default function Footer() {
  const { address: a } = site;
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-auto bg-oak-deep pb-28 md:pb-10">
      <SwathBand />
      <div className="frame pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-4 font-display text-[clamp(3.5rem,9vw,6.5rem)] font-bold leading-none tracking-[-0.05em]">
              <LogoMark className="h-[0.8em] w-[0.8em]" />
              Dolel
            </p>
            <p className="mt-5 max-w-sm text-lg text-sage">{site.promise}</p>
            <Link to="/quote" className="btn-flare mt-8">
              Book a free walk-through <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            {site.footerNav.map((col) => (
              <div key={col.heading}>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-tag text-sage">{col.heading}</h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link to={l.href} className="inline-flex min-h-[36px] items-center text-[0.98rem] text-shell/90 hover:text-flare">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="space-y-8 lg:col-span-3">
            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-tag text-sage">Reach us</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href={site.phoneHref} className="group flex items-center gap-3 font-display text-xl font-semibold hover:text-flare">
                    <Phone className="h-5 w-5 text-flare" aria-hidden="true" />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.emailHref} className="flex items-center gap-3 break-all hover:text-flare">
                    <Mail className="h-5 w-5 shrink-0 text-flare" aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-flare">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-flare" aria-hidden="true" />
                    <span>
                      {a.street}
                      <br />
                      {a.city}, {a.region} {a.postal}
                      <span className="sr-only"> (opens Google Maps in a new tab)</span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-tag text-sage">
                <Clock className="h-4 w-4" aria-hidden="true" /> Office hours
              </h2>
              <dl className="mt-4 space-y-1.5 text-[0.95rem]">
                {site.hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4 border-b border-rule pb-1.5">
                    <dt className="text-sage">{h.short}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <OpenNow />
                {site.hoursPlaceholder && <span className="ph">Hours to confirm</span>}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-2" aria-label="Social profiles">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.icon] || Home;
              const cls = 'grid h-11 w-11 place-items-center border border-rule';
              return (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-flare hover:text-flare`} aria-label={`Dolel on ${s.label}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className={`${cls} text-sage/70`} title={`${s.label} profile coming soon`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <span className="sr-only">{s.label} profile coming soon</span>
                    </span>
                  )}
                </li>
              );
            })}
            {site.socials.every((s) => !s.url) && <li className="ph ml-2">Add social links</li>}
          </ul>
          <p className="text-sm text-sage">
            © {year} {site.legalName}. Lawn care in Jacksonville, Florida.{' '}
            <Link to="/privacy" className="underline-offset-4 hover:text-shell hover:underline">Privacy</Link> ·{' '}
            <Link to="/terms" className="underline-offset-4 hover:text-shell hover:underline">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
