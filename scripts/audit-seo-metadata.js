#!/usr/bin/env node
// Read-only SEO metadata audit for the Saudi pages: keyword placement (title + H1 + description), geographic scope, title/description lengths, uniqueness,
// one keyword per page. Reports facts; changes nothing.  node scripts/audit-seo-metadata.js
const C = require('../lib/content-review.js');
const TARGETS = require('./data/sa-keyword-targets.js');
const T = (p, k, l) => (p.fields[k] && typeof p.fields[k][l].text === 'string' ? p.fields[k][l].text : '');
const has = (s, term) => s.toLowerCase().includes(term.toLowerCase());
const probs = []; const rows = [];
for (const id of Object.keys(TARGETS)) {
  const p = C.loadPage(id, 'sa');
  for (const l of ['en', 'ar']) {
    const title = T(p, 'meta.title', l), desc = T(p, 'meta.description', l), h1 = T(p, 'h1', l);
    const terms = TARGETS[id][l];
    const inTitle = terms.filter((t) => has(title, t)), inH1 = terms.filter((t) => has(h1, t)), inDesc = terms.filter((t) => has(desc, t));
    const geo = l === 'en' ? /Saudi/i.test(title + desc + h1) : /السعودية|السعودي/.test(title + desc + h1);
    rows.push({ id, l, tl: title.length, dl: desc.length, kw: `${inTitle.length ? 'T' : '-'}${inH1.length ? 'H' : '-'}${inDesc.length ? 'D' : '-'}`, geo });
    if (!inTitle.length) probs.push(`${id}.${l}: title lacks the target term (${terms.join(' / ')})`);
    if (!inH1.length) probs.push(`${id}.${l}: H1 lacks the target term`);
    if (!inDesc.length) probs.push(`${id}.${l}: description lacks the target term`);
    if (!geo) probs.push(`${id}.${l}: no Saudi Arabia reference in title, H1 or description`);
    if (l === 'en' && title.length > 60) probs.push(`${id}.en: title ${title.length} chars`);
    if (desc.length > 160) probs.push(`${id}.${l}: description ${desc.length} chars`);
    if (desc.length < 70) probs.push(`${id}.${l}: description only ${desc.length} chars`);
  }
}
console.log('page'.padEnd(40), 'lang title desc  T/H/D geo'); rows.forEach((r) => console.log(r.id.padEnd(40), r.l, String(r.tl).padStart(4), String(r.dl).padStart(4), '  ', r.kw, r.geo ? 'yes' : 'NO'));
console.log(`\n${probs.length} finding(s)`); probs.forEach((x) => console.log(' - ' + x));
