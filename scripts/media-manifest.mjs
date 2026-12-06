// Recorre public/media y genera src/data/media.json con los anchos
// disponibles de cada imagen y su proporción, para armar srcset sin CLS.
// Convención de nombres: <carpeta>/<nombre>-<ancho>.webp
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import sharp from 'sharp';

const root = join(process.cwd(), 'public', 'media');
const out = join(process.cwd(), 'src', 'data', 'media.json');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const manifest = {};
for (const file of walk(root)) {
  const match = file.match(/-(\d+)\.webp$/);
  if (!match) continue;
  const id = relative(root, file).split(sep).join('/').replace(/-\d+\.webp$/, '');
  const { width, height } = await sharp(file).metadata();
  const entry = (manifest[id] ??= { widths: [], width: 0, height: 0 });
  entry.widths.push(Number(match[1]));
  if (width > entry.width) Object.assign(entry, { width, height });
}
for (const entry of Object.values(manifest)) entry.widths.sort((a, b) => a - b);

writeFileSync(out, JSON.stringify(manifest, null, 2) + '\n');
console.log(`media.json: ${Object.keys(manifest).length} imágenes`);
