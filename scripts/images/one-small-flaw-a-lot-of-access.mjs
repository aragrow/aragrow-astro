#!/usr/bin/env node
// Featured image for "One Small Flaw, a Lot of Access: A Plain-English Look at a Website Security Test".
//
// The source is a 3588x1468 screenshot of the login page of "Holey", the deliberately vulnerable
// practice app from the post. It is far wider than 1.905:1, and a plain crop either cuts the logo
// or leaves the login card off to one side. So this rebuilds the page as it would look in a
// narrower browser window, with every element at its original size:
//   - banner and page body: a 2000 px slice centred on the page, so the banner text and the login
//     card stay centred (the app centres both)
//   - nav bar: the left part (logo and links) plus the right part ("Log in", "Sign up")
//   - the screenshot's scrollbar (x >= 3578) is left out
// The 2000x1050 result is scaled to 1200x630 to match the other recent featured images.
//
// Usage: node scripts/images/one-small-flaw-a-lot-of-access.mjs <source.png> [--preview]

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const NAME = 'website-security-test-vulnerable-practice-app';
const OUT = join(ROOT, 'public/images/blog', `${NAME}.webp`);

const WIDTH = 1200;
const HEIGHT = 630;
const QUALITY = 60;

// Measured in the 3588x1468 source.
const PAGE_CENTER_X = 1789; // centre of the viewport (scrollbar starts at 3578)
const NAV_TOP = 57; // bottom of the red banner
const BODY_TOP = 174; // below the nav bar's bottom border
const RIGHT_LINKS = { left: 3290, right: 3578 }; // "Log in" and "Sign up", before the scrollbar

const FRAME_W = 2000;
const FRAME_H = Math.round(FRAME_W * HEIGHT / WIDTH); // 1050
const sliceLeft = PAGE_CENTER_X - FRAME_W / 2;
const rightW = RIGHT_LINKS.right - RIGHT_LINKS.left;

const src = process.argv[2];
if (!src) {
  console.error('Pass the source screenshot: node scripts/images/one-small-flaw-a-lot-of-access.mjs <source.png>');
  process.exit(1);
}

const piece = (left, top, width, height) =>
  sharp(src).extract({ left, top, width, height }).png().toBuffer();

const frame = await sharp({
  create: { width: FRAME_W, height: FRAME_H, channels: 3, background: '#faf8f1' },
})
  .composite([
    // Banner, centred on the page
    { input: await piece(sliceLeft, 0, FRAME_W, NAV_TOP), left: 0, top: 0 },
    // Nav bar: left part, then the right-hand links
    { input: await piece(0, NAV_TOP, FRAME_W - rightW, BODY_TOP - NAV_TOP), left: 0, top: NAV_TOP },
    { input: await piece(RIGHT_LINKS.left, NAV_TOP, rightW, BODY_TOP - NAV_TOP), left: FRAME_W - rightW, top: NAV_TOP },
    // Page body with the login card, centred on the page
    { input: await piece(sliceLeft, BODY_TOP, FRAME_W, FRAME_H - BODY_TOP), left: 0, top: BODY_TOP },
  ])
  .png()
  .toBuffer();

const image = () => sharp(frame).resize(WIDTH, HEIGHT);

const info = await image().webp({ quality: QUALITY, effort: 6 }).toFile(OUT);
console.log(`${NAME}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`);

if (process.argv.includes('--preview')) {
  const preview = join(ROOT, 'scripts/images', `${NAME}-preview.png`);
  await image().png().toFile(preview);
  console.log(`preview: ${preview}`);
}
