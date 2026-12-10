import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { sized } from '@/lib/img';
import { useFocusTrap, useScrollLock } from '@/lib/hooks';

/** Modal photo viewer: ← → to move, Esc to close, focus trapped and returned. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const dialogRef = useRef(null);
  const item = items[index];
  useScrollLock(true);
  useFocusTrap(dialogRef, true, onClose);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      else if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, items.length, onIndex]);

  if (!item) return null;
  const go = (d) => onIndex((index + d + items.length) % items.length);
  const navBtn = 'leaf absolute top-1/2 grid h-14 w-14 -translate-y-1/2 place-items-center text-ink hover:text-lagoon';
  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.caption}`}
      className="fixed inset-0 z-[90] grid animate-fade grid-rows-[auto_1fr_auto] bg-sand/[0.97]"
    >
      <div className="frame flex items-center justify-between gap-4 py-4">
        <p className="font-display text-2xl font-semibold" aria-live="polite">
          {String(index + 1).padStart(2, '0')}
          <span className="text-muted"> / {String(items.length).padStart(2, '0')}</span>
        </p>
        <button type="button" onClick={onClose} data-autofocus aria-label="Close photo viewer" className="btn-primary !min-h-[48px] !px-4">
          <X aria-hidden="true" />
          <span className="max-sm:sr-only">Close</span>
        </button>
      </div>
      <div className="relative flex min-h-0 items-center justify-center px-4 sm:px-24" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img key={item.src} src={sized(item.src, 1600)} alt={item.alt} className="clip-leaf max-h-full max-w-full animate-fade object-contain" />
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${navBtn} left-2 sm:left-6`}>
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${navBtn} right-2 sm:right-6`}>
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <div className="frame flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="font-display text-xl font-semibold sm:text-2xl">{item.caption}</p>
        <p className="text-sm text-muted">{item.category} · Representative photo</p>
      </div>
    </div>
  );
}
