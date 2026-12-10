import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone, Quote as QuoteIcon } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaPanel, Disclosure, Eyebrow, Reveal, TrustBar } from '@/components/ui';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { faqGroups, photos, process, testimonials } from '@/data/content';

const grasses = ['St. Augustine', 'Zoysia', 'Bahia', 'Centipede', 'Bermuda'];

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-oak lg:min-h-[100svh]">
      {/* Photo panel with a diagonal leading edge on large screens. */}
      <div className="relative h-[52vh] min-h-[320px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
        <div className="diag-bottom absolute inset-0 lg:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]">
          <Img src={photos.heroHouse.src} alt={photos.heroHouse.alt} priority sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-oak/70 via-transparent to-oak/30 lg:bg-gradient-to-r lg:from-oak/40 lg:via-transparent lg:to-transparent" />
        </div>
        {/* The swath running down the diagonal seam. */}
        <div aria-hidden="true" className="absolute inset-y-0 left-[-2%] hidden w-[26%] lg:block" style={{ clipPath: 'polygon(84% 0, 100% 0, 16% 100%, 0 100%)' }}>
          <div className="h-full w-full" style={{ background: 'repeating-linear-gradient(115deg, #FF6B2C 0 8px, transparent 8px 22px)' }} />
        </div>
      </div>

      <div className="frame relative -mt-24 pb-14 lg:mt-0 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-24 lg:pt-40">
        <div className="max-w-[40rem] lg:max-w-[46%]">
          <Eyebrow className="animate-rise">Lawn care · Jacksonville Westside</Eyebrow>
          <h1 id="hero-title" className="mt-6 animate-rise text-giant font-bold text-shadow">
            Sharp edges.
            <br />
            Clean beds.
            <br />
            <span className="text-flare">Same crew.</span>
          </h1>
          <p className="mt-7 max-w-md animate-rise text-lg text-shell/85 sm:text-xl">
            Mowing, hedges, beds, sod and cleanup for homes from Cedar Hills to Ortega, on a fixed route day, by people who learn your yard.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/quote" className="btn-flare">
              Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            <a href={site.phoneHref} className="btn-ghost">
              <Phone aria-hidden="true" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="cut absolute bottom-10 right-5 hidden max-w-[17rem] p-5 shadow-2xl shadow-black/40 lg:block xl:right-12" style={{ '--c': '#F2ECE1' }}>
          <p className="font-display text-lg font-semibold leading-tight text-oak">Free walk-through.</p>
          <p className="mt-1 text-sm text-moss">A written, flat price within one business day of seeing the yard.</p>
        </div>
      </div>
    </section>
  );
}

function GrassStrip() {
  return (
    <div className="border-t border-rule bg-oak">
      <div className="frame flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-8">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-tag text-sage">Mower set for</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-lg font-semibold sm:text-xl">
          {grasses.map((g, i) => (
            <li key={g} className="flex items-center gap-6">
              {g}
              {i < grasses.length - 1 && <span aria-hidden="true" className="h-3 w-5 swath-flare opacity-80" />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ServiceIndex() {
  const [active, setActive] = useState(0);
  const current = services[active];
  return (
    <section aria-labelledby="services-title" className="frame py-24 sm:py-32">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <Eyebrow>What we do</Eyebrow>
          <h2 id="services-title" className="mt-5 text-huge">
            Six services, one crew that knows your yard.
          </h2>
        </Reveal>
        <Reveal delay="1" className="text-lg text-sage lg:col-span-4 lg:col-start-9">
          Most clients start with weekly mowing and add hedges, beds or an irrigation check once we have seen what the yard needs.
        </Reveal>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <ol className="border-t border-rule lg:col-span-7">
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-rule">
              <Link
                to={`/services/${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[4.5rem_1fr_auto] sm:py-7"
              >
                <span className={`font-display text-sm font-semibold transition-colors ${active === i ? 'text-flare' : 'text-sage'}`}>{s.no}</span>
                <span>
                  <span className="block font-display text-[1.6rem] font-semibold leading-tight tracking-tight transition-colors group-hover:text-flare sm:text-[2.1rem]">
                    {s.name}
                  </span>
                  <span className="mt-1.5 block max-w-lg text-[0.98rem] text-sage">{s.summary}</span>
                </span>
                <span className={`grid h-11 w-11 place-items-center transition-colors ${active === i ? 'bg-flare text-oak' : 'bg-fern text-shell'}`} aria-hidden="true">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="max-lg:hidden lg:col-span-5">
          <div className="sticky top-32">
            <div className="clip-cut relative aspect-[4/5] overflow-hidden" style={{ '--cut': '40px' }}>
              {services.map((s, i) => (
                <Img
                  key={s.slug}
                  src={s.photo.src}
                  alt=""
                  sizes="40vw"
                  className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oak/90 to-transparent p-6 pt-24">
                <p className="font-display text-sm font-semibold text-flare">{current.no}</p>
                <p className="mt-1 max-w-xs text-lg font-medium leading-snug">{current.lede}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Reveal className="mt-10">
        <Link to="/services" className="btn-ghost">
          Compare every service <ArrowRight className="arrow" aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="on-light relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="swath-light absolute inset-x-0 top-0 h-3" />
      <div className="frame">
        <Reveal className="max-w-3xl">
          <Eyebrow>Getting started</Eyebrow>
          <h2 id="process-title" className="mt-5 text-huge">
            From first call to first cut in four steps.
          </h2>
        </Reveal>
        <div className="relative mt-16">
        {/* The mowing pass: a striped track behind the steps. */}
        <div aria-hidden="true" className="absolute left-0 right-0 top-[3.25rem] hidden h-2 lg:block" style={{ background: 'repeating-linear-gradient(115deg, #C9BFAE 0 8px, transparent 8px 16px)' }} />
        <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal as="li" key={p.step} delay={String(i)} className="cut cut-lg relative flex flex-col p-7" style={{ '--c': '#FAF7F1' }}>
              <span className="grid h-12 w-12 place-items-center bg-oak font-display text-lg font-bold text-flare">{p.step}</span>
              <h3 className="mt-6 text-[1.5rem]">{p.title}</h3>
              <p className="mt-3 flex-1 text-moss">{p.body}</p>
              <p className="mt-6 border-t border-rule-light pt-4 text-sm font-semibold uppercase tracking-[0.08em] text-flare-ink">{p.time}</p>
            </Reveal>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}

function GalleryTeaser() {
  const tiles = [photos.hedgeShears, photos.mulchHands, photos.sprinklerLow];
  return (
    <section aria-labelledby="work-title" className="py-24 sm:py-32">
      <div className="frame">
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
        <div className="mt-12 grid gap-4 md:grid-cols-12 md:grid-rows-2">
          <Reveal className="clip-cut relative overflow-hidden md:col-span-7 md:row-span-2" style={{ '--cut': '44px' }}>
            <Img src={photos.aerialStripes.src} alt={photos.aerialStripes.alt} sizes="(min-width:768px) 58vw, 100vw" className="h-full min-h-[300px] w-full" />
          </Reveal>
          <div className="grid gap-4 md:col-span-5 md:row-span-2 md:grid-rows-2">
            <Reveal delay="1" className="relative overflow-hidden">
              <Img src={tiles[0].src} alt={tiles[0].alt} sizes="(min-width:768px) 40vw, 100vw" className="aspect-[16/10] h-full w-full" />
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              {tiles.slice(1).map((t, i) => (
                <Reveal key={t.src} delay={String(i + 2)} className="relative overflow-hidden">
                  <Img src={t.src} alt={t.alt} sizes="(min-width:768px) 20vw, 50vw" className="aspect-square h-full w-full" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-4 text-sm text-sage">Representative photography. Dolel job photos will replace these as projects are documented.</p>
      </div>
    </section>
  );
}

function Reviews() {
  const [lead, ...rest] = testimonials;
  return (
    <section aria-labelledby="reviews-title" className="border-y border-rule bg-fern py-24 sm:py-28">
      <div className="frame grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow>Client words</Eyebrow>
          <h2 id="reviews-title" className="mt-5 text-[2.4rem] sm:text-[3rem]">
            Reviews, in our clients’ own words.
          </h2>
          <p className="mt-5 text-sage">We publish verified reviews only, with permission. These slots fill as reviews come in.</p>
          <Link to="/testimonials" className="btn-ghost mt-8">
            All reviews <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="grid gap-5 lg:col-span-8">
          <Reveal as="figure" className="cut cut-lg p-8 sm:p-10" style={{ '--c': '#101814' }}>
            <QuoteIcon className="h-9 w-9 text-flare" aria-hidden="true" />
            <blockquote className="mt-5 font-display text-[1.5rem] font-medium leading-snug sm:text-[1.9rem]">{lead.quote}</blockquote>
            <figcaption className="mt-6 flex flex-wrap items-center gap-3 text-sage">
              <span className="font-semibold text-shell">{lead.name}</span> · {lead.area} · {lead.service}
              <span className="ph">Placeholder</span>
            </figcaption>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {rest.slice(0, 2).map((t, i) => (
              <Reveal as="figure" key={i} delay={String(i + 1)} className="border border-dashed border-rule p-6">
                <blockquote className="text-lg leading-snug">{t.quote}</blockquote>
                <figcaption className="mt-4 text-sm text-sage">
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
    <section aria-labelledby="faq-title" className="frame grid gap-12 py-24 sm:py-32 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <Eyebrow>Before you ask</Eyebrow>
        <h2 id="faq-title" className="mt-5 text-[2.4rem] sm:text-[3rem]">
          Questions we hear on every walk-through.
        </h2>
        <Link to="/faq" className="btn-ghost mt-8">
          Read the full FAQ <ArrowRight className="arrow" aria-hidden="true" />
        </Link>
      </Reveal>
      <Reveal delay="1" className="border-t border-rule lg:col-span-7 lg:col-start-6">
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
      <Seo
        description="Dolel LLC: lawn care in Jacksonville, FL. Mowing and edging, hedge trimming, mulch and beds, sod, yard and storm cleanup and irrigation checks across the Westside, Ortega, Avondale and Orange Park. Free walk-through."
      />
      <Hero />
      <GrassStrip />
      <TrustBar />
      <ServiceIndex />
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
