import { Link } from 'react-router-dom';
import { Check, Minus } from 'lucide-react';
import Seo from '@/components/Seo';
import { Arrow, PageHead, Reveal } from '@/components/ui';
import { planRows, plans, pricingFactors, projectPricing } from '@/data/content';

function Cell({ v }) {
  if (v === true) return <><Check className="mx-auto h-5 w-5 text-graphite" aria-hidden="true" /><span className="sr-only">Included</span></>;
  if (v === false) return <><Minus className="mx-auto h-4 w-4 text-stone/60" aria-hidden="true" /><span className="sr-only">Not included</span></>;
  return <span className="text-sm text-graphite/85">{v}</span>;
}

export default function Pricing() {
  return (
    <>
      <Seo
        title="Pricing: How Lawn Care & Landscaping Quotes Work"
        description="How Supernova prices lawn maintenance plans and landscape projects in Gainesville, VA: what affects your quote, what each maintenance plan includes, and how projects are billed."
      />
      <PageHead
        label="Pricing"
        title="No price list. A price for your property."
        intro="Two lawns on the same street can take very different amounts of work. So we quote after a walk-through, put the price in writing, and hold it for the season."
      />

      <section aria-labelledby="factors-title" className="py-16 sm:py-24">
        <div className="frame">
          <h2 id="factors-title" className="label text-stone">What shapes your quote</h2>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {pricingFactors.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 70} className="rounded-card bg-ash-2 p-6 lg:min-h-[260px]">
                <span className="font-display text-4xl text-graphite">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 font-sans text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-[0.95rem] text-graphite/70">{f.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="plans-title" className="frame py-4">
        <div className="rounded-[2rem] bg-ash px-5 py-12 sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-16">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="label text-stone">Maintenance plans</p>
              <h2 id="plans-title" className="mt-5 text-[clamp(2.2rem,4vw,3.6rem)]">Compare the three season plans.</h2>
            </div>
            <p className="self-end text-graphite/75 lg:col-span-5 lg:col-start-8">
              Every plan is billed monthly for visits completed. Plan prices are set per property after the walk-through; any plan can be adjusted to fit.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">What each Supernova maintenance plan includes</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[40%] border-b border-graphite/40 pb-6 align-bottom text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-stone">Included</th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className={`border-b border-graphite/40 px-4 pb-6 text-center align-bottom ${p.featured ? 'bg-ash-2' : ''}`}>
                      {p.featured && <span className="mb-3 inline-block bg-lemon px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-graphite">Most chosen</span>}
                      <span className="block font-display text-3xl font-normal">{p.name}</span>
                      <span className="mt-1 block text-sm font-normal text-graphite/70">{p.blurb}</span>
                      <span className="mt-2 block text-xs font-normal text-stone">{p.best}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {planRows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="border-b border-line py-4 pr-4 text-[0.95rem] font-normal">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td key={plans[i].id} className={`border-b border-line px-4 py-4 text-center ${plans[i].featured ? 'bg-ash-2' : ''}`}>
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-6 pr-4 text-[0.95rem] font-semibold">Price</th>
                  {plans.map((p) => (
                    <td key={p.id} className={`px-4 py-6 text-center text-sm text-graphite/85 ${p.featured ? 'bg-ash-2' : ''}`}>Quoted per property</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/quote" className="btn-lemon">
              Get your plan priced <Arrow />
            </Link>
            <Link to="/faq#billing" className="btn-ghost">Billing questions</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="proj-title" className="py-16 sm:py-24">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-stone">Projects</p>
            <h2 id="proj-title" className="mt-5 text-[clamp(2rem,3.5vw,3rem)]">Fixed prices, written scopes.</h2>
            <p className="mt-5 text-graphite/75">Design, hardscape and one-off work are priced as proposals. The price on the proposal is the price you pay unless you change the scope.</p>
          </div>
          <dl className="grid gap-3 self-start sm:grid-cols-2 lg:col-span-8">
            {projectPricing.map((p) => (
              <div key={p.title} className="rounded-card bg-ash-2 p-6 sm:p-8">
                <dt className="font-display text-2xl">{p.title}</dt>
                <dd className="mt-3 text-graphite/75">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
