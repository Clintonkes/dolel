import { useCallback, useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import Lightbox from '@/components/Lightbox';
import { CtaPanel, PageHeader } from '@/components/ui';
import { gallery, galleryCategories } from '@/data/content';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <Seo
        title="Our Work: Lawn Care Gallery"
        description="Photos of mowing, edging, hedge trimming, mulch beds, sod installation and irrigation work of the kind Dolel LLC does across Jacksonville. Filter by service and view full size."
      />
      <PageHeader
        eyebrow="Gallery"
        title={
          <>
            Look closely. <span className="text-lagoon">That’s the point.</span>
          </>
        }
        lede="Stripes, edges, beds and turf, filed by the kind of work. Tap any photo to see it full size."
      />

      <section aria-labelledby="gallery-grid" className="frame py-14 sm:py-20">
        <h2 id="gallery-grid" className="sr-only">
          Photos
        </h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter photos by type of work" className="flex flex-wrap gap-2">
            {galleryCategories.map((c) => {
              const count = c === 'All' ? gallery.length : gallery.filter((g) => g.category === c).length;
              const on = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c)}
                  className={`leaf inline-flex min-h-[44px] items-center gap-2 px-4 text-[0.95rem] font-semibold transition-colors ${on ? 'text-canvas' : 'text-ink hover:text-lagoon'}`}
                  style={{ '--r': '8px', '--c': on ? '#0A6A62' : '#FFFDF8' }}
                >
                  {c}
                  <span className={`text-xs ${on ? 'text-canvas/70' : 'text-muted'}`}>{count}</span>
                </button>
              );
            })}
          </div>
          <p className="text-sm text-muted" aria-live="polite">
            Showing {items.length} {items.length === 1 ? 'photo' : 'photos'}
            {filter !== 'All' && ` of ${filter.toLowerCase()}`}
          </p>
        </div>

        <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((g, i) => (
            <li key={g.src} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden text-left"
                aria-label={`View full size: ${g.caption}`}
              >
                <Img
                  src={g.src}
                  alt={g.alt}
                  sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                  className={`w-full transition-transform duration-700 group-hover:scale-[1.04] ${g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-4 pt-16">
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-lagoon-soft">{g.category}</span>
                    <span className="mt-1 block font-display text-lg font-semibold leading-tight">{g.caption}</span>
                  </span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center bg-lagoon text-canvas opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Representative photography from Pexels. <span className="ph ml-1">Replace with Dolel job photos</span>
        </p>
      </section>

      {open !== null && <Lightbox items={items} index={open} onClose={close} onIndex={setOpen} />}

      <CtaPanel title="Want your yard in here?" body="Book a free walk-through and we will tell you exactly what it would take." />
    </>
  );
}
