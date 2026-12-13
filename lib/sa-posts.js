// Saudi English blog posts (content/blog/*.mdx with front matter `market: sa`), shown under /sa/en/blog/<slug>. English only: there are no Arabic versions, so /sa/ar/blog/<slug> does not exist.
// {{price:<plan id>}} tokens in a post are filled from PRICING.sa at render time (lib/sa-prices.js), never typed.
import { getAllPosts, getPost } from './blog.js';
import { fillPrices } from './sa-prices.js';

const fill = (t) => fillPrices(t, 'en');
const fillFaq = (faq) => (Array.isArray(faq) ? faq.filter((x) => x && x.q && x.a).map((x) => ({ q: x.q, a: fill(x.a) })) : []);

export const saPostPath = (slug) => `/sa/en/blog/${slug}`;

/** Published Saudi posts (newest first), prices filled. */
export function saPosts() {
  return getAllPosts('sa').map((p) => ({ ...p, excerpt: fill(p.excerpt), faq: fillFaq(p.faq), href: saPostPath(p.slug) }));
}

export function saPost(slug) {
  const p = getPost(slug, 'sa');
  if (!p) return null;
  return { slug, meta: { ...p.meta, excerpt: fill(p.meta.excerpt), faq: fillFaq(p.meta.faq) }, html: fill(p.html) };
}

/** Adds ids to the h2 headings and returns the table of contents; external https links open in a new tab. */
export function withToc(html) {
  const toc = [];
  const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    let id = slugify(inner) || `section-${toc.length + 1}`;
    if (toc.some((x) => x.id === id)) id += `-${toc.length + 1}`;
    toc.push({ id, label: inner.replace(/<[^>]+>/g, '') });
    return `<h2 id="${id}">${inner}</h2>`;
  }).replace(/<a href="(https:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
  return { html: out, toc };
}
