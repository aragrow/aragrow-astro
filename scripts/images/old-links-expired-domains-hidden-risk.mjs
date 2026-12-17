#!/usr/bin/env node
// Featured image for "Someone Else Now Owns a Domain Your Site Still Trusts" (expired domains / stale links).
// Original flat illustration (no screenshot to work from): a browser window following a link
// whose destination has quietly changed hands, marked with a "re-registered" tag. Site colors
// only: maroon #7B1818, gold #E8B931, slate #94a3b8, light background #f8fafc.
//
// Usage: node scripts/images/old-links-expired-domains-hidden-risk.mjs [--preview]

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const NAME = 'old-links-expired-domains-hidden-risk';
const OUT = join(ROOT, 'public/images/blog', `${NAME}.webp`);

const WIDTH = 1200;
const HEIGHT = 630;
const QUALITY = 60;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 1200 630">
  <rect width="100%" height="100%" fill="#f8fafc"/>

  <!-- Left browser window: your site, a normal outbound link -->
  <g>
    <rect x="90" y="150" width="400" height="300" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
    <rect x="90" y="150" width="400" height="48" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
    <rect x="90" y="150" width="400" height="48" fill="#ffffff"/>
    <circle cx="118" cy="174" r="7" fill="#E8B931"/>
    <circle cx="142" cy="174" r="7" fill="#94a3b8"/>
    <circle cx="166" cy="174" r="7" fill="#94a3b8"/>
    <rect x="118" y="222" width="340" height="18" rx="4" fill="#cbd5e1"/>
    <rect x="118" y="254" width="280" height="18" rx="4" fill="#cbd5e1"/>
    <rect x="118" y="300" width="230" height="30" rx="6" fill="#7B1818"/>
    <text x="135" y="321" font-family="Helvetica, Arial, sans-serif" font-size="17" fill="#ffffff">your-old-vendor.com</text>
    <rect x="118" y="354" width="340" height="14" rx="4" fill="#e2e8f0"/>
    <rect x="118" y="380" width="260" height="14" rx="4" fill="#e2e8f0"/>
  </g>

  <!-- Dashed arrow from the link to the right-hand domain -->
  <defs>
    <marker id="head" markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto">
      <path d="M0,0 L12,6 L0,12 z" fill="#7B1818"/>
    </marker>
  </defs>
  <path d="M470,315 C560,315 600,315 680,300" fill="none" stroke="#7B1818" stroke-width="5" stroke-dasharray="12 8" marker-end="url(#head)"/>

  <!-- Right browser window: same domain, new owner -->
  <g>
    <rect x="700" y="120" width="410" height="310" rx="14" fill="#ffffff" stroke="#7B1818" stroke-width="3"/>
    <rect x="700" y="120" width="410" height="48" fill="#ffffff"/>
    <circle cx="728" cy="144" r="7" fill="#E8B931"/>
    <circle cx="752" cy="144" r="7" fill="#94a3b8"/>
    <circle cx="776" cy="144" r="7" fill="#94a3b8"/>
    <rect x="728" y="186" width="350" height="26" rx="5" fill="#0f172a"/>
    <text x="742" y="204" font-family="Menlo, Consolas, monospace" font-size="15" fill="#E8B931">your-old-vendor.com</text>
    <rect x="728" y="230" width="150" height="34" rx="17" fill="#7B1818"/>
    <text x="748" y="253" font-family="Helvetica, Arial, sans-serif" font-size="15" font-weight="700" fill="#ffffff">RE-REGISTERED</text>
    <rect x="728" y="284" width="350" height="16" rx="4" fill="#fde2e2"/>
    <rect x="728" y="312" width="280" height="16" rx="4" fill="#fde2e2"/>
    <rect x="728" y="340" width="320" height="16" rx="4" fill="#fde2e2"/>
    <text x="728" y="400" font-family="Helvetica, Arial, sans-serif" font-size="16" fill="#7B1818" font-weight="700">New owner, same address</text>
  </g>

  <!-- Small caption -->
  <text x="90" y="520" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" fill="#334155">The link didn't change.</text>
  <text x="90" y="552" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" fill="#334155">Its owner did.</text>
</svg>`;

const info = await sharp(Buffer.from(svg)).webp({ quality: QUALITY, effort: 6 }).toFile(OUT);
console.log(`${NAME}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`);

if (process.argv.includes('--preview')) {
  const preview = join(ROOT, 'scripts/images', `${NAME}-preview.png`);
  await sharp(Buffer.from(svg)).png().toFile(preview);
  console.log(`preview: ${preview}`);
}
