#!/usr/bin/env node
/**
 * Homepage (hub) record v3: writes scripts/data/sa-hub-v3.js into content/sa/hub.json.
 *   node scripts/content-homepage-v3.js            dry run (default): lists every change, writes nothing
 *   node scripts/content-homepage-v3.js --apply    writes content/sa/hub.json
 * Rules kept: every changed or new field is `draft` (nothing approved); the two approved Phase 1 fields (footer.label, nav.services) are not touched;
 * previous text and review state go to `history` (same convention as the earlier homepage scripts); `arStale` and `approvalLocked` are NOT changed.
 * Retired fields keep their previous text in history and become empty and optional (no evidence is deleted).
 */
const crypto = require('crypto');
const C = require('../lib/content-review.js');
const DATA = require('./data/sa-hub-v3.js');
const APPLY = process.argv.includes('--apply');
const RETIRE = DATA.RETIRE;
const page = C.loadPage('hub', 'sa');
const sha = (s) => crypto.createHash('sha256').update(String(s), 'utf8').digest('hex');
const CONTEXTS = {
  'hero.label': 'Small label above the headline', 'hero.tiles': 'Captions on the three hero images, one per line', 'what.label': 'Label above the What we do heading',
  'what.title': 'What we do: heading', 'what.body': 'What we do: paragraph', 'what.problems': 'Four short situations, one per line (each links to the matching category)',
  'usecases.label': 'Use cases: label', 'usecases.title': 'Use cases: heading', 'usecases.intro': 'Use cases: intro line', 'usecases.items': 'Use cases, one per line: "Title | text | tag; tag; tag"',
  'why.label': 'Why Pride Hire: label', 'why.title': 'Why Pride Hire: heading', 'why.lead': 'Why Pride Hire: one line under the heading', 'why.items': 'Four reasons, one per line: "Heading | text"',
  'faq.label': 'FAQ: label', 'faq.side': 'FAQ: line beside the questions', 'closing.sub': 'Closing block: line under the heading',
  'cat.1.links': 'Links under category 1', 'cat.2.links': 'Links under category 2', 'cat.3.links': 'Links under category 3',
};
let changed = 0, added = 0, retired = 0;
const touch = (e, newText, by) => {
  e.history = e.history || [];
  if (e.text !== null && e.text !== undefined) {
    e.history.push({ text: e.text, replacedAt: new Date().toISOString(), by, previous: { reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt } });
  }
  e.text = newText; e.reviewStatus = 'draft'; e.reviewedBy = null; e.reviewedAt = null; e.approvedBy = null; e.approvedAt = null;
};
for (const key of Object.keys(DATA)) {
  if (key === 'RETIRE') continue;
  const [en, ar] = DATA[key];
  let f = page.fields[key];
  if (!f) {
    f = page.fields[key] = { context: CONTEXTS[key] || key, required: true, kind: 'text', en: C.blankEntry(), ar: C.blankEntry() };
    added++;
  }
  if (/^(footer|nav)\./.test(key)) continue;
  for (const [lang, txt] of [['en', en], ['ar', ar]]) {
    if (txt === null || txt === undefined) continue;
    if (f[lang].text === txt) continue;
    if (APPLY) touch(f[lang], txt, 'content-homepage-v3');
    changed++;
  }
}
for (const key of RETIRE) {
  const f = page.fields[key];
  if (!f) continue;
  for (const lang of ['en', 'ar']) {
    if (f[lang].text !== null && f[lang].text !== undefined && f[lang].text !== '') { if (APPLY) touch(f[lang], null, 'content-homepage-v3 (retired)'); retired++; }
  }
  if (APPLY) f.required = false;
}
const v = C.validatePage(page);
const enHash = sha(Object.keys(page.fields).sort().map((k) => `${k}\t${sha(page.fields[k].en.text || '')}`).join('\n') + '\n');
console.log(`${APPLY ? 'APPLIED' : 'DRY RUN'}: ${changed} text change(s), ${added} new field(s), ${retired} retired text(s).`);
console.log(`validation: ${v.errors.length} error(s), ${v.warnings.length} warning(s)`);
v.errors.slice(0, 20).forEach((x) => console.log('  ERROR ' + x));
v.warnings.slice(0, 12).forEach((x) => console.log('  warn  ' + x));
console.log(`English record hash (all fields, sorted): ${enHash}`);
if (v.errors.length) { console.log('Refusing to write while there are validation errors.'); process.exit(2); }
if (APPLY) { C.savePage(page); console.log('Wrote content/sa/hub.json (arStale and approvalLocked unchanged).'); }
else console.log('Nothing written. Re-run with --apply.');
