import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Eyebrow, PageHeader, Reveal } from '@/components/ui';
import { formatDate } from '@/lib/date';
import { posts } from '@/data/posts';

export default function Blog() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Seo
        title="Lawn Notes: Jacksonville Lawn Care Advice"
        description="Practical lawn care notes for Jacksonville homeowners from Dolel LLC: mowing heights for St. Augustine and Zoysia, watering days and how much water a lawn needs."
      />
      <PageHeader
        eyebrow="Lawn notes"
        title={
          <>
            Field notes for <span className="text-flare">First Coast lawns.</span>
          </>
        }
        lede="Short, practical guides written from what we see on Westside lawns every week. No product pushing."
      />

      <section aria-labelledby="posts-title" className="frame py-16 sm:py-24">
        <h2 id="posts-title" className="sr-only">
          All posts
        </h2>
        <ol className="space-y-20">
          {sorted.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <article className={`grid gap-8 lg:grid-cols-12 lg:items-center ${i % 2 ? 'lg:[direction:rtl]' : ''}`}>
                <Link to={`/blog/${p.slug}`} tabIndex={-1} aria-hidden="true" className="clip-cut block overflow-hidden lg:col-span-7" style={{ '--cut': '44px' }}>
                  <Img src={p.photo.src} alt="" sizes="(min-width:1024px) 55vw, 100vw" className="aspect-[16/10] w-full transition-transform duration-700 hover:scale-[1.03]" />
                </Link>
                <div className="lg:col-span-5 lg:[direction:ltr]">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sage">
                    <span className="font-semibold uppercase tracking-[0.1em] text-flare-soft">{p.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                    <span aria-hidden="true">·</span>
                    {p.readTime}
                  </p>
                  <h3 className="mt-4 text-[1.9rem] sm:text-[2.4rem]">
                    <Link to={`/blog/${p.slug}`} className="hover:text-flare">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-lg text-sage">{p.excerpt}</p>
                  <Link to={`/blog/${p.slug}`} className="btn-ghost mt-6" aria-label={`Read: ${p.title}`}>
                    Read the note <ArrowRight className="arrow" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-t border-rule bg-fern py-16">
        <div className="frame flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <Eyebrow>Got a lawn question?</Eyebrow>
            <p className="mt-3 max-w-xl font-display text-2xl font-semibold">Ask us. Good questions become the next note.</p>
          </div>
          <Link to="/contact" className="btn-shell">
            Send a question <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
