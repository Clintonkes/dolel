import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { PageHead, Reveal } from '@/components/ui';
import { posts } from '@/data/content';
import { formatDate } from '@/lib/date';

export default function Blog() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Seo
        title="Journal: Seasonal Lawn & Garden Notes for Northern Virginia"
        description="Practical notes from Supernova LLC on lawn care, mulching, seeding and landscape care for Gainesville and Northern Virginia yards."
      />
      <PageHead
        label="Journal"
        title="Notes from the field."
        intro="Practical, season-by-season advice for Northern Virginia lawns and gardens, written by the people who do the work."
      />

      <section aria-label="Articles" className="py-16 sm:py-24">
        <ol className="frame space-y-16 sm:space-y-24">
          {sorted.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <article className="group grid items-center gap-8 lg:grid-cols-12">
                <div className={`relative overflow-hidden lg:col-span-7 ${i % 2 ? 'lg:order-2 lg:col-start-6' : ''}`}>
                  <Img src={p.image} alt={p.alt} sizes="(min-width:1024px) 58vw, 100vw" className="aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                  <span className="absolute left-4 top-4 rounded-full bg-lemon px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-graphite">{p.tag}</span>
                </div>
                <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
                  <p className="text-sm text-stone">
                    <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.read}
                  </p>
                  <h2 className="mt-4 text-[clamp(2rem,3.4vw,3rem)]">
                    <Link to={`/blog/${p.slug}`} className="hover:text-stone">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-lg text-graphite/75">{p.dek}</p>
                  <Link to={`/blog/${p.slug}`} className="mt-6 inline-flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-graphite" aria-label={`Read: ${p.title}`}>
                    Read the article <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
