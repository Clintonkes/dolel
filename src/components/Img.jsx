import { useState } from 'react';
import { sized, srcSet } from '@/lib/img';

/**
 * Lazy, responsive photo. If an image ever fails to load it is swapped for a
 * branded mowing-stripe panel, so the layout never shows a broken image.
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
        className={`halo-soft bg-ash ${className}`}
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
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
      style={style}
      className={`bg-ash-2 object-cover ${className}`}
    />
  );
}
