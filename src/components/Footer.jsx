import { Link, useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { services } from '@/data/services';
import Logo from './Logo';
import { Arrow, Nova, Ph } from './ui';

const { address: a } = site;

export default function Footer() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();
  // Home, quote and contact carry their own closing call to action.
  const hidePrompt = ['/', '/quote', '/contact'].includes(pathname);
  return (
    <footer className="px-3 pb-3 sm:px-4 sm:pb-4">
      {!hidePrompt && (
        <section aria-labelledby="footer-cta" className="frame !px-0 pb-4 pt-12 sm:pt-20">
          <div className="halo relative overflow-hidden rounded-[2rem] bg-lemon px-6 py-12 sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-16">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="label-plain text-graphite/70">The first visit is a walk</p>
                <h2 id="footer-cta" className="mt-4 text-huge">Let’s walk your grounds together.</h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                <Link to="/quote" className="btn-ink">
                  Request an estimate <Arrow />
                </Link>
                <a href={site.phoneHref} className="btn-line">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="on-dark overflow-hidden rounded-[2rem] bg-graphite text-paper sm:rounded-[2.5rem]">
        <div className="frame grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label={`${site.name}, home`}>
              <Logo tone="light" />
            </Link>
            <p className="mt-6 max-w-sm text-paper/70">{site.promise} Based in Gainesville, serving western Prince William County.</p>
            <ul className="mt-6 space-y-3 text-[0.95rem]">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-lemon" aria-hidden="true" />
                <address className="not-italic text-paper/85">
                  {a.street}
                  <br />
                  {a.city}, {a.region} {a.postal}
                </address>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-lemon" aria-hidden="true" />
                <a href={site.phoneHref} className="link-u">{site.phoneDisplay}</a>
              </li>
              <li className="flex flex-wrap items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-lemon" aria-hidden="true" />
                <a href={site.emailHref} className="link-u">{site.email}</a>
                {site.emailPlaceholder && <Ph className="text-paper/70" />}
              </li>
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-2 lg:col-span-5">
            {site.footerNav.map((col) => (
              <div key={col.heading}>
                <h2 className="label-plain font-sans text-paper/50">{col.heading}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link to={l.href} className="text-paper/85 hover:text-lemon">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-3">
              <h2 className="label-plain font-sans text-paper/50">Services</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="inline-block rounded-full border border-paper/15 px-3.5 py-1.5 text-sm text-paper/85 transition-colors hover:border-lemon hover:bg-lemon hover:text-graphite">
                      {s.short}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="label-plain font-sans text-paper/50">Office hours</h2>
            <dl className="mt-4 text-[0.95rem]">
              {site.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-4 border-b border-paper/10 py-2">
                  <dt className="text-paper/75">{h.label}</dt>
                  <dd className="text-right font-semibold">{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="frame flex flex-col gap-3 border-t border-paper/10 py-6 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Nova className="h-3.5 w-3.5" /> © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="flex gap-5">
            <Link to="/privacy" className="hover:text-lemon">Privacy</Link>
            <Link to="/terms" className="hover:text-lemon">Terms</Link>
            <a href="#main" className="hover:text-lemon">Top of page</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
