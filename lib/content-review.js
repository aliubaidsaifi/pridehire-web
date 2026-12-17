/**
 * Page content + review workflow (CommonJS so both Next and node scripts can use it).
 *
 * Data lives in content/<market>/<page>.json (markets: 'sa', 'in'). One file per page; every field carries each language the page
 * declares (page.langs, default ['en','ar']), each with its own review state.
 *   text === null   -> the section is OMITTED (we leave a section out rather than fill it with filler or unsupported proof)
 *   needs           -> optional note on a null field saying what the OWNER must supply (e.g. real prices). A required field that is
 *                      empty blocks publishing, so a page cannot ship with a hole in it.
 *   reviewStatus    draft -> reviewed -> approved. Only the OWNER moves reviewed -> approved (scripts/content-approve.js).
 * Nothing is publishable unless (1) content/<market>/_gate.json has licensingCleared:true (missing/malformed = closed) AND (2) every
 * filled field of the page is approved in that language. Routes must call isPublishable() before rendering.
 */
const fs = require('node:fs');
const path = require('node:path');

// Anchored to process.cwd() (the project root), like lib/blog.js: bundlers rewrite __dirname to a virtual path (Turbopack gives h:\ROOT\...),
// which silently broke every read inside Next. npm scripts and `next dev/build/start` always run from the project root.
const ROOT = process.env.PH_CONTENT_ROOT || path.join(/*turbopackIgnore: true*/ process.cwd(), 'content'); // env override exists for tests only
const MARKETS = ['sa', 'in'];
const DIR = path.join(ROOT, 'sa'); // legacy export: the Saudi directory
const STATUSES = ['draft', 'reviewed', 'approved'];
const LANGS = ['en', 'ar'];

// Only the markets in MARKETS (the folders under content/) and plain page ids are accepted, so no caller can build a path outside content/<market>/ and the bundler
// is never asked to trace a free-form path (that made it trace the whole project: "Dynamic filesystem access causes tracing of the whole project").
const PAGE_ID = /^[A-Za-z0-9_-]+$/;
const dirFor = (market = 'sa') => {
  if (!MARKETS.includes(market)) throw new Error(`content-review: unknown market "${market}" (allowed: ${MARKETS.join(', ')})`);
  return path.join(/*turbopackIgnore: true*/ ROOT, market);
};
const readJson = (f) => JSON.parse(fs.readFileSync(/*turbopackIgnore: true*/ f, 'utf8'));
const pageFile = (id, market = 'sa') => {
  if (typeof id !== 'string' || !PAGE_ID.test(id)) throw new Error(`content-review: invalid page id "${id}"`);
  return path.join(/*turbopackIgnore: true*/ dirFor(market), `${id}.json`);
};
const listPageIds = (market = 'sa') => (fs.existsSync(/*turbopackIgnore: true*/ dirFor(market)) ? fs.readdirSync(/*turbopackIgnore: true*/ dirFor(market)) : []).filter((f) => f.endsWith('.json') && !f.startsWith('_')).map((f) => f.replace(/\.json$/, ''));
const loadPage = (id, market = 'sa') => readJson(pageFile(id, market));
const savePage = (page) => fs.writeFileSync(/*turbopackIgnore: true*/ pageFile(page.id, page.market || 'sa'), JSON.stringify(page, null, 2) + '\n', 'utf8');
const langsOf = (page) => page.langs || LANGS;

/** Gate state. A missing or malformed gate file is NEVER "cleared": any failure to read it yields { licensingCleared: false, error }. */
const loadGate = (market = 'sa') => {
  try {
    const g = readJson(path.join(/*turbopackIgnore: true*/ dirFor(market), '_gate.json'));
    if (!g || typeof g !== 'object' || typeof g.licensingCleared !== 'boolean') return { licensingCleared: false, error: '_gate.json is malformed (licensingCleared must be a boolean)' };
    return g;
  } catch (e) {
    return { licensingCleared: false, error: `_gate.json unreadable: ${e.code || e.message}` };
  }
};
const loadBlocklist = (market = 'sa') => readJson(path.join(/*turbopackIgnore: true*/ dirFor(market), '_blocklist.json'));
const loadGlossary = (market = 'sa') => readJson(path.join(/*turbopackIgnore: true*/ dirFor(market), '_glossary.json'));

/** A blank per-language entry. */
const blankEntry = () => ({ text: null, reviewStatus: 'draft', reviewedBy: null, reviewedAt: null, approvedBy: null, approvedAt: null, reviewerNote: null, sources: [], history: [] });

/** Fields whose text is non-null for a language. */
const filledFields = (page, lang) => Object.entries(page.fields).filter(([, f]) => f[lang] && f[lang].text !== null && f[lang].text !== '');

/**
 * Inline links inside copy use [label](/path). Internal paths only. The renderer turns them into <Link>.
 * Valid targets: static site paths, the India service pages (content/in/services), and the path of any page defined under content/*.
 * Arabic text must link to the Arabic equivalents of /sa pages (ARABIC_EQUIV), never to the English /sa pages.
 */
const LINK_RE = /\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g;
const stripLinks = (t) => t.replace(LINK_RE, '$1');
const extractLinks = (t) => [...t.matchAll(LINK_RE)].map((m) => ({ label: m[1], href: m[2] }));
// /sa/en/contact and /sa/en/free-audit are the Saudi (+966 only) versions; English Saudi copy links to them, never to the global pages.
const STATIC_PATHS = ['/free-audit', '/contact'];
const ARABIC_EQUIV = {
  // English Saudi path -> its Arabic equivalent. NOTE: the Arabic route for the restaurant menu page is still /sa/ar/restaurant-digital-menu (Arabic is not live; its slug is aligned in Phase 4).
  '/sa/en': '/sa/ar', '/sa/en/ai-visibility': '/sa/ar/ai-visibility', '/sa/en/sfda-menu-labelling': '/sa/ar/sfda-menu-labelling',
  '/sa/en/web-development': '/sa/ar/web-development', '/sa/en/business-automation': '/sa/ar/business-automation', '/sa/en/graphic-design': '/sa/ar/graphic-design',
  '/sa/en/restaurant-digital-menu': '/sa/ar/restaurant-digital-menu', '/sa/en/about': '/sa/ar/about', '/sa/en/blog': '/sa/ar/blog', '/sa/en/pricing': '/sa/ar/pricing', '/sa/en/portfolio': '/sa/ar/portfolio', '/sa/en/contact': '/sa/ar/contact', '/sa/en/free-audit': '/sa/ar/free-audit',
};
/** India service page paths (hubs and sub-pages) from content/in/services. The old flat /services/<slug> URLs (S.MOVED) are still accepted, because already-approved Saudi text links to /services/seo and cannot be edited without re-approval; they 301 in one hop. New text should use the new paths. */
function servicePaths() {
  try { const S = require('../content/in/services'); return new Set([...S.LIST.map((p) => p.path), ...Object.keys(S.MOVED)]); } catch { return new Set(); }
}
function serviceSlugs() {
  try {
    const src = fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), 'lib', 'site.js'), 'utf8');
    const block = src.slice(src.indexOf('export const SERVICES'), src.indexOf('];', src.indexOf('export const SERVICES')));
    return [...block.matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
  } catch { return []; }
}
/** Every page path defined in any content/<market>/ folder. */
function contentPaths() {
  const out = new Set();
  for (const m of MARKETS) for (const id of listPageIds(m)) { try { Object.values(loadPage(id, m).paths || {}).forEach((p) => out.add(p)); } catch { /* ignore unreadable */ } }
  return out;
}
// External links are allowed ONLY to SFDA's own domains (cited as primary sources); anything else is an error.
const EXTERNAL_OK = [/^https:\/\/(www\.)?sfda\.gov\.sa\//i, /^https:\/\/mwasfah\.sfda\.gov\.sa(\/|$)/i];
function linkProblems(text, lang) {
  const out = [];
  const slugs = serviceSlugs();
  const known = contentPaths();
  if (!slugs.length) out.push('could not read SERVICES slugs from lib/site.js to validate links');
  for (const { href } of extractLinks(text)) {
    if (/^https:/i.test(href)) { if (!EXTERNAL_OK.some((re) => re.test(href))) out.push(`external link not on the SFDA allowlist: ${href}`); continue; }
    const ok = STATIC_PATHS.includes(href) || known.has(href) || servicePaths().has(href);
    if (!ok) out.push(`link to unknown internal path ${href}`);
    if (lang === 'ar' && ARABIC_EQUIV[href]) out.push(`Arabic text links to English page ${href} — use ${ARABIC_EQUIV[href]}`);
    if (lang === 'en' && href.startsWith('/sa/ar')) out.push(`English text links to Arabic page ${href}`);
  }
  return out;
}

/** Problems that make a page structurally wrong (always errors) vs soft warnings. */
function validatePage(page) {
  const errors = [];
  const warnings = [];
  const langs = langsOf(page);
  const block = loadBlocklist(page.market || 'sa');
  if (!page.id || !page.paths || langs.some((l) => !page.paths[l])) errors.push(`page needs id and a path for each of: ${langs.join(', ')}`);
  for (const [key, f] of Object.entries(page.fields || {})) {
    for (const lang of langs) {
      const e = f[lang];
      if (!e) { errors.push(`${key}: missing "${lang}" entry`); continue; }
      if (!STATUSES.includes(e.reviewStatus)) errors.push(`${key}.${lang}: invalid reviewStatus "${e.reviewStatus}"`);
      const t = e.text;
      if (t === null || t === undefined || t === '') {
        if (e.reviewStatus !== 'draft') errors.push(`${key}.${lang}: empty text cannot be ${e.reviewStatus}`);
        continue;
      }
      if (/TODO|FIXME|<FILL/i.test(t)) errors.push(`${key}.${lang}: contains a TODO / FILL marker`);
      if (e.reviewStatus === 'approved' && (!e.approvedBy || !e.approvedAt)) errors.push(`${key}.${lang}: approved without approvedBy/approvedAt`);
      if (e.reviewStatus !== 'draft' && lang === 'ar' && (!e.reviewedBy || !e.reviewedAt)) errors.push(`${key}.ar: ${e.reviewStatus} without reviewedBy/reviewedAt (a native reviewer must be recorded)`);
      if (e.reviewStatus === 'approved' && lang === 'ar' && !/[؀-ۿ]/.test(t)) errors.push(`${key}.ar: approved text contains no Arabic letters`);
      for (const lp of linkProblems(t, lang)) errors.push(`${key}.${lang}: ${lp}`);
      for (const pat of block.patterns || []) {
        if (pat.id && Array.isArray(f.allow) && f.allow.includes(pat.id)) continue; // a field may quote a blocked word when explaining the rule (explicit per-field allow)
        if (new RegExp(pat.regex, 'i').test(stripLinks(t))) errors.push(`${key}.${lang}: blocked content (${pat.reason}) — matched /${pat.regex}/`);
      }
      // A figure needs a cited source. Heuristic: a percentage or a 3+ digit/ currency-looking number with no sources[]
      if (/\d+\s?%|\b\d{3,}\b|[٠-٩]{2,}|₹\s?\d/.test(t) && (!e.sources || e.sources.length === 0)) warnings.push(`${key}.${lang}: contains a number/percentage/price but no sources[] — cite a real source or remove it`);
      if (f.words) {
        const n = stripLinks(t).trim().split(/\s+/).length;
        if (n < f.words[0] || n > f.words[1]) (lang === 'en' ? errors : warnings).push(`${key}.${lang}: ${n} words (must be ${f.words[0]}-${f.words[1]})`);
      }
      if (key === 'meta.title' && t.length > 65) warnings.push(`${key}.${lang}: ${t.length} chars (aim <= 60)`);
      if (key === 'meta.description' && t.length > 165) warnings.push(`${key}.${lang}: ${t.length} chars (aim <= 160)`);
    }
  }
  // The per-field `allow` must stay NARROW: it is an error to allow a pattern that does not actually occur in the field's text
  // (in any language), or to name an id that does not exist. This stops the allow-list quietly widening over time.
  for (const [key, f] of Object.entries(page.fields || {})) {
    if (!Array.isArray(f.allow)) continue;
    for (const id of f.allow) {
      const pat = (block.patterns || []).find((x) => x.id === id);
      if (!pat) { errors.push(`${key}: allow "${id}" does not match any blocklist id`); continue; }
      const used = langs.some((l) => f[l] && typeof f[l].text === 'string' && new RegExp(pat.regex, 'i').test(stripLinks(f[l].text)));
      if (!used) errors.push(`${key}: allow "${id}" is not needed — the text does not contain it (remove the allow)`);
    }
  }
  return { errors, warnings };
}

/** Fields a page must have (non-null, approved) in a language before it can ship. */
function publishProblems(page, lang) {
  const problems = [];
  for (const [key, f] of Object.entries(page.fields)) {
    const e = f[lang];
    const filled = e && e.text !== null && e.text !== '';
    if (f.required && !filled) problems.push(`${key} (required) is empty${f.needs ? ` — needs: ${f.needs}` : ''}`);
    if (filled && e.reviewStatus !== 'approved') problems.push(`${key} is ${e.reviewStatus}, not approved`);
  }
  return problems;
}

/** True only when the market's gate is open AND every filled field of the page is approved in `lang`. */
function isPublishable(page, lang) {
  const arDraftOk = lang === 'ar' && (page.market || 'sa') === 'sa' && require('./launch').sa.arDraftOk === true; // owner decision 2026-12-16 (lib/launch.js): draft and stale Arabic may be live
  if (lang === 'ar' && page.arStale && !arDraftOk) return false; // stale Arabic (EN rewritten, AR not re-reviewed) is never publishable; any truthy value (true or a reason string)
  const gate = loadGate(page.market || 'sa');
  if (gate.error || gate.licensingCleared !== true) return false; // fail closed
  if (arDraftOk) return true;
  return publishProblems(page, lang).length === 0;
}

/** Content-page links in `page` (language `lang`) whose target page is not publishable — linking to these would be a dead link. */
function danglingLinks(page, lang) {
  const targets = [];
  for (const m of MARKETS) for (const id of listPageIds(m)) { try { targets.push(loadPage(id, m)); } catch { /* ignore */ } }
  const out = new Set();
  for (const [, f] of filledFields(page, lang)) {
    for (const { href } of extractLinks(f[lang].text)) {
      const t = targets.find((x) => x.paths && x.paths[lang] === href);
      if (t && !(t.id === page.id && (t.market || 'sa') === (page.market || 'sa')) && !isPublishable(t, lang)) out.add(href);
    }
  }
  return [...out];
}

module.exports = { danglingLinks, stripLinks, extractLinks, linkProblems, DIR, ROOT, MARKETS, STATUSES, LANGS, langsOf, dirFor, listPageIds, loadPage, savePage, loadGate, loadBlocklist, loadGlossary, blankEntry, filledFields, validatePage, publishProblems, isPublishable };
