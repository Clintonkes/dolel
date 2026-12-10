import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import Seo from './Seo';
import { Ph } from './ui';
import { formatDate } from '@/lib/date';

/** Shared frame for the privacy and terms pages: a numbered contents rail and a light reading column. */
export default function LegalPage({ title, seoTitle, description, updated, intro, sections, other }) {
  return (
    <>
      <Seo title={seoTitle} description={description} />
      <header className="fronds pb-12 pt-14 sm:pt-20">
        <div className="frame">
          <p className="tag">Legal</p>
          <h1 className="mt-5 text-mega">{title}</h1>
          <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted">
            Last updated <time dateTime={updated}>{formatDate(updated)}</time>
            <Ph>Have a qualified professional review before launch</Ph>
          </p>
        </div>
      </header>
      <div className="border-t border-line bg-paper">
        <div className="frame grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="tag">On this page</p>
              <ol className="mt-5 space-y-1 text-[0.95rem]">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="flex min-h-[40px] items-center gap-3 border-b border-line hover:text-lagoon">
                      <span className="font-display text-sm font-semibold text-lagoon">{String(i + 1).padStart(2, '0')}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
              <Link to={other.href} className="mt-8 inline-flex items-center gap-2 font-semibold link-u">
                <FileText className="h-4 w-4" aria-hidden="true" /> {other.label}
              </Link>
            </div>
          </nav>
          <article className="prose-dolel lg:col-span-8 lg:col-start-5">
            {intro && <p className="text-xl">{intro}</p>}
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-32">
                <h2>{s.title}</h2>
                <div className="mt-4 space-y-4">{s.body}</div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </>
  );
}
