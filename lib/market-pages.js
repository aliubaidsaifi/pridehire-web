// Renders content/<market>/<page>.json as site pages (server-side only).
import C from './content-review.js';
import H from './home-fields.js';
import { richReady } from './sa-rich.js';
import LAUNCH from './launch.js';

/**
 * RENDER GATE for the Saudi pages. The routes exist in the codebase, but they render ONLY when
 *   - running locally (NODE_ENV !== 'production', i.e. `npm run dev`), or
 *   - PH_SHOW_SA=1 is set at build/run time (e.g. `PH_SHOW_SA=1 npm run build && npm start` to review a production build,
 *     or in Vercel's environment variables to publish).
 * - OR the language is switched on in lib/launch.js (sa.en true; sa.ar true or 'preview'). Otherwise the route 404s, so a push can never make a closed language reachable by itself.
 * Arabic in 'preview' serves DRAFT Arabic (no approval needed) but only ever as noindex pages (lib/seo.js); once sa.ar is true only approved Arabic renders.
 * Separately, the footer link, sitemap entries and llms.txt entries stay hidden until MARKETS.sa.locales.en.live is switched on.
 */
export function saPagesRenderable(lang = 'en') {
  const served = lang === 'ar' ? LAUNCH.sa.ar === true || LAUNCH.sa.ar === 'preview' : LAUNCH.sa.en === true; // lib/launch.js: English live, Arabic live or in review preview
  return process.env.NODE_ENV !== 'production' || process.env.PH_SHOW_SA === '1' || served;
}

/**
 * The page for `lang`, or null. In a PRODUCTION build it must be approved and publishable (gate open, every field approved), else null.
 * In local dev (NODE_ENV !== 'production') a not-yet-approved DRAFT is served too, so it can be reviewed on localhost; the page shows a
 * visible DRAFT banner (see isDraftPreview). Fails closed on any error.
 */
export function loadRenderablePage(market, id, lang = 'en') {
  try {
    if (market === 'sa' && !saPagesRenderable(lang)) return null;
    const arReview = market === 'sa' && lang === 'ar' && LAUNCH.sa.ar === 'preview'; // review state: draft Arabic is allowed
    const page = C.loadPage(id, market);
    if (!C.langsOf(page).includes(lang)) return null;
    if (process.env.NODE_ENV === 'production' && !arReview && !C.isPublishable(page, lang)) return null; // production: approved + gate open only
    if (market === 'sa' && !richReady(id, lang)) return null; // the page's rich layer (content/sa/services, content/sa/pages) must be approved too (lib/sa-rich.js)
    return page;
  } catch (e) {
    if (process.env.NODE_ENV !== 'production') console.error(`[market-pages] ${market}/${id} (${lang}) not renderable:`, e && e.message); // fails closed, but say why in dev
    return null;
  }
}

/** True when the page is being shown as a not-yet-publishable draft (only possible in local dev). */
export function isDraftPreview(page, lang = 'en') {
  return !C.isPublishable(page, lang);
}

/** Flat view model of a page for one language. */
export function pageView(page, lang = 'en') {
  const t = (k) => (page.fields[k] && page.fields[k][lang] ? page.fields[k][lang].text : null);
  const sections = [];
  for (let n = 1; page.fields[`sections.${n}.heading`]; n++) {
    const heading = t(`sections.${n}.heading`);
    const answer = t(`sections.${n}.answer`);
    if (heading && answer) sections.push({ heading, answer }); // a null answer = section omitted
  }
  return {
    path: page.paths[lang],
    title: t('meta.title'),
    description: t('meta.description'),
    h1: t('h1'),
    answer: t('answer'),
    sections,
    related: t('related'),
    layout: page.layout || null,
    reviewedDate: page.reviewedDate || null,
    reviewed: t('reviewed.text'),
    contentsTitle: t('contents.title'),
    cta: { text: t('cta.text'), href: (page.ctaHrefs && page.ctaHrefs[lang]) || page.ctaHref || '/contact' },
  };
}

/** All filled text of a page in one language as { key: text } (used by the utility pages: contact, free-audit, and the Saudi navbar/footer labels). */
export function pageStrings(page, lang = 'en') {
  const out = {};
  for (const [k, f] of Object.entries(page.fields)) {
    const e = f[lang];
    if (e && typeof e.text === 'string' && e.text !== '') out[k] = e.text;
  }
  return out;
}

/**
 * Saudi homepage V2 view model (lib/home-fields.js parses the list-style fields). Extends pageView with the hero, four categories,
 * trust points, FAQ and closing. Returns null when ANY required field is missing or malformed, so the route fails closed (404).
 * Visible text always comes from the content file; the only values added here are link targets (the page's own CTA href, the
 * market WhatsApp link) and the category numbers.
 */
export function homeView(page, lang = 'en') {
  const built = H.buildHome(page, lang);
  if (!built.ok) {
    if (process.env.NODE_ENV !== 'production') console.error(`[market-pages] homepage content not renderable (${lang}):`, built.problems.join('; '));
    return null;
  }
  const base = pageView(page, lang);
  const d = built.data;
  return {
    path: base.path,
    servicesLabel: (page.fields['nav.services'] && page.fields['nav.services'][lang] && page.fields['nav.services'][lang].text) || '',
    title: base.title,
    description: base.description,
    h1: base.h1,
    hero: d.hero,
    cta: { quote: { text: d.labels.quote, href: base.cta.href }, consult: { text: d.labels.consult, href: base.cta.href }, whatsapp: { text: d.labels.whatsapp } },
    what: d.what,
    categories: d.categories,
    usecases: d.usecases,
    why: d.why,
    faq: d.faq,
    closing: d.closing,
  };
}
