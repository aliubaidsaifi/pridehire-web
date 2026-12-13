// "Related guides" for a Saudi service page: its two guides from lib/blog-links.js (SA_SERVICE_GUIDES), resolved from the Saudi JSON articles (nav.articles, English + Arabic) or the Saudi English
// posts (content/blog, market: sa; English only). Returns [] unless BOTH guides can render in this language, so a page never shows a single guide or a link to a page that does not exist.
import BL from './blog-links.js';
import { saPosts } from './sa-posts.js';

export function saGuidesFor(id, lang, nav) {
  const keys = BL.SA_SERVICE_GUIDES[id] || [];
  const posts = lang === 'en' ? saPosts() : [];
  const out = keys.map((k) => {
    const a = (nav.articles || []).find((x) => x.id === k);
    if (a) return { slug: k, title: a.label, href: a.href, excerpt: a.desc };
    const p = posts.find((x) => x.slug === k);
    return p ? { slug: k, title: p.title, href: p.href, excerpt: p.excerpt } : null;
  }).filter(Boolean);
  return out.length === keys.length && out.length === 2 ? out : [];
}
