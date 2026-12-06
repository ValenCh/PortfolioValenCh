import { media } from '../../data/media';

/** Imagen responsiva desde el manifiesto (srcset + width/height para CLS 0). */
export default function Picture({ id, alt, sizes = '100vw', priority = false, className, style }) {
  const m = media(id);
  if (!m) return <span className={className} style={{ ...style, background: 'var(--surface-high)' }} role="img" aria-label={alt} />;
  return (
    <img
      className={className}
      style={style}
      src={m.src}
      srcSet={m.srcSet}
      sizes={sizes}
      width={m.width}
      height={m.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      draggable="false"
    />
  );
}
