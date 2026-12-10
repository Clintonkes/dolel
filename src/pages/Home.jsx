import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone, Quote as QuoteIcon } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaPanel, Disclosure, Eyebrow, LeafGlyph, Reveal, TrustBar } from '@/components/ui';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { serviceIcon } from '@/data/icons';
import { faqGroups, photos, process, testimonials } from '@/data/content';

const grasses = ['St. Augustine', 'Zoysia', 'Bahia', 'Centipede', 'Bermuda'];

/** Bento hero: headline tile, photo tile, walk-through tile and call tile. */
function Hero() {
  return (
    <section aria-labelledby="hero-title" className="frame pb-6 pt-6 sm:pt-10">
      <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
        <div className="leaf leaf-xl flex animate-rise flex-col justify-between p-7 sm:p-12 lg:col-span-7 lg:row-span-2">
          <div>
            <Eyebrow>Lawn care · Jacksonville Westside</Eyebrow>
            <h1 id="hero-title" className="mt-6 text-giant">
              Sharp edges. Clean beds.{' '}
              <span className="relative inline-block text-lagoon">
                Same crew.
                <span aria-hidden="true" className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-marigold/70" />
              </span>
            </h1>
            <p className="mt-7 max-w-lg text-lg text-muted">
              Mowing, hedges, beds, sod and cleanup for homes from Cedar Hills to Ortega, on a fixed route day, by people who learn your yard.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to="/quote" className="btn-primary">
                Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn-ghost">
                See all services
              </Link>
            </div>
          </div>
          <div className="mt-10 border-t border-line pt-6">
            <p className="text-xs font-bold uppercase tracking-tag text-muted">Mower set for your grass</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {grasses.map((g) => (
                <li key={g} className="rounded-full bg-sand px-3.5 py-1.5 text-sm font-semibold">
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="clip-leaf relative min-h-[300px] animate-rise lg:col-span-5" style={{ '--r': '3.25rem' }}>
          <Img src={photos.heroHouse.src} alt={photos.heroHouse.alt} priority sizes="(min-width:1024px) 34vw, 100vw" className="absolute inset-0 h-full w-full" />
        </div>

        <div className="grid animate-rise gap-4 sm:grid-cols-2 lg:col-span-5">
          <div className="on-dark leaf leaf-lg flex flex-col justify-between p-6" style={{ '--c': '#1E2140' }}>
            <LeafGlyph className="h-7 w-7" />
            <div className="mt-6">
              <p className="text-lg font-bold leading-tight">Free walk-through</p>
              <p className="mt-1 text-sm text-mist">A flat, written price within one business day.</p>
            </div>
          </div>
          <a
            href={site.phoneHref}
            className="focus-on-accent leaf leaf-lg group flex flex-col justify-between p-6 text-ink"
            style={{ '--c': '#F4B63F' }}
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-marigold transition-transform group-hover:rotate-12">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="mt-6 block">
              <span className="block text-sm font-semibold">Talk to a person</span>
              <span className="block whitespace-nowrap text-lg font-extrabold tracking-tight xl:text-xl">{site.phoneDisplay}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** Services as a bento: one feature tile with a photo, five compact tiles. */
function ServiceBento() {
  const [lead, ...rest] = services;
  return (
    <section aria-labelledby="services-title" className="frame py-20 sm:py-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <Eyebrow>What we do</Eyebrow>
          <h2 id="services-title" className="mt-5 text-huge">
            Six services, one crew that knows your yard.
          </h2>
        </Reveal>
        <Reveal delay="1" className="text-lg text-muted lg:col-span-5">
          Most clients start with weekly mowing and add hedges, beds or an irrigation check once we have seen what the yard needs.
        </Reveal>
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Reveal as="li" className="md:col-span-2 lg:row-span-2">
          <Link to={`/services/${lead.slug}`} className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[3.25rem_0.35rem_3.25rem_0.35rem]">
            <Img src={lead.photo.src} alt="" sizes="(min-width:1024px) 40vw, 100vw" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
            <span className="relative p-7 text-canvas sm:p-9">
              <span className="inline-block rounded-full bg-marigold px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-ink">Weekly or every other week</span>
              <span className="mt-4 block text-[2rem] font-bold leading-tight">{lead.name}</span>
              <span className="mt-2 block max-w-md text-canvas/90">{lead.summary}</span>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-marigold">
                Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </Reveal>
        {rest.map((s, i) => {
          const Icon = serviceIcon(s.icon);
          return (
            <Reveal as="li" key={s.slug} delay={String((i % 2) + 1)} className={i === 4 ? 'md:col-span-2 lg:col-span-4' : ''}>
              <Link to={`/services/${s.slug}`} className="leaf group flex h-full flex-col p-6 transition-colors hover:[--c:#ECE4D4]">
                <span className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-[0.9rem_0.2rem_0.9rem_0.2rem] bg-lagoon text-paper">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-colors group-hover:text-lagoon" aria-hidden="true" />
                </span>
                <span className="mt-6 block text-[1.2rem] font-bold leading-tight">{s.name}</span>
                <span className="mt-2 block text-[0.95rem] text-muted">{s.summary}</span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="on-dark relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="fronds-dark absolute -bottom-24 -right-16 h-64 w-64 rounded-[0_100%_0_100%]" />
      <div className="frame relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Getting started</Eyebrow>
            <h2 id="process-title" className="mt-5 text-huge">
              From first call to first cut in four steps.
            </h2>
          </Reveal>
          <Reveal delay="1" className="lg:col-span-5 lg:text-right">
            <Link to="/quote" className="btn-marigold">
              Start step one <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal as="li" key={p.step} delay={String(i)} className="leaf leaf-lg relative flex flex-col p-7">
              <span className="text-5xl font-extrabold leading-none tracking-tight text-marigold">{p.step}</span>
              <h3 className="mt-6 text-[1.3rem]">{p.title}</h3>
              <p className="mt-3 flex-1 text-mist">{p.body}</p>
              <p className="mt-6 inline-flex w-fit rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-lagoon-soft">{p.time}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GalleryTeaser() {
  const tiles = [photos.aerialStripes, photos.hedgeShears, photos.mulchHands, photos.sprinklerLow];
  return (
    <section aria-labelledby="work-title" className="frame py-20 sm:py-28">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <Reveal>
          <Eyebrow>The work</Eyebrow>
          <h2 id="work-title" className="mt-5 max-w-2xl text-huge">
            Stripes, edges and beds you notice from the street.
          </h2>
        </Reveal>
        <Reveal delay="1">
          <Link to="/gallery" className="btn-ghost shrink-0">
            Open the gallery <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
      <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {tiles.map((t, i) => (
          <Reveal
            key={t.src}
            delay={String(i)}
            className={`clip-leaf relative ${i === 0 ? 'col-span-2 row-span-2' : i === 3 ? 'col-span-2' : ''}`}
            style={{ '--r': i === 0 ? '3.25rem' : '2rem' }}
          >
            <Img src={t.src} alt={t.alt} sizes={i === 0 ? '(min-width:768px) 45vw, 100vw' : '(min-width:768px) 25vw, 50vw'} className="absolute inset-0 h-full w-full" />
          </Reveal>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">Representative photography. Dolel job photos will replace these as projects are documented.</p>
    </section>
  );
}

function Reviews() {
  const [lead, ...rest] = testimonials;
  return (
    <section aria-labelledby="reviews-title" className="fronds py-20 sm:py-24">
      <div className="frame grid gap-4 lg:grid-cols-12">
        <Reveal className="leaf leaf-xl p-8 sm:p-10 lg:col-span-4">
          <Eyebrow>Client words</Eyebrow>
          <h2 id="reviews-title" className="mt-5 text-[2rem] sm:text-[2.4rem]">
            Reviews, in our clients’ own words.
          </h2>
          <p className="mt-5 text-muted">We publish verified reviews only, with permission. These slots fill as reviews come in.</p>
          <Link to="/testimonials" className="btn-ghost mt-8">
            All reviews <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="grid gap-4 lg:col-span-8">
          <Reveal as="figure" className="on-dark leaf leaf-xl p-8 sm:p-10" style={{ '--c': '#1E2140' }}>
            <QuoteIcon className="h-9 w-9 text-marigold" aria-hidden="true" />
            <blockquote className="mt-5 text-[1.35rem] font-semibold leading-snug sm:text-[1.7rem]">{lead.quote}</blockquote>
            <figcaption className="mt-6 flex flex-wrap items-center gap-3 text-mist">
              <span className="font-bold text-canvas">{lead.name}</span> · {lead.area} · {lead.service}
              <span className="ph">Placeholder</span>
            </figcaption>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {rest.slice(0, 2).map((t, i) => (
              <Reveal as="figure" key={i} delay={String(i + 1)} className="leaf leaf-lg p-6">
                <blockquote className="font-medium leading-snug">{t.quote}</blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  {t.name} · {t.area} <span className="ph ml-2">Placeholder</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqTeaser() {
  const items = faqGroups.map((g) => g.items[0]);
  return (
    <section aria-labelledby="faq-title" className="frame grid gap-10 py-20 sm:py-28 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <Eyebrow>Before you ask</Eyebrow>
        <h2 id="faq-title" className="mt-5 text-[2rem] sm:text-[2.4rem]">
          Questions we hear on every walk-through.
        </h2>
        <Link to="/faq" className="btn-ghost mt-8">
          Read the full FAQ <ArrowRight className="arrow" aria-hidden="true" />
        </Link>
      </Reveal>
      <Reveal delay="1" className="lg:col-span-8">
        {items.map((f, i) => (
          <Disclosure key={f.q} q={f.q} defaultOpen={i === 0}>
            <p>{f.a}</p>
          </Disclosure>
        ))}
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo description="Dolel LLC: lawn care in Jacksonville, FL. Mowing and edging, hedge trimming, mulch and beds, sod, yard and storm cleanup and irrigation checks across the Westside, Ortega, Avondale and Orange Park. Free walk-through." />
      <Hero />
      <TrustBar className="pb-4" />
      <ServiceBento />
      <Process />
      <GalleryTeaser />
      <Reviews />
      <FaqTeaser />
      <CtaPanel
        title="Your yard, on our route."
        body="Tell us about the lawn in three minutes. We walk it with you, then send a flat price in writing."
      />
    </>
  );
}
