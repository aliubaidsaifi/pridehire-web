#!/usr/bin/env node
/**
 * Builds the handover package for the native Saudi Arabic reviewer (one self-contained HTML file) from the CURRENT content files: instructions, the terms used,
 * the interface strings that live in code, and for every Saudi page each field with its English source beside the Arabic draft and the field's key and status.
 * Read-only: it never changes content, approves nothing, and all Arabic stays draft.
 *   node scripts/build-arabic-package.js docs/saudi/reviews/ARABIC-REVIEW-PACKAGE.html
 */
const fs = require('fs');
const path = require('path');
const C = require('../lib/content-review.js');
const out = process.argv[2];
if (!out) { console.error('usage: build-arabic-package.js <out.html>'); process.exit(2); }
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = (s) => esc(s).replace(/\n/g, '<br>');
// Review priority (owner, 2026-12-12): 1 = most visible (home, navbar, footer, contact, free audit, the 4 hubs, restaurant digital menu, pricing, and the strings on those pages: forms, buttons, errors, cookie banner);
// 2 = all other service pages and about; 3 = blog, AI visibility, SFDA guide, portfolio and rarely seen interface strings.
const P1_PAGES = ['hub', 'footer', 'contact', 'free-audit', 'website-software-development', 'seo-digital-growth', 'performance-marketing-lead-generation', 'creative-branding', 'restaurant-digital-menu', 'pricing'];
const P3_PAGES = ['blog', 'ai-visibility', 'sfda-menu-labelling', 'portfolio'];
const pagePrio = (id) => (P1_PAGES.includes(id) ? 1 : P3_PAGES.includes(id) ? 3 : 2);
// Fields that changed after the first review round are priority 1 even on a priority 2 page: the new home FAQ answer about cost (hub, section 5) and the lengthened graphic-design sentence (section 4).
const P1_FIELDS = new Set(['hub:sections.5.answer', 'hub:sections.5.heading', 'graphic-design:sections.4.answer']);
const fieldPrio = (id, key) => (P1_FIELDS.has(`${id}:${key}`) || id === 'hub' || /^nav\./.test(key) ? 1 : pagePrio(id)); // every field of the Arabic home (hub) is Priority 1 (owner, 2026-12-17: it went live as a draft) // navbar labels are priority 1 wherever they live
const P3_HOME_KEYS = /: (nfTitle|nfBody|nfHome|nfServices)$/; // the 404 page
const uiPrio = ([e, a, w]) => {
  w = String(w);
  if (P3_HOME_KEYS.test(w) || /Contents label|Blog heading|Read this guide/.test(w + ' ' + e) || /: articles$|: portfolio$/.test(w)) return 3;
  const m = w.match(/layout \(new, in code\): ([\w-]+)$/);
  if (/City pages|Footer list of city pages/.test(w)) return 1;
  if (m && !/homepage layout/.test(w)) return pagePrio(m[1]);
  if (/homepage layout|shared labels|areas|pricing plans|Skip link|Cookie settings|phone error|Hub card heading|^Button/.test(w)) return 1;
  return 2; // service shared sections, about team, breadcrumb, service card links and strips
};
const ids = C.listPageIds('sa').sort((a, b) => pagePrio(a) - pagePrio(b)); // stable: priority first, then the usual order
const pages = ids.map((id) => C.loadPage(id, 'sa'));
const label = (p) => (p.fields['nav.label'] && p.fields['nav.label'].en.text) || p.id || '';
const KW = require('./data/sa-keyword-targets.js');

let fields = 0, empty = 0, nonDraft = 0;
const PAGEROWS = []; // for the spreadsheet: [priority, page, field key, Arabic status, English, Arabic]
const sections = pages.map((p, i) => {
  const rows = Object.entries(p.fields).map(([k, f]) => {
    const en = f.en && typeof f.en.text === 'string' ? f.en.text : '', ar = f.ar && typeof f.ar.text === 'string' ? f.ar.text : '';
    if (!en && !ar) return '';
    PAGEROWS.push([fieldPrio(p.id, k), p.id, k, (f.ar && f.ar.reviewStatus) || '', en, ar]);
    fields++; if (!ar) empty++; if (f.ar && f.ar.reviewStatus !== 'draft') nonDraft++;
    return `<tr><td class="k">${esc(k)}<br><span class="st">${esc((f.ar && f.ar.reviewStatus) || '')}</span></td><td dir="ltr" lang="en">${md(en)}</td><td dir="rtl" lang="ar">${ar ? md(ar) : '<i>(no Arabic text yet)</i>'}</td></tr>`;
  }).join('');
  return `<article class="pg" id="p${i}"><h2>${esc(label(p) || ids[i])} <span class="cnt">priority ${pagePrio(p.id)}</span></h2><p class="url">${esc(p.paths.en)} &nbsp;&rarr;&nbsp; <span dir="ltr">${esc(p.paths.ar || '')}</span> <span class="cnt">content/sa/${esc(ids[i])}.json</span></p><table><tr><th>Field</th><th>English source</th><th>Arabic draft</th></tr>${rows}</table></article>`;
});

// ---- City landing pages (content/cities/index.js): the six Arabic city pages (restaurant digital menu and website design in Al Khobar, Dammam, Dhahran) and the website-design index. All DRAFT, all priority 1.
// {{price:<plan id>}} is filled with the SAR price from PRICING.sa when the page renders; {{city-context}} stands for the city sentence shown in its own row.
const CITIES = require('../content/cities/index.js');
const cityFieldRows = (en, ar, ctxEn, ctxAr) => {
  const rows = [];
  const add = (k, e, a) => { if (e || a) rows.push([k, e || '', a || '']); };
  add('meta.title', en.title, ar.title); add('meta.description', en.description, ar.description); add('breadcrumb', en.crumb, ar.crumb);
  if (en.hero) { add('hero.eyebrow', en.hero.eyebrow, ar.hero.eyebrow); add('hero.title', en.hero.lines.join(' / '), ar.hero.lines.join(' / ')); add('hero.accent', en.hero.accent, ar.hero.accent); add('hero.lead', en.hero.lead, ar.hero.lead); }
  for (const k of ['eyebrow', 'pickLead', 'parentLead', 'parentLabel', 'cardCta']) if (en[k]) add(k, en[k], ar[k]);
  add('answer', en.answer, ar.answer);
  if (en.localHeading) { add('local.heading', en.localHeading, ar.localHeading); en.localBody.forEach((t, i) => add(`local.paragraph.${i + 1}`, t === '{{city-context}}' ? ctxEn : t, ar.localBody[i] === '{{city-context}}' ? ctxAr : ar.localBody[i])); }
  (en.faqs || []).forEach((f, i) => { add(`faq.${i + 1}.question`, f.q, ar.faqs[i].q); add(`faq.${i + 1}.answer`, f.a, ar.faqs[i].a); });
  return rows;
};
const citySets = [
  ...Object.values(CITIES.SA_INDEX).map((x) => ({ id: `city-index:${x.slug}`, label: `${x.en.crumb} (index of the three city pages)`, url: x.paths, rows: cityFieldRows(x.en, x.ar) })),
  ...CITIES.SA_PAGES.map((p) => ({ id: `city:${p.key}`, label: p.en.title, url: p.paths, rows: cityFieldRows(p.en, p.ar, p.en.cityContext, p.ar.cityContext) })),
];
const citySections = citySets.map((c, i) => {
  const rows = c.rows.map(([k, e, a]) => {
    PAGEROWS.push([1, c.id, k, 'draft', e, a]);
    fields++;
    return `<tr><td class="k">${esc(k)}<br><span class="st">draft</span></td><td dir="ltr" lang="en">${md(e)}</td><td dir="rtl" lang="ar">${a ? md(a) : '<i>(no Arabic text yet)</i>'}</td></tr>`;
  }).join('');
  return `<article class="pg" id="c${i}"><h2>${esc(c.label)} <span class="cnt">priority 1 · new city page</span></h2><p class="url">${esc(c.url.en)} &nbsp;&rarr;&nbsp; <span dir="ltr">${esc(c.url.ar)}</span> <span class="cnt">content/cities/index.js</span></p><table><tr><th>Field</th><th>English source</th><th>Arabic draft</th></tr>${rows}</table></article>`;
});
const CITY_UI = [
  ['Part of', 'ضمن خدمة', 'City pages: related-links block heading (new, in lib/city-pages.js)'], ['Also available in', 'متاح أيضًا في', 'City pages: other cities (new)'],
  ['More services in', 'خدمات أخرى في', 'City pages: other services in this city (new)'], ['Locations', 'المواقع', 'Footer list of city pages (new)'],
  ...CITIES.SA_PAGES.flatMap((p) => p.extraLinks).filter((l, i, a) => a.findIndex((x) => x.id === l.id) === i).map((l) => [l.en, l.ar, 'City pages: link to the related service (new)']),
];

// Terms: page names (English and Arabic, from the nav labels) and the Arabic target search terms, exactly as they are used in the drafts.
const terms = pages.filter((p) => p.fields['nav.label'] && p.fields['nav.label'].ar.text).map((p) => `<tr><td dir="ltr">${esc(p.fields['nav.label'].en.text)}</td><td dir="rtl" lang="ar">${esc(p.fields['nav.label'].ar.text)}</td></tr>`).join('');
const kw = Object.entries(KW).map(([id, v]) => `<tr><td dir="ltr">${esc((v.en || []).join(', '))}</td><td dir="rtl" lang="ar">${esc((v.ar || []).join('، '))}</td><td>${esc(id)}</td></tr>`).join('');
const UIROWS = [
  ['Skip to main content', 'انتقل إلى المحتوى الرئيسي', 'Skip link at the top of every page (new, in code)'],
  ['Cookie settings', 'إعدادات ملفات تعريف الارتباط', 'Footer link that reopens the cookie choice (new, in code)'],
  ['Home', 'الرئيسية', 'Breadcrumb'], ['On this page', 'في هذه الصفحة', 'Contents label'], ['Services in this category', 'الخدمات في هذه الفئة', 'Hub card heading'],
  ['More in this category', 'المزيد في هذه الفئة', 'Service page card heading'], ['View this service', 'اقرأ المزيد عن الخدمة', 'Card link'], ['Message us on WhatsApp', 'راسلنا على واتساب', 'Button'],
  ['That phone number doesn’t look right. Use 7 to 15 digits; a leading + is fine.', 'رقم الهاتف غير صحيح. استخدم من 7 إلى 15 رقمًا، ويمكن أن يبدأ بعلامة +.', 'Saudi contact and audit forms, phone error (new, in lib/lead-validation.js)'],
  ['How it works', 'كيف نعمل', 'Service page strip heading (new, in code)'], ['Contact us', 'تواصل معنا', 'Step 1 title (new, in code)'], ['Send a message through the form or on WhatsApp.', 'تواصل معنا عبر النموذج أو واتساب.', 'Step 1 text (new; same wording as the approved-for-review Arabic answers)'],
  ['Agree the scope', 'نتفق على النطاق', 'Step 2 title (new, in code)'], ['We reply with the next step and agree the scope with you in writing before work starts.', 'نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء العمل.', 'Step 2 text (new)'],
  ['Remote delivery', 'تسليم عن بُعد', 'Step 3 title (new, in code)'], ['Our team in India delivers the work remotely.', 'يُنفَّذ العمل عن بُعد بواسطة فريقنا في الهند.', 'Step 3 text (new)'],
    ['Guides and articles', 'أدلة ومقالات', 'Blog heading'], ['Read this guide', 'اقرأ الدليل', 'Card link'],
].concat(CITY_UI).concat(require('../lib/sa-home-copy.js').reviewRows()).concat(require('../content/sa/services/index.js').reviewRows()).concat(require('../content/sa/pages/index.js').reviewRows());
const UIP = UIROWS.map((r) => [...r, uiPrio(r)]).sort((x, y) => x[3] - y[3]); // [English, Arabic, where, priority]
const UI = UIP.map(([e, a, w, pr]) => `<tr><td dir="ltr">${esc(e)}</td><td dir="rtl" lang="ar">${esc(a)}</td><td>${esc(w)}</td><td>P${pr}</td></tr>`).join('');
const css = (fs.readFileSync(path.join(__dirname, 'build-batch-a.js'), 'utf8').match(/<style>[\s\S]*?<\/style>/) || [''])[0];
const html = `<title>Arabic Review Package</title>
<meta name="claude:viewport-fit-sides" content="cover">
${css}
<style>table.t td,table.t th{padding:6px 10px}.pg table td{font-size:15px;line-height:1.7}.pg td.k{width:14%;font:12px ui-monospace,Consolas,monospace;color:var(--mute)}.st{font:11px system-ui;text-transform:uppercase;letter-spacing:.06em}.pg th{width:auto}.pg td[dir=rtl]{font-family:"Segoe UI",Tahoma,Arial,sans-serif;font-size:16.5px}ol li{margin:6px 0}</style>
<div class="w"><h1>Arabic review package for the native Saudi reviewer</h1>
<p class="mute">Pride Hire's Saudi website, ${pages.length} content pages plus ${citySets.length} new city pages, English source beside the Arabic draft, as in the content files on ${new Date().toISOString().slice(0, 10)}. ${fields} fields. Every Arabic field is a <b>draft</b> and unapproved: nothing in this package approves anything.</p>
<article class="hub"><header><span class="n">Instructions</span><h2>What we ask you to do</h2></header><ol>
<li>Read each Arabic draft against its English source. The English is the source of meaning; where a pair of pages differs in meaning, please tell us which is wrong.</li>
<li>Judge whether it reads as natural, professional Saudi business Arabic (formal, clear, not word-for-word translation). Mark anything awkward, too literal, or wrong in tone for a Saudi business audience.</li>
<li>Check meaning and claims: the Arabic must say no more and no less than the English (no added promises, guarantees, prices or results).</li>
<li>Check terminology against the terms table below. If you prefer another standard term, give it once and we will apply it everywhere.</li>
<li>Check form: punctuation and numerals, spelling, the way Latin brand names (Google Ads, Meta, WhatsApp, QR, SEO) sit inside right-to-left text, and that buttons and headings are not too long.</li>
<li>Search wording: the Arabic target terms below are the phrases each page is meant to be found for. Tell us if Saudi searchers would use a different phrase.</li>
<li>Return your feedback as a list: the page, the field key (first column), the current Arabic and your corrected Arabic. Do not edit any file; the site owner applies approved changes with the content tooling and approves each page.</li>
</ol>
<p class="mute">Please also review the interface strings in the third table: they are written in the site's code, not in the content files.</p></article>
<article class="hub"><header><span class="n">Terms</span><h2>Page names, English and Arabic</h2></header><table class="t">${terms}</table></article>
<article class="hub"><header><span class="n">Search terms</span><h2>Target search phrases per page (volumes are not measured)</h2></header><table class="t">${kw}</table></article>
<article class="hub"><header><span class="n">Interface strings</span><h2>Labels written in code</h2></header><table class="t">${UI}</table></article>
${sections.concat(citySections).join('\n')}
</div>
`;
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
// The same rows as a spreadsheet next to the HTML (same name, .xlsx): sheets Pages, Interface strings, Terms, Search terms.
const xlsxOut = out.replace(/\.html?$/i, '') + '.xlsx';
const { writeXlsx } = require('./xlsx-lite.js');
PAGEROWS.sort((x, y) => x[0] - y[0]); // stable: by priority, page order kept inside each priority
writeXlsx(xlsxOut, [
  { name: 'Pages', header: ['Priority', 'Page', 'Field', 'Arabic status', 'English source', 'Arabic draft', 'Reviewer correction', 'Notes'], rows: PAGEROWS.map((r) => [...r, '', '']), widths: [9, 26, 24, 12, 60, 60, 50, 30] },
  { name: 'Interface strings', header: ['Priority', 'English', 'Arabic draft', 'Where used', 'Reviewer correction', 'Notes'], rows: UIP.map(([e, a, w, pr]) => [pr, e, a, w, '', '']), widths: [9, 60, 60, 40, 50, 30] },
  { name: 'Terms', header: ['English', 'Arabic draft'], rows: pages.filter((p) => p.fields['nav.label'] && p.fields['nav.label'].ar.text).map((p) => [p.fields['nav.label'].en.text, p.fields['nav.label'].ar.text]), widths: [50, 50] },
  { name: 'Search terms', header: ['English', 'Arabic draft', 'Page'], rows: Object.entries(KW).map(([id, v]) => [(v.en || []).join(', '), (v.ar || []).join('، '), id]), widths: [50, 50, 30] },
]);
const cnt = (rows, i) => [1, 2, 3].map((p) => rows.filter((r) => r[i] === p).length);
const cp = cnt(PAGEROWS, 0), cu = cnt(UIP, 3);
console.log([1, 2, 3].map((p, i) => `priority ${p}: ${cp[i] + cu[i]} rows (${cp[i]} page fields + ${cu[i]} interface strings)`).join('\n'));
console.log(`rows to review: ${PAGEROWS.length} page fields + ${UIROWS.length} interface strings = ${PAGEROWS.length + UIROWS.length} (spreadsheet: ${xlsxOut})`);
console.log(`wrote ${out} (${Math.round(html.length / 1024)} KB): ${pages.length} pages, ${fields} fields, ${empty} without Arabic, ${nonDraft} Arabic fields NOT draft`);
process.exit(nonDraft ? 1 : 0);
