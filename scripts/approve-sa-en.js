#!/usr/bin/env node
/**
 * OWNER tool: read and approve the ENGLISH text of the Saudi pages. Never touches Arabic.
 *
 *   node scripts/approve-sa-en.js list              every Saudi page with its count of draft English fields (also rewrites the HTML export)
 *   node scripts/approve-sa-en.js show <page>       that page's draft English fields as readable text (field name + text), plus its English layout text
 *   node scripts/approve-sa-en.js approve <page>    marks every English field AND the English layout (rich) layer of that page approved,
 *                                                   with a history entry "approved by owner <date>"
 *   node scripts/approve-sa-en.js approve <page> --note "live review"   adds " — live review" to the history entry
 *   node scripts/approve-sa-en.js approve all [--note ".."]   every page that can be approved here (the approval-locked homepage is skipped and reported)
 *   node scripts/approve-sa-en.js html              writes the HTML export only
 *
 * A Saudi page has two English layers: the fields in content/sa/<page>.json, and (for pricing, portfolio, about, the blog/articles and the 20 service pages)
 * the layout text in content/sa/pages/index.js or content/sa/services/*.js, whose status lives in content/sa/_rich-status.json. `approve` sets both.
 * Pages with approvalLocked (the homepage "hub") use their manifest approval script and are refused here. Approving does not publish by itself:
 * the licensing gate (content/sa/_gate.json) and lib/launch.js still decide what is live.
 * Env PH_REVIEW_OUT overrides the HTML output path (used by the tests); PH_CONTENT_ROOT works as for the rest of the content tools.
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const C = require('../lib/content-review');

const MARKET = 'sa';
const OUT = process.env.PH_REVIEW_OUT || 'G:/ubaid/pridehire-review/sa-en-review.html';
const ROOT = path.join(__dirname, '..');
const STATUS_FILE = path.join(process.env.PH_CONTENT_ROOT || path.join(ROOT, 'content'), 'sa', '_rich-status.json');
const RICH_OF = { blog: 'articles', 'ai-visibility': 'articles', 'sfda-menu-labelling': 'articles' }; // pages that share one layout layer
const SKIP_KEYS = new Set(['icon', 'href', 'id', 'key', 'slug', 'cover', 'tone', 'status', 'covers', 'url']);

const richId = (id) => RICH_OF[id] || id;
const readStatus = () => JSON.parse(fs.readFileSync(STATUS_FILE, 'utf8'));
const pages = () => C.listPageIds(MARKET).filter((id) => id !== 'footer' || true);

function richTree(id) {
  const rid = richId(id);
  let out = null;
  try { const P = require('../content/sa/pages/index.js'); if (P[rid] && P[rid].en && typeof P[rid].en === 'object') out = P[rid].en; } catch { /* none */ }
  try { const S = require('../content/sa/services/index.js'); if (!out && S[rid] && S[rid].en) out = S[rid].en; } catch { /* none */ }
  return out;
}
// every readable English string in a layout tree, as [path, text]
function flatten(node, trail, out) {
  if (typeof node === 'string') { if (/[A-Za-z]{3,}/.test(node) && !/^[\w./#:-]+$/.test(node) || /^[A-Z][a-z]+$/.test(node)) out.push([trail.join('.'), node]); return out; }
  if (Array.isArray(node)) { node.forEach((v, i) => flatten(v, [...trail, String(i + 1)], out)); return out; }
  if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) { if (!SKIP_KEYS.has(k)) flatten(v, [...trail, k], out); }
  return out;
}
function draftFields(page) {
  return Object.entries(page.fields).filter(([, f]) => f.en && f.en.text && f.en.reviewStatus !== 'approved').map(([k, f]) => [k, f.en.text]);
}
function richState(id) {
  const rid = richId(id);
  const s = readStatus()[rid];
  if (!s || !s.en) return { has: false };
  return { has: true, rid, approved: s.en.status === 'approved', layer: richTree(id) };
}
function summary() {
  return pages().map((id) => {
    const page = C.loadPage(id, MARKET);
    const rs = richState(id);
    const rich = rs.has && !rs.approved ? flatten(rs.layer, [], []).length : 0;
    return { id, page, drafts: draftFields(page), richDrafts: rich, rich: rs, locked: !!page.approvalLocked };
  });
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function writeHtml() {
  const rows = summary().filter((r) => r.drafts.length || r.richDrafts);
  const total = rows.reduce((n, r) => n + r.drafts.length + r.richDrafts, 0);
  const sec = rows.map((r) => {
    const fields = r.drafts.map(([k, t]) => `<tr><th>${esc(k)}</th><td>${esc(t)}</td></tr>`).join('');
    const layer = r.richDrafts ? flatten(r.rich.layer, [], []).map(([k, t]) => `<tr class="lay"><th>${esc(k)}</th><td>${esc(t)}</td></tr>`).join('') : '';
    return `<section id="${esc(r.id)}"><h2>${esc(r.id)} <small>${r.drafts.length} fields${r.richDrafts ? ` + ${r.richDrafts} layout strings` : ''}${r.locked ? ' · approval-locked (manifest)' : ''}</small></h2><p class="cmd">node scripts/approve-sa-en.js approve ${esc(r.id)}</p><table>${fields}${layer}</table></section>`;
  }).join('\n');
  const toc = rows.map((r) => `<li><a href="#${esc(r.id)}">${esc(r.id)}</a> <span>${r.drafts.length + r.richDrafts}</span></li>`).join('');
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Saudi English review</title><style>
body{font:15px/1.55 system-ui,Segoe UI,sans-serif;margin:0 auto;max-width:980px;padding:24px;color:#1a1a1a}h1{margin:0 0 4px}small{font-weight:400;color:#666;font-size:.6em}
nav ul{columns:3;padding-left:18px}nav li span{color:#888}section{margin:40px 0}table{width:100%;border-collapse:collapse}th{width:210px;text-align:left;vertical-align:top;color:#666;font:12px/1.5 ui-monospace,Consolas,monospace;padding:7px 10px 7px 0}
td{padding:7px 0;border-top:1px solid #eee;white-space:pre-wrap}tr.lay td{color:#333}.cmd{font:12px ui-monospace,Consolas,monospace;background:#f4f4f4;padding:6px 10px;display:inline-block;border-radius:4px}
</style></head><body><h1>Saudi English: draft text to review</h1><p>${rows.length} pages, ${total} strings. Generated ${new Date().toISOString().slice(0, 10)}. Arabic is not shown here.</p><nav><ul>${toc}</ul></nav>${sec}</body></html>`;
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, html);
  return { out: OUT, pages: rows.length, strings: total };
}

const argv = process.argv.slice(2);
const ni = argv.indexOf('--note');
const NOTE = ni > -1 ? argv[ni + 1] : null;
if (ni > -1) argv.splice(ni, 2);
const [cmd, arg] = argv;
function needPage() {
  if (arg === 'all' && cmd === 'approve') return 'all';
  if (!arg || !pages().includes(arg)) { console.error(`unknown page "${arg || ''}". Run: node scripts/approve-sa-en.js list`); process.exit(1); }
  return arg;
}

if (cmd === 'list') {
  const rows = summary();
  const w = Math.max(...rows.map((r) => r.id.length));
  console.log(`${'page'.padEnd(w)}  draft EN fields  layout strings (draft)`);
  for (const r of rows) console.log(`${r.id.padEnd(w)}  ${String(r.drafts.length).padStart(15)}  ${r.rich.has ? (r.rich.approved ? 'approved' : String(r.richDrafts)) : '-'}${r.locked ? '   (approval-locked: manifest)' : ''}`);
  const h = writeHtml();
  console.log(`\n${rows.filter((r) => r.drafts.length || r.richDrafts).length} of ${rows.length} pages have draft English. HTML export: ${h.out}`);
} else if (cmd === 'show') {
  const id = needPage();
  const page = C.loadPage(id, MARKET);
  const d = draftFields(page);
  console.log(`== ${id}: ${d.length} draft English field(s) ==`);
  for (const [k, t] of d) console.log(`\n[${k}]\n${t}`);
  const rs = richState(id);
  if (rs.has) {
    console.log(`\n== ${id}: English layout text (${rs.approved ? 'approved' : 'draft'}) ==`);
    for (const [k, t] of flatten(rs.layer, [], [])) console.log(`\n[${k}]\n${t}`);
  }
  if (!d.length && !(rs.has && !rs.approved)) console.log('\nNothing waiting for approval.');
} else if (cmd === 'approve') {
  const id = needPage();
  if (id === 'all') {
    let bad = 0;
    for (const p of pages()) { const r = spawnSync(process.execPath, [__filename, 'approve', p, ...(NOTE ? ['--note', NOTE] : [])], { encoding: 'utf8', env: process.env }); process.stdout.write(r.stdout.replace(/HTML export refreshed.*\n/, '')); if (r.status) { bad++; process.stdout.write(`  ${p}: ${(r.stderr || '').trim().split('\n')[0]}\n`); } }
    console.log(`\n${bad ? bad + ' page(s) were NOT approved (listed above).' : 'All pages approved.'}`);
    const h = writeHtml(); console.log(`HTML export refreshed: ${h.out}`);
    process.exit(bad ? 3 : 0);
  }
  const page = C.loadPage(id, MARKET);
  if (page.approvalLocked) { console.error(`REFUSED: page "${id}" is approval-locked (${typeof page.approvalLocked === 'string' ? page.approvalLocked : 'use its manifest approval script'}). Nothing was changed.`); process.exit(3); }
  const errs = C.validatePage(page).errors;
  if (errs.length) { console.error(`REFUSED: "${id}" has content errors; fix them first:\n- ${errs.join('\n- ')}\nNothing was changed.`); process.exit(3); }
  const now = new Date().toISOString();
  const day = now.slice(0, 10);
  let n = 0;
  for (const f of Object.values(page.fields)) {
    const e = f.en;
    if (!e || !e.text || e.reviewStatus === 'approved') continue;
    e.history = e.history || [];
    e.history.push({ event: 'approved', at: now, by: 'owner', note: `approved by owner ${day}${NOTE ? ' — ' + NOTE : ''}`, from: e.reviewStatus });
    e.reviewStatus = 'approved'; e.approvedBy = 'owner'; e.approvedAt = now; n++;
  }
  C.savePage(page);
  let layer = 'no layout layer';
  const rid = richId(id);
  const st = readStatus();
  if (st[rid] && st[rid].en) {
    if (st[rid].en.status === 'approved') layer = 'layout layer already approved';
    else {
      st[rid].en.status = 'approved'; st[rid].en.approvedBy = 'owner'; st[rid].en.approvedAt = now;
      st[rid].en.history = (st[rid].en.history || []).concat({ event: 'approved', at: now, by: 'owner', note: `approved by owner ${day}${NOTE ? ' — ' + NOTE : ''}` });
      fs.writeFileSync(STATUS_FILE, JSON.stringify(st, null, 2) + '\n');
      layer = `layout layer "${rid}" approved${rid !== id ? ' (shared with the other article pages)' : ''}`;
    }
  }
  console.log(`${id}: ${n} English field(s) approved by owner ${day}; ${layer}. Arabic untouched.`);
  const rest = writeHtml();
  console.log(`HTML export refreshed: ${rest.out}`);
} else if (cmd === 'html') {
  const h = writeHtml();
  console.log(`${h.pages} pages, ${h.strings} strings -> ${h.out}`);
} else {
  console.error('usage: node scripts/approve-sa-en.js list | show <page> | approve <page> | html');
  process.exit(1);
}
