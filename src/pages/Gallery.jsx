import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import Lightbox from '@/components/Lightbox';
import { PageHead } from '@/components/ui';
import { gallery, galleryCategories } from '@/data/content';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const count = (c) => (c === 'All' ? gallery.length : gallery.filter((g) => g.category === c).length);

  return (
    <>
      <Seo
        title="Our Work: Lawns, Beds & Hardscape Gallery"
        description="Photos of lawn care, planting, paver walkways, hedge shaping and seasonal cleanups from Supernova LLC, a landscaping company in Gainesville, VA."
      />
      <PageHead
        label="Gallery"
        title="The finish, up close."
        intro="Stripe lines, spade edges, paver joints and hedge faces. Filter by type of work and open any photo for a closer look."
      >
        <p className="max-w-xs text-sm text-lichen lg:text-right">Representative photography for now. Supernova project photos will replace these as the portfolio is shot.</p>
      </PageHead>

      <section aria-label="Photo gallery" className="py-12 sm:py-16">
        <div className="frame">
          <div role="group" aria-label="Filter photos by type of work" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {galleryCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  filter === c ? 'border-nova bg-nova text-night' : 'border-bone/25 hover:border-nova hover:text-nova'
                }`}
              >
                {c}
                <span className={`text-[0.7rem] ${filter === c ? 'text-night/70' : 'text-lichen'}`}>{count(c)}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {items.length} photos{filter !== 'All' ? ` in ${filter}` : ''}.
          </p>

          <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {items.map((g, i) => (
              <li key={g.id} className="mb-4 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden text-left"
                  aria-label={`Open photo: ${g.title}`}
                >
                  <Img src={g.src} alt={g.alt} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className={`w-full transition-transform duration-700 group-hover:scale-[1.04] ${g.h > g.w ? 'aspect-[3/4]' : 'aspect-[3/2]'}`} />
                  <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-night/90 via-night/20 to-transparent p-5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <span className="label-plain text-nova">{g.category}</span>
                    <span className="mt-1 font-display text-xl">{g.title}</span>
                  </span>
                  <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center bg-night/80 text-bone opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
