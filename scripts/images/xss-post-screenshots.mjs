#!/usr/bin/env node
// In-post screenshots for "A Hidden Note in Plain Sight" (cross-site scripting). Five terminal
// captures from the practice app, resized to 960 px wide WebP at quality 78 (same as the template
// injection post). Screenshot 5 has its session cookie value covered, because it is a live
// session token.
//
// Usage: node scripts/images/xss-post-screenshots.mjs <source-dir>
//   source-dir holds 7.png .. 11.png

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { statSync } from 'node:fs';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT_DIR = join(ROOT, 'public/images/blog');
const WIDTH = 960;
const QUALITY = 78;

// Source pixel box of the cookie value on 11.png (1654x482): x 455-1510, y 272-300.
const COOKIE_BOX = { left: 455, top: 272, width: 1055, height: 28 };
const redaction = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${COOKIE_BOX.width}" height="${COOKIE_BOX.height}">
  <rect width="100%" height="100%" fill="#ffffff"/>
  <text x="7" y="20" font-family="Menlo, Consolas, monospace" font-size="18" fill="#6b7280">[session cookie removed]</text>
</svg>`);

const MAP = [
  ['7.png', 'xss-01-search-box-injection'],
  ['8.png', 'xss-02-stored-post-every-visitor'],
  ['9.png', 'xss-03-filter-bypass'],
  ['10.png', 'xss-04-profile-about-box'],
  ['11.png', 'xss-05-admin-session-borrowed'],
];

const dir = process.argv[2];
if (!dir) { console.error('Pass the source directory holding 7.png .. 11.png'); process.exit(1); }

for (const [src, slug] of MAP) {
  let input = join(dir, src);
  if (src === '11.png') {
    const { data, info } = await sharp(input)
      .composite([{ input: await sharp(redaction).png().toBuffer(), left: COOKIE_BOX.left, top: COOKIE_BOX.top }])
      .png().toBuffer({ resolveWithObject: true });
    input = data;
  }
  const pipeline = sharp(input);
  const out = join(OUT_DIR, `${slug}.webp`);
  const info = await pipeline.resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 }).toFile(out);
  console.log(`${slug}.webp  ${info.width}x${info.height}  ${(statSync(out).size / 1024).toFixed(1)} KB`);
}
