#!/usr/bin/env node
// Batch A corrections, part 2: two meta descriptions still promised "honest reporting" / "clear reporting" (reporting commitments the owner has not confirmed).
// Same rules as content-batch-a-corrections.js: exact old text, history kept, draft, nothing approved.   node scripts/content-batch-a-corrections-2.js [--apply]
const C = require('../lib/content-review.js');
const APPLY = process.argv.includes('--apply');
const E = [
  ['seo-digital-growth', 'meta.description',
    'Technical SEO, Arabic and English SEO, local SEO and AI search visibility for businesses in Saudi Arabia, with honest reporting.',
    'Technical SEO, Arabic and English SEO, local SEO and AI search visibility for businesses in Saudi Arabia, with no promised rankings.',
    'سيو تقني وسيو عربي وإنجليزي وسيو محلي وظهور في البحث بالذكاء الاصطناعي للشركات في السعودية، مع تقارير صادقة.',
    'سيو تقني وسيو عربي وإنجليزي وسيو محلي وظهور في البحث بالذكاء الاصطناعي للشركات في السعودية، دون وعود بترتيب معين.'],
  ['performance-marketing-lead-generation', 'meta.description',
    'Google Ads, Meta Ads, B2B lead generation and lead tracking for businesses in Saudi Arabia, with clear reporting and no inflated promises.',
    'Google Ads, Meta Ads, B2B lead generation and lead tracking for businesses in Saudi Arabia, with no inflated promises.',
    'إعلانات جوجل وإعلانات ميتا وتوليد العملاء المحتملين للشركات وتتبع الاستفسارات في السعودية، مع تقارير واضحة ودون وعود مبالغ فيها.',
    'إعلانات جوجل وإعلانات ميتا وتوليد العملاء المحتملين للشركات وتتبع الاستفسارات في السعودية، دون وعود مبالغ فيها.'],
];
const pages = {}; let bad = 0;
for (const [id, key, enOld, enNew, arOld, arNew] of E) {
  const page = (pages[id] = pages[id] || C.loadPage(id, 'sa')); const f = page.fields[key];
  if (f.en.text !== enOld || f.ar.text !== arOld) { console.log(`REFUSE ${id}.${key}: text differs from the expected old text`); bad++; continue; }
  console.log(`${APPLY ? 'EDIT ' : 'WOULD'} ${id}.${key}`);
  if (!APPLY) continue;
  for (const [lang, txt] of [['en', enNew], ['ar', arNew]]) { const e = f[lang]; e.history = e.history || []; e.history.push({ text: e.text, replacedAt: new Date().toISOString(), by: 'content-batch-a-corrections', previous: { reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt } }); e.text = txt; }
}
if (bad) process.exit(2);
for (const id of Object.keys(pages)) { const v = C.validatePage(pages[id]); if (v.errors.length) { v.errors.forEach((x) => console.log('ERROR ' + x)); process.exit(2); } }
if (APPLY) { for (const id of Object.keys(pages)) C.savePage(pages[id]); console.log('saved'); }
