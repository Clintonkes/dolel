import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaPanel, Eyebrow, Reveal } from '@/components/ui';
import { photos, values } from '@/data/content';

export default function About() {
  return (
    <>
      <Seo
        title="About Dolel LLC"
        description="Dolel LLC is a lawn care company based on Harlow Blvd in Jacksonville's Westside. Fixed route days, the same crew every visit, and straight answers about what a yard needs."
      />

      {/* Editorial opener: oversized statement over a cropped photo strip. */}
      <section aria-labelledby="about-title" className="relative overflow-hidden pt-10 sm:pt-14">
        <div className="frame">
          <Eyebrow className="animate-rise">About Dolel</Eyebrow>
          <h1 id="about-title" className="mt-6 max-w-5xl animate-rise text-mega">
            A Westside crew that would rather <span className="text-lagoon">come back every week</span> than sell you something once.
          </h1>
        </div>
        <div className="mt-14 grid grid-cols-12 gap-3 sm:gap-4">
          <div className="col-span-7 overflow-hidden sm:col-span-8">
            <Img src={photos.porchPalms.src} alt={photos.porchPalms.alt} priority sizes="66vw" className="h-[42vh] min-h-[260px] w-full" />
          </div>
          <div className="fronds col-span-5 sm:col-span-4" aria-hidden="true" />
        </div>
      </section>

      <section aria-labelledby="story-title" className="frame grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="story-title" className="text-[2.4rem] sm:text-[3rem]">
            The story so far
          </h2>
        </Reveal>
        <Reveal delay="1" className="space-y-6 text-lg text-ink/90 lg:col-span-7 lg:col-start-6">
          <p className="font-display text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]">
            Dolel started with a simple idea: a lawn looks best when the same people look after it every week.
          </p>
          <p>
            We are based on Harlow Blvd, in the middle of the neighborhoods we serve. Most of our routes run within a few miles of the shop, through
            Cedar Hills, Lakeshore, Venetia and Ortega. Keeping routes tight means less time on the road and more time on your lawn, and it means we can
            shift a whole day quickly when a summer storm rolls through.
          </p>
          <p>
            Jacksonville lawns have their own rules. St. Augustine wants to be left tall. Oaks drop leaves into spring. Sandy soil dries out fast, and the
            watering days change twice a year. We set every mower, schedule and recommendation around those facts, not around a national template.
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="values-title" className="on-dark py-20 sm:py-28">
        <div className="frame">
          <Reveal className="max-w-2xl">
            <Eyebrow>What we hold to</Eyebrow>
            <h2 id="values-title" className="mt-5 text-huge">
              Four habits, every property.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={String(i % 2)} className="leaf leaf-lg flex gap-6 p-8" style={{ '--c': '#2B2F55' }}>
                <span className="font-display text-5xl font-bold leading-none text-marigold">{i + 1}</span>
                <div>
                  <h3 className="text-[1.6rem]">{v.title}</h3>
                  <p className="mt-3 text-mist">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaPanel title="Meet us on your lawn." body="A walk-through is the best introduction. Twenty minutes, no charge, and you will know exactly who is coming." />
    </>
  );
}
