import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import publishing from './src/data/publishing.json' with { type: 'json' };
import { isLiveUrl } from './src/lib/publishing.mjs';
import rehypeImageA11y from './src/lib/rehype-image-a11y.mjs';

const buildTime = Date.now();

export default defineConfig({
  site: 'https://aragrow.me',
  compressHTML: true,
  devToolbar: { enabled: false },
  // Prism marks code tokens with classes. Shiki, the default, writes inline style="" attributes,
  // which the Content-Security-Policy in firebase.json blocks (no 'unsafe-inline' in style-src).
  markdown: { rehypePlugins: [rehypeImageA11y], syntaxHighlight: 'prism' },
  // Always ship CSS as files, never as inline <style> tags, for the same reason.
  build: { inlineStylesheets: 'never' },
  // Posts that were published under an earlier slug. Static builds emit a redirect page, so an
  // old link keeps working instead of 404ing.
  redirects: {
    '/blog/your-backup-is-like-your-cars-emergency-brake/': '/blog/you-have-backups-can-you-prove-it/',
  },
  integrations: [
    sitemap({
      // Leave out internal pages and anything not live per src/data/publishing.json.
      filter: (page) =>
        !/\/elevator-pitch(\/|$)/.test(page) && isLiveUrl(new URL(page).pathname, publishing, buildTime),
    }),
  ],
  vite: {
    build: {
      // Never inline bundled <script>s into the HTML. Every script ships as a file from /_astro/,
      // so the Content-Security-Policy in firebase.json can drop 'unsafe-inline' from script-src.
      assetsInlineLimit: 0,
      minify: 'esbuild',
      cssMinify: true,
    },
  },
});
