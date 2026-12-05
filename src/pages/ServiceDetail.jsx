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
        <header className="frame pt-3 sm:pt-4">
          <div className="on-dark relative flex min-h-[420px] overflow-hidden rounded-[2rem] bg-graphite text-paper sm:min-h-[520px] sm:rounded-[2.5rem]">
            <Img src={s.image} alt={s.alt} priority sizes="(min-width:1400px) 86rem, 100vw" className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/40 to-graphite/5" aria-hidden="true" />
            <div className="relative mt-auto w-full p-6 sm:p-12 lg:p-16">
              <nav aria-label="Breadcrumb" className="text-sm text-paper/80">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link to="/" className="hover:text-lemon">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link to="/services" className="hover:text-lemon">Services</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-paper">{s.short}</li>
                </ol>
              </nav>
              <div className="mt-6 flex items-center gap-3">
                <span className="rounded-full bg-lemon px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-graphite">{s.no}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-paper/15 backdrop-blur">
                  <Icon name={s.icon} className="h-5 w-5 text-lemon" />
                </span>
              </div>
              <h1 className="mt-5 max-w-4xl text-huge">{s.name}</h1>
            </div>
          </div>
        </header>

        <div className="frame grid gap-14 py-14 lg:grid-cols-12 lg:py-20">
          {/* Spec sheet */}
          <aside className="lg:col-span-4" aria-label="Service at a glance">
            <div className="overflow-hidden rounded-card border border-line bg-ash-2 lg:sticky lg:top-28">
              <dl className="divide-y divide-line">
                <div className="p-6">
                  <dt className="label-plain text-stone">When we do it</dt>
                  <dd className="mt-4">
                    <div className="grid grid-cols-12 gap-0.5" role="img" aria-label={`Active months: ${s.season.map((m) => MONTHS[m]).join(', ')}`}>
                      {MONTHS.map((m, i) => (
                        <span key={m} className={`h-7 rounded-md ${s.season.includes(i) ? 'bg-lemon' : 'bg-line'}`} />
                      ))}
                    </div>
                    <div className="mt-1.5 grid grid-cols-12 text-center text-[0.6rem] font-semibold text-stone" aria-hidden="true">
                      {MONTHS.map((m) => (
                        <span key={m}>{m[0]}</span>
                      ))}
                    </div>
                    <p className="mt-4 text-sm text-graphite/80">{s.cadence}</p>
                  </dd>
                </div>
                <div className="p-6">
                  <dt className="label-plain text-stone">Best for</dt>
                  <dd className="mt-2 text-graphite/85">{s.good}</dd>
                </div>
                <div className="p-6">
                  <dt className="label-plain text-stone">Pricing</dt>
                  <dd className="mt-2 text-graphite/85">
                    Quoted after a free walk-through, with a written scope. <Link to="/pricing" className="link-u">How pricing works</Link>
                  </dd>
                </div>
              </dl>
              <div className="grid gap-2 p-6 pt-0">
                <Link to={`/quote?service=${s.slug}`} className="btn-lemon">
                  Estimate this service <Arrow />
                </Link>
                <a href={site.phoneHref} className="btn-ghost">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <p className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-snug text-graphite">{s.lede}</p>
            <div className="mt-8 space-y-5 text-[1.08rem] leading-[1.8] text-graphite/80">
              {s.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <section aria-labelledby="inc-title" className="mt-16">
              <h2 id="inc-title" className="label text-stone">What is included</h2>
              <ol className="mt-6 space-y-2">
                {s.includes.map((inc, i) => (
                  <Reveal as="li" key={inc} delay={i * 60} className="grid grid-cols-[3rem_1fr_auto] items-center gap-4 rounded-2xl bg-ash-2 px-5 py-4">
                    <span className="text-sm font-semibold text-stone">{String(i + 1).padStart(2, '0')}</span>
                    <span>{inc}</span>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-lemon" aria-hidden="true"><Check className="h-4 w-4" strokeWidth={2.5} /></span>
                  </Reveal>
                ))}
              </ol>
            </section>

            <section aria-labelledby="sfaq-title" className="mt-16">
              <h2 id="sfaq-title" className="label text-stone">Common questions</h2>
              <div className="mt-4">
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

        <nav aria-label="More services" className="frame grid gap-3 pb-6 sm:grid-cols-2">
          <Link to={`/services/${prev.slug}`} className="group flex items-center gap-5 rounded-card bg-ash p-6 transition-colors hover:bg-lemon sm:p-10">
            <ArrowLeft className="h-6 w-6 text-graphite transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            <span>
              <span className="label-plain block text-stone">Previous</span>
              <span className="mt-1 block font-display text-2xl">{prev.name}</span>
            </span>
          </Link>
          <Link to={`/services/${next.slug}`} className="group flex items-center justify-end gap-5 rounded-card bg-ash p-6 text-right transition-colors hover:bg-lemon sm:p-10">
            <span>
              <span className="label-plain block text-stone">Next</span>
              <span className="mt-1 block font-display text-2xl">{next.name}</span>
            </span>
            <ArrowRight className="h-6 w-6 text-graphite transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </>
  );
}
