import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaPanel, Eyebrow, PageHeader, Reveal } from '@/components/ui';
import { services } from '@/data/services';
import { serviceIcon } from '@/data/icons';

/** What people notice in the yard, and which service fixes it. */
const symptoms = [
  { see: 'Grass over the curb, ragged edges along the drive', slug: 'mowing-edging' },
  { see: 'Hedges covering windows or bare at the bottom', slug: 'shrub-hedge-trimming' },
  { see: 'Weeds winning in the beds, mulch faded grey', slug: 'mulch-bed-care' },
  { see: 'Bare or dead patches that never fill back in', slug: 'sod-installation' },
  { see: 'Fronds, limbs and leaves everywhere after a storm', slug: 'yard-storm-cleanup' },
  { see: 'Brown stripes, wet spots or spray hitting the street', slug: 'irrigation-checks' },
];

export default function Services() {
  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
  return (
    <>
      <Seo
        title="Lawn Care Services"
        description="Mowing and edging, shrub and hedge trimming, mulch and bed care, sod installation, yard and storm cleanup and irrigation checks for Jacksonville homes. Dolel LLC, Westside Jacksonville."
      />
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Everything a Jacksonville yard needs, <span className="text-lagoon">nothing it doesn’t.</span>
          </>
        }
        lede="Six services, priced separately or rolled into one visit. Start with what the yard needs today and add the rest when it makes sense."
      />

      <section aria-labelledby="all-services" className="frame py-20 sm:py-24">
        <h2 id="all-services" className="sr-only">
          All services
        </h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = serviceIcon(s.icon);
            return (
              <Reveal as="li" key={s.slug} delay={String(i % 2)} className={i === 0 ? 'md:col-span-2' : ''}>
                <Link
                  to={`/services/${s.slug}`}
                  className={`leaf leaf-lg group grid h-full overflow-hidden transition-colors hover:[--c:#ECE4D4] ${i === 0 ? 'md:grid-cols-2' : ''}`}
                >
                  <div className={`relative overflow-hidden ${i === 0 ? 'min-h-[280px]' : 'aspect-[16/9]'}`}>
                    <Img
                      src={s.photo.src}
                      alt={s.photo.alt}
                      sizes="(min-width:768px) 42vw, 100vw"
                      className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-col p-7 sm:p-9">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center bg-canvas text-lagoon">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-semibold text-muted">{s.no} / 06</span>
                    </div>
                    <h3 className="mt-6 text-[1.9rem] group-hover:text-lagoon">{s.name}</h3>
                    <p className="mt-3 text-muted">{s.summary}</p>
                    <ul className="ticks mt-6 text-[0.98rem]">
                      {s.includes.slice(0, 3).map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <span className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-lagoon">
                      Details and schedule <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="matcher-title" className="on-dark py-20 sm:py-28">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Not sure what to ask for?</Eyebrow>
            <h2 id="matcher-title" className="mt-5 text-[2.4rem] sm:text-[3rem]">
              Start with what you see.
            </h2>
            <p className="mt-5 text-mist">Find the line that sounds like your yard. If it is more than one, that is normal: we combine them into one visit.</p>
          </Reveal>
          <Reveal delay="1" className="lg:col-span-8">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Yard problems and the service that fixes each</caption>
              <thead>
                <tr className="border-b-2 border-canvas">
                  <th scope="col" className="py-3 pr-4 font-display text-lg font-semibold">What you see</th>
                  <th scope="col" className="py-3 font-display text-lg font-semibold">What fixes it</th>
                </tr>
              </thead>
              <tbody>
                {symptoms.map((row) => (
                  <tr key={row.slug} className="border-b border-line-dark">
                    <td className="py-4 pr-6 align-top">{row.see}</td>
                    <td className="py-4 align-top">
                      <Link to={`/services/${row.slug}`} className="link-u whitespace-nowrap font-semibold">
                        {bySlug[row.slug].name}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CtaPanel
        title="Rather we just take a look?"
        body="A walk-through is free, takes about twenty minutes, and ends with a written price for exactly what the yard needs."
        primary={{ to: '/quote', label: 'Book a walk-through' }}
      />
    </>
  );
}
