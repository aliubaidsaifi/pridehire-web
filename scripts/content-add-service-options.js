#!/usr/bin/env node
// Adds the four approved categories as the service options of the Saudi contact and free-audit forms (the forms still listed the old four services).
// New fields only (draft, English + Arabic); nothing existing is edited or approved.  node scripts/content-add-service-options.js [--apply]
const C = require('../lib/content-review.js');
const APPLY = process.argv.includes('--apply');
const OPTS = [
  ['service.c1', 'Website & Software Development', 'تطوير المواقع والبرمجيات'],
  ['service.c2', 'SEO & Digital Growth', 'السيو والنمو الرقمي'],
  ['service.c3', 'Performance Marketing & Lead Generation', 'التسويق بالأداء وتوليد العملاء المحتملين'],
  ['service.c4', 'Creative & Branding Solutions', 'الحلول الإبداعية والهوية البصرية'],
];
for (const id of ['contact', 'free-audit']) {
  const page = C.loadPage(id, 'sa');
  for (const [k, en, ar] of OPTS) {
    if (page.fields[k]) { console.log(`skip ${id}.${k}`); continue; }
    const f = { context: 'Service option in the form drop-down: ' + en, required: true, kind: 'text', en: C.blankEntry(), ar: C.blankEntry() };
    f.en.text = en; f.ar.text = ar; page.fields[k] = f; console.log(`${APPLY ? 'add ' : 'would add'} ${id}.${k}`);
  }
  const v = C.validatePage(page); if (v.errors.length) { v.errors.forEach((e) => console.log('ERROR ' + e)); process.exit(2); }
  if (APPLY) C.savePage(page);
}
