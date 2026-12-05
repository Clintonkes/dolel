import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import NotFound from './NotFound';
import { AccordionItem, Arrow, Icon, Reveal, StripeRule } from '@/components/ui';
import { MONTHS, serviceBySlug, services } from '@/data/services';
import { site } from '@/config/site';
import { absoluteUrl, SITE_URL } from '@/lib/paths';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return <NotFound />;
  const idx = services.indexOf(s);
  const prev = services[(idx - 1 + services.length) % services.length];
  const next = services[(idx + 1) % services.length];

  return (
    <>
      <Seo
        title={`${s.name} in Gainesville, VA`}
        description={`${s.summary} Serving Gainesville, Haymarket, Bristow and western Prince William County.`}
        image={`${s.image}?auto=compress&cs=tinysrgb&w=1200`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.name,
          serviceType: s.name,
          description: s.summary,
          url: absoluteUrl(`/services/${s.slug}`),
          provider: { '@id': `${SITE_URL}/#business` },
          areaServed: site.serviceArea.map((a) => `${a.name}, VA`),
        }}
      />

      <article>
        <header className="relative">
          <div className="relative h-[46vh] min-h-[300px] overflow-hidden sm:h-[58vh]">
            <Img src={s.image} alt={s.alt} priority sizes="100vw" className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" aria-hidden="true" />
          </div>
          <div className="frame relative -mt-40 sm:-mt-48">
            <nav aria-label="Breadcrumb" className="text-sm text-bone/75">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link to="/" className="hover:text-nova">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/services" className="hover:text-nova">Services</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-bone">{s.short}</li>
              </ol>
            </nav>
            <div className="mt-6 flex items-center gap-4">
              <span className="bg-nova px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-night">{s.no}</span>
              <Icon name={s.icon} className="h-7 w-7 text-nova" />
            </div>
            <h1 className="mt-5 max-w-4xl text-huge">{s.name}</h1>
          </div>
        </header>

        <div className="frame grid gap-14 py-14 lg:grid-cols-12 lg:py-20">
          {/* Spec sheet */}
          <aside className="lg:col-span-4" aria-label="Service at a glance">
            <div className="border border-rule bg-loam lg:sticky lg:top-28">
              <StripeRule />
              <dl className="divide-y divide-rule">
                <div className="p-6">
                  <dt className="label-plain text-lichen">When we do it</dt>
                  <dd className="mt-4">
                    <div className="grid grid-cols-12 gap-0.5" role="img" aria-label={`Active months: ${s.season.map((m) => MONTHS[m]).join(', ')}`}>
                      {MONTHS.map((m, i) => (
                        <span key={m} className={`h-7 ${s.season.includes(i) ? 'mow-nova bg-nova/30' : 'bg-rule'}`} />
                      ))}
                    </div>
                    <div className="mt-1.5 grid grid-cols-12 text-center text-[0.6rem] font-semibold text-lichen" aria-hidden="true">
                      {MONTHS.map((m) => (
                        <span key={m}>{m[0]}</span>
                      ))}
                    </div>
                    <p className="mt-4 text-sm text-bone/80">{s.cadence}</p>
                  </dd>
                </div>
                <div className="p-6">
                  <dt className="label-plain text-lichen">Best for</dt>
                  <dd className="mt-2 text-bone/85">{s.good}</dd>
                </div>
                <div className="p-6">
                  <dt className="label-plain text-lichen">Pricing</dt>
                  <dd className="mt-2 text-bone/85">
                    Quoted after a free walk-through, with a written scope. <Link to="/pricing" className="link-u">How pricing works</Link>
                  </dd>
                </div>
              </dl>
              <div className="grid gap-2 p-6 pt-0">
                <Link to={`/quote?service=${s.slug}`} className="btn-nova">
                  Estimate this service <Arrow />
                </Link>
                <a href={site.phoneHref} className="btn-ghost">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <p className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-snug text-bone">{s.lede}</p>
            <div className="mt-8 space-y-5 text-[1.08rem] leading-[1.8] text-bone/80">
              {s.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <section aria-labelledby="inc-title" className="mt-16">
              <h2 id="inc-title" className="label text-nova">What is included</h2>
              <ol className="mt-6 border-t border-rule">
                {s.includes.map((inc, i) => (
                  <Reveal as="li" key={inc} delay={i * 60} className="grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-rule py-4">
                    <span className="text-sm font-semibold text-lichen">{String(i + 1).padStart(2, '0')}</span>
                    <span>{inc}</span>
                    <Check className="h-5 w-5 text-nova" aria-hidden="true" />
                  </Reveal>
                ))}
              </ol>
            </section>

            <section aria-labelledby="sfaq-title" className="mt-16">
              <h2 id="sfaq-title" className="label text-nova">Common questions</h2>
              <div className="mt-4 border-t border-rule">
                {s.faqs.map((f) => (
                  <AccordionItem key={f.q} q={f.q}>
                    <p>{f.a}</p>
                  </AccordionItem>
                ))}
              </div>
              <Link to="/faq" className="link-u mt-6 inline-block text-sm">More answers in the FAQ</Link>
            </section>
          </div>
        </div>

        <nav aria-label="More services" className="grid border-t border-rule sm:grid-cols-2">
          <Link to={`/services/${prev.slug}`} className="group flex items-center gap-5 border-b border-rule p-6 hover:bg-loam sm:border-b-0 sm:border-r sm:p-10">
            <ArrowLeft className="h-6 w-6 text-nova transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            <span>
              <span className="label-plain block text-lichen">Previous</span>
              <span className="mt-1 block font-display text-2xl">{prev.name}</span>
            </span>
          </Link>
          <Link to={`/services/${next.slug}`} className="group flex items-center justify-end gap-5 p-6 text-right hover:bg-loam sm:p-10">
            <span>
              <span className="label-plain block text-lichen">Next</span>
              <span className="mt-1 block font-display text-2xl">{next.name}</span>
            </span>
            <ArrowRight className="h-6 w-6 text-nova transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </>
  );
}
