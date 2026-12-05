import { Link, useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { services } from '@/data/services';
import Logo from './Logo';
import { Arrow, Ph, StripeRule } from './ui';

const { address: a } = site;

export default function Footer() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();
  // Home, quote and contact carry their own closing call to action.
  const hidePrompt = ['/', '/quote', '/contact'].includes(pathname);
  return (
    <footer className="on-light relative bg-bone text-night">
      {!hidePrompt && (
        <section aria-labelledby="footer-cta" className="border-b border-rule-light">
          <div className="frame grid items-end gap-10 py-16 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="label text-nova-deep">The first visit is a walk</p>
              <h2 id="footer-cta" className="mt-5 text-huge">
                Let’s walk your grounds together.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <Link to="/quote" className="btn-ink">
                Request an estimate <Arrow />
              </Link>
              <a href={site.phoneHref} className="btn-line">
                <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      )}

      <div className="frame grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/" aria-label={`${site.shortName}, home`}>
            <Logo />
          </Link>
          <p className="mt-6 max-w-sm text-night/75">{site.promise} Based in Gainesville, serving western Prince William County.</p>
          <ul className="mt-6 space-y-3 text-[0.95rem]">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <address className="not-italic">
                {a.street}
                <br />
                {a.city}, {a.region} {a.postal}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={site.phoneHref} className="link-u">{site.phoneDisplay}</a>
            </li>
            <li className="flex flex-wrap items-center gap-3">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={site.emailHref} className="link-u">{site.email}</a>
              {site.emailPlaceholder && <Ph />}
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-2 lg:col-span-5">
          {site.footerNav.map((col) => (
            <div key={col.heading}>
              <h2 className="label-plain font-sans text-night/60">{col.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="hover:underline hover:decoration-1 hover:underline-offset-4">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-3">
            <h2 className="label-plain font-sans text-night/60">Services</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="inline-block border border-rule-light px-3 py-1.5 text-sm transition-colors hover:border-night hover:bg-night hover:text-bone">
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="label-plain font-sans text-night/60">Office hours</h2>
          <dl className="mt-4 text-[0.95rem]">
            {site.hours.map((h) => (
              <div key={h.label} className="flex justify-between gap-4 border-b border-rule-light py-2">
                <dt>{h.label}</dt>
                <dd className="text-right font-semibold">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <StripeRule tone="ink" />
      <div className="frame flex flex-col gap-3 py-6 text-sm text-night/70 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.legalName}. All rights reserved.</p>
        <p className="flex gap-5">
          <Link to="/privacy" className="hover:text-night hover:underline">Privacy</Link>
          <Link to="/terms" className="hover:text-night hover:underline">Terms</Link>
          <a href="#main" className="hover:text-night hover:underline">Top of page</a>
        </p>
      </div>
    </footer>
  );
}
