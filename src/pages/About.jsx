import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Arrow, Ph, Reveal, StripeRule, WipeFrame } from '@/components/ui';
import { photos, values } from '@/data/content';

export default function About() {
  return (
    <>
      <Seo
        title="About Supernova LLC"
        description="Supernova LLC is a lawn care and landscaping company based in Gainesville, Virginia. Who we are, why the name, and the rules every crew works by."
      />

      {/* Opening: a split statement, photo on the left this time. */}
      <section className="frame grid gap-4 pt-4 lg:min-h-[74vh] lg:grid-cols-2">
        <WipeFrame className="relative min-h-[320px] rounded-[2rem] sm:rounded-[2.5rem]">
          <Img src={photos.consult.src} alt={photos.consult.alt} priority sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
        </WipeFrame>
        <div className="halo flex flex-col justify-center rounded-[2rem] bg-ash px-6 py-14 sm:rounded-[2.5rem] sm:px-12 lg:px-14">
          <p className="label animate-enter text-stone">About Supernova</p>
          <h1 className="mt-6 animate-enter text-huge [animation-delay:80ms]">A small company with an estate-sized standard.</h1>
          <p className="mt-7 max-w-xl animate-enter text-lg text-graphite/80 [animation-delay:160ms]">
            Supernova LLC looks after lawns, beds, hedges and stonework from a base in Gainesville, Virginia. We are deliberately not the biggest crew in Prince William County. We would rather be the one you never have to chase.
          </p>
        </div>
      </section>

      <section aria-labelledby="story-title" className="py-20 sm:py-28">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-stone">Our story</p>
            <h2 id="story-title" className="mt-5 text-[clamp(2.2rem,4vw,3.4rem)]">Why the name?</h2>
          </div>
          <div className="space-y-6 text-[1.1rem] leading-[1.8] text-graphite/80 lg:col-span-7 lg:col-start-6">
            <p className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-snug text-graphite">
              A supernova is the brightest thing in the sky for a while. A well-kept property is the same on its street: you notice it before you know why.
            </p>
            <p>
              Supernova started with a simple observation about lawn care in Northern Virginia: most yards here are not let down by the big things. They are let down by small ones. A mower set too low in July. An edge that was not cut. Mulch piled against a tree. Hedges sheared at the wrong time so they never flower.
            </p>
            <p>
              So we built the company around the small things. Every visit follows the same order. Every crew carries sharp blades. Every scope is written down. And the people who install a planting bed are the same people who maintain it, so there is no one to pass the blame to.
            </p>
            <p className="flex flex-wrap items-center gap-3 text-base text-stone">
              Founding year, owner’s background and the first neighborhoods served go here. <Ph>Owner to supply</Ph>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="on-light bg-ash py-20 text-graphite sm:py-28">
        <div className="frame">
          <p className="label text-stone">What we hold to</p>
          <h2 id="values-title" className="mt-5 max-w-3xl text-huge">Four rules every crew works by.</h2>
          <ol className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 100} className="grid grid-cols-[auto_1fr] gap-6 border-t border-graphite pt-6">
                <span className="font-display text-5xl leading-none text-graphite/25" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-3xl">{v.title}</h3>
                  <p className="mt-3 text-graphite/75">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="frame flex flex-col items-start gap-6 py-16 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <StripeRule className="w-16" />
          <p className="font-display text-2xl sm:text-3xl">See what we do, service by service.</p>
        </div>
        <Link to="/services" className="btn-lemon">
          Our services <Arrow />
        </Link>
      </section>
    </>
  );
}
