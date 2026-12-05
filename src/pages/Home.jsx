import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { AccordionItem, Arrow, ArrowLink, Nova, Ph, Reveal, StripeRule, WipeFrame } from '@/components/ui';
import { site } from '@/config/site';
import { services, MONTHS } from '@/data/services';
import { faqGroups, gallery, photos, process } from '@/data/content';

const YEAR = [
  { m: [0, 1], title: 'Winter', text: 'Design season. Plans drawn, hardscape booked, hedges assessed while the structure is bare.' },
  { m: [2, 3], title: 'Early spring', text: 'Cleanups, bed edging, pre-emergent and the first cut of the year.' },
  { m: [4, 5, 6, 7], title: 'Growing season', text: 'Weekly cuts held high for fescue, hedges shaped, patios built.' },
  { m: [8, 9], title: 'Early fall', text: 'Aeration and overseeding, planting season reopens, fall bed refresh.' },
  { m: [10, 11], title: 'Late fall', text: 'Two or three leaf passes, final cut, beds put to sleep.' },
];

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="frame pt-3 sm:pt-4">
      <div className="on-dark relative flex min-h-[620px] overflow-hidden rounded-[2rem] bg-graphite text-paper sm:rounded-[2.5rem] lg:min-h-[calc(100svh-150px)]">
        <Img src={photos.hero.src} alt={photos.hero.alt} priority sizes="(min-width:1400px) 86rem, 100vw" className="absolute inset-0 h-full w-full animate-fade" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/55 to-graphite/10 lg:bg-gradient-to-r lg:from-graphite/90 lg:via-graphite/50 lg:to-transparent" aria-hidden="true" />
        <div className="relative grid w-full gap-10 p-6 pb-8 pt-24 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-16">
          <div className="lg:col-span-7">
            <p className="label animate-enter text-paper/80">Lawn care &amp; landscaping · Gainesville, Virginia</p>
            <h1 id="hero-title" className="mt-6 animate-enter text-mega [animation-delay:80ms]">
              Grounds kept to an <em className="text-lemon">estate</em> standard.
            </h1>
            <p className="mt-6 max-w-xl animate-enter text-lg text-paper/85 [animation-delay:160ms] sm:text-xl">
              Weekly lawn care, planting, stonework and seasonal cleanups across western Prince William County. One crew, one standard, every visit.
            </p>
            <div className="mt-9 flex animate-enter flex-wrap gap-3 [animation-delay:240ms]">
              <Link to="/quote" className="btn-lemon">
                Get a free estimate <Arrow />
              </Link>
              <Link to="/services" className="btn-ghost">Explore services</Link>
            </div>
          </div>
          <div className="animate-enter [animation-delay:320ms] lg:col-span-4 lg:col-start-9">
            <div className="rounded-card bg-paper p-6 text-graphite shadow-2xl">
              <div className="flex items-center gap-3">
                <Nova className="h-6 w-6" />
                <p className="font-display text-xl leading-snug">Same crew. Same day. Written scope.</p>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                <div>
                  <dt className="text-stone">Call the office</dt>
                  <dd className="mt-1">
                    <a href={site.phoneHref} className="font-semibold hover:underline">{site.phoneDisplay}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-stone">Hours</dt>
                  <dd className="mt-1 font-semibold">Mon–Fri 8–6 · Sat 9–2</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section aria-label="Why clients trust Supernova" className="frame pt-4">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {site.trust.map((t) => (
          <li key={t.key} className="flex items-start gap-4 rounded-card bg-ash p-5">
            <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lemon" aria-hidden="true">
              <Nova className="h-4 w-4 !bg-graphite" />
            </span>
            <span>
              <span className="flex flex-wrap items-center gap-2 font-display text-lg">
                {t.label} {t.placeholder && <Ph className="text-stone" />}
              </span>
              <span className="text-sm text-stone">{t.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ServicesIndex() {
  const [active, setActive] = useState(0);
  const s = services[active];
  return (
    <section aria-labelledby="svc-title" className="py-20 sm:py-28">
      <div className="frame">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="label text-stone">Seven disciplines</p>
            <h2 id="svc-title" className="mt-5 max-w-3xl text-huge">Everything the grounds need, under one name.</h2>
          </Reveal>
          <ArrowLink to="/services">All services</ArrowLink>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <ol className="space-y-2 lg:col-span-7">
            {services.map((svc, i) => (
              <li key={svc.slug}>
                <Link
                  to={`/services/${svc.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 rounded-card px-4 py-5 transition-colors sm:grid-cols-[4rem_1fr_auto] sm:px-6 ${active === i ? 'bg-ash' : 'hover:bg-ash-2'}`}
                >
                  <span className={`text-sm font-semibold tracking-[0.18em] ${active === i ? 'text-graphite' : 'text-stone'}`}>{svc.no}</span>
                  <span>
                    <span className="block font-display text-2xl sm:text-[2rem]">{svc.name}</span>
                    <span className="mt-2 block max-w-xl text-[0.95rem] text-graphite/70">{svc.summary}</span>
                  </span>
                  <span className={`grid h-10 w-10 place-items-center rounded-full transition-colors ${active === i ? 'bg-lemon' : 'bg-paper ring-1 ring-line'}`} aria-hidden="true">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Img key={s.slug} src={s.image} alt={s.alt} sizes="40vw" className="h-full w-full animate-fade" />
                <div className="absolute inset-x-3 bottom-3 rounded-card bg-paper/95 p-5 backdrop-blur">
                  <p className="label-plain text-stone">{s.no} / 07</p>
                  <p className="mt-2 font-display text-xl leading-snug">{s.lede}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="py-20 sm:py-28">
      <div className="frame">
        <div className="rounded-[2rem] bg-ash p-6 sm:rounded-[2.5rem] sm:p-12 lg:p-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="label text-stone">From first call to first cut</p>
            <h2 id="process-title" className="mt-5 text-huge">A process you can see coming.</h2>
          </Reveal>
          <Reveal delay={120} className="self-end text-lg text-graphite/75 lg:col-span-5 lg:col-start-8">
            No surprise invoices and no guessing what was included. Every property starts the same way, whether it is a townhouse lawn or a four-acre lot in Nokesville.
          </Reveal>
        </div>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal as="li" key={p.no} delay={i * 90} className="relative rounded-card bg-paper p-6 sm:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-lemon font-display text-lg" aria-hidden="true">{p.no}</span>
              <h3 className="mt-6 text-2xl">{p.title}</h3>
              <p className="mt-3 text-graphite/75">{p.text}</p>
            </Reveal>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}

function GalleryTeaser() {
  const picks = [gallery[9], gallery[1], gallery[2]];
  return (
    <section aria-labelledby="work-title" className="py-20 sm:py-28">
      <div className="frame">
        <div className="grid gap-4 md:grid-cols-12 md:grid-rows-[auto_auto]">
          <div className="flex flex-col justify-between gap-8 md:col-span-4 md:row-span-1">
            <Reveal>
              <p className="label text-stone">Our work</p>
              <h2 id="work-title" className="mt-5 text-[clamp(2.2rem,4vw,3.6rem)]">Lawns, beds and stone, up close.</h2>
              <p className="mt-5 text-graphite/75">A look at the finish we hold ourselves to, from stripe lines to paver joints.</p>
            </Reveal>
            <ArrowLink to="/gallery">View the gallery</ArrowLink>
          </div>
          <WipeFrame className="rounded-[2rem] aspect-[4/3] md:col-span-8 md:aspect-auto md:min-h-[420px]">
            <Img src={picks[0].src} alt={picks[0].alt} sizes="(min-width:768px) 66vw, 100vw" className="h-full w-full" />
          </WipeFrame>
          <WipeFrame delay={120} className="rounded-[2rem] aspect-[4/3] md:col-span-5 md:aspect-auto md:h-[360px]">
            <Img src={picks[1].src} alt={picks[1].alt} sizes="(min-width:768px) 40vw, 100vw" className="h-full w-full" />
          </WipeFrame>
          <WipeFrame delay={220} className="rounded-[2rem] aspect-[4/3] md:col-span-7 md:aspect-auto md:h-[360px]">
            <Img src={picks[2].src} alt={picks[2].alt} sizes="(min-width:768px) 58vw, 100vw" className="h-full w-full" />
          </WipeFrame>
        </div>
        <p className="mt-4 text-xs text-stone">Representative photography. Supernova project photos to follow.</p>
      </div>
    </section>
  );
}

function Year() {
  return (
    <section aria-labelledby="year-title" className="py-20 sm:py-28">
      <div className="frame">
        <Reveal className="max-w-3xl">
          <p className="label text-stone">The Supernova year</p>
          <h2 id="year-title" className="mt-5 text-huge">Twelve months, planned ahead.</h2>
          <p className="mt-6 text-lg text-graphite/75">Virginia grounds run on a calendar. This is roughly how a full-service property moves through ours.</p>
        </Reveal>
        <div className="mt-14 overflow-x-auto no-scrollbar">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-12 rounded-full bg-ash py-2.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-stone">
              {MONTHS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            <ol className="mt-4 space-y-2">
              {YEAR.map((y, idx) => (
                <Reveal as="li" key={y.title} delay={idx * 80} className="grid grid-cols-12 items-center">
                  <div className="band-lemon flex h-12 items-center px-5 text-sm font-semibold" style={{ gridRow: 1, gridColumn: `${y.m[0] + 1} / span ${y.m.length}` }}>
                    <Nova className="mr-2 h-3.5 w-3.5 !bg-graphite" />
                    {y.title}
                  </div>
                  {/* Description sits on whichever side of the bar has room. */}
                  <p
                    className={`text-sm text-graphite/70 ${y.m[0] >= 6 ? 'pr-4 text-right' : 'pl-4'}`}
                    style={{ gridRow: 1, gridColumn: y.m[0] >= 6 ? `1 / ${y.m[0] + 1}` : `${y.m[y.m.length - 1] + 2} / 13` }}
                  >
                    {y.text}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqTeaser() {
  const items = faqGroups.flatMap((g) => g.items).slice(0, 4);
  return (
    <section aria-labelledby="faq-title" className="py-20 sm:py-28">
      <div className="frame grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label text-stone">Questions</p>
          <h2 id="faq-title" className="mt-5 text-[clamp(2.2rem,4vw,3.6rem)]">Asked often, answered plainly.</h2>
          <Link to="/faq" className="btn-line mt-8">
            Read the full FAQ <Arrow />
          </Link>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {items.map((f, i) => (
            <AccordionItem key={f.q} q={f.q} defaultOpen={i === 0}>
              <p>{f.a}</p>
            </AccordionItem>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section aria-labelledby="close-title" className="frame pb-4">
      <div className="on-dark relative overflow-hidden rounded-[2rem] bg-graphite text-paper sm:rounded-[2.5rem]">
        <Img src={photos.golden.src} alt="" sizes="100vw" className="absolute inset-0 h-full w-full opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/80 to-graphite/20" aria-hidden="true" />
        <div className="relative px-6 py-20 sm:px-12 sm:py-24 lg:px-16">
          <StripeRule className="w-28 [&>span:last-child]:bg-paper/30" />
          <h2 id="close-title" className="mt-8 max-w-3xl text-huge">
            Fall routes are filling. Get on the schedule <em className="text-lemon">before the leaves do.</em>
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/quote" className="btn-lemon">
              Start your estimate <Arrow />
            </Link>
            <a href={site.phoneHref} className="btn-ghost">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        description="Supernova LLC keeps lawns, beds, hedges and stonework across Gainesville, Haymarket, Bristow and western Prince William County to an estate standard. Free estimates: (571) 247-5677."
      />
      <Hero />
      <TrustBar />
      <ServicesIndex />
      <Process />
      <GalleryTeaser />
      <Year />
      <FaqTeaser />
      <ClosingCta />
    </>
  );
}
