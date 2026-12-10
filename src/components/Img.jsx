import { useState } from 'react';
import { sized, srcSet } from '@/lib/img';

/**
 * Responsive photo. Lazy by default; pass priority for above-the-fold images.
 * If a photo ever fails to load it becomes a striped fronds panel with the same
 * accessible name, so the layout never shows a broken image.
 */
export default function Img({ src, alt, sizes = '100vw', className = '', priority = false, width = 1600, height = 1067, style }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        style={style}
        className={`fronds ${className}`}
      />
    );
  }
  return (
    <img
      src={sized(src, 1200)}
      srcSet={srcSet(src)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      style={style}
      className={`bg-paper object-cover ${className}`}
    />
  );
}
