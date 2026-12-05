import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import { Arrow } from '@/components/ui';
import { services } from '@/data/services';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page could not be found on the Supernova LLC website." noindex />
      <section className="relative overflow-hidden">
        <div className="halo pointer-events-none absolute inset-0" aria-hidden="true" />
        {/* A lawn with one un-mown stripe: the page that got missed. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[12%] hidden w-24 -skew-x-[25deg] bg-[repeating-linear-gradient(0deg,#F5E04A_0_2px,transparent_2px_9px)] opacity-25 md:block" />
        <div className="frame relative grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label text-stone">Error 404</p>
            <h1 className="mt-6 text-mega">
              We missed
              <br />a stripe.
            </h1>
            <p className="mt-8 max-w-xl text-lg text-graphite/80">
              The page you are looking for is not here. It may have moved, or the link may be mistyped. Everything else on the property is in order.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/" className="btn-lemon">
                Back to home <Arrow />
              </Link>
              <Link to="/contact" className="btn-ghost">Tell us about the broken link</Link>
            </div>
          </div>
          <nav aria-label="Popular pages" className="self-end lg:col-span-4">
            <p className="label-plain text-stone">Try one of these</p>
            <ul className="mt-4 border-t border-line">
              {[{ name: 'Request an estimate', slug: null, href: '/quote' }, ...services.slice(0, 4)].map((s) => (
                <li key={s.name} className="border-b border-line">
                  <Link to={s.href || `/services/${s.slug}`} className="flex items-center justify-between py-3 hover:text-stone">
                    {s.name} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
