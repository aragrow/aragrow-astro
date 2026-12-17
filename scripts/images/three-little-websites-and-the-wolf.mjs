#!/usr/bin/env node
// Featured image for "Three Little Websites and the Wolf Who Typed 7 Times 7".
// Flat illustration: a wolf at a laptop facing houses of straw, sticks and bricks.
// Site colors only: maroon #7B1818, gold #E8B931, slate #94a3b8, light background #f8fafc.
//
// Usage: node scripts/images/three-little-websites-and-the-wolf.mjs [--preview]

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const NAME = 'three-little-websites-and-the-wolf';
const OUT = join(ROOT, 'public/images/blog', `${NAME}.webp`);

const WIDTH = 1200;
const HEIGHT = 630;
const QUALITY = 60;

const lines = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');

const house = ({ x, body, roof, pattern }) => `
  <g>
    <polygon points="${x - 20},330 ${x + 95},230 ${x + 210},330" fill="${roof}"/>
    <rect x="${x}" y="330" width="190" height="170" fill="${body}"/>
    ${pattern}
    <rect x="${x + 72}" y="410" width="46" height="90" rx="4" fill="#ffffff"/>
    <circle cx="${x + 108}" cy="458" r="4" fill="#334155"/>
  </g>`;

const straw = `<g clip-path="url(#strawBody)">${lines(9, (i) => `<line x1="${478 + i * 24}" y1="330" x2="${466 + i * 24}" y2="500" stroke="#c99a1c" stroke-width="4"/>`)}</g>`;
const sticks = lines(7, (i) => `<line x1="${742 + i * 24}" y1="330" x2="${742 + i * 24}" y2="500" stroke="#64748b" stroke-width="6"/>`);
const bricks =
  lines(5, (r) => `<line x1="970" y1="${364 + r * 34}" x2="1160" y2="${364 + r * 34}" stroke="#f8fafc" stroke-width="3"/>`) +
  lines(5, (r) =>
    lines(4, (c) => {
      const cx = 970 + c * 48 + (r % 2 ? 24 : 48);
      return cx < 1160 ? `<line x1="${cx}" y1="${330 + r * 34}" x2="${cx}" y2="${364 + r * 34}" stroke="#f8fafc" stroke-width="3"/>` : '';
    })
  );

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 1200 630">
  <rect width="100%" height="100%" fill="#f8fafc"/>
  <rect x="0" y="500" width="1200" height="130" fill="#e2e8f0"/>
  <defs>
    <clipPath id="strawBody"><rect x="460" y="330" width="190" height="170"/></clipPath>
    <marker id="head" markerUnits="userSpaceOnUse" markerWidth="22" markerHeight="22" refX="16" refY="11" orient="auto">
      <path d="M0,0 L22,11 L0,22 z" fill="#7B1818"/>
    </marker>
  </defs>

  ${house({ x: 460, body: '#E8B931', roof: '#c99a1c', pattern: straw })}
  ${house({ x: 715, body: '#94a3b8', roof: '#64748b', pattern: sticks })}
  ${house({ x: 970, body: '#7B1818', roof: '#5c1010', pattern: bricks })}

  <!-- Wolf, seated, facing right -->
  <g fill="#334155">
    <path d="M70,500 C60,400 90,330 160,320 C215,315 240,360 235,430 L235,500 Z"/>
    <path d="M150,330 C140,280 165,240 215,235 L300,262 C312,268 312,282 298,286 L250,300 C240,330 210,345 180,340 Z"/>
    <polygon points="168,250 178,188 208,240"/>
    <polygon points="205,240 228,192 240,246"/>
    <path d="M70,500 C40,490 30,450 48,425 C56,455 66,470 86,476 Z"/>
    <path d="M215,400 L318,418 L318,436 L215,430 Z"/>
  </g>
  <circle cx="232" cy="262" r="6" fill="#E8B931"/>
  <circle cx="300" cy="270" r="6" fill="#0f172a"/>

  <!-- Laptop on a small table -->
  <rect x="290" y="440" width="150" height="10" rx="3" fill="#64748b"/>
  <rect x="356" y="450" width="14" height="50" fill="#64748b"/>
  <rect x="318" y="350" width="118" height="82" rx="6" fill="#0f172a"/>
  <rect x="306" y="432" width="142" height="9" rx="3" fill="#334155"/>
  <text x="377" y="403" text-anchor="middle" font-family="Menlo, Consolas, monospace" font-size="30" font-weight="700" fill="#E8B931">7×7</text>

  <!-- Dashed path from the laptop to the straw house -->
  <path d="M425,342 C440,270 530,270 552,392" fill="none" stroke="#7B1818" stroke-width="5" stroke-dasharray="10 8" marker-end="url(#head)"/>
</svg>`;

const info = await sharp(Buffer.from(svg)).webp({ quality: QUALITY, effort: 6 }).toFile(OUT);
console.log(`${NAME}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`);

if (process.argv.includes('--preview')) {
  const preview = join(process.argv[process.argv.indexOf('--preview') + 1] || join(ROOT, 'scripts/images'), `${NAME}-preview.png`);
  await sharp(Buffer.from(svg)).png().toFile(preview);
  console.log(`preview: ${preview}`);
}
