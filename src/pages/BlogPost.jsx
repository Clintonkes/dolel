import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import NotFound from './NotFound';
import { Arrow, StripeRule } from '@/components/ui';
import { postBySlug, posts } from '@/data/content';
import { formatDate } from '@/lib/date';
import { absoluteUrl, SITE_URL } from '@/lib/paths';
import { site } from '@/config/site';

function Block({ b }) {
  switch (b.t) {
    case 'h2':
      return <h2>{b.text}</h2>;
    case 'ul':
      return <ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case 'ol':
      return <ol>{b.items.map((x) => <li key={x}>{x}</li>)}</ol>;
    case 'blockquote':
      return <blockquote>{b.text}</blockquote>;
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={c} scope="row" className="!border-line !text-[1rem] !font-semibold !normal-case !tracking-normal !text-graphite">{c}</th> : <td key={c}>{c}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <p>{b.text}</p>;
  }
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  if (!post) return <NotFound />;
  const other = posts.find((p) => p.slug !== post.slug);
  const img = `${post.image}?auto=compress&cs=tinysrgb&w=1200`;

  return (
    <>
      <Seo
        title={post.title}
        description={post.dek}
        type="article"
        image={img}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.dek,
          datePublished: post.date,
          image: img,
          url: absoluteUrl(`/blog/${post.slug}`),
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@id': `${SITE_URL}/#business` },
        }}
      />
      <article>
        <header className="frame pb-10 pt-12 sm:pt-20">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-stone hover:text-stone">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Journal
          </Link>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <p className="label text-stone">{post.tag}</p>
              <h1 className="mt-6 text-[clamp(2.4rem,5.5vw,5rem)] leading-[1]">{post.title}</h1>
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-xl text-graphite/80">{post.dek}</p>
          <p className="mt-6 text-sm text-stone">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.read} · By the Supernova crew
          </p>
        </header>
        <div className="frame">
          <Img src={post.image} alt={post.alt} priority sizes="100vw" className="aspect-[21/9] min-h-[240px] w-full" />
        </div>
        <div className="frame grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
          <div className="prose-sn lg:col-span-7 lg:col-start-3">
            {post.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </div>
        </div>
      </article>

      <aside aria-labelledby="next-read" className="border-t border-line">
        <div className="frame grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <StripeRule className="w-16" />
            <p id="next-read" className="label-plain mt-6 text-stone">Read next</p>
            <Link to={`/blog/${other.slug}`} className="mt-3 block font-display text-3xl hover:text-stone">{other.title}</Link>
            <p className="mt-3 text-graphite/70">{other.dek}</p>
          </div>
          <div className="flex flex-col justify-end gap-4 rounded-card border border-line bg-ash-2 p-6 sm:p-8">
            <p className="font-display text-2xl">Rather we handled it?</p>
            <p className="text-graphite/75">We do this work across Gainesville, Haymarket and western Prince William County every season.</p>
            <Link to="/quote" className="btn-lemon self-start">
              Request an estimate <Arrow />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
