#!/usr/bin/env node
// In-post screenshots for "One Small Flaw, a Lot of Access". Each is a terminal screenshot from
// the five tests against the Holey practice app, resized to 960 px wide WebP. Quality 78 keeps the
// monospace text sharp (quality 60 blurs small type).
//
// Usage: node scripts/images/one-small-flaw-steps.mjs <source-dir>
//   source-dir holds 2.png .. 6.png (the raw screenshots).

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { statSync } from 'node:fs';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT_DIR = join(ROOT, 'public/images/blog');
const WIDTH = 960;
const QUALITY = 78;

// source file -> output slug (SEO-friendly, tied to the step it illustrates)
const MAP = [
  ['2.png', 'ssti-detect-template-injection-7x7'],
  ['3.png', 'ssti-read-flask-config-secret-key'],
  ['4.png', 'ssti-reach-python-objects-os-module'],
  ['6.png', 'ssti-remote-code-execution-server-commands'],
  ['5.png', 'ssti-dump-crack-user-passwords'],
];

const dir = process.argv[2];
if (!dir) { console.error('Pass the source directory holding 2.png .. 6.png'); process.exit(1); }

for (const [src, slug] of MAP) {
  const out = join(OUT_DIR, `${slug}.webp`);
  const info = await sharp(join(dir, src)).resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 }).toFile(out);
  console.log(`${slug}.webp  ${info.width}x${info.height}  ${(statSync(out).size / 1024).toFixed(1)} KB`);
}
