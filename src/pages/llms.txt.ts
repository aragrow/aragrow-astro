import type { APIRoute } from 'astro';
import { getPublishedPosts, sortPosts } from '../lib/posts';
import { reviews } from '../data/reviews';
import publishing from '../data/publishing.json';
import { isLiveUrl } from '../lib/publishing.mjs';

const SITE = 'https://aragrow.me';

// Every link is checked against publishing.json before it goes in, so a page that is a draft,
// scheduled or expired never reaches llms.txt. The fixed-price reviews come from the same
// src/data/reviews.ts that builds /services and each review page, so the list cannot drift out
// of step with the site. Internal pages (/elevator-pitch/*) are deliberately left out.
const live = (url: string) => isLiveUrl(url, publishing, Date.now());

type Link = { url: string; title: string; desc: string };

const section = (lines: string[], heading: string, links: Link[]) => {
  const shown = links.filter((l) => live(l.url));
  if (shown.length === 0) return;
  lines.push(`## ${heading}`);
  lines.push('');
  for (const l of shown) lines.push(`- [${l.title}](${SITE}${l.url})${l.desc ? `: ${l.desc}` : ''}`);
  lines.push('');
};

export const GET: APIRoute = async () => {
  // Same order as the homepage and the blog listing: sticky posts first, then newest first.
  const posts = sortPosts(await getPublishedPosts());

  const lines: string[] = [];
  lines.push('# AraGrow');
  lines.push('');
  lines.push('> Fractional Director of Application Development for growing businesses: hands-on leadership of the software a business runs on, without the full-time overhead.');
  lines.push('');
  lines.push('AraGrow is run by David Aragó, based in Minneapolis with bilingual fluency in English and Spanish. David works directly with clients: no account managers, no handoffs. Services include a 30-day technology audit, fixed-price reviews of one specific problem, and ongoing engagements billed at $100 an hour with a 5-hour monthly minimum.');
  lines.push('');

  section(lines, 'Core pages', [
    { url: '/', title: 'Home', desc: "Overview of AraGrow's fractional application development leadership" },
    { url: '/how-i-work/', title: 'How I Work', desc: 'Engagement model, working principles, and pricing' },
    { url: '/services/', title: 'Services', desc: 'Fixed-price reviews for one specific problem, with prices' },
    { url: '/30-day-audit/', title: '30-Day Technology Audit', desc: 'What the audit covers, deliverables, and pricing (up to $3,000)' },
    { url: '/ai-consulting-and-automation/', title: 'AI Consulting and Automation', desc: 'Where AI pays off in a small or mid-size business, and what to automate first' },
    { url: '/case-studies/', title: 'Case Studies', desc: 'Client engagements with measurable results' },
    { url: '/broadcasting/', title: 'Broadcasting', desc: 'Technology leadership for broadcast and media companies' },
    { url: '/self-assessment/', title: 'Self-Assessment', desc: 'Free technology self-assessment tool for business owners' },
    { url: '/faq/', title: 'FAQ', desc: 'Answers to common questions about services, rates, and fit' },
    { url: '/blog/', title: 'Blog', desc: 'Articles on AI, technology strategy, and software engineering' },
    { url: '/contact/', title: 'Contact', desc: 'Book a 30-minute conversation' },
  ]);

  // Generated from src/data/reviews.ts in the same order as /services.
  section(
    lines,
    'Fixed-price reviews',
    reviews.map((r) => ({
      url: `/${r.slug}/`,
      title: r.name,
      desc: `${r.summary.replace(/\s+/g, ' ').trim()} ${r.price}.`,
    }))
  );

  section(
    lines,
    'Blog posts',
    posts.map((post) => ({
      url: `/blog/${post.slug}/`,
      title: post.data.title,
      desc: (post.data.excerpt || '').replace(/\s+/g, ' ').trim(),
    }))
  );

  section(lines, 'Optional', [
    { url: '/ai-policy/', title: 'AI Policy', desc: 'How AraGrow uses AI in client work' },
    { url: '/privacy/', title: 'Privacy Policy', desc: '' },
    { url: '/terms/', title: 'Terms', desc: '' },
  ]);

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
