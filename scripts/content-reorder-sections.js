#!/usr/bin/env node
// Moves "How do I start?" (section 5) to the end of each of the 16 new pages, so the order reads: what it is, ... who it is for, what you receive, what we need,
// how we work together, how to start. Drafts only (these pages were created on 2026-11-30 and have no approvals). node scripts/content-reorder-sections.js [--apply]
const C = require('../lib/content-review.js');
const IDS = require('./data/sa-new-pages.js').map((p) => p.id);
const APPLY = process.argv.includes('--apply');
let n = 0;
for (const id of IDS) {
  const page = C.loadPage(id, 'sa'); const F = page.fields;
  if (!F['sections.9.heading'] || !/^How do I (get )?start(ed)?\?$/.test(F['sections.5.heading'].en.text)) { console.log(`skip ${id}`); continue; }
  if (Object.values(F).some((f) => f.en.reviewStatus !== 'draft' || f.ar.reviewStatus !== 'draft')) { console.log(`REFUSE ${id}: has non-draft fields`); process.exit(2); }
  const take = (k) => { const v = F[k]; return { en: v.en.text, ar: v.ar.text }; };
  const old = {}; for (let i = 5; i <= 9; i++) { old[i] = { h: take(`sections.${i}.heading`), a: take(`sections.${i}.answer`) }; }
  const order = [6, 7, 8, 9, 5]; // new positions 5..9 take these old sections
  order.forEach((o, idx) => { const pos = 5 + idx; for (const l of ['en', 'ar']) { F[`sections.${pos}.heading`][l].text = old[o].h[l]; F[`sections.${pos}.answer`][l].text = old[o].a[l]; } });
  if (APPLY) C.savePage(page); n++;
}
console.log(`${APPLY ? 'reordered' : 'would reorder'} ${n} page(s)`);
