import manifest from './media.json';

/** Datos para <img>: src, srcSet, width y height a partir del manifiesto. */
export function media(id) {
  const entry = manifest[id];
  if (!entry) return null;
  const largest = entry.widths[entry.widths.length - 1];
  return {
    src: `/media/${id}-${largest}.webp`,
    srcSet: entry.widths.map((w) => `/media/${id}-${w}.webp ${w}w`).join(', '),
    width: entry.width,
    height: entry.height,
    portrait: entry.height > entry.width,
  };
}
