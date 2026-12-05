import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import { AccordionItem, Arrow, PageHead } from '@/components/ui';
import { faqGroups } from '@/data/content';
import { site } from '@/config/site';

export default function Faq() {
  const all = faqGroups.flatMap((g) => g.items);
  return (
    <>
      <Seo
        title="FAQ: Lawn Care & Landscaping Questions"
        description="Answers about estimates, service areas, mowing height, seeding, hardscape, HOA approval, scheduling and billing from Supernova LLC in Gainesville, VA."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: all.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
      <PageHead
        label="FAQ"
        title="Questions, answered plainly."
        intro={`${all.length} answers in ${faqGroups.length} groups. If yours is not here, the office picks up the phone.`}
      />

      <div className="frame grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
        <nav aria-label="FAQ topics" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="label-plain text-lichen">Topics</p>
            <ol className="mt-4 border-t border-rule">
              {faqGroups.map((g, i) => (
                <li key={g.id} className="border-b border-rule">
                  <a href={`#${g.id}`} className="group flex items-baseline gap-4 py-3 hover:text-nova">
                    <span className="text-xs font-semibold text-lichen">{String(i + 1).padStart(2, '0')}</span>
                    {g.title}
                    <span className="ml-auto text-xs text-lichen">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-10 hidden border border-rule bg-loam p-5 lg:block">
              <p className="font-display text-xl">Still wondering?</p>
              <a href={site.phoneHref} className="mt-3 flex items-center gap-2 text-nova hover:underline">
                <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
              </a>
              <Link to="/contact" className="link-u mt-2 inline-block text-sm">Or send a question</Link>
            </div>
          </div>
        </nav>

        <div className="space-y-16 lg:col-span-8 lg:col-start-5">
          {faqGroups.map((g, i) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl text-nova">{String(i + 1).padStart(2, '0')}</span>
                <h2 id={`${g.id}-h`} className="text-[clamp(1.8rem,3vw,2.6rem)]">{g.title}</h2>
              </div>
              <div className="mt-6 border-t border-rule">
                {g.items.map((f) => (
                  <AccordionItem key={f.q} q={f.q}>
                    <p>{f.a}</p>
                  </AccordionItem>
                ))}
              </div>
            </section>
          ))}
          <div className="flex flex-col items-start gap-4 border-t border-rule pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-2xl">Ready for a price?</p>
            <Link to="/quote" className="btn-nova">
              Request an estimate <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
