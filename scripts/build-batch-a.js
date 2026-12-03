#!/usr/bin/env node
/**
 * Builds the owner's CLEAN review version of Batch A (the four service hubs) from the content files. Read-only: it never writes content and shows no hashes.
 *   node scripts/build-batch-a.js <out.html>
 * Per hub, in this order: 1 SEO title and meta description; 2 H1 and introduction; 3 all nine question sections; 4 related services; 5 CTA and button wording;
 * 6 target keyword and search intent; 7 claims and capabilities that still need the owner's confirmation. A final block lists wording defects found in the text
 * (repeated sentences) with a proposed replacement; nothing is applied. Arabic stays a collapsed, unreviewed draft.
 * Every confirmation item quotes the sentence from the content; the build fails if a quoted sentence is no longer in the content, so the list cannot go stale.
 */
const fs = require('fs');
const C = require('../lib/content-review.js');
const out = process.argv[2];
if (!out) { console.error('usage: build-batch-a.js <out.html>'); process.exit(2); }
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (s) => String(s || '').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
const md = (s) => esc(s).replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, (m, t, u) => `<span class="lk">${t}</span><sup class="to">${esc(u)}</sup>`).replace(/\n/g, '<br>');
const T = (p, k, l = 'en') => (p.fields[k] && typeof p.fields[k][l].text === 'string' ? p.fields[k][l].text : '');
const wc = (s) => plain(s).trim().split(/\s+/).length;

const ORDER = ['website-software-development', 'seo-digital-growth', 'performance-marketing-lead-generation', 'creative-branding'];
const CHILDREN = {
  'website-software-development': ['web-development', 'industrial-websites', 'ecommerce-websites', 'landing-pages', 'business-automation'],
  'seo-digital-growth': ['technical-seo', 'arabic-seo', 'local-seo', 'ai-visibility'],
  'performance-marketing-lead-generation': ['google-ads', 'meta-ads', 'b2b-lead-generation', 'whatsapp-crm-lead-tracking'],
  'creative-branding': ['graphic-design', 'logo-and-branding', 'restaurant-digital-menu', 'qr-menus'],
};
// Target keyword and intent (from docs/saudi/KEYWORD-MAP.md). Volumes are NOT measured (no Keyword Planner or paid tool connected).
const INTENT = {
  'website-software-development': { primary: 'website development company Saudi Arabia', ar: 'شركة تصميم مواقع الكترونية في السعودية',
    intent: 'Commercial investigation: a business owner comparing agencies for a website, store or landing page.', competition: 'High. Results are dominated by directories (Clutch, DesignRush, The Manifest) and established agencies.',
    role: 'Category hub. It links to the five services, which carry the narrower terms (industrial websites, online store, landing page). It is not expected to win the head term alone.' },
  'seo-digital-growth': { primary: 'SEO company / agency Saudi Arabia', ar: 'شركة تحسين محركات البحث السعودية',
    intent: 'Commercial investigation: a business looking for help to be found on Google and in AI answers.', competition: 'High. Directory listings (Clutch, Semrush Agency Partners, GoodFirms) and Arabic-first agencies already rank.',
    role: 'Category hub. English SEO is covered here because a separate page would duplicate it. Technical, Arabic and local SEO and AI visibility have their own pages.' },
  'performance-marketing-lead-generation': { primary: 'lead generation / performance marketing Saudi Arabia', ar: 'توليد العملاء المحتملين للشركات',
    intent: 'Commercial investigation: a business that wants more enquiries and a way to see where they come from.', competition: 'Medium to high. Directories and freelancer offers; few agency pages explain tracking.',
    role: 'Category hub. Transactional terms (Google Ads agency, Meta Ads agency) belong to the service pages it links to.' },
  'creative-branding': { primary: 'graphic design / brand identity Saudi Arabia', ar: 'تصميم شعار وهوية بصرية',
    intent: 'Commercial investigation and transactional: a business that needs a logo, an identity, a menu or a QR menu.', competition: 'Medium to high, and price-led (freelancer marketplaces).',
    role: 'Category hub. Digital menu boards, 3D menu design and digital brochures are covered here as digital-only deliverables; menu design and QR menus have their own pages.' },
};
// Claims and capabilities in the hub wording that the owner has NOT yet confirmed. `quote` must appear in the content (the build checks).
const CLAIMS = {
  'website-software-development': [
    ['five services: [corporate websites]', 'Industrial websites, online stores and landing pages are on your approved list, but the capability details (platforms, payment and shipping integration, quote forms) are not confirmed. The service pages avoid naming any.'],
    ['Our [SEO services](/sa/en/seo-digital-growth) cover the rest.', 'Depends on the SEO hub being approved: an approved page may not link to a draft one.'],
    ['agree it with you in the scope', 'Which languages a project includes is agreed per project. Confirm this is how you work.'],
  ],
  'seo-digital-growth': [
    ['AI search visibility', 'Links to the AI visibility page (English approved). No measured AI visibility exists; the copy makes no such claim.'],
    ['agree with you in writing what work we would do', 'A written scope for SEO work. Confirm you agree the work in writing for SEO as well as for other services.'],
    ['Each service page explains what that service covers', 'The detail of each SEO service (what a technical review, Arabic SEO or local SEO contains) is on the service pages and is reviewed in Batch C.'],
  ],
  'performance-marketing-lead-generation': [
    ['and the WhatsApp, CRM and tracking set-up', 'WhatsApp is described as an enquiry button only (not the WhatsApp Business API); which CRM tools you set up is not stated; Saudi personal-data (PDPL) wording needs your review.'],
    ['B2B lead generation targets other businesses', 'What B2B lead generation consists of is not described in this hub. The B2B page is reviewed in Batch B and says no bought lists or cold messages.'],
    ['Where tracking is part of the agreed scope', 'Tracking is offered but not promised in every engagement. Confirm.'],
    ['We also need access to your website, and to your ad accounts', 'The access model (the client owns the ad accounts and gives us access) is not confirmed.'],
  ],
  'creative-branding': [
    ['digital designs: menu boards for screens and brochures as digital files', 'Digital menu boards and digital brochures are on your approved list. Confirm they are digital design files only, and which file formats are delivered.'],
    ['We do not supply screens, installation or delivery', 'Confirms digital-only scope. This is the wording you asked to verify.'],
    ['3D menu design', 'Named in the introduction only. The 3D menu deliverable (still images or an interactive viewer) is not described and not promised here.'],
    ['QR menus', 'QR menu hosting, who updates the menu, and the languages offered are not confirmed (reviewed on the QR menus page, Batch C).'],
  ],
};
const CROSS = [
  ['"Request a Custom Quote" (header, hero, closing band)', 'It links to the Saudi contact page. The copy promises nothing about response time or what a quote contains.'],
  ['"Get your free website audit"', 'The audit is described as free. What the audit covers and when it is delivered is not stated anywhere; the audit page copy is approved separately.'],
  ['"Message us on WhatsApp"', 'The link opens WhatsApp on the Saudi number. You confirmed WhatsApp is active; the enquiry route has not had an end-to-end test from you.'],
  ['"We agree the scope with you in writing before work starts"', 'Used on every page. It is taken from your approved Saudi copy; confirm it describes how you actually work.'],
];

// ---- wording defects: a sentence that repeats the same idea as an earlier one in the same answer
const sentences = (t) => plain(t).split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean);
const grams = (s, n) => { const w = s.toLowerCase().replace(/[.,]/g, '').split(/\s+/); const g = new Set(); for (let i = 0; i + n <= w.length; i++) g.add(w.slice(i, i + n).join(' ')); return g; };
function defects(t) {
  const ss = sentences(t); const bad = [];
  for (let j = 1; j < ss.length; j++) for (let i = 0; i < j; i++) {
    const a = grams(ss[i], 5), b = grams(ss[j], 5); let shared = 0; for (const x of b) if (a.has(x)) shared++;
    const pre = ss[i].toLowerCase().split(/\s+/).slice(0, 4).join(' ') === ss[j].toLowerCase().split(/\s+/).slice(0, 4).join(' ');
    if (shared >= 2 || pre) { bad.push(j); break; }
  }
  return [...new Set(bad)].map((j) => ({ drop: ss[j], proposed: ss.filter((_, k) => k !== j).join(' ') }));
}

// Proposed replacements (NOT applied) where simply dropping the repeated sentence would leave an answer under the site's 40-word rule.
const FIX = {
  'performance-marketing-lead-generation|1': 'We offer [Google Ads](/sa/en/google-ads), [Meta Ads](/sa/en/meta-ads), [B2B lead generation](/sa/en/b2b-lead-generation), and [WhatsApp, CRM and lead tracking](/sa/en/whatsapp-crm-lead-tracking). Each service has its own page explaining what is included, how we report and what we need from you. You can start with the one closest to your goal and add the others later, when it makes sense for your business.',
  'creative-branding|1': 'We offer [graphic design](/sa/en/graphic-design), [logo design and corporate branding](/sa/en/logo-and-branding), [restaurant menu design](/sa/en/restaurant-menu-design) and [QR menus](/sa/en/qr-menus). Each has its own page that explains what is included and what we need from you. You can choose one service or combine several, for example a logo with a menu and a QR code.',
  'creative-branding|9': 'Send us a short description of your business and what you need through the [contact page](/sa/en/contact), or request a [free website audit](/sa/en/free-audit). We reply with the next step and agree the scope with you in writing before any work begins. Tell us which languages you need and whether you already have a logo.',
};
const errors = []; const allDefects = [];
function hub(id, n) {
  const p = C.loadPage(id, 'sa'); const I = INTENT[id];
  const title = T(p, 'meta.title'), desc = T(p, 'meta.description');
  const body = Object.keys(p.fields).map((k) => T(p, k)).join('\n') + Object.values(p.fields).map((f) => f.en.text || '').join('\n');
  let h = `<article class="hub" id="${esc(id)}"><header><span class="n">Hub ${n} of 4</span><h2>${esc(T(p, 'nav.label'))}</h2><p class="url">Page: <b>${esc(p.paths.en)}</b></p></header>`;
  h += `<h3><span>1</span> SEO title and meta description</h3><table class="kv"><tr><th>SEO title</th><td>${esc(title)} <span class="cnt">${title.length} characters</span></td></tr><tr><th>Meta description</th><td>${esc(desc)} <span class="cnt">${desc.length} characters</span></td></tr></table>`;
  h += `<h3><span>2</span> H1 and introduction</h3><p class="h1">${esc(T(p, 'h1'))}</p><p class="intro">${md(T(p, 'answer'))}</p>`;
  h += `<h3><span>3</span> The nine question sections and their answers</h3>`;
  for (let i = 1; i <= 9; i++) { const q = T(p, `sections.${i}.heading`), a = T(p, `sections.${i}.answer`); h += `<div class="qa"><span class="qn">${String(i).padStart(2, '0')}</span><div><h4>${esc(q)}</h4><p>${md(a)}</p></div></div>`; for (const d of defects(a)) { const fx = FIX[`${id}|${i}`]; if (fx) d.proposed = fx; allDefects.push({ hub: T(p, 'nav.label'), q: i, heading: q, ...d, words: wc(a), newWords: wc(d.proposed) }); } }
  h += `<h3><span>4</span> Related services</h3><p class="mute">The pages this hub links to. Their own wording is reviewed in Batches B and C.</p><table class="kv">`;
  for (const cid of CHILDREN[id]) { const c = C.loadPage(cid, 'sa'); h += `<tr><th>${esc(T(c, 'nav.label') || cid)}<br><span class="u">${esc(c.paths.en)}</span></th><td>${esc(T(c, 'meta.description'))}</td></tr>`; }
  h += `</table><p><b>Related line shown under the questions:</b> ${md(T(p, 'related'))}</p>`;
  h += `<h3><span>5</span> CTA and button wording</h3><table class="kv"><tr><th>Primary button</th><td><b>Request a Custom Quote</b> (header, hero and closing band) &rarr; the Saudi contact page</td></tr><tr><th>Secondary button</th><td><b>${esc(T(p, 'cta.text'))}</b> &rarr; the free audit page</td></tr><tr><th>WhatsApp link</th><td><b>Message us on WhatsApp</b> &rarr; WhatsApp on the Saudi number</td></tr><tr><th>Closing band heading</th><td>${esc(T(p, 'nav.label'))}</td></tr></table>`;
  h += `<h3><span>6</span> Target keyword and search intent</h3><table class="kv"><tr><th>English target</th><td><b>${esc(I.primary)}</b></td></tr><tr><th>Arabic target</th><td dir="rtl" lang="ar"><b>${esc(I.ar)}</b></td></tr><tr><th>Search intent</th><td>${esc(I.intent)}</td></tr><tr><th>Competition (read from the results pages, not a measured score)</th><td>${esc(I.competition)}</td></tr><tr><th>Role of this page</th><td>${esc(I.role)}</td></tr><tr><th>Search volume</th><td>Not measured (no keyword tool connected).</td></tr></table>`;
  h += `<h3><span>7</span> Claims and capabilities that still need your confirmation</h3><ul class="claims">`;
  for (const [quote, why] of CLAIMS[id]) { if (!body.includes(quote)) errors.push(`${id}: quoted claim not found in the content: "${quote}"`); h += `<li><q>${esc(plain(quote))}</q><span>${esc(why)}</span></li>`; }
  h += `</ul><details class="ar"><summary>Arabic draft: not reviewed, awaiting a native reviewer (not part of this review)</summary><div dir="rtl" lang="ar"><p><b>${esc(T(p, 'meta.title', 'ar'))}</b></p><p>${esc(T(p, 'meta.description', 'ar'))}</p><p><b>${esc(T(p, 'h1', 'ar'))}</b></p><p>${md(T(p, 'answer', 'ar'))}</p>`;
  for (let i = 1; i <= 9; i++) h += `<h5>${esc(T(p, `sections.${i}.heading`, 'ar'))}</h5><p>${md(T(p, `sections.${i}.answer`, 'ar'))}</p>`;
  h += `</div></details><p class="status">Status: all English fields are <b>draft</b>. Nothing on this page has been approved, locked or changed.</p></article>`;
  return h;
}
const changed = [];
for (const id of ORDER) { const p = C.loadPage(id, 'sa'); for (const [k, f] of Object.entries(p.fields)) { const h = (f.en.history || []).filter((x) => x.by === 'content-batch-a-corrections'); if (h.length) changed.push({ hub: T(p, 'nav.label'), key: k, before: h[h.length - 1].text, after: f.en.text }); } }
const label = (k) => (k === 'answer' ? 'Introduction' : (/^sections\.\d+\.answer$/.test(k) ? 'Question ' + k.match(/^sections\.(\d+)/)[1] + ' answer' : k));
const hubs = ORDER.map((id, i) => hub(id, i + 1)).join('\n');
if (errors.length) { console.error('STALE CLAIM LIST:\n' + errors.join('\n')); process.exit(3); }
const dBlock = allDefects.length
  ? `<article class="hub" id="defects"><header><span class="n">Editorial notes</span><h2>Wording defects I found (not changed)</h2></header><p class="mute">These are sentences that repeat an earlier sentence in the same answer. They came from joining standard closing sentences to short answers. I have changed nothing. For each one the proposed replacement is the same answer with the repeated sentence removed; where that leaves fewer than 40 words (the site's answer-length rule) it needs a new sentence from you or me.</p>${allDefects.map((d) => `<div class="def"><p><b>${esc(d.hub)}, section ${d.q}: ${esc(d.heading)}</b></p><p class="drop"><span>Repeated sentence</span> ${esc(d.drop)}</p><p class="prop"><span>Proposed answer</span> ${esc(d.proposed)} <i class="cnt">${d.newWords} words${d.newWords < 40 ? ' (below the 40-word rule)' : ''}</i></p></div>`).join('')}</article>`
  : '';
const changeBlock = changed.length ? `<article class="hub" id="changes"><header><span class="n">Changes since the first review</span><h2>What I corrected (${changed.length} English fields)</h2></header><p class="mute">Your decisions of 2026-12-01: the three repeated sentences removed, and unconfirmed commitments removed or softened. Replacement sentences reuse only facts already confirmed (scope agreed in writing before work starts, remote delivery from India, contact by form or WhatsApp, the free audit). The corrected wording is also shown in full in each hub below. Everything is still draft.</p>${changed.map((c) => `<div class="def"><p><b>${esc(c.hub)}: ${esc(label(c.key))}</b></p><p class="drop"><span>Before</span> ${esc(plain(c.before))}</p><p class="prop"><span>Now</span> ${esc(plain(c.after))}</p></div>`).join('')}</article>` : '';
const cross = `<article class="hub" id="cross"><header><span class="n">All four hubs</span><h2>Confirmations that apply to every hub</h2></header><ul class="claims">${CROSS.map(([q, w]) => `<li><q>${esc(q)}</q><span>${esc(w)}</span></li>`).join('')}</ul></article>`;
const nav = (changed.length ? '<a href="#changes">What changed</a>' : '') + ORDER.map((id, i) => `<a href="#${id}">${i + 1}. ${esc(T(C.loadPage(id, 'sa'), 'nav.label'))}</a>`).join('') + '<a href="#cross">All hubs</a>' + (dBlock ? '<a href="#defects">Wording notes</a>' : '');
const html = `<title>Batch A Corrected Review</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
:root{--bg:#f7f6f4;--fg:#17171b;--mute:#5e5e68;--line:#e4e2de;--card:#fff;--acc:#b83a30;--warn:#8a5a00;--warnb:#fbf0d8;--code:#eceeee;--soft:#f0eeea;--ok:#e5f3ec;--bad:#f9e4e4}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#121215;--fg:#ececef;--mute:#a0a0aa;--line:#2a2a30;--card:#1a1a1f;--acc:#ec7f73;--warn:#f0c46f;--warnb:#2b2210;--code:#242a2e;--soft:#202026;--ok:#14261d;--bad:#2d1717;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#121215;--fg:#ececef;--mute:#a0a0aa;--line:#2a2a30;--card:#1a1a1f;--acc:#ec7f73;--warn:#f0c46f;--warnb:#2b2210;--code:#242a2e;--soft:#202026;--ok:#14261d;--bad:#2d1717;color-scheme:dark}
body{background:var(--bg);color:var(--fg);font:16px/1.65 Inter,system-ui,sans-serif;padding-block:28px 80px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.w{max-width:900px;margin:0 auto}h1{font-size:28px;line-height:1.2;margin:0 0 8px}p{margin:8px 0}.mute{color:var(--mute)}
nav{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 26px;position:sticky;top:0;background:var(--bg);padding:8px 0;z-index:3}
nav a{border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:99px;padding:7px 14px;font-size:14px;font-weight:600;text-decoration:none}
article.hub{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 24px 24px;margin:0 0 34px}
.n{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--acc)}h2{font-size:24px;margin:2px 0 4px}.url{font:14px ui-monospace,Consolas,monospace;margin:2px 0 6px}
h3{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin:28px 0 8px;border-top:1px solid var(--line);padding-top:16px;display:flex;gap:10px;align-items:center}
h3 span{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--acc);color:#fff;font-size:12px;letter-spacing:0}
table{width:100%;border-collapse:collapse;font-size:15px}th,td{text-align:start;vertical-align:top;padding:8px 10px;border-top:1px solid var(--line)}th{width:30%;color:var(--mute);font-weight:600}
.cnt{font-size:12px;background:var(--code);border-radius:99px;padding:1px 8px;margin-inline-start:6px;color:var(--mute);white-space:nowrap;font-style:normal}
.h1{font-size:26px;line-height:1.2;font-weight:700;margin:6px 0}.intro{font-size:17px;background:var(--soft);border-radius:8px;padding:14px 16px}
.qa{display:grid;grid-template-columns:34px 1fr;gap:10px;padding:12px 0;border-top:1px solid var(--line)}.qn{font-size:13px;font-weight:700;color:var(--acc);padding-top:4px}
.qa h4{margin:0 0 4px;font-size:17px}.qa p{margin:0;color:var(--mute)}
.lk{color:var(--fg);text-decoration:underline}sup.to,.u{font:11px ui-monospace,Consolas,monospace;color:var(--mute)}sup.to{margin-inline-start:3px}
ul.claims{list-style:none;padding:0;margin:6px 0}ul.claims li{background:var(--warnb);border-radius:8px;padding:10px 14px;margin:8px 0}ul.claims q{display:block;font-weight:600;color:var(--fg);quotes:"“" "”"}ul.claims span{display:block;color:var(--warn);font-size:14.5px;margin-top:3px}
.def{border-top:1px solid var(--line);padding:10px 0}.def p{margin:4px 0}.drop{background:var(--bad);border-radius:6px;padding:6px 10px}.prop{background:var(--ok);border-radius:6px;padding:6px 10px}.def span{display:block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
details.ar{margin:18px 0 6px;border-top:1px dashed var(--line);padding-top:10px}details.ar summary{cursor:pointer;color:var(--mute)}details.ar h5{margin:12px 0 2px}
.status{font-size:13px;color:var(--mute);margin-top:18px}
@media(max-width:560px){th{width:40%}article.hub{padding:6px 14px 18px}}
</style>
<div class="w"><h1>Batch A: the four service hubs (corrected version)</h1>
<p class="mute">The complete English wording as it is in the content files on ${new Date().toISOString().slice(0, 10)}. For each hub, in this order: 1 SEO title and meta description, 2 H1 and introduction, 3 the nine question sections, 4 related services, 5 CTA and button wording, 6 target keyword and search intent, 7 claims that still need your confirmation. Nothing has been approved, locked or changed. Arabic is a collapsed draft, not part of this review.</p>
<nav>${nav}</nav>
${hubs}
${changeBlock}
${cross}
${dBlock}
</div>
`;
fs.writeFileSync(out, html);
console.log(`wrote ${out} (${Math.round(html.length / 1024)} KB); ${allDefects.length} repeated-sentence defect(s) listed`);
