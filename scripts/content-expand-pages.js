#!/usr/bin/env node
/**
 * Adds sections 6-9 (who it is for / what you receive / what we need / how we work together) to the 16 new Saudi pages from scripts/data/sa-new-pages-more.js.
 *   node scripts/content-expand-pages.js            dry run
 *   node scripts/content-expand-pages.js --apply    writes content/sa/<id>.json (only pages that do not yet have sections.6)
 * New fields are `draft` in both languages. Existing fields are not touched. Nothing is approved.
 */
const C = require('../lib/content-review.js');
const MORE = require('./data/sa-new-pages-more.js');
const APPLY = process.argv.includes('--apply');
const wc = (t) => C.stripLinks(t).trim().split(/\s+/).length;
const tpl = C.loadPage('web-development', 'sa').fields;
let bad = 0, done = 0;
for (const id of Object.keys(MORE)) {
  const page = C.loadPage(id, 'sa');
  if (page.fields['sections.6.heading']) { console.log(`skip ${id} (already expanded)`); continue; }
  MORE[id].en.forEach((qa, i) => {
    const n = 6 + i;
    for (const [kind, ei, ai] of [['heading', 0, 0], ['answer', 1, 1]]) {
      const base = tpl[`sections.${kind === 'heading' ? 1 : 1}.${kind}`];
      const f = { context: base.context.replace(/Section \d+/, `Section ${n}`), required: true, kind: base.kind };
      if (base.words) f.words = base.words;
      f.en = C.blankEntry(); f.ar = C.blankEntry();
      f.en.text = qa[ei]; f.ar.text = MORE[id].ar[i][ai];
      if (kind === 'answer') { const w = wc(qa[1]); if (w < 40 || w > 60) { console.log(`LENGTH ${id} sections.${n}.answer EN ${w} words`); bad++; } }
      page.fields[`sections.${n}.${kind}`] = f;
    }
  });
  const v = C.validatePage(page).errors;
  if (v.length) { v.forEach((e) => { console.log(`ERROR ${id}: ${e}`); bad++; }); }
  if (APPLY && !bad) { C.savePage(page); done++; }
}
console.log(APPLY ? `wrote ${done} page(s)` : 'dry run', bad ? `| ${bad} problem(s)` : '| no problems');
process.exit(bad ? 1 : 0);
