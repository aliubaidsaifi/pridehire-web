// Builds the props of the shared ServicePage for a city landing page (content/cities/index.js), India or Saudi. Server-only.
// India: rich content comes from the parent service (content/in/services). Saudi: from buildSaService(parent id), so the Saudi parent's gating (approved, allowed to render) also gates the city page.
import C from '../content/cities/index.js';
import S from '../content/in/services/index.js';
import { buildSaService } from './sa-services.js';
import { fillPrices } from './sa-prices.js';
import { faqLink } from './sa-text.js';
import { pricingFor, formatPrice, MARKETS, saLangServed } from './markets.js';

const ORDER_IN = ['in-website-design-muzaffarnagar', 'in-website-design-meerut', 'in-graphic-design-muzaffarnagar', 'in-digital-marketing-muzaffarnagar'];
export const CITY_LABELS = {
  en: { part: 'Part of', also: 'Also available in', same: 'More from Pride Hire in', locations: 'Locations', here: 'Local to you', learn: 'Read about our' , parentWord: 'service', moreIn: 'More services in' },
  ar: { part: 'ضمن خدمة', also: 'متاح أيضًا في', same: 'المزيد من Pride Hire في', locations: 'المواقع', here: 'محليًا', learn: 'اقرأ عن', parentWord: 'الخدمة', moreIn: 'خدمات أخرى في' },
};

const inr = (text) => String(text || '').replace(/\{\{inr:([a-z-]+)\}\}/g, (_, id) => {
  const plan = pricingFor('global').plans.find((p) => p.id === id);
  if (!plan || !Number.isFinite(plan.from) || plan.from <= 0) throw new Error(`[city-pages] no INR price for plan "${id}"`);
  return formatPrice('global', plan.from);
});

export const inPages = () => ORDER_IN.map((k) => C.IN_PAGES.find((p) => p.key === k));
export const saPages = () => C.SA_PAGES;
export const findInPage = (path) => C.IN_PAGES.find((p) => p.path === path) || null;
export const findSaPage = (service, city) => C.SA_PAGES.find((p) => p.paths.en === `/sa/en/${service}/${city}`) || null;
/** Index page copy (tokens filled) of a Saudi city series. */
export const indexCopy = (key, lang = 'en') => { const i = C.SA_INDEX[key][lang]; return { ...i, answer: fillPrices(i.answer, lang) }; };
export const pathOf = (p, lang = 'en') => (p.market === 'sa' ? p.paths[lang] : p.path);

/** Resolved copy of one page (tokens filled, text plain). */
export function copyOf(p, lang = 'en') {
  const raw = p[lang];
  const fill = (t) => (p.market === 'sa' ? fillPrices(t, lang) : inr(t));
  const cityCtx = p.market === 'sa' ? raw.cityContext : C.IN_CITY[p.city].context;
  return {
    ...raw,
    answer: fill(raw.answer),
    localBody: raw.localBody.map((t) => fill(t === '{{city-context}}' ? cityCtx : t)),
    faqs: raw.faqs.map((f) => ({ q: f.q, ...faqLink(fill(f.a)) })),
  };
}

const plainFaqs = (faqs) => faqs.map((f) => ({ q: f.q, a: f.a }));

/** Sibling links: the other cities for the same service, then the other service pages in the same city. */
export function siblingsOf(p, lang = 'en') {
  const all = p.market === 'sa' ? C.SA_PAGES : inPages();
  const cityName = (x) => (x.market === 'sa' ? C.SA_CITY[x.city][lang] : C.IN_CITY[x.city].name);
  const mk = (x) => ({ label: copyOf(x, lang).crumb, href: pathOf(x, lang), city: cityName(x) });
  return {
    sameService: all.filter((x) => x.service === p.service && x.key !== p.key).map(mk),
    sameCity: all.filter((x) => x.city === p.city && x.service !== p.service).map(mk),
  };
}

/** Props for <ServicePage/>, or null when the page may not render (Saudi parent not renderable in this language). */
export function buildCityProps(p, lang = 'en') {
  const copy = copyOf(p, lang);
  const path = pathOf(p, lang);
  const labels = CITY_LABELS[lang];
  const sib = siblingsOf(p, lang);
  let base;
  let parentLink;
  let extraLinks = [];
  if (p.market === 'sa') {
    base = buildSaService(p.base, lang);
    if (!base) return null;
    const parentCrumb = base.crumbs[base.crumbs.length - 1];
    parentLink = { label: parentCrumb.name, href: parentCrumb.path };
    extraLinks = (p.extraLinks || []).map((l) => ({ label: l[lang], href: `/sa/${lang}/${l.id}` }));
    const idx = C.SA_INDEX[p.service];
    // Series with an index page (website design): Home > Website design > City. Others: the parent's own trail + the city page.
    const crumbs = idx ? [base.crumbs[0], { name: idx[lang].crumb, path: idx.paths[lang] }, { name: copy.crumb, path }] : [...base.crumbs, { name: copy.crumb, path }];
    base = { ...base, crumbs, subs: [], pricing: null, guidePosts: [] };
  } else {
    const parent = S.BY_PATH[p.parent];
    const r = parent.rich;
    parentLink = { label: parent.menuTitle, href: parent.path };
    base = {
      page: { ...parent, kind: 'sub' },
      market: 'global', lang: 'en',
      crumbs: [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: parent.menuTitle, path: parent.path }, { name: copy.crumb, path }],
      subs: [],
    };
    base.page.rich = { art: p.art || r.art, stack: r.stack, build: r.build, process: r.process, hero: { ...r.hero } };
    // India: the parent's questions block stays; heavier blocks (perform / compare / cost / integrations / proof / areas) are left out of a city page
    if (r.questions) base.page.rich.questions = r.questions;
  }
  const page = {
    ...base.page,
    path,
    kind: 'sub',
    menuTitle: copy.crumb,
    title: copy.title,
    description: copy.description,
    answer: copy.answer,
    faqs: copy.faqs,
  };
  page.rich = { ...base.page.rich, hero: { ...base.page.rich.hero, eyebrow: copy.hero.eyebrow, lines: copy.hero.lines, accent: copy.hero.accent, lead: copy.hero.lead } };
  if (p.market !== 'sa') delete page.rich.guides; // keep the page lean; related guides are linked from the extras block
  const extras = {
    cityName: p.market === 'sa' ? C.SA_CITY[p.city][lang] : C.IN_CITY[p.city].name,
    heading: copy.localHeading,
    paragraphs: copy.localBody,
    parent: parentLink,
    extraLinks,
    sameService: sib.sameService,
    sameCity: sib.sameCity,
    labels,
  };
  return { ...base, page, extras, lang, schemaFaqs: plainFaqs(copy.faqs) };
}

/** [{ path, market, lang, locale }] of every city page that is public (for the sitemap and llms.txt). Arabic pages are never listed (draft). */
export function publicCityPaths() {
  const out = [];
  for (const p of inPages()) out.push({ path: p.path, market: 'global', locale: 'en', title: copyOf(p, 'en').title, summary: copyOf(p, 'en').description });
  if (MARKETS.sa.locales.en.live === true) {
    for (const i of Object.values(C.SA_INDEX)) out.push({ path: i.paths.en, market: 'sa', locale: 'en', title: i.en.title, summary: i.en.description });
    for (const p of C.SA_PAGES) out.push({ path: p.paths.en, market: 'sa', locale: 'en', title: copyOf(p, 'en').title, summary: copyOf(p, 'en').description });
  }
  if (MARKETS.sa.locales.ar.live === true) { // Arabic live (lib/launch.js): the Arabic index and city pages are public too
    for (const i of Object.values(C.SA_INDEX)) out.push({ path: i.paths.ar, market: 'sa', locale: 'ar', title: i.ar.title, summary: i.ar.description });
    for (const p of C.SA_PAGES) out.push({ path: p.paths.ar, market: 'sa', locale: 'ar', title: copyOf(p, 'ar').title, summary: copyOf(p, 'ar').description });
  }
  return out;
}

/** Footer "Locations": India (English main site) or Saudi (per language). null = nothing to show. */
export function cityFooterLinks({ market = 'global', locale = 'en' } = {}) {
  if (market === 'global') {
    return { heading: 'Locations', groups: [{ items: inPages().map((p) => ({ label: copyOf(p, 'en').crumb.replace(/^./, (c) => c.toUpperCase()), href: p.path })) }] };
  }
  if (market === 'sa' && saLangServed(locale)) {
    const L = CITY_LABELS[locale];
    return { heading: L.locations, groups: [{ items: C.SA_PAGES.map((p) => ({ label: copyOf(p, locale).crumb.replace(/^./, (c) => c.toUpperCase()), href: p.paths[locale] })) }] };
  }
  return null;
}
