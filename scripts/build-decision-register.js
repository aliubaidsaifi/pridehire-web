#!/usr/bin/env node
/**
 * Builds the owner's DECISION REGISTER (one self-contained HTML file) from the Batch A and Batch B/C confirmation items, with duplicates merged and related
 * questions grouped. Every source quote is looked up in the CURRENT English content; the build fails if a quote is not found, so nothing here can go stale.
 * It decides nothing: each item only states the question, the exact wording and the pages where it appears. Read-only; writes only the output file.
 *   node scripts/build-decision-register.js docs/saudi/reviews/OWNER-DECISIONS.html
 */
const fs = require('fs');
const path = require('path');
const C = require('../lib/content-review.js');
const out = process.argv[2];
if (!out) { console.error('usage: build-decision-register.js <out.html>'); process.exit(2); }
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (s) => String(s || '').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');

const HUBS = ['website-software-development', 'seo-digital-growth', 'performance-marketing-lead-generation', 'creative-branding'];
const BIZ = 'Business commitment', CAP = 'Capability', WORD = 'Wording preference';
// [page id, exact sentence or phrase as it appears in the English content]
const ITEMS = [
  { g: 'How you work with clients', t: BIZ, q: 'Do you agree the scope with every client in writing before any work starts?', refs: [
    ['google-ads', 'We reply with the next step and agree the scope with you in writing before any campaign starts.'],
    ['logo-and-branding', 'agree the scope with you in writing before design begins'],
    ['qr-menus', 'agree the scope with you in writing before work starts'],
    ['creative-branding', 'agree it with you in the scope'],
    ['seo-digital-growth', 'agree with you in writing what work we would do'],
  ], note: 'The same sentence ends the last answer on every page. It comes from your approved Saudi copy.' },
  { g: 'How you work with clients', t: BIZ, q: 'May the pages say the work is delivered remotely, by your team in India?', refs: [
    ['google-ads', 'The work is done remotely by our team in India.'],
    ['b2b-lead-generation', 'The work is delivered remotely by our team in India.'],
    ['whatsapp-crm-lead-tracking', 'the work is delivered remotely by our team in India'],
  ], note: 'Other pages say "delivered remotely" without naming India.' },
  { g: 'How you work with clients', t: BIZ, q: 'Do you test each enquiry route or the tracking before launch, and review the work with the client before it goes live?', refs: [
    ['industrial-websites', 'We test that each enquiry arrives before the site goes live.'],
    ['landing-pages', 'We test the tracking before the page goes live.'],
    ['industrial-websites', 'checked with you before it goes live'],
    ['ecommerce-websites', 'reviewed with you before launch'],
    ['landing-pages', 'review it with you before it is published'],
    ['qr-menus', 'you approve it, and then we provide the QR code'],
  ] },
  { g: 'How you work with clients', t: BIZ, q: 'Does the client pay the advertising platforms directly (Google, Meta)? Your fee structure is not stated anywhere.', refs: [
    ['google-ads', 'The budget is paid by you directly to Google.'],
    ['meta-ads', 'The budget is paid by you directly to Meta.'],
  ] },
  { g: 'How you work with clients', t: BIZ, q: 'Is the access model right: the client owns the ad accounts and website and gives you access?', refs: [
    ['performance-marketing-lead-generation', 'We also need access to your website, and to your ad accounts'],
    ['google-ads', 'access to your Google Ads account'],
    ['meta-ads', 'We also need your Facebook page and, if you have one, your ad account.'],
    ['b2b-lead-generation', 'We also need your website and your ad accounts if you have them.'],
  ] },
  { g: 'How you work with clients', t: BIZ, q: 'Is tracking offered only "where it is part of the agreed scope" (not in every engagement)?', refs: [
    ['performance-marketing-lead-generation', 'Where tracking is part of the agreed scope'],
    ['google-ads', 'Where tracking is part of the agreed scope'],
    ['meta-ads', 'Where tracking is part of the agreed scope'],
    ['b2b-lead-generation', 'Where tracking is part of the scope'],
  ] },
  { g: 'How you work with clients', t: BIZ, q: 'What does the free website audit cover, and when is it delivered? The pages only call it "free".', refs: [
    ['technical-seo', 'Start with a free website audit.'],
    ['seo-digital-growth', 'free website audit'],
  ], note: 'The audit page copy is approved separately; these pages do not describe what the audit contains.' },
  { g: 'How you work with clients', t: BIZ, q: 'Do you stand behind these policy statements?', refs: [
    ['b2b-lead-generation', 'We do not buy contact lists or send unsolicited messages'],
    ['local-seo', 'we tell you honestly if local SEO is not suitable for you'],
    ['local-seo', 'We do not create profiles for places that do not exist or invent reviews.'],
    ['b2b-lead-generation', 'which ones became customers'],
  ], note: 'The last line asks the client to report outcomes back to you.' },
  { g: 'What you can build and deliver', t: CAP, q: 'CRM and WhatsApp: what exactly do you set up? Which CRM tools? WhatsApp is described as an enquiry button or link only (not the WhatsApp Business API).', refs: [
    ['whatsapp-crm-lead-tracking', 'set up a basic CRM'],
    ['whatsapp-crm-lead-tracking', 'WhatsApp enquiry buttons and forms'],
    ['performance-marketing-lead-generation', 'and the WhatsApp, CRM and tracking set-up'],
  ] },
  { g: 'What you can build and deliver', t: CAP, q: 'Arabic capability: do you write Arabic copy, build right-to-left layouts, do Arabic keyword research and design Arabic logos or ad images? (All Arabic text itself still needs a native reviewer.)', refs: [
    ['arabic-seo', 'write Arabic pages for them rather than translating English ones'],
    ['arabic-seo', 'Arabic text is delivered as a draft for your review.'],
    ['arabic-seo', 'Arabic keyword research matched to your pages'],
    ['industrial-websites', 'Arabic pages are laid out right to left'],
    ['logo-and-branding', 'an English version, an Arabic version or both'],
    ['meta-ads', 'Ad images and ad text are part of what we can prepare'],
  ] },
  { g: 'What you can build and deliver', t: CAP, q: 'Website capabilities: do you build quote request forms, shopping cart, checkout and order management, QR menus with a language switch? Which platform, payment and delivery options are supported is deliberately not stated.', refs: [
    ['industrial-websites', 'a quote request form'],
    ['ecommerce-websites', 'a shopping cart, a checkout and a way to manage products and orders'],
    ['ecommerce-websites', 'confirm in writing which ones the store will support'],
    ['qr-menus', 'we can design the menu in Arabic, English or both with a language switch'],
    ['website-software-development', 'agree it with you in the scope'],
  ] },
  { g: 'What you can build and deliver', t: CAP, q: 'Creative scope: is everything digital files only? Which formats? Is a 3D menu design a service you offer, and in what form?', refs: [
    ['creative-branding', 'digital designs: menu boards for screens and brochures as digital files'],
    ['creative-branding', 'We do not supply screens, installation or delivery'],
    ['logo-and-branding', 'Printed items such as cards, signs or packaging are not part of this service.'],
    ['qr-menus', 'We do not supply printed cards, stands, screens, installation or delivery.'],
    ['creative-branding', '3D menu design'],
  ] },
  { g: 'What you can build and deliver', t: CAP, q: 'SEO deliverables: do you give a written review with fixes in priority order, make the fixes, help with Google Business Profiles and review requests?', refs: [
    ['technical-seo', 'You receive the findings in plain language with the fixes in priority order'],
    ['local-seo', 'We can help set up a profile if your business is eligible.'],
    ['local-seo', 'a simple way to ask customers for reviews'],
    ['landing-pages', 'We can record each form and WhatsApp click against the campaign it came from'],
  ] },
  { g: 'What you can build and deliver', t: CAP, q: 'The Saudi data-protection (PDPL) wording needs your or a Saudi legal reviewer\'s check.', refs: [
    ['whatsapp-crm-lead-tracking', 'Saudi data-protection rules apply to personal data'],
    ['whatsapp-crm-lead-tracking', 'We explain how customer information is handled'],
  ] },
  { g: 'Wording preferences (no business commitment)', t: WORD, q: 'Keep or remove this generic sentence in Google Ads question 3? Removing it leaves that answer below the site\'s 40-word rule, so a replacement sentence would be needed.', refs: [
    ['google-ads', 'Each service page explains what that service covers.'],
  ] },
  { g: 'Wording preferences (no business commitment)', t: WORD, q: 'Do you want this standard closing sentence on every page that has it?', refs: [
    ['meta-ads', 'Tell us a little about your business, your customers and what you want to achieve.'],
    ['whatsapp-crm-lead-tracking', 'Tell us a little about your business, your customers and what you want to achieve.'],
    ['technical-seo', 'Tell us a little about your business, your customers and what you want to achieve.'],
    ['local-seo', 'Tell us a little about your business, your customers and what you want to achieve.'],
  ] },
];
const CROSS = [
  [WORD, 'Button labels: "Request a Custom Quote" (header, hero, closing band; links to the Saudi contact page), "Get your free website audit", "Message us on WhatsApp". No response time or quote contents are promised anywhere.'],
  [CAP, 'The WhatsApp link opens WhatsApp on the Saudi number. It has not had an end-to-end test from you.'],
  [BIZ, 'Approval order: a page that links to a draft page cannot go live without it, so the four hubs and their service pages are approved together (the site drops such pages from the sitemap and llms.txt until then).'],
];

const errors = [];
const where = (id, quote) => {
  const p = C.loadPage(id, 'sa');
  for (const [k, f] of Object.entries(p.fields)) if (typeof f.en.text === 'string' && plain(f.en.text).includes(plain(quote))) return { path: p.paths.en, name: (p.fields['nav.label'] && p.fields['nav.label'].en.text) || id, field: k, status: f.en.reviewStatus };
  errors.push(`${id}: quote not found: "${quote}"`); return null;
};
const groups = [];
ITEMS.forEach((it, i) => { it.n = i + 1; it.locs = it.refs.map(([id, quote]) => ({ quote, ...where(id, quote) })); let g = groups.find((x) => x.name === it.g); if (!g) groups.push((g = { name: it.g, items: [] })); g.items.push(it); });
if (errors.length) { console.error('STALE QUOTES:\n' + errors.join('\n')); process.exit(3); }
const fieldLabel = (k) => (k === 'answer' ? 'introduction' : k === 'meta.description' ? 'meta description' : (k.match(/^sections\.(\d+)\.answer$/) ? 'question ' + k.match(/^sections\.(\d+)/)[1] : k));
const css = (fs.readFileSync(path.join(__dirname, 'build-batch-a.js'), 'utf8').match(/<style>[\s\S]*?<\/style>/) || [''])[0];
const body = groups.map((g) => `<article class="hub"><header><span class="n">${esc(g.name)}</span></header>${g.items.map((it) => `<div class="qa"><span class="qn">${String(it.n).padStart(2, '0')}</span><div><h4>${esc(it.q)} <span class="cnt">${esc(it.t)}</span></h4>${it.note ? `<p class="mute">${esc(it.note)}</p>` : ''}<ul class="claims">${it.locs.map((l) => `<li><q>${esc(plain(l.quote))}</q><span>${esc(l.name)} (${esc(l.path)}), ${esc(fieldLabel(l.field))}</span></li>`).join('')}</ul><p class="mute">Your answer: confirm as written, change the wording, or remove. Nothing here is decided.</p></div></div>`).join('')}</article>`).join('\n');
const html = `<title>Owner Decision Register</title>
<meta name="claude:viewport-fit-sides" content="cover">
${css}
<div class="w"><h1>Owner decision register</h1>
<p class="mute">All outstanding confirmation items from Batch A (four hubs) and Batch B/C (twelve services), duplicates merged, related questions grouped. Each item shows the exact English wording and the pages where it appears, checked against the content files on ${new Date().toISOString().slice(0, 10)}. ${ITEMS.length} questions: ${ITEMS.filter((i) => i.t === BIZ).length} about how you work, ${ITEMS.filter((i) => i.t === CAP).length} about what you can build and deliver, ${ITEMS.filter((i) => i.t === WORD).length} wording preferences. I have decided none of them, and every field is still draft. For the full wording of each page see BATCH-B-C-REVIEW.html.</p>
${body}
<article class="hub"><header><span class="n">Apply to all pages</span></header><ul class="claims">${CROSS.map(([t, s]) => `<li><q>${esc(t)}</q><span>${esc(s)}</span></li>`).join('')}</ul></article>
<article class="hub"><header><span class="n">Outside the content</span></header><ul class="claims"><li><q>Arabic</q><span>All Arabic text needs a native Saudi reviewer before approval (see ARABIC-REVIEW-PACKAGE.html).</span></li><li><q>Analytics and consent</q><span>The GA4/GTM checklist is in the master tracker, section 28.</span></li></ul></article>
</div>
`;
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`wrote ${out} (${Math.round(html.length / 1024)} KB): ${ITEMS.length} questions, ${ITEMS.reduce((n, i) => n + i.locs.length, 0)} source quotes`);
