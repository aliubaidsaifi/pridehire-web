#!/usr/bin/env node
/**
 * Builds the owner's review pack (one HTML file) from the CURRENT content files, so what is shown is exactly what is in the repository. Read-only.
 *   node scripts/build-review-pack.js <out.html>
 * Batches: A four hubs, B seven services, C five services, D homepage in seven sections, E re-drafted existing fields (old -> new).
 * Each page/section shows its English text in full, the Arabic draft in a collapsed block (labelled unreviewed), the section hash and the exact approval
 * command. Nothing here approves anything.
 */
const fs = require('fs');
const C = require('../lib/content-review.js');
const AS = require('../lib/approval-sections.js');
const out = process.argv[2];
if (!out) { console.error('usage: build-review-pack.js <out.html>'); process.exit(2); }
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span class="lk">$1</span> <small>($2)</small>').replace(/\n/g, '<br>');
const P = (id) => C.loadPage(id, 'sa');
const T = (p, k, l = 'en') => (p.fields[k] && typeof p.fields[k][l].text === 'string' ? p.fields[k][l].text : '');
const HUBS = ['website-software-development', 'seo-digital-growth', 'performance-marketing-lead-generation', 'creative-branding'];
const B = ['industrial-websites', 'ecommerce-websites', 'landing-pages', 'google-ads', 'meta-ads', 'b2b-lead-generation', 'whatsapp-crm-lead-tracking'];
const Cc = ['technical-seo', 'arabic-seo', 'local-seo', 'logo-and-branding', 'qr-menus'];
const EXIST = ['about', 'ai-visibility', 'blog', 'business-automation', 'graphic-design', 'restaurant-digital-menu', 'web-development', 'contact'];

const cmd = (id, section, hash) => `node scripts/content-approve-manifest.js --page ${id} --section ${section} --confirm ${hash} --by "&lt;your approval, in your words&gt;" --apply`;
function pageBlock(id) {
  const p = P(id); const sec = AS.sectionsOf(p); const keys = sec.all || [];
  const hash = AS.hashOf(p, keys);
  let h = `<details class="pg"><summary><b>${esc(T(p, 'nav.label') || id)}</b> <span class="u">/sa/en/${esc(id)}</span> <span class="tag">${keys.length} fields, draft</span></summary>`;
  const flags = (p.notes || '').split('TO CONFIRM BEFORE APPROVAL:')[1];
  if (flags) h += `<p class="flag"><b>To confirm before approval:</b> ${esc(flags.trim())}</p>`;
  h += `<table class="kv"><tr><th>Title</th><td>${esc(T(p, 'meta.title'))}</td></tr><tr><th>Description</th><td>${esc(T(p, 'meta.description'))}</td></tr><tr><th>H1</th><td><b>${esc(T(p, 'h1'))}</b></td></tr><tr><th>Answer</th><td>${md(T(p, 'answer'))}</td></tr></table>`;
  for (let i = 1; i <= 12; i++) { const q = T(p, `sections.${i}.heading`); if (!q) continue; h += `<div class="qa"><h4>${esc(q)}</h4><p>${md(T(p, `sections.${i}.answer`))}</p></div>`; }
  if (T(p, 'related')) h += `<p class="rel"><b>Related line:</b> ${md(T(p, 'related'))}</p>`;
  h += `<p class="rel"><b>Button:</b> ${esc(T(p, 'cta.text'))}</p>`;
  h += `<details class="ar"><summary>Arabic draft (unreviewed, awaiting native review)</summary><div dir="rtl" lang="ar"><p><b>${esc(T(p, 'h1', 'ar'))}</b></p><p>${md(T(p, 'answer', 'ar'))}</p>`;
  for (let i = 1; i <= 12; i++) { const q = T(p, `sections.${i}.heading`, 'ar'); if (!q) continue; h += `<h5>${esc(q)}</h5><p>${md(T(p, `sections.${i}.answer`, 'ar'))}</p>`; }
  h += `</div></details>`;
  h += `<p class="hash">Section hash <code>${hash}</code><br><code class="cmd">${cmd(id, 'all', hash)}</code></p></details>`;
  return h;
}
const batchPages = (ids) => ids.map(pageBlock).join('');

function batchD() {
  const p = P('hub'); let h = '';
  const nice = { 'hero.chips': 'list', 'hero.tiles': 'list' };
  for (const [name, keys] of Object.entries(AS.HUB_SECTIONS)) {
    const live = AS.liveKeys(p, keys); const hash = AS.hashOf(p, keys);
    h += `<details class="pg"><summary><b>Homepage: ${esc(name)}</b> <span class="tag">${live.length} fields, draft</span></summary><table class="kv">`;
    for (const k of live) h += `<tr><th>${esc(k)}</th><td>${md(T(p, k))}</td></tr>`;
    h += `</table><details class="ar"><summary>Arabic draft (unreviewed)</summary><table class="kv" dir="rtl" lang="ar">`;
    for (const k of live) h += `<tr><th>${esc(k)}</th><td>${md(T(p, k, 'ar'))}</td></tr>`;
    h += `</table></details><p class="hash">Section hash <code>${hash}</code><br><code class="cmd">${cmd('hub', name, hash)}</code></p></details>`;
  }
  return h;
}
function batchE() {
  let h = '';
  for (const id of EXIST) {
    const p = P(id); const sec = AS.sectionsOf(p); const keys = sec.draft; if (!keys.length) continue;
    const hash = AS.hashOf(p, keys);
    h += `<details class="pg"><summary><b>${esc(id)}</b> <span class="u">/sa/en/${esc(id)}</span> <span class="tag">${keys.length} re-drafted fields</span></summary><table class="kv chg"><tr><th>Field</th><th>Before (approved earlier)</th><th>Now (draft)</th></tr>`;
    for (const k of keys) {
      const hist = p.fields[k].en.history || []; const prev = hist.length ? hist[hist.length - 1].text : null;
      h += `<tr><th>${esc(k)}</th><td class="old">${prev == null ? '<i>new field</i>' : md(prev)}</td><td class="new">${md(T(p, k))}</td></tr>`;
    }
    h += `</table><p class="hash">Section hash <code>${hash}</code><br><code class="cmd">${cmd(id, 'draft', hash)}</code></p></details>`;
  }
  return h;
}
const count = (ids) => ids.reduce((n, id) => n + AS.sectionsOf(P(id)).all.length, 0);
const html = `<title>Saudi Review Batches</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
:root{--bg:#f7f6f4;--fg:#17171b;--mute:#5e5e68;--line:#e4e2de;--card:#fff;--acc:#b83a30;--warn:#8a5a00;--warnb:#fbf0d8;--old:#f9e4e4;--new:#e5f3ec;--code:#eceeee}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#121215;--fg:#ececef;--mute:#a0a0aa;--line:#2a2a30;--card:#1a1a1f;--acc:#ec7f73;--warn:#f0c46f;--warnb:#2b2210;--old:#2d1717;--new:#14261d;--code:#242a2e;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#121215;--fg:#ececef;--mute:#a0a0aa;--line:#2a2a30;--card:#1a1a1f;--acc:#ec7f73;--warn:#f0c46f;--warnb:#2b2210;--old:#2d1717;--new:#14261d;--code:#242a2e;color-scheme:dark}
body{background:var(--bg);color:var(--fg);font:15px/1.6 Inter,system-ui,sans-serif;padding-block:28px 70px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.w{max-width:1040px;margin:0 auto}h1{font-size:26px;margin:0 0 6px}h2{font-size:20px;margin:0}p{margin:8px 0}.mute{color:var(--mute)}
nav{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0;position:sticky;top:0;background:var(--bg);padding:8px 0;z-index:3}
nav button{font:inherit;font-weight:600;border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:99px;padding:8px 16px;cursor:pointer}
nav button[aria-pressed="true"]{background:var(--acc);color:#fff;border-color:var(--acc)}
.batch{display:none}.batch.on{display:block}
details.pg{background:var(--card);border:1px solid var(--line);border-radius:8px;margin:10px 0;padding:0 16px}
details.pg>summary{cursor:pointer;padding:14px 0;list-style:none}
.u{font:12px ui-monospace,Consolas,monospace;color:var(--mute);margin-inline-start:8px}.tag{font-size:12px;background:var(--code);border-radius:99px;padding:2px 9px;margin-inline-start:8px}
table.kv{width:100%;border-collapse:collapse;font-size:14px;margin:6px 0}table.kv th,table.kv td{text-align:start;vertical-align:top;padding:7px 8px;border-top:1px solid var(--line)}table.kv th{width:150px;color:var(--mute);font-weight:600}
table.chg th:first-child{width:130px}td.old{background:var(--old)}td.new{background:var(--new)}
.qa h4{margin:14px 0 2px;font-size:15px}.qa p{margin:2px 0 8px;color:var(--mute)}h5{margin:10px 0 2px}
.lk{text-decoration:underline}small{color:var(--mute)}
.flag{background:var(--warnb);color:var(--warn);padding:10px 12px;border-radius:6px}
.rel{color:var(--mute)}details.ar{margin:10px 0;border-top:1px dashed var(--line);padding-top:8px}details.ar summary{cursor:pointer;color:var(--mute)}
.hash{font-size:12px;color:var(--mute);margin:12px 0 14px}code{font:12px ui-monospace,Consolas,monospace;background:var(--code);padding:1px 5px;border-radius:4px;overflow-wrap:anywhere}.cmd{display:inline-block;margin-top:4px}
</style>
<div class="w"><h1>Saudi content: review batches</h1>
<p class="mute">Generated from the current content files on ${new Date().toISOString().slice(0, 10)}. Everything is draft. English is the text to review. Arabic is an unreviewed draft in a collapsed block and cannot be approved until a native reviewer has reviewed it. Approving is done only with the command shown under each item (it refuses without the hash and your words).</p>
<nav id="tabs"><button data-b="A" aria-pressed="true">A Hubs (4)</button><button data-b="B" aria-pressed="false">B Services (7)</button><button data-b="C" aria-pressed="false">C Services (5)</button><button data-b="D" aria-pressed="false">D Homepage (7 sections)</button><button data-b="E" aria-pressed="false">E Re-drafted fields</button></nav>
<section class="batch on" id="A"><h2>Batch A: four category hubs <span class="mute">(${count(HUBS)} English fields)</span></h2>${batchPages(HUBS)}</section>
<section class="batch" id="B"><h2>Batch B: seven service pages <span class="mute">(${count(B)} English fields)</span></h2>${batchPages(B)}</section>
<section class="batch" id="C"><h2>Batch C: five service pages <span class="mute">(${count(Cc)} English fields)</span></h2>${batchPages(Cc)}</section>
<section class="batch" id="D"><h2>Batch D: homepage in seven sections</h2>${batchD()}</section>
<section class="batch" id="E"><h2>Batch E: existing fields re-drafted (in-person wording removed, Khobar/Dammam/Dhahran changed to Saudi Arabia, About aligned to the four categories)</h2>${batchE()}</section>
</div>
<script>
document.querySelectorAll('#tabs button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('#tabs button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});document.querySelectorAll('.batch').forEach(function(s){s.classList.toggle('on',s.id===b.dataset.b)});window.scrollTo(0,0)})});
</script>
`;
fs.writeFileSync(out, html);
console.log('wrote ' + out + ' (' + Math.round(html.length / 1024) + ' KB)');
