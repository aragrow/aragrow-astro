#!/usr/bin/env node
// Featured image for "Zero Panic Black Friday: Customer Communication Plan" (part two).
//
// Part one's banner is 1200x630 WebP, so part two matches that exactly. The supplied artwork
// is wider than 1.905:1 (2079x756, about 2.75:1) and its content runs edge to edge, so there is
// nothing to crop: scaling to fill 630 would cut off the megaphone or the end of "Plan".
// Instead it is fitted by width and the black backdrop is extended above and below. The padding
// is built by stretching the artwork's own top and bottom rows rather than filling with solid
// black, so the faint starburst rays that reach those edges carry on instead of stopping at a
// seam. At the edges the rays sit around RGB 20-41 on a near-black field, so the join is
// invisible at display size.
//
// Usage: node scripts/images/zero-panic-black-friday-customer-communication-plan.mjs <source.png>
//   --preview  also write a PNG next to the WebP for eyeballing before it goes live

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { statSync } from 'node:fs';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const SLUG = 'zero-panic-black-friday-customer-communication-plan';
const OUT = join(ROOT, 'public/images/blog', `${SLUG}.webp`);

// Part one: public/images/blog/zero-panic-black-friday-communication-plan.webp
const WIDTH = 1200;
const HEIGHT = 630;
// Part one is 41 KB. This artwork has more fine detail (a longer headline and a wider brush
// stroke), so it will not reach that even at quality 60. Quality 70 lands at about 51 KB and
// keeps the type and the red underline crisp; lower starts to soften the lettering.
const QUALITY = 70;

const src = process.argv[2];
if (!src) {
  console.error('Pass the source artwork: node scripts/images/<this file> <source.png>');
  process.exit(1);
}

const art = sharp(src);
const { width: srcW, height: srcH } = await art.metadata();

// Fit by width, so every pixel of the artwork survives.
const artW = WIDTH;
const artH = Math.round((srcH / srcW) * WIDTH);
if (artH > HEIGHT) {
  console.error(`Source is taller than ${WIDTH}x${HEIGHT} once fitted (${artW}x${artH}); it would need cropping.`);
  process.exit(1);
}

const resized = await art.resize(artW, artH, { fit: 'fill' }).png().toBuffer();

// Split the leftover height between top and bottom, giving the extra pixel to the bottom so the
// artwork sits a touch high, matching part one where the megaphone reads slightly above center.
const padTop = Math.floor((HEIGHT - artH) / 2);
const padBottom = HEIGHT - artH - padTop;

// Stretch the artwork's own first and last row to fill the padding.
const edge = async (top, height) =>
  sharp(await sharp(resized).extract({ left: 0, top, width: artW, height: 1 }).png().toBuffer())
    .resize(artW, height, { fit: 'fill', kernel: 'nearest' })
    .png()
    .toBuffer();

const composite = [
  { input: await edge(0, padTop), left: 0, top: 0 },
  { input: resized, left: 0, top: padTop },
  { input: await edge(artH - 1, padBottom), left: 0, top: padTop + artH },
];

const canvas = () =>
  sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: '#000000' } }).composite(composite);

await canvas().webp({ quality: QUALITY, effort: 6 }).toFile(OUT);

if (process.argv.includes('--preview')) {
  const preview = join(ROOT, 'scripts/images', `${SLUG}-preview.png`);
  await canvas().png().toFile(preview);
  console.log(`Preview: ${preview}`);
}

const out = await sharp(OUT).metadata();
console.log(`Wrote ${OUT}`);
console.log(`  ${out.width}x${out.height} ${out.format}, ${(statSync(OUT).size / 1024).toFixed(1)} KB`);
console.log(`  artwork ${artW}x${artH} at y=${padTop}, background extended ${padTop}px top / ${padBottom}px bottom`);
