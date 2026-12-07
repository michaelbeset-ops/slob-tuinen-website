// Maakt kleinere varianten (480 en 800 px breed) van alle foto's in
// public/images, voor srcset. Het origineel blijft de src, zodat de
// afbeeldings-URL's die Google kent niet veranderen.
// Schrijft ook src/data/beelden.json met de afmetingen per foto.
import sharp from 'sharp';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';

const DIR = 'public/images';
const OUT = `${DIR}/w`;
const WIDTHS = [480, 800];
mkdirSync(OUT, { recursive: true });

const manifest = {};
const files = readdirSync(DIR).filter((f) => f.endsWith('.webp'));
await Promise.all(
  files.map(async (f) => {
    const meta = await sharp(`${DIR}/${f}`).metadata();
    const variants = [];
    for (const w of WIDTHS) {
      if (w >= meta.width) continue;
      const out = `${OUT}/${f.replace(/\.webp$/, `-${w}.webp`)}`;
      if (!existsSync(out)) await sharp(`${DIR}/${f}`).resize({ width: w }).webp({ quality: 78 }).toFile(out);
      variants.push(w);
    }
    manifest[`/images/${f}`] = { width: meta.width, height: meta.height, variants };
  }),
);
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync('src/data/beelden.json', JSON.stringify(sorted, null, 1) + '\n');
console.log(`beeldvarianten: ${files.length} foto's`);
