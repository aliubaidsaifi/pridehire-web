// Saudi navbar / footer data. On /sa/en/* and /sa/ar/* the nav shows ONLY the Saudi service set and links only to /sa/ pages (never /services/*, which carry +91 links).
// An item appears only if its page can render in this environment (dev: drafts too; production: approved + gate open), so the nav never links to a 404.
// Labels come from each page's `nav.label` field (reviewed with the page); a missing label drops the item.
import { loadRenderablePage, pageStrings } from './market-pages.js';
import C from './content-review.js';
import CITIES from '../content/cities/index.js';
import { saLangServed, saArPreview } from './markets.js';

const SERVICE_IDS = ['web-development', 'restaurant-digital-menu', 'business-automation', 'graphic-design']; // order = order in the navbar, the hub cards and the 'next service' links
const strings = (id, lang) => { const p = loadRenderablePage('sa', id, lang); return p ? { page: p, s: pageStrings(p, lang) } : null; };

// Language switch: every Saudi page that renders in BOTH languages, as { en: path, ar: path }. The navbar swaps to the same page in the other language
// (and falls back to the other language's home when the current page has no counterpart). The label is each language's own name, shown in that language.
const ARTICLE_IDS = ['sfda-menu-labelling', 'ai-visibility']; // pages listed on the Saudi blog index
// every Saudi content page except the footer label sheet (a page with no renderable counterpart in both languages is simply left out of the switch)
const PAGE_IDS = C.listPageIds('sa').filter((id) => id !== 'footer');

// The four approved categories (owner, 2026-11-30): a hub page and its service pages. The navbar dropdown shows these four; each hub links to its services.
const CATEGORIES = [
  { id: 'website-software-development', children: ['web-development', 'industrial-websites', 'ecommerce-websites', 'landing-pages', 'business-automation'] },
  { id: 'seo-digital-growth', children: ['technical-seo', 'arabic-seo', 'local-seo', 'ai-visibility'] },
  { id: 'performance-marketing-lead-generation', children: ['google-ads', 'meta-ads', 'b2b-lead-generation', 'whatsapp-crm-lead-tracking'] },
  { id: 'creative-branding', children: ['graphic-design', 'logo-and-branding', 'restaurant-digital-menu', 'qr-menus'] },
];
const LANG_LABEL = { en: 'English', ar: 'العربية' };
function langSwitch(lang) {
  if (!saLangServed('ar')) return null; // Arabic not served at all (lib/launch.js sa.ar false): no EN / ع toggle. It shows while sa.ar is 'preview' (review) and when it is true (live).
  const other = lang === 'ar' ? 'en' : 'ar';
  const pairs = [];
  for (const id of PAGE_IDS) {
    const a = loadRenderablePage('sa', id, 'en');
    const b = loadRenderablePage('sa', id, 'ar');
    if (a && b) pairs.push({ en: a.paths.en, ar: b.paths.ar });
  }
  for (const p of [...Object.values(CITIES.SA_INDEX), ...CITIES.SA_PAGES]) pairs.push({ en: p.paths.en, ar: p.paths.ar }); // index and city pages: toggle to the same page in the other language
  const home = pairs.find((p) => p.en === '/sa/en');
  if (!home) return null; // the other language's home is not renderable: no switch (never a link to a 404)
  return { label: LANG_LABEL[other], lang: other, home: home[other], pairs, preview: saArPreview() }; // preview: the link carries no hreflang attribute (Arabic is noindex, not an advertised alternate)
}

export function saNav(lang = 'en') {
  const hub = strings('hub', lang);
  const contact = strings('contact', lang);
  const audit = strings('free-audit', lang);
  const company = strings('about', lang);
  const blog = strings('blog', lang);
  const pricing = strings('pricing', lang);
  const portfolio = strings('portfolio', lang);
  const articles = ARTICLE_IDS.map((id) => {
    const r = strings(id, lang);
    return r && r.s.h1 ? { id, label: r.s.h1, href: r.page.paths[lang], desc: r.s['meta.description'] || null } : null;
  }).filter(Boolean);
  const items = SERVICE_IDS.map((id) => {
    const r = strings(id, lang);
    return r && r.s['nav.label'] ? { id, label: r.s['nav.label'], href: r.page.paths[lang], desc: r.s['meta.description'] || null } : null;
  }).filter(Boolean);
  // A category appears only when its hub can render here, so the navbar never links to a 404. Its description lists the services that can render.
  const categories = CATEGORIES.map((c) => {
    const hubPage = strings(c.id, lang);
    if (!hubPage || !hubPage.s['nav.label']) return null;
    const kidRows = c.children.map((id) => ({ id, r: strings(id, lang) })).filter((x) => x.r && x.r.s['nav.label']);
    const kids = kidRows.map((x) => x.r.s['nav.label']);
    // children: each service page that can render, with the page's own meta description as its card text (used by the hub and the "more in this category" block)
    const children = kidRows.map((x) => ({ id: x.id, label: x.r.s['nav.label'], href: x.r.page.paths[lang], desc: x.r.s['meta.description'] || null }));
    return { id: c.id, n: CATEGORIES.indexOf(c) + 1, label: hubPage.s['nav.label'], href: hubPage.page.paths[lang], desc: kids.join(' · ') || null, children };
  }).filter(Boolean);
  return {
    lang,
    categories,
    switch: langSwitch(lang),
    homeHref: lang === 'ar' ? '/sa/ar' : '/sa/en',
    company: company && company.s['nav.label'] ? { label: company.s['nav.label'], href: company.page.paths[lang] } : null,
    pricing: pricing && pricing.s['nav.label'] ? { label: pricing.s['nav.label'], href: pricing.page.paths[lang] } : null,
    portfolio: portfolio && portfolio.s['nav.label'] ? { label: portfolio.s['nav.label'], href: portfolio.page.paths[lang] } : null,
    blog: blog && blog.s['nav.label'] && articles.length ? { label: blog.s['nav.label'], href: blog.page.paths[lang] } : null,
    articles,
    services: hub && hub.s['nav.services'] ? { label: hub.s['nav.services'], href: hub.page.paths[lang] } : null,
    items,
    contact: contact && contact.s['nav.label'] ? { label: contact.s['nav.label'], href: contact.page.paths[lang] } : null,
    // Header / footer CTA = "Request a Custom Quote" (the homepage's own primary CTA text) pointing at the Saudi contact page; falls back to the audit label only if the homepage cannot render.
    cta: hub && hub.s['cta.text'] && contact ? { label: hub.s['cta.text'], href: contact.page.paths[lang] } : (audit && audit.s['nav.cta'] ? { label: audit.s['nav.cta'], href: audit.page.paths[lang] } : null),
  };
}

/** Footer + cookie-banner labels (content/sa/footer.json) in `lang`, or {} when that page is not renderable here (the components fall back to English). */
export function saFooterStrings(lang = 'en') {
  const r = strings('footer', lang);
  return r ? r.s : {};
}
