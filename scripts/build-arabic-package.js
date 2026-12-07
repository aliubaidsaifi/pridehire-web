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
const ids = C.listPageIds('sa');
const pages = ids.map((id) => C.loadPage(id, 'sa'));
const label = (p) => (p.fields['nav.label'] && p.fields['nav.label'].en.text) || p.id || '';
const KW = require('./data/sa-keyword-targets.js');

let fields = 0, empty = 0, nonDraft = 0;
const sections = pages.map((p, i) => {
  const rows = Object.entries(p.fields).map(([k, f]) => {
    const en = f.en && typeof f.en.text === 'string' ? f.en.text : '', ar = f.ar && typeof f.ar.text === 'string' ? f.ar.text : '';
    if (!en && !ar) return '';
    fields++; if (!ar) empty++; if (f.ar && f.ar.reviewStatus !== 'draft') nonDraft++;
    return `<tr><td class="k">${esc(k)}<br><span class="st">${esc((f.ar && f.ar.reviewStatus) || '')}</span></td><td dir="ltr" lang="en">${md(en)}</td><td dir="rtl" lang="ar">${ar ? md(ar) : '<i>(no Arabic text yet)</i>'}</td></tr>`;
  }).join('');
  return `<article class="pg" id="p${i}"><h2>${esc(label(p) || ids[i])}</h2><p class="url">${esc(p.paths.en)} &nbsp;&rarr;&nbsp; <span dir="ltr">${esc(p.paths.ar || '')}</span> <span class="cnt">content/sa/${esc(ids[i])}.json</span></p><table><tr><th>Field</th><th>English source</th><th>Arabic draft</th></tr>${rows}</table></article>`;
});

// Terms: page names (English and Arabic, from the nav labels) and the Arabic target search terms, exactly as they are used in the drafts.
const terms = pages.filter((p) => p.fields['nav.label'] && p.fields['nav.label'].ar.text).map((p) => `<tr><td dir="ltr">${esc(p.fields['nav.label'].en.text)}</td><td dir="rtl" lang="ar">${esc(p.fields['nav.label'].ar.text)}</td></tr>`).join('');
const kw = Object.entries(KW).map(([id, v]) => `<tr><td dir="ltr">${esc((v.en || []).join(', '))}</td><td dir="rtl" lang="ar">${esc((v.ar || []).join('، '))}</td><td>${esc(id)}</td></tr>`).join('');
const UI = [
  ['Skip to main content', 'انتقل إلى المحتوى الرئيسي', 'Skip link at the top of every page (new, in code)'],
  ['Cookie settings', 'إعدادات ملفات تعريف الارتباط', 'Footer link that reopens the cookie choice (new, in code)'],
  ['Home', 'الرئيسية', 'Breadcrumb'], ['On this page', 'في هذه الصفحة', 'Contents label'], ['Services in this category', 'الخدمات في هذه الفئة', 'Hub card heading'],
  ['More in this category', 'المزيد في هذه الفئة', 'Service page card heading'], ['View this service', 'اقرأ المزيد عن الخدمة', 'Card link'], ['Message us on WhatsApp', 'راسلنا على واتساب', 'Button'],
  ['That phone number doesn’t look right. Use 7 to 15 digits; a leading + is fine.', 'رقم الهاتف غير صحيح. استخدم من 7 إلى 15 رقمًا، ويمكن أن يبدأ بعلامة +.', 'Saudi contact and audit forms, phone error (new, in lib/lead-validation.js)'],
  ['How it works', 'كيف نعمل', 'Service page strip heading (new, in code)'], ['Contact us', 'تواصل معنا', 'Step 1 title (new, in code)'], ['Send a message through the form or on WhatsApp.', 'تواصل معنا عبر النموذج أو واتساب.', 'Step 1 text (new; same wording as the approved-for-review Arabic answers)'],
  ['Agree the scope', 'نتفق على النطاق', 'Step 2 title (new, in code)'], ['We reply with the next step and agree the scope with you in writing before work starts.', 'نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء العمل.', 'Step 2 text (new)'],
  ['Remote delivery', 'تسليم عن بُعد', 'Step 3 title (new, in code)'], ['Our team in India delivers the work remotely.', 'يُنفَّذ العمل عن بُعد بواسطة فريقنا في الهند.', 'Step 3 text (new)'],
    ['Guides and articles', 'أدلة ومقالات', 'Blog heading'], ['Read this guide', 'اقرأ الدليل', 'Card link'],
].concat(require('../lib/sa-home-copy.js').reviewRows()).map(([e, a, w]) => `<tr><td dir="ltr">${esc(e)}</td><td dir="rtl" lang="ar">${esc(a)}</td><td>${esc(w)}</td></tr>`).join('');
const css = (fs.readFileSync(path.join(__dirname, 'build-batch-a.js'), 'utf8').match(/<style>[\s\S]*?<\/style>/) || [''])[0];
const html = `<title>Arabic Review Package</title>
<meta name="claude:viewport-fit-sides" content="cover">
${css}
<style>table.t td,table.t th{padding:6px 10px}.pg table td{font-size:15px;line-height:1.7}.pg td.k{width:14%;font:12px ui-monospace,Consolas,monospace;color:var(--mute)}.st{font:11px system-ui;text-transform:uppercase;letter-spacing:.06em}.pg th{width:auto}.pg td[dir=rtl]{font-family:"Segoe UI",Tahoma,Arial,sans-serif;font-size:16.5px}ol li{margin:6px 0}</style>
<div class="w"><h1>Arabic review package for the native Saudi reviewer</h1>
<p class="mute">Pride Hire's Saudi website, ${pages.length} pages, English source beside the Arabic draft, as in the content files on ${new Date().toISOString().slice(0, 10)}. ${fields} fields. Every Arabic field is a <b>draft</b> and unapproved: nothing in this package approves anything.</p>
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
${sections.join('\n')}
</div>
`;
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`wrote ${out} (${Math.round(html.length / 1024)} KB): ${pages.length} pages, ${fields} fields, ${empty} without Arabic, ${nonDraft} Arabic fields NOT draft`);
process.exit(nonDraft ? 1 : 0);
