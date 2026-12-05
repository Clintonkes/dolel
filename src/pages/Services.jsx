import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Arrow, Icon, PageHead, Reveal } from '@/components/ui';
import { services } from '@/data/services';
import { absoluteUrl } from '@/lib/paths';
import { site } from '@/config/site';

const NEEDS = [
  { need: 'The lawn needs cutting every week and I do not want to think about it', slug: 'weekly-lawn-maintenance' },
  { need: 'My beds are full of weeds and the edges have disappeared', slug: 'bed-care-mulching' },
  { need: 'The builder’s planting is tired, sparse or dying', slug: 'landscape-design-installation' },
  { need: 'I want a patio, or my walkway has sunk and heaved', slug: 'hardscape-pavers' },
  { need: 'Shrubs are covering the windows and the hedge is shapeless', slug: 'hedge-shrub-shaping' },
  { need: 'There are leaves everywhere and the lawn is underneath them', slug: 'seasonal-cleanups' },
  { need: 'I manage an HOA, office or retail property', slug: 'commercial-grounds' },
];

export default function Services() {
  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
  return (
    <>
      <Seo
        title="Lawn Care & Landscaping Services"
        description="Weekly lawn maintenance, landscape design and installation, bed care and mulching, hardscape and pavers, hedge shaping, seasonal cleanups and commercial grounds care in Gainesville, VA."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: services.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absoluteUrl(`/services/${s.slug}`),
            name: s.name,
          })),
        }}
      />
      <PageHead
        label="Services"
        title="Seven disciplines. One crew that knows your property."
        intro="Most clients start with one service and add others as they get to know us. Everything below is done by Supernova, scoped in writing and scheduled around the Virginia seasons."
      >
        <Link to="/quote" className="btn-lemon">
          Request an estimate <Arrow />
        </Link>
      </PageHead>

      <section aria-label="All services" className="py-16 sm:py-24">
        <div className="frame">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal as="article" key={s.slug} delay={(i % 2) * 100} className={`group relative flex flex-col overflow-hidden rounded-[2rem] bg-ash-2 ${i === 0 ? 'md:col-span-2 md:grid md:grid-cols-2' : ''}`}>
              <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[16/10] md:aspect-auto md:h-full' : 'aspect-[16/10]'}`}>
                <Img src={s.image} alt={s.alt} sizes={i === 0 ? '(min-width:768px) 50vw, 100vw' : '(min-width:768px) 45vw, 100vw'} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                <span className="absolute left-4 top-4 rounded-full bg-lemon px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-graphite">{s.no}</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-10">
                <div className="flex items-start justify-between gap-6">
                  <h2 className="text-[2rem] sm:text-[2.4rem]">
                    <Link to={`/services/${s.slug}`} className="after:absolute after:inset-0 hover:text-stone">
                      {s.name}
                    </Link>
                  </h2>
                  <Icon name={s.icon} className="h-8 w-8 shrink-0 text-graphite" />
                </div>
                <p className="mt-4 text-graphite/75">{s.summary}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {s.includes.slice(0, 3).map((inc) => (
                    <li key={inc} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-graphite" aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-graphite">
                  Service details <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Reveal>
          ))}
          <div className="flex flex-col justify-between gap-8 rounded-[2rem] bg-lemon p-6 text-graphite sm:p-10 md:col-span-2 md:flex-row md:items-end">
            <div>
              <p className="label-plain">Not sure where to start?</p>
              <p className="mt-4 font-display text-[2rem] leading-tight">Tell us what is bothering you about the property. We will tell you which services fix it.</p>
            </div>
            <a href={site.phoneHref} className="btn-ink self-start md:self-auto">Call {site.phoneDisplay}</a>
          </div>
        </div>
        </div>
      </section>

      <section aria-labelledby="needs-title" className="on-light bg-ash py-20 text-graphite sm:py-28">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-stone">Quick finder</p>
            <h2 id="needs-title" className="mt-5 text-[clamp(2.2rem,4vw,3.4rem)]">If this sounds like your yard…</h2>
          </div>
          <ul className="border-t border-line lg:col-span-8">
            {NEEDS.map((n) => (
              <li key={n.slug} className="border-b border-line">
                <Link to={`/services/${n.slug}`} className="group grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
                  <span className="text-lg">“{n.need}”</span>
                  <span className="inline-flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-graphite group-hover:text-graphite">
                    {bySlug[n.slug].short} <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
