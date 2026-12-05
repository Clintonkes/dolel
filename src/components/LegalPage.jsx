import { Link } from 'react-router-dom';
import Seo from './Seo';
import { Ph } from './ui';
import { formatDate } from '@/lib/date';

/** Shared frame for the privacy and terms pages: contents rail + article. */
export default function LegalPage({ title, seoTitle, description, updated, sections, other }) {
  return (
    <>
      <Seo title={seoTitle} description={description} />
      <header className="border-b border-rule">
        <div className="frame pb-12 pt-14 sm:pt-20">
          <p className="label text-nova">Legal</p>
          <h1 className="mt-6 text-[clamp(2.6rem,6vw,5rem)]">{title}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-3 text-sm text-lichen">
            Last updated <time dateTime={updated}>{formatDate(updated)}</time>
            <Ph>Have a qualified professional review before launch</Ph>
          </p>
        </div>
      </header>
      <div className="frame grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <nav aria-label="On this page" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="label-plain text-lichen">On this page</p>
            <ol className="mt-4 space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-3 hover:text-nova">
                    <span className="text-lichen">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
            <Link to={other.href} className="link-u mt-8 inline-block text-sm">{other.label}</Link>
          </div>
        </nav>
        <article className="prose-sn lg:col-span-8 lg:col-start-5">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
