/**
 * Strict parsers for the Saudi homepage V2 content (CommonJS, so both Next and node test scripts can use it).
 * The homepage text lives in content/sa/hub.json as plain fields; list-style fields hold one entry per line:
 *   hero.chips         one chip per line
 *   cat.N.items        "Name | description"
 *   cat.N.links        "Label | /sa/<lang>/path"   (optional: null = no links)
 *   trust.items        "Heading | text"
 *   trust.link         "Label | /sa/<lang>/path"   (optional)
 * Anything malformed makes buildHome() return { ok: false, problems } and the page fails closed (404). Nothing here writes copy:
 * every visible string comes from the data file. Limits: category description 140 chars, trust text 160, names/labels 60.
 */
const LIMITS = { name: 60, catDesc: 140, trustText: 160, chip: 60, link: 60 };
const SEP = ' | ';
const BAD_CHARS = /[<>]/;

const lines = (text) => String(text == null ? '' : text).replace(/^﻿/, '').split(/\r\n|\r|\n/).map((l) => l.trim()).filter(Boolean);

function parsePairs(text, { max, count, label }) {
  const problems = [];
  const items = [];
  const seen = new Set();
  const ls = lines(text);
  if (!ls.length) return { items, problems: [`${label}: empty`] };
  for (const l of ls) {
    if (BAD_CHARS.test(l)) { problems.push(`${label}: markup characters in "${l.slice(0, 40)}"`); continue; }
    const parts = l.split(SEP);
    if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) { problems.push(`${label}: line must be "Name${SEP}text": "${l.slice(0, 40)}"`); continue; }
    const [name, desc] = [parts[0].trim(), parts[1].trim()];
    if (name.length > LIMITS.name) problems.push(`${label}: name over ${LIMITS.name} chars: "${name.slice(0, 30)}"`);
    if (desc.length > max) problems.push(`${label}: text over ${max} chars: "${name}"`);
    if (seen.has(name)) problems.push(`${label}: duplicate name "${name}"`);
    seen.add(name);
    items.push({ name, desc });
  }
  if (count && (items.length < count[0] || items.length > count[1])) problems.push(`${label}: ${items.length} entries (expected ${count[0] === count[1] ? count[0] : count.join('-')})`);
  return { items, problems };
}

function parseChips(text, label = 'hero.chips') {
  const problems = [];
  const items = lines(text);
  if (items.length < 1 || items.length > 6) problems.push(`${label}: ${items.length} chips (expected 1-6)`);
  for (const c of items) {
    if (BAD_CHARS.test(c)) problems.push(`${label}: markup characters`);
    if (c.length > LIMITS.chip) problems.push(`${label}: chip over ${LIMITS.chip} chars`);
  }
  if (new Set(items).size !== items.length) problems.push(`${label}: duplicate chip`);
  return { items, problems };
}

/** Internal /sa/<lang> path only: no protocol, host, query, hash, /services, trailing slash, or other language. */
const pathOk = (p, lang) => new RegExp(`^/sa/${lang}(/[a-z0-9]+(-[a-z0-9]+)*)*$`).test(p);

function parseLinks(text, lang, label, max = 4) {
  const problems = [];
  const items = [];
  const ls = lines(text);
  for (const l of ls) {
    const parts = l.split(SEP);
    if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) { problems.push(`${label}: line must be "Label${SEP}/path": "${l.slice(0, 40)}"`); continue; }
    const [name, href] = [parts[0].trim(), parts[1].trim()];
    if (BAD_CHARS.test(name) || name.length > LIMITS.link) problems.push(`${label}: bad label "${name.slice(0, 30)}"`);
    if (!pathOk(href, lang)) problems.push(`${label}: link must be an internal /sa/${lang} path: "${href.slice(0, 40)}"`);
    items.push({ label: name, href });
  }
  if (items.length > max) problems.push(`${label}: ${items.length} links (max ${max})`);
  return { items, problems };
}

/** "Title | text | tag; tag; tag" (Arabic tags may use the Arabic semicolon). Exactly `count` lines. */
function parseUseCases(text, label = 'usecases.items') {
  const problems = [];
  const items = [];
  const ls = lines(text);
  for (const l of ls) {
    if (BAD_CHARS.test(l)) { problems.push(`${label}: markup characters`); continue; }
    const parts = l.split(SEP).map((x) => x.trim());
    if (parts.length !== 3 || parts.some((x) => !x)) { problems.push(`${label}: line must be "Title${SEP}text${SEP}tag; tag": "${l.slice(0, 40)}"`); continue; }
    const tags = parts[2].split(/[;؛]/).map((x) => x.trim()).filter(Boolean);
    if (parts[0].length > LIMITS.name) problems.push(`${label}: title over ${LIMITS.name} chars`);
    if (parts[1].length > 200) problems.push(`${label}: text over 200 chars: "${parts[0]}"`);
    if (tags.length < 2 || tags.length > 5) problems.push(`${label}: ${tags.length} tags for "${parts[0]}" (expected 2-5)`);
    items.push({ title: parts[0], text: parts[1], tags });
  }
  if (items.length !== 4) problems.push(`${label}: ${items.length} entries (expected 4)`);
  return { items, problems };
}

/**
 * Builds the homepage data (v3, "Premium Creative Technology Agency" layout) from a content page for `lang`. Returns { ok, problems, data }.
 * Sections: hero, what we do (+4 situations), four categories, use cases, why, FAQ, closing. There is deliberately NO process section.
 */
function buildHome(page, lang = 'en') {
  const problems = [];
  const t = (k) => { const f = page.fields && page.fields[k]; const e = f && f[lang]; return e && typeof e.text === 'string' && e.text.trim() ? e.text.trim() : null; };
  const need = (k) => { const v = t(k); if (v === null) problems.push(`${k}: missing`); else if (BAD_CHARS.test(v)) problems.push(`${k}: markup characters`); return v; };
  const take = (r) => { problems.push(...r.problems); return r.items; };
  const list = (k, n) => { const v = need(k); const ls = v ? lines(v) : []; if (v && ls.length !== n) problems.push(`${k}: ${ls.length} lines (expected ${n})`); return ls; };

  const hero = { label: need('hero.label'), lead: need('answer'), chips: t('hero.chips') ? take(parseChips(t('hero.chips'))) : (problems.push('hero.chips: missing'), []), tiles: list('hero.tiles', 3) };
  if (hero.chips.length !== 3) problems.push(`hero.chips: ${hero.chips.length} lines (expected 3)`);
  const labels = { quote: need('cta.text'), consult: need('cta.secondary.text'), whatsapp: need('cta.whatsapp.text') };
  const what = { label: need('what.label'), title: need('what.title'), body: need('what.body'), problems: list('what.problems', 4) };
  const categories = { title: need('categories.title'), intro: need('categories.intro'), items: [] };
  for (let n = 1; n <= 4; n++) {
    const items = t(`cat.${n}.items`) ? take(parsePairs(t(`cat.${n}.items`), { max: LIMITS.catDesc, count: [5, 6], label: `cat.${n}.items` })) : (problems.push(`cat.${n}.items: missing`), []);
    const links = t(`cat.${n}.links`) ? take(parseLinks(t(`cat.${n}.links`), lang, `cat.${n}.links`)) : [];
    categories.items.push({ n, title: need(`cat.${n}.title`), positioning: need(`cat.${n}.positioning`), items, links });
  }
  const usecases = { label: need('usecases.label'), title: need('usecases.title'), intro: need('usecases.intro'), items: t('usecases.items') ? take(parseUseCases(t('usecases.items'))) : (problems.push('usecases.items: missing'), []) };
  const why = { label: need('why.label'), title: need('why.title'), lead: need('why.lead'), items: t('why.items') ? take(parsePairs(t('why.items'), { max: LIMITS.trustText, count: [4, 4], label: 'why.items' })).map((p) => ({ title: p.name, text: p.desc })) : (problems.push('why.items: missing'), []) };
  const faq = { label: need('faq.label'), title: need('faq.title'), side: need('faq.side'), items: [] };
  for (let n = 1; n <= 5; n++) faq.items.push({ n, heading: need(`sections.${n}.heading`), answer: need(`sections.${n}.answer`) });
  for (const k of Object.keys(page.fields || {})) { // exactly four categories: a fifth (or a cat.0) is malformed content
    const m = /^cat\.(\d+)\./.exec(k);
    if (m && (Number(m[1]) < 1 || Number(m[1]) > 4)) problems.push(`${k}: unexpected category`);
    if (/^process\./.test(k)) problems.push(`${k}: the process section is excluded until the owner confirms the real workflow`);
  }
  const closing = { title: need('closing.title'), sub: need('closing.sub') };
  return { ok: problems.length === 0, problems, data: problems.length ? null : { hero, labels, what, categories, usecases, why, faq, closing } };
}

module.exports = { LIMITS, SEP, lines, parsePairs, parseChips, parseLinks, parseUseCases, pathOk, buildHome };
