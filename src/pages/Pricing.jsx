import { Check, DoorOpen, Gauge, Minus, Ruler, Sprout, TreePalm } from 'lucide-react';
import Seo from '@/components/Seo';
import { CtaPanel, Eyebrow, PageHeader, Ph, Reveal } from '@/components/ui';

const factors = [
  { icon: Ruler, title: 'Mowable area', body: 'Measured at the walk-through, not guessed from a satellite photo. Beds, drives and the house footprint come off.' },
  { icon: Sprout, title: 'Grass type', body: 'Zoysia and Bermuda are leaf lower and need more passes than tall St. Augustine or Bahia.' },
  { icon: TreePalm, title: 'Obstacles', body: 'Trees, palms, beds, play sets and AC units all need trimming around by hand.' },
  { icon: DoorOpen, title: 'Access', body: 'A gate a mower fits through is faster than one that means push-mowing the backyard.' },
  { icon: Gauge, title: 'Frequency', body: 'Weekly cuts are lighter work per visit than letting the lawn grow for two weeks.' },
];

const plans = [
  { key: 'biweekly', name: 'Every other week', note: 'Smaller or slower lawns' },
  { key: 'weekly', name: 'Weekly', note: 'Most Westside lawns, March to November', featured: true },
  { key: 'grounds', name: 'Full grounds', note: 'Lawn, hedges and beds on one plan' },
];

const rows = [
  { label: 'Visit frequency', values: { biweekly: 'Every 14 days', weekly: 'Every 7 days in season', grounds: 'Weekly lawn, monthly detail' } },
  { label: 'Mowing at the right height for your grass', values: { biweekly: true, weekly: true, grounds: true } },
  { label: 'Edging of drives, walks and curbs', values: { biweekly: true, weekly: true, grounds: true } },
  { label: 'String trimming and blow-off', values: { biweekly: true, weekly: true, grounds: true } },
  { label: 'Fixed route day and text the evening before', values: { biweekly: true, weekly: true, grounds: true } },
  { label: 'Hedge and shrub trimming', values: { biweekly: false, weekly: 'Add-on', grounds: 'Every 4–8 weeks' } },
  { label: 'Bed weeding', values: { biweekly: false, weekly: 'Add-on', grounds: 'Monthly' } },
  { label: 'Mulch or pine straw refresh', values: { biweekly: false, weekly: 'Add-on', grounds: 'Once a year included' } },
  { label: 'Irrigation check at each time change', values: { biweekly: false, weekly: 'Add-on', grounds: true } },
  { label: 'Price', values: { biweekly: 'Flat per visit', weekly: 'Flat per visit', grounds: 'Flat monthly' } },
];

function Cell({ v }) {
  if (v === true)
    return (
      <span className="inline-grid h-7 w-7 place-items-center bg-canvas text-lagoon">
        <Check className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  if (v === false)
    return (
      <span className="text-mist">
        <Minus className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className="font-medium">{v}</span>;
}

const projects = [
  { name: 'Sod installation', basis: 'Per square foot installed, including removal of old turf and grading.' },
  { name: 'Mulch and pine straw', basis: 'Per cubic yard or bale installed, including weeding and edging the beds first.' },
  { name: 'Yard and storm cleanup', basis: 'By crew time and haul-away loads, agreed before we start.' },
  { name: 'Irrigation check', basis: 'Flat per visit for a typical home, plus parts for any heads or nozzles replaced.' },
];

export default function Pricing() {
  return (
    <>
      <Seo
        title="Lawn Care Pricing"
        description="How Dolel LLC prices lawn care in Jacksonville: flat per-visit prices set after a free walk-through, based on mowable area, grass type, obstacles, access and frequency. Compare plans."
      />
      <PageHeader
        eyebrow="Pricing"
        title={
          <>
            One flat price. <span className="text-lagoon">Set once, in writing.</span>
          </>
        }
        lede="We do not quote lawns from a satellite photo. We walk the yard, measure it, and send a per-visit price that does not change week to week."
        aside={
          <div className="leaf leaf-lg p-7">
            <p className="font-display text-xl font-semibold">Walk-throughs are free.</p>
            <p className="mt-2 text-muted">About twenty minutes on site. No obligation, and the price arrives within one business day.</p>
          </div>
        }
      />

      <section aria-labelledby="factors-title" className="frame py-20 sm:py-28">
        <Reveal className="max-w-2xl">
          <Eyebrow>How pricing works</Eyebrow>
          <h2 id="factors-title" className="mt-5 text-huge">
            Five things set your price.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden bg-line sm:grid-cols-2 lg:grid-cols-5">
          {factors.map((f, i) => (
            <Reveal as="li" key={f.title} delay={String(i % 3)} className="bg-canvas p-7">
              <f.icon className="h-7 w-7 text-lagoon" aria-hidden="true" />
              <h3 className="mt-6 text-[1.35rem]">{f.title}</h3>
              <p className="mt-3 text-[0.98rem] text-muted">{f.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="compare-title" className="on-dark py-20 sm:py-28">
        <div className="frame">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Compare plans</Eyebrow>
              <h2 id="compare-title" className="mt-5 text-huge">
                Pick a rhythm. Add what the yard needs.
              </h2>
            </div>
            <p className="max-w-sm text-mist">Every plan is priced per property after the walk-through. Add-ons are quoted alongside, so you see the total up front.</p>
          </Reveal>

          <Reveal delay="1" className="mt-12">
            <div className="relative max-w-full overflow-x-auto" tabIndex={0} role="region" aria-label="Plan comparison table, scrolls sideways on small screens">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">Comparison of Dolel lawn care plans</caption>
              <thead>
                <tr>
                  <td className="w-[34%]" />
                  {plans.map((p) => (
                    <th key={p.key} scope="col" className="px-3 pb-6 align-bottom">
                      <div className={`leaf p-5 ${p.featured ? 'text-ink' : ''}`} style={{ '--c': p.featured ? '#F6F2EA' : '#2B2F55' }}>
                        {p.featured && <span className="mb-2 inline-block bg-lagoon px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-canvas">Our usual pick</span>}
                        <span className="block font-display text-2xl font-semibold">{p.name}</span>
                        <span className={`mt-1 block text-sm font-normal ${p.featured ? 'text-muted' : 'text-mist'}`}>{p.note}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-line-dark">
                    <th scope="row" className="py-4 pr-4 font-medium">
                      {r.label}
                    </th>
                    {plans.map((p) => (
                      <td key={p.key} className={`px-8 py-4 ${p.featured ? 'bg-ink-2' : ''}`}>
                        <Cell v={r.values[p.key]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </Reveal>
          <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-mist">
            Plan contents are a starting point. <Ph>Owner to confirm plan inclusions, billing cycle and payment methods</Ph>
          </p>
        </div>
      </section>

      <section aria-labelledby="projects-title" className="frame grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow>One-time projects</Eyebrow>
          <h2 id="projects-title" className="mt-5 text-[2.4rem] sm:text-[3rem]">
            Projects are priced by what goes in the ground.
          </h2>
          <p className="mt-5 text-muted">You get a written scope with the quantity, the unit price and the total before any work starts.</p>
        </Reveal>
        <dl className="border-t border-line lg:col-span-7 lg:col-start-6">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={String(i % 3)} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="font-display text-xl font-semibold">{p.name}</dt>
              <dd className="text-muted">{p.basis}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section aria-labelledby="never-title" className="border-y border-line bg-paper">
        <div className="frame grid gap-10 py-16 lg:grid-cols-12 lg:items-center">
          <h2 id="never-title" className="text-[2rem] lg:col-span-4">
            Never on the invoice as an extra
          </h2>
          <ul className="ticks grid gap-x-10 sm:grid-cols-2 lg:col-span-8 [&>li]:mt-0">
            <li>The walk-through and written quote</li>
            <li>Blowing clippings off drives and the lanai</li>
            <li>Hauling away our own debris</li>
            <li>Rain-day rescheduling</li>
          </ul>
        </div>
      </section>

      <CtaPanel
        title="Get your number."
        body="Answer a few questions about the yard. We confirm on site and send a flat price in writing."
        primary={{ to: '/quote', label: 'Start a quote' }}
      />
    </>
  );
}
