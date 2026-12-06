// Fails the build if any page in dist/ has something the Content-Security-Policy in firebase.json
// would block, so the page would ship broken.
//
// 1. Inline code. The policy has no 'unsafe-inline' in script-src or style-src, so these break:
//      - <script> with a body (JSON-LD data blocks are fine: browsers never run them)
//      - <style> tags
//      - style="" attributes
//      - on*="" event handler attributes (onclick, onload, ...)
//      - javascript: URLs
//    Fix: move scripts to public/scripts/ or a component <script>, and styles to a class
//    (src/styles/global.css, src/styles/content-inline.css, or a component <style>).
//
// 2. Images and iframes from hosts the policy doesn't list in img-src / frame-src.
//    Fix: copy the image into public/images/, or add the host to the policy in firebase.json.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const SELF_ORIGIN = 'https://aragrow.me';
const inlineProblems = [];
const hostProblems = [];

// ── Read the policy from firebase.json ─────────────────────────────────────────
const firebase = JSON.parse(fs.readFileSync(path.resolve('firebase.json'), 'utf8'));
const cspHeader = firebase.hosting.headers
  .flatMap((block) => block.headers)
  .find((h) => h.key.toLowerCase() === 'content-security-policy');
if (!cspHeader) {
  console.error('CSP check failed: no Content-Security-Policy header in firebase.json.');
  process.exit(1);
}
const directives = Object.fromEntries(
  cspHeader.value
    .split(';')
    .map((d) => d.trim().split(/\s+/))
    .filter((parts) => parts[0])
    .map(([name, ...sources]) => [name, sources]),
);
const sourcesFor = (name) => directives[name] ?? directives['default-src'] ?? [];
const upgradeInsecure = 'upgrade-insecure-requests' in directives;

// Does a URL used on a page match one of a directive's sources? Covers what this policy uses:
// 'self', scheme sources (data:, https:), hosts, and *.wildcard hosts.
function allowed(rawUrl, sources) {
  let url;
  try {
    url = new URL(rawUrl, SELF_ORIGIN + '/');
  } catch {
    return true; // Not a URL a browser would fetch; leave it to the HTML.
  }
  if (upgradeInsecure && url.protocol === 'http:') url.protocol = 'https:';
  for (const source of sources) {
    if (source === "'self'" && url.origin === SELF_ORIGIN) return true;
    if (/^[a-z][a-z0-9+.-]*:$/i.test(source) && url.protocol === source.toLowerCase()) return true;
    const m = source.match(/^(?:([a-z][a-z0-9+.-]*):\/\/)?(\*\.)?([^/:]+)(?::(\d+|\*))?(\/.*)?$/i);
    if (!m || source.startsWith("'")) continue;
    const [, scheme, wildcard, host] = m;
    if (scheme && url.protocol !== scheme.toLowerCase() + ':') continue;
    if (!scheme && url.protocol !== 'https:') continue;
    const h = url.hostname.toLowerCase();
    const want = host.toLowerCase();
    if (wildcard ? h.endsWith('.' + want) : h === want) return true;
  }
  return false;
}

// ── Scan the built pages ───────────────────────────────────────────────────────
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (p.endsWith('.html')) check(p);
  }
}

function check(file) {
  const rel = path.relative(DIST, file);
  // Drop the contents of <pre>/<code>/<textarea> so example markup shown in a post isn't flagged.
  const html = fs
    .readFileSync(file, 'utf8')
    .replace(/<(pre|code|textarea)\b[\s\S]*?<\/\1>/gi, '');
  const short = (s) => s.slice(0, 90).replace(/\s+/g, ' ');
  const inline = (what, sample) => inlineProblems.push(`${rel}: ${what}  ${short(sample)}`);
  const host = (directive, url) => hostProblems.push(`${rel}: ${directive} blocks ${short(url)}`);

  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\btype=["']?application\/(ld\+)?json/i.test(m[1])) continue;
    if (m[2].trim()) inline('inline <script>', m[0]);
  }
  for (const m of html.matchAll(/<style\b[^>]*>/gi)) inline('<style> tag', m[0]);
  for (const m of html.matchAll(/<[a-z][^>]*\sstyle\s*=\s*["'][^>]*>/gi)) inline('style="" attribute', m[0]);
  for (const m of html.matchAll(/<[a-z][^>]*\son[a-z]+\s*=\s*["'][^>]*>/gi)) inline('inline event handler', m[0]);
  for (const m of html.matchAll(/(href|src|action)\s*=\s*["']\s*javascript:/gi)) inline('javascript: URL', m[0]);

  const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  for (const [tag] of html.matchAll(/<(img|source)\b[^>]*>/gi)) {
    const urls = [];
    const src = attr(tag, 'src');
    if (src) urls.push(src[2] ?? src[3]);
    const srcset = attr(tag, 'srcset');
    if (srcset) urls.push(...(srcset[2] ?? srcset[3]).split(',').map((c) => c.trim().split(/\s+/)[0]));
    for (const u of urls.filter(Boolean)) if (!allowed(u, sourcesFor('img-src'))) host('img-src', u);
  }
  for (const [tag] of html.matchAll(/<iframe\b[^>]*>/gi)) {
    const src = attr(tag, 'src');
    const u = src && (src[2] ?? src[3]);
    if (u && !allowed(u, sourcesFor('frame-src'))) host('frame-src', u);
  }
}

walk(DIST);

let failed = false;
if (inlineProblems.length) {
  failed = true;
  console.error(`\nCSP check failed: ${inlineProblems.length} inline script/style issue(s) the policy would block:\n`);
  for (const p of inlineProblems) console.error('  ' + p);
}
if (hostProblems.length) {
  failed = true;
  console.error(`\nCSP check failed: ${hostProblems.length} image/iframe URL(s) on hosts the policy doesn't allow:\n`);
  for (const p of hostProblems) console.error('  ' + p);
}
if (failed) {
  console.error('\nSee the notes at the top of scripts/check-csp-inline.mjs for how to fix them.\n');
  process.exit(1);
}
console.log('CSP check: no inline scripts or styles, and every image and iframe host is allowed.');
