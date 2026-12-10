import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaPanel } from '@/components/ui';
import { site } from '@/config/site';
import { absoluteUrl } from '@/lib/paths';
import { formatDate } from '@/lib/date';
import { posts, postBySlug } from '@/data/posts';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug[slug];
  if (!post) return <NotFound />;
  const other = posts.find((p) => p.slug !== post.slug);
  const { Body } = post;
  const image = `${post.photo.src}?auto=compress&cs=tinysrgb&w=1200`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <Seo title={post.title} description={post.excerpt} type="article" image={image} jsonLd={jsonLd} />

      <header className="pt-32 sm:pt-40">
        <div className="frame">
          <Link to="/blog" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-sage hover:text-flare">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All lawn notes
          </Link>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sage">
            <span className="font-semibold uppercase tracking-[0.1em] text-flare-soft">{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            {post.readTime}
          </p>
          <h1 className="mt-5 max-w-5xl text-[clamp(2.2rem,5vw,4.4rem)]">{post.title}</h1>
          <p className="mt-6 max-w-2xl text-xl text-sage">{post.excerpt}</p>
        </div>
        <div className="frame mt-12">
          <div className="clip-cut overflow-hidden" style={{ '--cut': '56px' }}>
            <Img src={post.photo.src} alt={post.photo.alt} priority sizes="(min-width:1400px) 84rem, 100vw" className="aspect-[21/9] w-full max-sm:aspect-[4/3]" />
          </div>
        </div>
      </header>

      <div className="on-light mt-16 pt-16 sm:pt-20">
        <div className="frame grid gap-12 pb-20 lg:grid-cols-12">
          <article className="prose-dolel lg:col-span-8">
            <Body />
          </article>
          <aside className="lg:col-span-4">
            <div className="focus-flare cut cut-lg p-7 text-shell lg:sticky lg:top-32" style={{ '--c': '#101814' }}>
              <p className="text-xs font-semibold uppercase tracking-tag text-flare-soft">From Dolel</p>
              <p className="mt-4 font-display text-2xl font-semibold leading-tight">Rather we handled it?</p>
              <p className="mt-3 text-sage">We set mowing heights and timers for Westside lawns every week. The walk-through is free.</p>
              <Link to="/quote" className="btn-flare mt-6 w-full">
                Get a quote <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
              <a href={site.phoneHref} className="mt-4 block text-center font-semibold text-shell hover:text-flare">
                or call {site.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </div>

      {other && (
        <nav aria-label="Next note" className="border-y border-rule">
          <Link to={`/blog/${other.slug}`} className="frame group flex flex-col gap-2 py-12 sm:flex-row sm:items-center sm:justify-between">
            <span>
              <span className="block text-sm font-semibold uppercase tracking-[0.1em] text-sage">Next note</span>
              <span className="mt-2 block max-w-3xl font-display text-[1.6rem] font-semibold leading-tight group-hover:text-flare sm:text-[2rem]">
                {other.title}
              </span>
            </span>
            <ArrowRight className="h-8 w-8 shrink-0 text-flare transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </nav>
      )}

      <CtaPanel title="Questions about your own lawn?" body="Bring them to the walk-through. We will look at the grass, the beds and the sprinklers with you." />
    </>
  );
}
