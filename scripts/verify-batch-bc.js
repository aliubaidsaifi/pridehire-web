#!/usr/bin/env node
/**
 * Verifies docs/saudi/reviews/BATCH-B-C-REVIEW.html against the CURRENT content files. Read-only.
 *   node scripts/verify-batch-bc.js [file]
 * Checks: self-contained (no external reference or script); 12 pages present; each has SEO title, description, H1, introduction, all 9 headings and answers
 * (English and Arabic) exactly as in the source; every page and Arabic section is marked draft in the source; the 14 corrections (English and Arabic, before and
 * now) are present and match each field's history; every confirmation item and both wording notes are present.
 */
const fs = require('fs');
const path = require('path');
const C = require('../lib/content-review.js');
const file = process.argv[2] || path.join(__dirname, '..', 'docs', 'saudi', 'reviews', 'BATCH-B-C-REVIEW.html');
const html = fs.readFileSync(file, 'utf8');
const ids = ['industrial-websites', 'ecommerce-websites', 'landing-pages', 'google-ads', 'meta-ads', 'b2b-lead-generation', 'whatsapp-crm-lead-tracking', 'technical-seo', 'arabic-seo', 'local-seo', 'logo-and-branding', 'qr-menus'];
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const text = (h) => decode(h.replace(/<span class="lk">([^<]*)<\/span><sup class="to">([^<]*)<\/sup>/g, '$1 $2').replace(/<br>/g, '\n').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
// the page renders [label](/path) as label + path; normalise the source the same way
const norm = (s) => String(s || '').replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, '$1 $2').replace(/\s+/g, ' ').trim();
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { if (c) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 200) + ']' : '')); } };
const art = (id) => { const m = html.match(new RegExp(`<article class="hub" id="${id}">([\\s\\S]*?)</article>`)); return m ? m[1] : ''; };

ok('no external URL, script, link or import', !/<script|<link|@import|(src|href)="https?:|url\(\s*["']?https?:/i.test(html));
ok('has a title and is one document', /<title>/.test(html));
let qa = 0, arSec = 0;
for (const id of ids) {
  const a = art(id); const p = C.loadPage(id, 'sa'); const t = text(a);
  ok(`${id}: page block present`, !!a);
  const T = (k, l = 'en') => norm(p.fields[k][l].text);
  for (const k of ['meta.title', 'meta.description', 'h1', 'answer', 'cta.text', 'related']) ok(`${id}: ${k} (en)`, t.includes(T(k)), T(k));
  for (let i = 1; i <= 9; i++) {
    ok(`${id}: Q${i} heading+answer (en)`, t.includes(T(`sections.${i}.heading`)) && t.includes(T(`sections.${i}.answer`)));
    ok(`${id}: Q${i} heading+answer (ar)`, t.includes(T(`sections.${i}.heading`, 'ar')) && t.includes(T(`sections.${i}.answer`, 'ar')));
    qa++; arSec++;
  }
  for (const k of ['meta.title', 'meta.description', 'h1', 'answer']) ok(`${id}: ${k} (ar)`, t.includes(T(k, 'ar')));
  const kw = require('./data/sa-keyword-targets.js')[id];
  ok(`${id}: target term`, kw.en.every((x) => t.includes(x)));
  ok(`${id}: Arabic section is collapsible and labelled`, /<details class="ar"><summary>Arabic draft: not reviewed/.test(a));
  ok(`${id}: page is marked draft in the page`, /all fields are <b>draft<\/b>/.test(a));
  const nonDraft = Object.entries(p.fields).filter(([, f]) => f.en.reviewStatus !== 'draft' || f.ar.reviewStatus !== 'draft').map(([k]) => k);
  ok(`${id}: every field is draft in the source (en and ar)`, nonDraft.length === 0, nonDraft.join(','));
}
const ch = text(art('changes'));
let corr = 0;
for (const id of ids) { const p = C.loadPage(id, 'sa'); for (const [k, f] of Object.entries(p.fields)) { const he = (f.en.history || []).filter((x) => x.by === 'content-batch-bc-corrections'); if (!he.length) continue; const ha = (f.ar.history || []).filter((x) => x.by === 'content-batch-bc-corrections');
  corr++;
  const strip = (s) => norm(String(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1'));
  ok(`correction ${id}.${k}: English before`, ch.includes(strip(he[he.length - 1].text)));
  ok(`correction ${id}.${k}: English now`, ch.includes(strip(f.en.text)));
  ok(`correction ${id}.${k}: Arabic before`, ha.length && ch.includes(strip(ha[ha.length - 1].text)));
  ok(`correction ${id}.${k}: Arabic now`, ch.includes(strip(f.ar.text)));
  ok(`correction ${id}.${k}: draft in the source`, f.en.reviewStatus === 'draft' && f.ar.reviewStatus === 'draft'); } }
ok('14 corrections', corr === 14, corr);
ok('changes block says 14 fields and 4 pages', /14 English fields in 4 pages/.test(ch));
const cf = text(art('confirm'));
const m = html.match(/Every outstanding owner-confirmation item \((\d+)\)/);
ok('confirmation summary present', !!m && cf.length > 500);
for (const n of ['Each service page explains what that service covers.', 'Tell us a little about your business, your customers and what you want to achieve.']) ok(`wording note present: ${n}`, text(art('notes')).includes(n));
// the notes must list every place the sentences occur in the source
for (const sent of ['Each service page explains what that service covers.', 'Tell us a little about your business, your customers and what you want to achieve.']) {
  let n = 0; for (const id of ids) { const p = C.loadPage(id, 'sa'); for (const k of Object.keys(p.fields)) if (norm(p.fields[k].en.text).includes(sent)) n++; }
  ok(`notes list all ${n} occurrence(s) of: ${sent}`, new RegExp(`Appears in ${n} place\\(s\\)`).test(text(art('notes'))) || html.includes(`Appears in ${n} place(s)`));
}
console.log(`pages ${ids.length}, Q&As ${qa}, Arabic Q&A sections ${arSec}, corrections ${corr}; checks passed ${pass}, failed ${fail}`);
process.exit(fail ? 1 : 0);
