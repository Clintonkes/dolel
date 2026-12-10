import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Search } from 'lucide-react';
import Seo from '@/components/Seo';
import { Disclosure, PageHeader, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { faqGroups } from '@/data/content';

/** Answers that are still owner placeholders are left out of structured data. */
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups
    .flatMap((g) => g.items)
    .filter((f) => !f.a.includes('[Owner'))
    .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

function Answer({ text }) {
  // Render [Owner to confirm …] fragments as visible placeholder markers.
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <p>
      {parts.map((p, i) =>
        p.startsWith('[') ? (
          <span key={i} className="ph mr-1">
            {p.slice(1, -1)}
          </span>
        ) : (
          p
        ),
      )}
    </p>
  );
}

export default function Faq() {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const groups = useMemo(
    () =>
      faqGroups
        .map((g) => ({ ...g, items: query ? g.items.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(query)) : g.items }))
        .filter((g) => g.items.length),
    [query],
  );
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <Seo
        title="Lawn Care FAQ"
        description="Answers about Dolel LLC lawn care in Jacksonville: scheduling and rain days, pricing and walk-throughs, mowing heights for St. Augustine and Zoysia, storm cleanup and insurance."
        jsonLd={faqJsonLd}
      />
      <PageHeader
        eyebrow="FAQ"
        title={
          <>
            Straight answers, <span className="text-lagoon">no sales pitch.</span>
          </>
        }
        lede="The questions we hear most, grouped by topic. If yours is not here, a person will answer it."
      />

      <div className="frame grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-28">
            <form role="search" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="faq-search" className="field-label">
                Search the answers
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                  id="faq-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="rain, price, St. Augustine…"
                  className="field !pl-12"
                  autoComplete="off"
                />
              </div>
              <p className="mt-3 text-sm text-muted" aria-live="polite">
                {query ? `${total} answer${total === 1 ? '' : 's'} match “${q.trim()}”.` : `${total} answers in ${faqGroups.length} topics.`}
              </p>
            </form>
            <nav aria-label="FAQ topics">
              <ol className="border-t border-line">
                {faqGroups.map((g, i) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className="flex min-h-[48px] items-center gap-4 border-b border-line font-display text-lg font-semibold hover:text-lagoon">
                      <span className="text-sm text-lagoon">{String(i + 1).padStart(2, '0')}</span>
                      {g.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="leaf p-6">
              <p className="font-display text-lg font-semibold">Still wondering?</p>
              <p className="mt-1 text-muted">Call during office hours or send a message.</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                <a href={site.phoneHref} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-lagoon">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
                </a>
                <Link to="/contact" className="inline-flex min-h-[44px] items-center link-u font-semibold">
                  Contact form
                </Link>
              </div>
            </div>
          </div>
        </aside>

        <div className="space-y-16 lg:col-span-8">
          {groups.length === 0 && (
            <p className="border border-dashed border-line p-8 text-lg text-muted">
              Nothing matches “{q.trim()}”. Try another word, or <Link to="/contact" className="link-u text-ink">ask us directly</Link>.
            </p>
          )}
          {groups.map((g) => (
            <Reveal as="section" key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-32">
              <h2 id={`${g.id}-title`} className="flex items-baseline gap-4 text-[2rem] sm:text-[2.6rem]">
                <span aria-hidden="true" className="h-4 w-8 fronds-accent" />
                {g.title}
              </h2>
              <div className="mt-6 border-t border-line">
                {g.items.map((f) => (
                  <Disclosure key={f.q} q={f.q} defaultOpen={Boolean(query)}>
                    <Answer text={f.a} />
                  </Disclosure>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
