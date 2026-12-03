#!/usr/bin/env node
/**
 * Read-only audit of the Saudi service pages (English + Arabic). Reports facts only; it approves nothing and writes nothing.
 *   node scripts/audit-new-pages.js [--all]    (default: the 16 pages created on 2026-11-30; --all: every Saudi content page except utilities)
 * Checks: unique title / H1 / description, lengths, word counts, repeated sentences across pages (boilerplate share), internal link validity and
 * language, inbound links (orphans), language counterpart, question headings, near-duplicate pairs (word 4-gram overlap), Latin text inside Arabic.
 */
const C = require('../lib/content-review.js');
const NEW = require('./data/sa-new-pages.js').map((p) => p.id);
const ALL = process.argv.includes('--all');
const ids = C.listPageIds('sa').filter((id) => id !== 'footer' && !C.loadPage(id, 'sa').utility && (ALL || NEW.includes(id)));
const allIds = C.listPageIds('sa').filter((id) => id !== 'footer');
const pages = Object.fromEntries(allIds.map((id) => [id, C.loadPage(id, 'sa')]));
const txt = (p, k, l) => (p.fields[k] && p.fields[k][l] && typeof p.fields[k][l].text === 'string' ? p.fields[k][l].text : '');
const strip = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const body = (p, l) => Object.keys(p.fields).filter((k) => /^(answer|sections\.\d+\.(heading|answer)|related)$/.test(k)).map((k) => txt(p, k, l)).filter(Boolean);
const words = (s) => strip(s).trim().split(/\s+/).filter(Boolean);
const sentences = (s) => strip(s).split(/(?<=[.!؟?۔])\s+/).map((x) => x.trim().toLowerCase().replace(/\s+/g, ' ')).filter((x) => x.split(' ').length >= 5);
const out = []; const flag = (m) => out.push(m);
const pathsByLang = { en: new Set(), ar: new Set() };
for (const id of allIds) { pathsByLang.en.add(pages[id].paths.en); pathsByLang.ar.add(pages[id].paths.ar); }

const rows = []; const inbound = { en: {}, ar: {} }; const sentCount = { en: {}, ar: {} }; const grams = { en: {}, ar: {} };
for (const id of ids) for (const l of ['en', 'ar']) {
  const p = pages[id]; const parts = body(p, l); const all = parts.join(' ');
  for (const s of sentences(all)) sentCount[l][s] = (sentCount[l][s] || new Set()).add(id);
  const w = words(all); const g = new Set(); for (let i = 0; i + 3 < w.length; i++) g.add(w.slice(i, i + 4).join(' ')); grams[l][id] = g;
  for (const m of all.matchAll(/\]\((\/[^)\s]+)\)/g)) {
    inbound[l][m[1]] = (inbound[l][m[1]] || new Set()).add(id);
    if (!pathsByLang[l].has(m[1])) flag(`${id}.${l}: link to unknown path ${m[1]}`);
    if (!m[1].startsWith(`/sa/${l}`)) flag(`${id}.${l}: link in wrong language ${m[1]}`);
  }
  const qs = Object.keys(p.fields).filter((k) => /^sections\.\d+\.heading$/.test(k)).map((k) => txt(p, k, l));
  const nonQ = qs.filter((q) => !/[?؟]$/.test(q.trim()));
  if (nonQ.length) flag(`${id}.${l}: heading(s) not phrased as a question: ${nonQ.join(' / ')}`);
  if (l === 'ar') { const lat = (strip(all).match(/[A-Za-z]{3,}/g) || []).filter((x) => !/^(SEO|AEO|GEO|QR|CRM|Pride|Hire|Google|Meta|Ads|WhatsApp|SFDA|Facebook|Instagram|PDF|GA4|GTM)$/i.test(x)); if (lat.length) flag(`${id}.ar: unexpected Latin words: ${[...new Set(lat)].join(', ')}`); }
  rows.push({ id, l, title: txt(p, 'meta.title', l), h1: txt(p, 'h1', l), desc: txt(p, 'meta.description', l), words: w.length, nq: qs.length, links: [...all.matchAll(/\]\(\/[^)\s]+\)/g)].length });
}
for (const l of ['en', 'ar']) {
  for (const k of ['title', 'h1', 'desc']) {
    const seen = {};
    for (const id of allIds) { const v = k === 'title' ? txt(pages[id], 'meta.title', l) : k === 'h1' ? txt(pages[id], 'h1', l) : txt(pages[id], 'meta.description', l); if (!v) continue; (seen[v] = seen[v] || []).push(id); }
    for (const [v, list] of Object.entries(seen)) if (list.length > 1) flag(`${l} duplicate ${k} on: ${list.join(', ')}`);
  }
}
for (const r of rows) {
  if (r.l === 'en' && r.title.length > 60) flag(`${r.id}.en: title ${r.title.length} chars (aim <= 60)`);
  if (r.desc.length > 160) flag(`${r.id}.${r.l}: description ${r.desc.length} chars (aim <= 160)`);
  if (r.links < 3) flag(`${r.id}.${r.l}: only ${r.links} internal link(s)`);
}
for (const id of ids) { // inbound links and counterpart
  for (const l of ['en', 'ar']) { const n = inbound[l][pages[id].paths[l]] ? inbound[l][pages[id].paths[l]].size : 0; if (n < 1) flag(`${id}.${l}: no inbound link from the audited pages (check nav/hub)`); }
  if (!pages[id].paths.en || !pages[id].paths.ar) flag(`${id}: missing language counterpart path`);
}
// boilerplate share: sentences that appear on 3 or more audited pages
const bp = {};
for (const l of ['en', 'ar']) {
  const tot = {}; const rep = {};
  for (const [s, set] of Object.entries(sentCount[l])) for (const id of set) { tot[id] = (tot[id] || 0) + 1; if (set.size >= 3) rep[id] = (rep[id] || 0) + 1; }
  for (const id of ids) bp[`${id}.${l}`] = tot[id] ? Math.round(((rep[id] || 0) / tot[id]) * 100) : 0;
}
const near = [];
for (const l of ['en', 'ar']) for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
  const a = grams[l][ids[i]], b = grams[l][ids[j]]; let inter = 0; for (const x of a) if (b.has(x)) inter++;
  const jac = inter / (a.size + b.size - inter || 1); if (jac > 0.08) near.push(`${l} ${ids[i]} ~ ${ids[j]}: ${(jac * 100).toFixed(1)}% shared 4-grams`);
}
console.log('page'.padEnd(40), 'lang words Qs links boilerplate%');
for (const r of rows) console.log(r.id.padEnd(40), r.l, String(r.words).padStart(5), String(r.nq).padStart(3), String(r.links).padStart(4), String(bp[`${r.id}.${r.l}`]).padStart(5) + '%');
const enW = rows.filter((r) => r.l === 'en').map((r) => r.words), arW = rows.filter((r) => r.l === 'ar').map((r) => r.words);
const avg = (a) => Math.round(a.reduce((x, y) => x + y, 0) / (a.length || 1));
console.log(`\nEN words/page: min ${Math.min(...enW)} avg ${avg(enW)} max ${Math.max(...enW)} | AR words/page: min ${Math.min(...arW)} avg ${avg(arW)} max ${Math.max(...arW)}`);
console.log(`\nNEAR-DUPLICATE PAIRS (>8% shared 4-grams): ${near.length}`); near.slice(0, 15).forEach((x) => console.log('  ' + x));
console.log(`\nFINDINGS: ${out.length}`); out.forEach((x) => console.log('  - ' + x));
