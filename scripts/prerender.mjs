// Prerender estático: inserta el HTML de React en dist/index.html.
// Corre después de `vite build` (cliente) y `vite build --ssr` (servidor).
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = join(root, 'dist');
const ssrDir = join(root, '.ssr');
const { render, personJsonLd, siteUrl } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

const template = readFileSync(join(dist, 'index.html'), 'utf-8');
let head = '';

// Precarga de las fuentes del primer pantallazo (subconjunto latino):
// hero (Inter) y texto (Geist).
const cssHref = template.match(/href="(\/assets\/index-[^"]+\.css)"/)?.[1];
if (cssHref) {
  const cssText = readFileSync(join(dist, cssHref), 'utf-8');
  for (const name of ['inter-latin-wght-normal', 'geist-latin-wght-normal']) {
    const font = cssText.match(new RegExp(`/assets/${name}-[^)"']+\\.woff2`));
    if (font) head += `<link rel="preload" href="${font[0]}" as="font" type="font/woff2" crossorigin />`;
  }
}
// Escapa "<" como la secuencia JSON barra-u003c: el contenido nunca puede cerrar el <script>.
const LT_ESCAPE = String.fromCharCode(92) + 'u003c';
head += `<script type="application/ld+json">${JSON.stringify(personJsonLd()).replace(/</g, LT_ESCAPE)}</script>`;

const out = template.replace('<!--app-head-->', head).replace('<!--app-html-->', render());
writeFileSync(join(dist, 'index.html'), out);

writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`,
);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: index.html (${(out.length / 1024).toFixed(1)} KB), robots.txt, sitemap.xml`);
