#!/usr/bin/env node
/**
 * Builds the owner's CLEAN review version of Batches B (seven services) and C (five services) from the CURRENT content files. Read-only: writes no content,
 * shows no approval hashes or commands. Per page: SEO title and meta description, H1 and introduction, nine question sections, links, CTA, target term,
 * claims that still need the owner's confirmation. A "What changed" block shows every English field corrected by scripts/content-batch-bc-corrections.js
 * (before / now, from each field's history). Every claim item quotes the content; the build fails if a quote is no longer present, so the list cannot go stale.
 *   node scripts/build-batch-bc.js <out.html>
 */
const fs = require('fs');
const path = require('path');
const C = require('../lib/content-review.js');
const KW = require('./data/sa-keyword-targets.js');
const out = process.argv[2];
if (!out) { console.error('usage: build-batch-bc.js <out.html>'); process.exit(2); }
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (s) => String(s || '').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
const md = (s) => esc(s).replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, (m, t, u) => `<span class="lk">${t}</span><sup class="to">${esc(u)}</sup>`).replace(/\n/g, '<br>');
const T = (p, k, l = 'en') => (p.fields[k] && typeof p.fields[k][l].text === 'string' ? p.fields[k][l].text : '');
const wc = (s) => plain(s).trim().split(/\s+/).length;
const B = ['industrial-websites', 'ecommerce-websites', 'landing-pages', 'google-ads', 'meta-ads', 'b2b-lead-generation', 'whatsapp-crm-lead-tracking'];
const CC = ['technical-seo', 'arabic-seo', 'local-seo', 'logo-and-branding', 'qr-menus'];

// Claims and capabilities in the page wording that the owner has NOT yet confirmed. `quote` must appear in the content.
const CLAIMS = {
  'industrial-websites': [
    ['a quote request form', 'A quote request form is offered. Which form tool is used and where enquiries are delivered are not stated beyond "you decide who receives the enquiries".'],
    ['We test that each enquiry arrives before the site goes live', 'A testing commitment. Confirm you do this for every site.'],
    ['Arabic pages are laid out right to left', 'RTL layout is a capability statement. The Pride Hire Saudi pages use it, but confirm you build it for client sites.'],
    ['checked with you before it goes live', 'A review step before launch. Confirm.'],
  ],
  'ecommerce-websites': [
    ['a shopping cart, a checkout and a way to manage products and orders', 'Platform and features (cart, checkout, order management) are not confirmed. The page names no platform, payment provider or courier.'],
    ['confirm in writing which ones the store will support', 'Payment and delivery options are deliberately not named. Confirm this is the position you want.'],
    ['clean page structure and fast pages', 'Technical SEO basics are part of a store build. Confirm.'],
  ],
  'landing-pages': [
    ['We can record each form and WhatsApp click against the campaign it came from', 'Campaign-level tracking of forms and WhatsApp clicks. The site\'s own tracking works this way; confirm you offer it on client pages.'],
    ['We test the tracking before the page goes live', 'A testing commitment. Confirm.'],
    ['in English or Arabic', 'Languages are agreed per project. Confirm.'],
  ],
  'google-ads': [
    ['Where tracking is part of the agreed scope', 'Tracking is offered but not promised in every engagement. Confirm.'],
    ['you can see which enquiries came in', 'Depends on the tracking being in scope. No reporting schedule or format is promised (removed).'],
    ['We also need your website and, if you have one, access to your Google Ads account', 'The access model (client owns the ad account and gives access) is not confirmed.'],
    ['The work is done remotely by our team in India', 'Remote delivery from India. Confirm you are happy to state this on the page.'],
    ['The budget is paid by you directly to Google', 'States that the client pays Google directly. Confirm. (The fee structure itself is not stated.)'],
  ],
  'meta-ads': [
    ['Ad images and ad text are part of what we can prepare', 'Making ad creative is offered and "agreed in the scope". The Arabic and English design capability is not described further.'],
    ['We also need your Facebook page and, if you have one, your ad account', 'The access model is not confirmed.'],
    ['We agree the audience with you before anything runs', 'An agreement step before campaigns run. Confirm.'],
    ['The budget is paid by you directly to Meta', 'States that the client pays Meta directly. Confirm.'],
  ],
  'b2b-lead-generation': [
    ['We do not buy contact lists or send unsolicited messages', 'This is a policy statement. Confirm it is your policy.'],
    ['which ones became customers', 'Asks the client to report outcomes back. Confirm this is how you work.'],
    ['targeted advertising, an enquiry page and tracking of where each enquiry came from', 'These are named as examples of agreed work, with the exact deliverables "agreed per project". Confirm they are reasonable examples.'],
    ['We also need your website and your ad accounts', 'The access model is not confirmed.'],
  ],
  'whatsapp-crm-lead-tracking': [
    ['set up a basic CRM', 'A basic CRM set-up is offered. WHICH CRM tools you work with is not stated, and your CRM capability is unconfirmed (tracker section 7).'],
    ['WhatsApp enquiry buttons and forms', 'WhatsApp is an enquiry button/link only, not the WhatsApp Business API. Confirm that this is all you offer.'],
    ['Saudi data-protection rules apply to personal data', 'A statement about Saudi data protection (PDPL). It needs your or a Saudi legal reviewer\'s check.'],
    ['We explain how customer information is handled', 'A commitment about handling customer information. Confirm.'],
  ],
  'technical-seo': [
    ['You receive the findings in plain language with the fixes in priority order', 'Describes the review output (a written list, ordered). Confirm this is what you deliver.'],
    ['Start with a free website audit', 'The free audit is described as the first step. What it covers is not stated.'],
    ['access to the site so we can see how it is built', 'Access is requested when needed.'],
  ],
  'arabic-seo': [
    ['write Arabic pages for them rather than translating English ones', 'A capability statement about Arabic copywriting. Arabic text itself needs a native reviewer.'],
    ['Arabic text is delivered as a draft for your review', 'States that Arabic is delivered as a draft for the client to review. Confirm.'],
    ['Arabic keyword research matched to your pages', 'Arabic keyword research is described as work in scope. No keyword tool is connected today, so volumes are not stated.'],
  ],
  'local-seo': [
    ['We can help set up a profile if your business is eligible', 'Google Business Profile support. No Pride Hire Saudi profile exists; this is about client businesses only.'],
    ['we tell you honestly if local SEO is not suitable for you', 'Honesty statement. Confirm.'],
    ['a simple way to ask customers for reviews', 'Review-request set-up. Confirm you offer it.'],
  ],
  'logo-and-branding': [
    ['a clear logo, a set of colours and fonts, and simple rules for using them', 'The brand deliverable (logo, colours, fonts, a short guide) is described. Confirm it matches what you deliver.'],
    ['Printed items such as cards, signs or packaging are not part of this service', 'Digital-only scope. Confirm.'],
    ['an English version, an Arabic version or both', 'Arabic logo or identity capability is not described further; confirm you design Arabic versions.'],
  ],
  'qr-menus': [
    ['the QR code as an image file', 'The QR code deliverable. Where the menu is hosted and who keeps it live are not stated.'],
    ['we can design the menu in Arabic, English or both with a language switch', 'A language-switch menu is a capability statement. Confirm.'],
    ['We do not give compliance advice', 'Links to the SFDA guide (English approved). Wording to confirm: it avoids legal advice.'],
    ['how updates will be handled', 'Menu updates are "agreed in writing" per project. Who edits the menu is not stated.'],
  ],
};
// Wording notes for the owner: exact sentences, where they appear. No recommendation is made here.
const NOTE_SENTENCES = [
  ['Each service page explains what that service covers.', 'Added by the correction to Google Ads question 3. Shown for you to keep or remove; removing it would leave that answer below the 40-word rule, so a replacement sentence would be needed.'],
  ['Tell us a little about your business, your customers and what you want to achieve.', 'The standard closing sentence. It ends the question 9 answer on the pages listed. Shown for you to decide whether you want it on every page.'],
];
const errors = [];
function page(id, n, total) {
  const p = C.loadPage(id, 'sa'); const kw = KW[id] || { en: [], ar: [] };
  const body = Object.values(p.fields).map((f) => f.en.text || '').join('\n');
  const title = T(p, 'meta.title'), desc = T(p, 'meta.description');
  let h = `<article class="hub" id="${esc(id)}"><header><span class="n">Page ${n} of ${total}</span><h2>${esc(T(p, 'nav.label'))}</h2><p class="url">Page: <b>${esc(p.paths.en)}</b></p></header>`;
  h += `<h3><span>1</span> SEO title and meta description</h3><table class="kv"><tr><th>SEO title</th><td>${esc(title)} <span class="cnt">${title.length} characters</span></td></tr><tr><th>Meta description</th><td>${esc(desc)} <span class="cnt">${desc.length} characters</span></td></tr></table>`;
  h += `<h3><span>2</span> H1 and introduction</h3><p class="h1">${esc(T(p, 'h1'))}</p><p class="intro">${md(T(p, 'answer'))} <span class="cnt">${wc(T(p, 'answer'))} words</span></p>`;
  h += `<h3><span>3</span> The nine question sections and their answers</h3>`;
  for (let i = 1; i <= 9; i++) { const a = T(p, `sections.${i}.answer`); h += `<div class="qa"><span class="qn">${String(i).padStart(2, '0')}</span><div><h4>${esc(T(p, `sections.${i}.heading`))}</h4><p>${md(a)} <span class="cnt">${wc(a)} words</span></p></div></div>`; }
  h += `<p><b>Related line:</b> ${md(T(p, 'related'))}</p>`;
  h += `<h3><span>4</span> CTA and button wording</h3><table class="kv"><tr><th>Primary button</th><td><b>Request a Custom Quote</b> &rarr; the Saudi contact page</td></tr><tr><th>Secondary button</th><td><b>${esc(T(p, 'cta.text'))}</b> &rarr; the free audit page</td></tr></table>`;
  h += `<h3><span>5</span> Target term</h3><table class="kv"><tr><th>English</th><td><b>${esc(kw.en.join(', '))}</b></td></tr><tr><th>Arabic</th><td dir="rtl" lang="ar"><b>${esc(kw.ar.join('، '))}</b></td></tr><tr><th>Search volume</th><td>Not measured (no keyword tool connected).</td></tr></table>`;
  h += `<h3><span>6</span> Claims and capabilities that still need your confirmation</h3><ul class="claims">`;
  for (const [q, why] of CLAIMS[id]) { if (!body.includes(q)) errors.push(`${id}: quoted claim not in content: "${q}"`); h += `<li><q>${esc(q)}</q><span>${esc(why)}</span></li>`; }
  h += `</ul><details class="ar"><summary>Arabic draft: not reviewed, awaiting a native reviewer (not part of this review)</summary><div dir="rtl" lang="ar"><p><b>${esc(T(p, 'meta.title', 'ar'))}</b></p><p>${esc(T(p, 'meta.description', 'ar'))}</p><p><b>${esc(T(p, 'h1', 'ar'))}</b></p><p>${md(T(p, 'answer', 'ar'))}</p>`;
  for (let i = 1; i <= 9; i++) h += `<h5>${esc(T(p, `sections.${i}.heading`, 'ar'))}</h5><p>${md(T(p, `sections.${i}.answer`, 'ar'))}</p>`;
  h += `</div></details><p class="status">Status: all fields are <b>draft</b> (English and Arabic). Nothing on this page has been approved or locked.</p></article>`;
  return h;
}
const label = (k) => (k === 'answer' ? 'Introduction' : k === 'meta.description' ? 'Meta description' : (/^sections\.\d+\.heading$/.test(k) ? 'Question ' + k.match(/^sections\.(\d+)/)[1] + ' heading' : (/^sections\.\d+\.answer$/.test(k) ? 'Question ' + k.match(/^sections\.(\d+)/)[1] + ' answer' : k)));
const changed = [];
for (const id of [...B, ...CC]) { const p = C.loadPage(id, 'sa'); for (const [k, f] of Object.entries(p.fields)) { const hh = (f.en.history || []).filter((x) => x.by === 'content-batch-bc-corrections'); if (hh.length) { const ha = (f.ar.history || []).filter((x) => x.by === 'content-batch-bc-corrections'); changed.push({ id, name: T(p, 'nav.label'), key: k, before: hh[hh.length - 1].text, after: f.en.text, arBefore: ha.length ? ha[ha.length - 1].text : '', arAfter: f.ar.text, enStatus: f.en.reviewStatus, arStatus: f.ar.reviewStatus }); } } }
const changeBlock = `<article class="hub" id="changes"><header><span class="n">Changes since the last version</span><h2>What I corrected (${changed.length} English fields in ${new Set(changed.map((c) => c.id)).size} pages)</h2></header><p class="mute">Your Batch A decisions of 2026-12-01, carried to the service pages that had the same commitments: reporting and schedules, the fee structure, "tracking first", revision rounds and draft cycles, and specific B2B deliverables, removed or softened. Replacement sentences reuse only facts already confirmed (scope agreed in writing before work starts, remote delivery from India, contact by form or WhatsApp). The corrected wording is also shown in full below.</p>${changed.map((c) => `<div class="def"><p><b>${esc(c.name)}: ${esc(label(c.key))}</b></p><p class="drop"><span>Before</span> ${esc(plain(c.before))}</p><p class="prop"><span>Now</span> ${esc(plain(c.after))}</p><p class="mute">English status: ${esc(c.enStatus)} · Arabic status: ${esc(c.arStatus)}</p><details class="ar"><summary>Arabic draft before and after (unreviewed)</summary><div dir="rtl" lang="ar"><p class="drop"><span>Before</span> ${esc(plain(c.arBefore))}</p><p class="prop"><span>Now</span> ${esc(plain(c.arAfter))}</p></div></details></div>`).join('')}</article>`;
const bPages = B.map((id, i) => page(id, i + 1, 7)).join('\n');
const cPages = CC.map((id, i) => page(id, i + 1, 5)).join('\n');
const ALL = [...B, ...CC];
const noteBlock = `<article class="hub" id="notes"><header><span class="n">Wording notes</span><h2>Two wording points for you to decide (nothing changed)</h2></header><p class="mute">These are shown exactly as they are in the content. I have not decided either question.</p><ul class="claims">${NOTE_SENTENCES.map(([sent, why]) => { const where = []; for (const id of ALL) { const p = C.loadPage(id, 'sa'); for (const k of Object.keys(p.fields)) if (T(p, k).includes(sent)) where.push(`${T(p, 'nav.label')} (${k})`); } return `<li><q>${esc(sent)}</q><span>${esc(why)}</span><span>Appears in ${where.length} place(s): ${esc(where.join('; '))}</span></li>`; }).join('')}</ul></article>`;
const confRows = ALL.map((id) => { const p = C.loadPage(id, 'sa'); return CLAIMS[id].map(([q, why], i) => `<tr><td>${esc(T(p, 'nav.label'))}<br><span class="u">${esc(p.paths.en)}</span></td><td><q>${esc(q)}</q></td><td>${esc(why)}</td></tr>`).join(''); }).join('');
const confBlock = `<article class="hub" id="confirm"><header><span class="n">Summary</span><h2>Every outstanding owner-confirmation item (${ALL.reduce((n, id) => n + CLAIMS[id].length, 0)})</h2></header><p class="mute">Page, the exact text in the content, and what needs your confirmation. The same items appear under each page.</p><table class="kv"><tr><th>Page</th><th>Text in the content</th><th>To confirm</th></tr>${confRows}</table></article>`;
const cross = `<article class="hub" id="cross"><header><span class="n">All twelve pages</span><h2>Confirmations that apply to every page</h2></header><ul class="claims"><li><q>We agree the scope with you in writing before any work begins</q><span>Used on every page. It comes from your approved Saudi copy; confirm it describes how you work.</span></li><li><q>The work is delivered remotely (by our team in India)</q><span>Remote delivery from India. Confirm you are happy to state it on service pages.</span></li><li><q>Request a free website audit</q><span>What the audit covers and when it is delivered is not stated on these pages.</span></li><li><q>Request a Custom Quote</q><span>Links to the Saudi contact page. No response time or quote contents are promised.</span></li><li><q>Arabic</q><span>All Arabic text is a machine-assisted draft awaiting a native reviewer. It is not part of this review.</span></li></ul></article>`;
if (errors.length) { console.error('STALE CLAIM LIST:\n' + errors.join('\n')); process.exit(3); }
const css = (fs.readFileSync(path.join(__dirname, 'build-batch-a.js'), 'utf8').match(/<style>[\s\S]*?<\/style>/) || [''])[0];
const nav = '<a href="#changes">What changed</a><a href="#b">Batch B (7)</a><a href="#c">Batch C (5)</a><a href="#confirm">Confirmations</a><a href="#cross">All pages</a><a href="#notes">Wording notes</a>';
const html = `<title>Batches B and C Review</title>
<meta name="claude:viewport-fit-sides" content="cover">
${css}
<div class="w"><h1>Batches B and C: twelve service pages (corrected version)</h1>
<p class="mute">The complete English wording as it is in the content files on ${new Date().toISOString().slice(0, 10)}, including the corrections. Batch B is the seven website and marketing services; Batch C is the five SEO and creative services. For each page: SEO title and description, H1 and introduction, the nine question sections, CTA, target term, and the claims that still need your confirmation. Nothing has been approved, locked or changed. Arabic is a collapsed draft, not part of this review.</p>
<nav>${nav}</nav>
${changeBlock}
<h2 id="b" style="margin:30px 0 14px">Batch B: seven services</h2>
${bPages}
<h2 id="c" style="margin:30px 0 14px">Batch C: five services</h2>
${cPages}
${confBlock}
${cross}
${noteBlock}
</div>
`;
fs.writeFileSync(out, html);
console.log(`wrote ${out} (${Math.round(html.length / 1024)} KB); ${changed.length} corrected fields; ${B.length + CC.length} pages`);
