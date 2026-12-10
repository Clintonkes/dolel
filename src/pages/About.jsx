import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaPanel, Eyebrow, Ph, Reveal } from '@/components/ui';
import { LogoMark } from '@/components/Logo';
import { credentials, photos, team, values } from '@/data/content';

export default function About() {
  return (
    <>
      <Seo
        title="About Dolel LLC"
        description="Dolel LLC is a lawn care company based on Harlow Blvd in Jacksonville's Westside. Fixed route days, the same crew every visit, and straight answers about what a yard needs."
      />

      {/* Editorial opener: oversized statement over a cropped photo strip. */}
      <section aria-labelledby="about-title" className="relative overflow-hidden pt-36 sm:pt-44">
        <div className="frame">
          <Eyebrow className="animate-rise">About Dolel</Eyebrow>
          <h1 id="about-title" className="mt-6 max-w-5xl animate-rise text-mega">
            A Westside crew that would rather <span className="text-flare">come back every week</span> than sell you something once.
          </h1>
        </div>
        <div className="mt-14 grid grid-cols-12 gap-3 sm:gap-4">
          <div className="col-span-7 overflow-hidden sm:col-span-8">
            <Img src={photos.porchPalms.src} alt={photos.porchPalms.alt} priority sizes="66vw" className="h-[42vh] min-h-[260px] w-full" />
          </div>
          <div className="swath col-span-5 sm:col-span-4" aria-hidden="true" />
        </div>
      </section>

      <section aria-labelledby="story-title" className="frame grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="story-title" className="text-[2.4rem] sm:text-[3rem]">
            The story so far
          </h2>
          <p className="mt-4 flex flex-wrap gap-2">
            <Ph>[Founding year to confirm]</Ph>
          </p>
        </Reveal>
        <Reveal delay="1" className="space-y-6 text-lg text-shell/90 lg:col-span-7 lg:col-start-6">
          <p className="font-display text-2xl font-medium leading-snug text-shell sm:text-[1.75rem]">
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
          <p className="text-sage">
            [Owner to add: a short, personal paragraph on why they started Dolel, what the name means, and the first neighborhood the company served.]
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="values-title" className="on-light py-20 sm:py-28">
        <div className="frame">
          <Reveal className="max-w-2xl">
            <Eyebrow>What we hold to</Eyebrow>
            <h2 id="values-title" className="mt-5 text-huge">
              Four habits, every property.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={String(i % 2)} className="cut cut-lg flex gap-6 p-8" style={{ '--c': '#FAF7F1' }}>
                <span className="font-display text-5xl font-bold leading-none text-flare-ink">{i + 1}</span>
                <div>
                  <h3 className="text-[1.6rem]">{v.title}</h3>
                  <p className="mt-3 text-moss">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="team-title" className="frame py-20 sm:py-28">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>The people</Eyebrow>
            <h2 id="team-title" className="mt-5 text-huge">
              Who you will see in the driveway.
            </h2>
          </div>
          <Ph>Team names, photos and bios to confirm</Ph>
        </Reveal>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal as="li" key={m.role} delay={String(i)} className="border-t-4 border-flare bg-fern p-7">
              <div className="flex items-center gap-4">
                <span className="swath grid h-16 w-16 place-items-center font-display text-xl font-bold" aria-hidden="true">
                  <span className="grid h-11 w-11 place-items-center bg-oak">{m.initials}</span>
                </span>
                <div>
                  <h3 className="text-xl">{m.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-[0.08em] text-flare-soft">{m.role}</p>
                </div>
              </div>
              <p className="mt-5 text-sage">{m.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="creds-title" className="border-y border-rule bg-oak-deep py-20 sm:py-24">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <LogoMark className="h-14 w-14" />
            <h2 id="creds-title" className="mt-6 text-[2.4rem] sm:text-[3rem]">
              Credentials
            </h2>
            <p className="mt-4 text-sage">Copies are available to any client, HOA or property manager on request.</p>
          </Reveal>
          <dl className="lg:col-span-7 lg:col-start-6">
            {credentials.map((c, i) => (
              <Reveal key={c.label} delay={String(i % 3)} className="grid gap-2 border-b border-rule py-6 first:border-t sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <dt className="font-display text-xl font-semibold">{c.label}</dt>
                  <dd className="mt-1 text-sage">{c.detail}</dd>
                </div>
                <dd>
                  <span className="ph">{c.status}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <CtaPanel title="Meet us on your lawn." body="A walk-through is the best introduction. Twenty minutes, no charge, and you will know exactly who is coming." />
    </>
  );
}
