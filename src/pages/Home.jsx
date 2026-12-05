import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { AccordionItem, Arrow, ArrowLink, Ph, Reveal, StripeRule, WipeFrame } from '@/components/ui';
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
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative grid lg:min-h-[calc(100svh-112px)] lg:grid-cols-12">
        <div className="frame relative z-10 flex flex-col justify-center pb-12 pt-12 sm:pt-16 lg:col-span-7 lg:mr-0 lg:max-w-none lg:pb-20 lg:pl-12 lg:pr-0 xl:pl-[max(3rem,calc((100vw_-_90rem)/2_+_3rem))]">
          <p className="label animate-enter text-nova">Lawn care &amp; landscaping · Gainesville, Virginia</p>
          <h1 id="hero-title" className="mt-7 animate-enter text-mega [animation-delay:80ms]">
            Grounds kept
            <br />
            to an <em className="text-nova">estate</em>
            <br />
            standard.
          </h1>
          <p className="mt-8 max-w-xl animate-enter text-lg text-bone/80 [animation-delay:160ms] sm:text-xl">
            Weekly lawn care, planting, stonework and seasonal cleanups for homes and properties across western Prince William County. One crew, one standard, every visit.
          </p>
          <div className="mt-10 flex animate-enter flex-wrap gap-3 [animation-delay:240ms]">
            <Link to="/quote" className="btn-nova">
              Request an estimate <Arrow />
            </Link>
            <Link to="/services" className="btn-ghost">Explore services</Link>
          </div>
          <dl className="mt-12 grid max-w-xl animate-enter grid-cols-2 gap-6 border-t border-rule pt-6 text-sm [animation-delay:320ms]">
            <div>
              <dt className="label-plain text-lichen">Call the office</dt>
              <dd className="mt-1">
                <a href={site.phoneHref} className="font-display text-2xl hover:text-nova">{site.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt className="label-plain text-lichen">Hours</dt>
              <dd className="mt-1 text-bone/85">
                Mon–Fri 8–6
                <br />
                Sat 9–2 · Sun closed
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative h-[60vw] max-h-[560px] min-h-[300px] lg:col-span-5 lg:h-auto lg:max-h-none">
          <div className="absolute inset-0 animate-fade lg:clip-diag">
            <Img src={photos.hero.src} alt={photos.hero.alt} priority sizes="(min-width:1024px) 45vw, 100vw" className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" aria-hidden="true" />
          </div>
          {/* A diagonal band of mowing stripes cuts across the photo edge. */}
          <div aria-hidden="true" className="mow-nova absolute -left-6 bottom-24 hidden h-5 w-48 -rotate-[25deg] opacity-90 lg:block" />
          <div className="absolute bottom-4 right-4 max-w-[17rem] border border-bone/20 bg-night/85 p-5 backdrop-blur sm:bottom-8 sm:right-8">
            <p className="label-plain text-nova">How we work</p>
            <p className="mt-2 font-display text-xl leading-snug">Same crew. Same day. Written scope.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section aria-label="Why clients trust Supernova" className="border-y border-rule bg-night-2">
      <ul className="frame grid grid-cols-2 lg:grid-cols-4">
        {site.trust.map((t, i) => (
          <li key={t.key} className={`flex flex-col gap-1 py-6 pr-4 ${i % 2 ? 'border-l border-rule pl-4 sm:pl-6' : ''} ${i > 1 ? 'border-t border-rule lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''}`}>
            <span className="flex flex-wrap items-center gap-2 font-display text-lg sm:text-xl">
              {t.label} {t.placeholder && <Ph className="text-lichen" />}
            </span>
            <span className="text-sm text-lichen">{t.detail}</span>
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
            <p className="label text-nova">Seven disciplines</p>
            <h2 id="svc-title" className="mt-5 max-w-3xl text-huge">Everything the grounds need, under one name.</h2>
          </Reveal>
          <ArrowLink to="/services" className="text-nova">All services</ArrowLink>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <ol className="border-t border-rule lg:col-span-7">
            {services.map((svc, i) => (
              <li key={svc.slug} className="border-b border-rule">
                <Link
                  to={`/services/${svc.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 py-6 sm:grid-cols-[4rem_1fr_auto]"
                >
                  <span className={`text-sm font-semibold tracking-[0.18em] ${active === i ? 'text-nova' : 'text-lichen'}`}>{svc.no}</span>
                  <span>
                    <span className={`block font-display text-2xl transition-colors sm:text-[2rem] ${active === i ? 'text-nova' : ''}`}>{svc.name}</span>
                    <span className="mt-2 block max-w-xl text-[0.95rem] text-bone/70">{svc.summary}</span>
                  </span>
                  <ArrowUpRight className={`h-6 w-6 transition-transform ${active === i ? 'translate-x-1 -translate-y-1 text-nova' : 'text-lichen'}`} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Img key={s.slug} src={s.image} alt={s.alt} sizes="40vw" className="h-full w-full animate-fade" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/60 to-transparent p-6 pt-20">
                  <p className="label-plain text-nova">{s.no} / 07</p>
                  <p className="mt-2 font-display text-2xl">{s.lede}</p>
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
    <section aria-labelledby="process-title" className="on-light bg-bone py-20 text-night sm:py-28">
      <div className="frame">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="label text-nova-deep">From first call to first cut</p>
            <h2 id="process-title" className="mt-5 text-huge">A process you can see coming.</h2>
          </Reveal>
          <Reveal delay={120} className="self-end text-lg text-night/75 lg:col-span-5 lg:col-start-8">
            No surprise invoices and no guessing what was included. Every property starts the same way, whether it is a townhouse lawn or a four-acre lot in Nokesville.
          </Reveal>
        </div>
        <ol className="mt-16 grid gap-px bg-rule-light sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal as="li" key={p.no} delay={i * 90} className="relative bg-bone p-6 pt-8 sm:p-8">
              <span className="font-display text-6xl text-night/15" aria-hidden="true">{p.no}</span>
              <h3 className="mt-6 text-2xl">{p.title}</h3>
              <p className="mt-3 text-night/75">{p.text}</p>
              <span className="mow-ink absolute left-0 top-0 h-1.5 w-16" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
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
              <p className="label text-nova">Our work</p>
              <h2 id="work-title" className="mt-5 text-[clamp(2.2rem,4vw,3.6rem)]">Lawns, beds and stone, up close.</h2>
              <p className="mt-5 text-bone/75">A look at the finish we hold ourselves to, from stripe lines to paver joints.</p>
            </Reveal>
            <ArrowLink to="/gallery" className="text-nova">View the gallery</ArrowLink>
          </div>
          <WipeFrame className="aspect-[4/3] md:col-span-8 md:aspect-auto md:min-h-[420px]">
            <Img src={picks[0].src} alt={picks[0].alt} sizes="(min-width:768px) 66vw, 100vw" className="h-full w-full" />
          </WipeFrame>
          <WipeFrame delay={120} className="aspect-[4/3] md:col-span-5 md:aspect-auto md:h-[360px]">
            <Img src={picks[1].src} alt={picks[1].alt} sizes="(min-width:768px) 40vw, 100vw" className="h-full w-full" />
          </WipeFrame>
          <WipeFrame delay={220} className="aspect-[4/3] md:col-span-7 md:aspect-auto md:h-[360px]">
            <Img src={picks[2].src} alt={picks[2].alt} sizes="(min-width:768px) 58vw, 100vw" className="h-full w-full" />
          </WipeFrame>
        </div>
        <p className="mt-4 text-xs text-lichen">Representative photography. Supernova project photos to follow.</p>
      </div>
    </section>
  );
}

function Year() {
  return (
    <section aria-labelledby="year-title" className="py-20 sm:py-28">
      <div className="frame">
        <Reveal className="max-w-3xl">
          <p className="label text-nova">The Supernova year</p>
          <h2 id="year-title" className="mt-5 text-huge">Twelve months, planned ahead.</h2>
          <p className="mt-6 text-lg text-bone/75">Virginia grounds run on a calendar. This is roughly how a full-service property moves through ours.</p>
        </Reveal>
        <div className="mt-14 overflow-x-auto no-scrollbar">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-12 border-b border-rule pb-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-lichen">
              {MONTHS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            <ol className="mt-4 space-y-2">
              {YEAR.map((y, idx) => (
                <Reveal as="li" key={y.title} delay={idx * 80} className="grid grid-cols-12 items-center">
                  <div className="mow-nova relative h-12" style={{ gridRow: 1, gridColumn: `${y.m[0] + 1} / span ${y.m.length}` }}>
                    <span className="absolute inset-y-0 left-0 flex items-center bg-nova px-3 text-sm font-semibold text-night">{y.title}</span>
                  </div>
                  {/* Description sits on whichever side of the bar has room. */}
                  <p
                    className={`text-sm text-bone/70 ${y.m[0] >= 6 ? 'pr-4 text-right' : 'pl-4'}`}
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
    <section aria-labelledby="faq-title" className="on-light bg-bone-2 py-20 text-night sm:py-28">
      <div className="frame grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label text-nova-deep">Questions</p>
          <h2 id="faq-title" className="mt-5 text-[clamp(2.2rem,4vw,3.6rem)]">Asked often, answered plainly.</h2>
          <Link to="/faq" className="btn-line mt-8">
            Read the full FAQ <Arrow />
          </Link>
        </div>
        <div className="border-t border-rule-light lg:col-span-7 lg:col-start-6">
          {items.map((f, i) => (
            <AccordionItem key={f.q} q={f.q} tone="light" defaultOpen={i === 0}>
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
    <section aria-labelledby="close-title" className="relative overflow-hidden">
      <Img src={photos.golden.src} alt="" sizes="100vw" className="absolute inset-0 h-full w-full opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/30" aria-hidden="true" />
      <div className="frame relative py-24 sm:py-32">
        <StripeRule className="w-24" />
        <h2 id="close-title" className="mt-8 max-w-3xl text-huge">Fall routes are filling. Get on the schedule before the leaves do.</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/quote" className="btn-nova">
            Start your estimate <Arrow />
          </Link>
          <a href={site.phoneHref} className="btn-ghost">
            <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.phoneDisplay}
          </a>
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
