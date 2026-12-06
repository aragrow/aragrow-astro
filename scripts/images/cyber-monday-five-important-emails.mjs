#!/usr/bin/env node
// Featured image for the two-part "Cyber Monday: five important emails" series.
//
// The supplied artwork is 1408x768 (about 1.83:1). It is scaled to cover 1200x630 to match the
// Zero Panic Black Friday banners, which trims a thin strip from the top and bottom only.
// The illustration is busy, so it will not get near the 10 KB target for flat SVG art; quality 60
// lands around 115 KB and keeps the email subject lines readable.
//
// Part one uses the "Cyber Monday Meltdown" version of the artwork; part two uses the version
// with the conversions chart.
//
// Usage: node scripts/images/cyber-monday-five-important-emails.mjs <source.png> [output-name] [--preview]
//   output-name  file name without extension (default: cyber-monday-five-important-emails)
//   part one:    cyber-monday-missed-checkout-error-emails

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const SLUG = process.argv[3] && !process.argv[3].startsWith('--') ? process.argv[3] : 'cyber-monday-five-important-emails';
const OUT = join(ROOT, 'public/images/blog', `${SLUG}.webp`);

const WIDTH = 1200;
const HEIGHT = 630;
const QUALITY = 60;

const src = process.argv[2];
if (!src) {
  console.error('Pass the source artwork: node scripts/images/<this file> <source.png>');
  process.exit(1);
}

const image = () => sharp(src).resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' });

await image().webp({ quality: QUALITY, effort: 6 }).toFile(OUT);

if (process.argv.includes('--preview')) {
  const preview = join(ROOT, 'scripts/images', `${SLUG}-preview.png`);
  await image().png().toFile(preview);
  console.log(`Preview: ${preview}`);
}
