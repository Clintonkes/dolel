import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, ChevronRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaPanel, Disclosure, Eyebrow, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { absoluteUrl } from '@/lib/paths';
import { services, serviceBySlug } from '@/data/services';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = serviceBySlug[slug];
  if (!s) return <NotFound />;

  const i = services.indexOf(s);
  const prev = services[(i - 1 + services.length) % services.length];
  const next = services[(i + 1) % services.length];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.summary,
    url: absoluteUrl(`/services/${s.slug}`),
    provider: { '@id': `${absoluteUrl('/').replace(/\/$/, '')}/#business` },
    areaServed: { '@type': 'City', name: `${site.address.city}, ${site.address.region}` },
  };

  return (
    <>
      <Seo title={`${s.name} in Jacksonville`} description={`${s.lede} ${s.summary}`} jsonLd={jsonLd} image={`${s.photo.src}?auto=compress&cs=tinysrgb&w=1200`} />

      <section aria-labelledby="svc-title" className="relative overflow-hidden pt-32 sm:pt-40">
        <div className="frame">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sage">
              <li><Link to="/" className="hover:text-shell">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link to="/services" className="hover:text-shell">Services</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="text-shell">{s.name}</li>
            </ol>
          </nav>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-display text-[clamp(4rem,10vw,8rem)] font-bold leading-none tracking-[-0.06em] text-fern-2" aria-hidden="true">
                {s.no}
              </p>
              <h1 id="svc-title" className="-mt-4 text-mega sm:-mt-8">
                {s.name}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-shell/85 sm:text-xl">{s.lede}</p>
              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4">
                <Link to={`/quote?service=${s.slug}`} className="btn-flare">
                  Quote {s.short.toLowerCase()} <ArrowRight className="arrow" aria-hidden="true" />
                </Link>
                <a href={site.phoneHref} className="btn-ghost">
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="clip-cut relative overflow-hidden" style={{ '--cut': '48px' }}>
                <Img src={s.photo.src} alt={s.photo.alt} priority sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] w-full max-lg:aspect-[16/10]" />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="swath mt-16 h-4" />
      </section>

      <section aria-labelledby="included" className="on-light py-20 sm:py-28">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Included every time</Eyebrow>
            <h2 id="included" className="mt-5 text-[2.4rem] sm:text-[3rem]">
              What “done” means for {s.short.toLowerCase()}.
            </h2>
            <p className="mt-5 text-moss">
              <strong className="text-oak">Good for:</strong> {s.goodFor}
            </p>
          </Reveal>
          <Reveal delay="1" as="ul" className="lg:col-span-7">
            {s.includes.map((x, n) => (
              <li key={x} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-rule-light py-5 text-lg first:border-t">
                <span className="font-display font-semibold text-flare-ink">{String(n + 1).padStart(2, '0')}</span>
                {x}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="rhythm" className="frame grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow>How often</Eyebrow>
            <h2 id="rhythm" className="mt-5 text-[2.4rem] sm:text-[3rem]">
              The schedule we usually recommend.
            </h2>
          </Reveal>
          <dl className="mt-10 grid gap-4">
            {s.rhythm.map((r, n) => (
              <Reveal key={r.label} delay={String(n)} className="cut flex items-start gap-5 p-6">
                <CalendarDays className="mt-1 h-6 w-6 shrink-0 text-flare" aria-hidden="true" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-[0.08em] text-sage">{r.label}</dt>
                  <dd className="mt-1 font-display text-xl font-semibold">{r.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal className="clip-cut overflow-hidden" style={{ '--cut': '32px' }}>
            <Img src={s.photo2.src} alt={s.photo2.alt} sizes="(min-width:1024px) 36vw, 100vw" className="aspect-[4/3] w-full" />
          </Reveal>
          <Reveal delay="1" className="mt-10 border-t border-rule">
            <h2 className="sr-only">Common questions about {s.name.toLowerCase()}</h2>
            {s.notes.map((n) => (
              <Disclosure key={n.q} q={n.q}>
                <p>{n.a}</p>
              </Disclosure>
            ))}
          </Reveal>
        </div>
      </section>

      <nav aria-label="More services" className="border-y border-rule">
        <div className="frame grid sm:grid-cols-2">
          <Link to={`/services/${prev.slug}`} className="group flex items-center gap-4 py-8 sm:border-r sm:border-rule sm:pr-8">
            <ArrowLeft className="h-6 w-6 text-flare transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            <span>
              <span className="block text-sm text-sage">Previous service</span>
              <span className="font-display text-2xl font-semibold group-hover:text-flare">{prev.name}</span>
            </span>
          </Link>
          <Link to={`/services/${next.slug}`} className="group flex items-center justify-end gap-4 border-t border-rule py-8 text-right sm:border-t-0 sm:pl-8">
            <span>
              <span className="block text-sm text-sage">Next service</span>
              <span className="font-display text-2xl font-semibold group-hover:text-flare">{next.name}</span>
            </span>
            <ArrowRight className="h-6 w-6 text-flare transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </nav>

      <CtaPanel
        title={`Add ${s.short.toLowerCase()} to your route.`}
        body="Tell us about the property and we will price it after a free walk-through."
        primary={{ to: `/quote?service=${s.slug}`, label: `Quote ${s.short.toLowerCase()}` }}
      />
    </>
  );
}
