import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import Seo from '@/components/Seo';
import { CtaPanel, Eyebrow, Reveal } from '@/components/ui';
import { site } from '@/config/site';

const zones = [
  { ring: 1, name: 'Zone 1', title: 'Home routes', cadence: 'Weekly and every-other-week routes, every working day.', radius: 'Within about 4 miles' },
  { ring: 2, name: 'Zone 2', title: 'Set route days', cadence: 'Weekly routes on fixed days of the week.', radius: 'About 5 to 8 miles' },
  { ring: 3, name: 'Zone 3', title: 'By arrangement', cadence: 'Sod, cleanups and bed projects booked in advance. Route service where a day has room.', radius: 'About 9 to 14 miles' },
];

/** Concentric zone rings around Harlow Blvd. Decorative: the zones are also listed in text below. */
function ZoneRings() {
  return (
    <svg viewBox="0 0 400 400" className="h-auto w-full max-w-[26rem]" aria-hidden="true">
      <defs>
        <pattern id="mow" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <rect width="7" height="14" fill="#1E2B24" />
        </pattern>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#mow)" stroke="#2E3D35" />
      <circle cx="200" cy="200" r="128" fill="#101814" stroke="#9DA894" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="66" fill="#1E2B24" stroke="#FF6B2C" strokeWidth="2" />
      <text x="200" y="146" textAnchor="middle" fill="#FFB48F" fontSize="13" fontWeight="600" letterSpacing="2">ZONE 1</text>
      <text x="200" y="88" textAnchor="middle" fill="#9DA894" fontSize="13" fontWeight="600" letterSpacing="2">ZONE 2</text>
      <text x="200" y="28" textAnchor="middle" fill="#9DA894" fontSize="13" fontWeight="600" letterSpacing="2">ZONE 3</text>
      <g transform="translate(200 200)">
        <path d="M0-26c-10 0-18 8-18 18 0 14 18 32 18 32s18-18 18-32c0-10-8-18-18-18Z" fill="#FF6B2C" />
        <circle cy="-8" r="6" fill="#101814" />
      </g>
      <text x="200" y="250" textAnchor="middle" fill="#F2ECE1" fontSize="13" fontWeight="600">Harlow Blvd</text>
    </svg>
  );
}

export default function ServiceAreas() {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const matches = useMemo(
    () => (query ? site.serviceArea.filter((a) => a.name.toLowerCase().includes(query)) : site.serviceArea),
    [query],
  );

  return (
    <>
      <Seo
        title="Service Areas in Jacksonville"
        description="Dolel LLC mows and maintains lawns across Jacksonville's Westside and nearby: Cedar Hills, Lakeshore, Venetia, Ortega, Murray Hill, Avondale, Riverside, Argyle Forest, Orange Park, San Marco, Oakleaf and Mandarin."
      />

      <section aria-labelledby="areas-title" className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow className="animate-rise">Service areas</Eyebrow>
            <h1 id="areas-title" className="mt-5 animate-rise text-mega">
              Tight routes. <span className="text-flare">More time on your lawn.</span>
            </h1>
            <p className="mt-6 max-w-xl animate-rise text-lg text-sage sm:text-xl">
              We work outward from our base at {site.address.street}. The closer you are, the more route days we can offer. Distances below are approximate
              road miles.
            </p>
            <form role="search" className="mt-10 max-w-md animate-rise" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="area-search" className="field-label">
                Find your neighborhood
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sage" aria-hidden="true" />
                <input
                  id="area-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="e.g. Avondale"
                  className="field !pl-12"
                  aria-describedby="area-result"
                  autoComplete="off"
                />
              </div>
              <p id="area-result" className="mt-3 text-sm text-sage" aria-live="polite">
                {query
                  ? matches.length
                    ? `${matches.length} match${matches.length === 1 ? '' : 'es'}: ${matches.map((m) => `${m.name} (zone ${m.ring})`).join(', ')}.`
                    : 'Not on our list yet. Ask anyway: we take projects further out when the schedule allows.'
                  : `${site.serviceArea.length} neighborhoods across three zones.`}
              </p>
            </form>
          </div>
          <div className="flex justify-center lg:col-span-5">
            <ZoneRings />
          </div>
        </div>
      </section>

      <section aria-labelledby="zones-title" className="on-light py-20 sm:py-28">
        <div className="frame">
          <h2 id="zones-title" className="sr-only">
            Neighborhoods by zone
          </h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {zones.map((z, zi) => {
              const areas = matches.filter((a) => a.ring === z.ring);
              return (
                <Reveal key={z.ring} delay={String(zi)} className="cut cut-lg flex flex-col p-7 sm:p-8" style={{ '--c': z.ring === 1 ? '#101814' : '#FAF7F1' }}>
                  <div className={z.ring === 1 ? 'text-shell' : ''}>
                    <p className={`text-xs font-semibold uppercase tracking-tag ${z.ring === 1 ? 'text-flare-soft' : 'text-flare-ink'}`}>
                      {z.name} · {z.radius}
                    </p>
                    <h3 className="mt-3 text-[1.9rem]">{z.title}</h3>
                    <p className={`mt-2 ${z.ring === 1 ? 'text-sage' : 'text-moss'}`}>{z.cadence}</p>
                  </div>
                  <ul className={`mt-6 flex-1 ${z.ring === 1 ? 'text-shell' : ''}`}>
                    {areas.length === 0 && <li className={`py-4 text-sm ${z.ring === 1 ? 'text-sage' : 'text-moss'}`}>No matches in this zone.</li>}
                    {areas.map((a) => (
                      <li key={a.slug} className={`border-t py-4 ${z.ring === 1 ? 'border-rule' : 'border-rule-light'}`}>
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="flex items-center gap-2 font-display text-lg font-semibold">
                            <MapPin className={`h-4 w-4 ${z.ring === 1 ? 'text-flare' : 'text-flare-ink'}`} aria-hidden="true" />
                            {a.name}
                          </span>
                          <span className={`whitespace-nowrap text-sm ${z.ring === 1 ? 'text-sage' : 'text-moss'}`}>~{a.miles} mi</span>
                        </div>
                        <p className={`mt-1 pl-6 text-[0.95rem] ${z.ring === 1 ? 'text-sage' : 'text-moss'}`}>{a.note}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="outside-title" className="frame grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <h2 id="outside-title" className="text-[2.4rem] sm:text-[3rem]">
            Just outside the lines?
          </h2>
          <p className="mt-5 max-w-lg text-lg text-sage">
            Routes grow street by street. If two or three neighbors sign up together, a new street can join a route day quickly. Send your address and we
            will tell you honestly what we can do.
          </p>
        </Reveal>
        <Reveal delay="1" className="flex flex-wrap gap-x-7 gap-y-4 lg:col-span-5 lg:col-start-8 lg:justify-end">
          <Link to="/contact" className="btn-shell">
            Ask about your street <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            Our base on the map<span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
        </Reveal>
      </section>

      <CtaPanel title="In the zone? Let’s get you a route day." body="Tell us about the yard and we will confirm the day we can be there." />
    </>
  );
}
