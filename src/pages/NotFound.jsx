import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import { site } from '@/config/site';

const shortcuts = [
  { label: 'Services', href: '/services' },
  { label: 'Get a quote', href: '/quote' },
  { label: 'Service areas', href: '/service-areas' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="This page could not be found on the Dolel LLC website." noindex />
      <section aria-labelledby="nf-title" className="relative flex min-h-[90vh] items-center overflow-hidden pb-20 pt-12">
        {/* A lawn mown in stripes, with one strip mown the wrong way: the missed spot. */}
        <div aria-hidden="true" className="absolute inset-0 grid grid-cols-6 sm:grid-cols-10">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className={`${i === 4 ? 'fronds' : i % 2 ? 'bg-paper' : 'bg-canvas'} ${i >= 6 ? 'max-sm:hidden' : ''}`} />
          ))}
        </div>
        <div className="frame relative">
          <p className="font-display text-[clamp(6rem,22vw,16rem)] font-bold leading-[0.8] tracking-[-0.06em] text-lagoon">404</p>
          <h1 id="nf-title" className="mt-6 max-w-3xl text-mega">
            Looks like we missed a spot.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            This page does not exist, or it moved. Here are a few places that do. If a link on our site brought you here, tell us at{' '}
            <a href={site.emailHref} className="link-u text-ink">{site.email}</a>.
          </p>
          <ul className="mt-10 flex flex-wrap gap-3">
            <li>
              <Link to="/" className="btn-primary">
                Back to home <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
            </li>
            {shortcuts.map((s) => (
              <li key={s.href}>
                <Link to={s.href} className="btn-ink">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
