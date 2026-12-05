import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Arrow, PageHead } from '@/components/ui';
import { site } from '@/config/site';
import { photos } from '@/data/content';

/** Rough compass bearing (degrees clockwise from north) of each town from Gainesville. */
const BEARING = {
  gainesville: 0,
  haymarket: 300,
  'linton-hall': 140,
  bristow: 155,
  catharpin: 30,
  manassas: 95,
  nokesville: 175,
  centreville: 60,
  warrenton: 235,
  chantilly: 50,
};

const RINGS = [
  { ring: 1, title: 'Weekly routes, every weekday', text: 'Maintenance crews are in these neighborhoods Monday to Friday. Easiest to add to a route.' },
  { ring: 2, title: 'Set route days', text: 'Covered on fixed days each week. Maintenance, cleanups and projects.' },
  { ring: 3, title: 'Projects by arrangement', text: 'Design-build, hardscape, commercial contracts and larger cleanups.' },
];

const SCALE = 13; // px per mile in the diagram

function RangeMap({ active, onPick }) {
  const c = 250;
  return (
    <svg viewBox="0 0 500 500" className="h-auto w-full" role="img" aria-labelledby="map-title map-desc">
      <title id="map-title">Supernova service range around Gainesville</title>
      <desc id="map-desc">A diagram, roughly to scale, showing service towns placed by direction and distance from Gainesville, within rings at 8, 13 and 18 miles.</desc>
      <defs>
        <pattern id="mowp" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <rect width="8" height="16" fill="#F5E04A" opacity=".35" />
        </pattern>
      </defs>
      {[18, 13, 8].map((mi, i) => (
        <g key={mi}>
          <circle cx={c} cy={c} r={mi * SCALE} fill={i === 2 ? 'url(#mowp)' : 'none'} stroke="#DFDDD6" strokeWidth="1.2" strokeDasharray={i === 0 ? '4 6' : undefined} />
          <text x={c + 6} y={c - mi * SCALE + 14} fill="#6E6D68" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="1.5">
            {mi} MI
          </text>
        </g>
      ))}
      <g stroke="#DFDDD6" strokeWidth="1">
        <line x1={c} y1="8" x2={c} y2="492" />
        <line x1="8" y1={c} x2="492" y2={c} />
      </g>
      <text x={c} y="22" textAnchor="middle" fill="#6E6D68" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">N</text>
      {site.serviceArea.map((a) => {
        const rad = ((BEARING[a.slug] ?? 0) * Math.PI) / 180;
        const x = c + Math.sin(rad) * a.miles * SCALE;
        const y = c - Math.cos(rad) * a.miles * SCALE;
        const on = active === a.slug;
        const home = a.miles === 0;
        const left = x > c + 40;
        return (
          <g key={a.slug} onMouseEnter={() => onPick(a.slug)} className="cursor-pointer">
            {home ? (
              <path d={`M${x} ${y - 13} ${x + 3} ${y - 3} ${x + 13} ${y} ${x + 3} ${y + 3} ${x} ${y + 13} ${x - 3} ${y + 3} ${x - 13} ${y} ${x - 3} ${y - 3}Z`} fill="#2C2D2A" />
            ) : (
              <rect x={x - 6} y={y - 6} width="12" height="12" transform={`rotate(45 ${x} ${y})`} fill={on ? '#F5E04A' : '#FFFFFF'} stroke="#2C2D2A" strokeWidth="1.6" />
            )}
            <text
              x={left ? x - 12 : x + 12}
              y={home ? y + 30 : y + 4}
              textAnchor={home ? 'middle' : left ? 'end' : 'start'}
              fill={on || home ? '#2C2D2A' : '#6E6D68'}
              fontSize={home ? 14 : 12.5}
              fontWeight={on || home ? 700 : 500}
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {a.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function ServiceAreas() {
  const [active, setActive] = useState('haymarket');
  const current = site.serviceArea.find((a) => a.slug === active);
  return (
    <>
      <Seo
        title="Service Areas: Gainesville, Haymarket, Bristow & More"
        description="Supernova LLC provides lawn care and landscaping in Gainesville, Haymarket, Linton Hall, Bristow, Catharpin, Manassas, Nokesville, Centreville, Warrenton and Chantilly, Virginia."
      />
      <PageHead
        label="Service areas"
        title="Western Prince William, and a little beyond."
        intro="Our yard is in Gainesville, so our routes radiate out from there. The closer you are, the easier it is to put you on a weekly route."
      />

      <section aria-labelledby="range-title" className="py-16 sm:py-24">
        <div className="frame grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="range-title" className="sr-only">Range diagram</h2>
            <div className="rounded-card border border-line bg-ash-2 p-3 sm:p-6">
              <RangeMap active={active} onPick={setActive} />
            </div>
            <p className="mt-3 text-xs text-stone">Diagram, roughly to scale. Distances are approximate road miles from Gainesville.</p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-card bg-lemon-soft p-6" aria-live="polite">
              <p className="label-plain text-stone">{current.miles === 0 ? 'Home base' : `About ${current.miles} miles out`}</p>
              <p className="mt-2 font-display text-4xl">{current.name}, VA</p>
              <p className="mt-3 text-graphite/80">{current.note}</p>
            </div>

            <div className="mt-12 space-y-10">
              {RINGS.map((r) => (
                <div key={r.ring}>
                  <div className="flex items-baseline gap-4 border-b border-line pb-3">
                    <span className="font-display text-3xl text-graphite">0{r.ring}</span>
                    <div>
                      <h3 className="font-sans text-lg font-semibold">{r.title}</h3>
                      <p className="text-sm text-stone">{r.text}</p>
                    </div>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {site.serviceArea
                      .filter((a) => a.ring === r.ring)
                      .map((a) => (
                        <li key={a.slug}>
                          <button
                            type="button"
                            onClick={() => setActive(a.slug)}
                            onFocus={() => setActive(a.slug)}
                            aria-pressed={active === a.slug}
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${active === a.slug ? 'border-graphite bg-lemon text-graphite' : 'border-graphite/25 hover:border-graphite'}`}
                          >
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            {a.name}
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="outside-title" className="frame pb-4">
        <div className="on-dark relative overflow-hidden rounded-[2rem] bg-graphite text-paper sm:rounded-[2.5rem]">
        <Img src={photos.piedmont.src} alt={photos.piedmont.alt} sizes="100vw" className="absolute inset-0 h-full w-full opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/75 to-graphite/10" aria-hidden="true" />
        <div className="relative px-6 py-16 sm:px-12 sm:py-24 lg:px-16">
          <h2 id="outside-title" className="max-w-2xl text-[clamp(2.2rem,4vw,3.6rem)]">Just outside the rings?</h2>
          <p className="mt-5 max-w-xl text-lg text-paper/85">
            Gainesville to The Plains, Aldie or Dumfries is not far. For design-build and hardscape projects, and for neighbors who sign up together, we often travel further. Ask.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/quote" className="btn-lemon">
              Check my address <Arrow />
            </Link>
            <a href={site.phoneHref} className="btn-ghost">Call {site.phoneDisplay}</a>
          </div>
        </div>
  </div>
      </section>
    </>
  );
}
