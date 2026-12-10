import { Link } from 'react-router-dom';
import { ClipboardCheck, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import Seo from '@/components/Seo';
import { CtaPanel, Eyebrow, LeafGlyph, Ph, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { testimonials } from '@/data/content';

const policy = [
  { icon: ShieldCheck, title: 'Real clients only', body: 'Every review comes from a client we have served, published with their permission.' },
  { icon: ClipboardCheck, title: 'Word for word', body: 'We fix nothing but obvious typos. No trimming the bad parts, no rewriting the good ones.' },
  { icon: MessageSquareQuote, title: 'First name and area', body: 'We show a first name and neighborhood, never a street address.' },
];

export default function Testimonials() {
  const stars = site.trust.find((t) => t.key === 'stars');
  return (
    <>
      <Seo
        title="Client Reviews"
        description="Reviews from Dolel LLC lawn care clients in Jacksonville, published word for word with permission. How we collect and verify reviews."
      />

      {/* Typographic opener with a big rating placeholder. */}
      <section aria-labelledby="reviews-title" className="pt-10 sm:pt-14">
        <div className="frame grid gap-12 border-b border-line pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="animate-rise">Reviews</Eyebrow>
            <h1 id="reviews-title" className="mt-5 animate-rise text-mega">
              Judge us by the <span className="text-lagoon">neighbors’</span> lawns.
            </h1>
          </div>
          <div className="animate-rise lg:col-span-4">
            <p className="font-display text-[5rem] font-bold leading-none tracking-[-0.05em] text-lagoon">[X.X]</p>
            <p className="mt-2 text-muted">Average rating across verified reviews</p>
            <p className="mt-3">
              <Ph>{stars?.detail || 'Link verified reviews'}</Ph>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="wall-title" className="frame py-16 sm:py-24">
        <h2 id="wall-title" className="sr-only">
          Client reviews
        </h2>
        <ul className="columns-1 gap-5 md:columns-2 xl:columns-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={String(i % 3)} className="mb-5 break-inside-avoid">
              <figure className="leaf leaf-lg p-7 sm:p-8" style={{ '--c': i % 3 === 1 ? '#ECE4D4' : '#FFFDF8' }}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-tag text-lagoon">{t.service}</span>
                  {t.placeholder && <span className="ph">Placeholder</span>}
                </div>
                <blockquote className={`mt-5 font-display font-medium leading-snug ${i % 2 === 0 ? 'text-[1.5rem]' : 'text-[1.25rem]'}`}>
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="leaf grid h-11 w-11 shrink-0 place-items-center" style={{ '--r': '14px', '--c': '#0A6A62' }} aria-hidden="true">
                    <LeafGlyph className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-muted">{t.area}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="policy-title" className="on-dark py-20 sm:py-24">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Our review policy</Eyebrow>
            <h2 id="policy-title" className="mt-5 text-[2.4rem] sm:text-[3rem]">
              How reviews get here.
            </h2>
          </Reveal>
          <ul className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {policy.map((p, i) => (
              <Reveal as="li" key={p.title} delay={String(i)}>
                <p.icon className="h-8 w-8 text-marigold" aria-hidden="true" />
                <h3 className="mt-4 text-[1.35rem]">{p.title}</h3>
                <p className="mt-2 text-mist">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="leave-title" className="frame py-20 text-center sm:py-24">
        <Reveal>
          <h2 id="leave-title" className="mx-auto max-w-2xl text-[2.4rem] sm:text-[3rem]">
            Already a client? We would love to hear how we are doing.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-muted">Send a few lines by email or through the contact form. Tell us if we may publish it.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-4">
            <a href={`${site.emailHref}?subject=${encodeURIComponent('My Dolel review')}`} className="btn-primary">
              Email a review
            </a>
            <Link to="/contact" className="btn-ghost">
              Use the contact form
            </Link>
          </div>
        </Reveal>
      </section>

      <CtaPanel title="Become the next review." body="Start with a free walk-through. If we are not the right fit, we will tell you." />
    </>
  );
}
