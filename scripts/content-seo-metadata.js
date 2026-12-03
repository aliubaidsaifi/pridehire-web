#!/usr/bin/env node
// SEO metadata tweaks found by scripts/audit-seo-metadata.js: put each page's own keyword into its description (and shorten one over-long title), in English
// and Arabic. Only fields that are `draft` in the language being edited are changed (an approved field is never touched), previous text goes to history, nothing is approved.
//   node scripts/content-seo-metadata.js [--apply]
const C = require('../lib/content-review.js');
const APPLY = process.argv.includes('--apply');
const E = [
  ['website-software-development', 'meta.description', 'Website development for Saudi businesses: corporate and industrial websites, online stores, landing pages and business automation, in English or Arabic.', 'تطوير المواقع للشركات السعودية: مواقع شركات ومواقع صناعية ومتاجر إلكترونية وصفحات هبوط وأتمتة أعمال، بالعربية أو الإنجليزية.'],
  ['industrial-websites', 'meta.description', 'Industrial websites for manufacturers, construction companies and suppliers in Saudi Arabia: clear product pages, quote requests, in English or Arabic.', 'مواقع صناعية للمصانع والمقاولين والموردين في السعودية: صفحات واضحة للمنتجات وطلبات عروض الأسعار، بالعربية أو الإنجليزية.'],
  ['meta-ads', 'meta.description', 'Meta Ads (Facebook and Instagram) for businesses in Saudi Arabia: audience planning, ad design, campaign management and tracking, in Arabic and English.', 'إعلانات ميتا (فيسبوك وإنستغرام) للشركات في السعودية: تخطيط الجمهور وتصميم الإعلانات وإدارة الحملات والتتبع، بالعربية والإنجليزية.'],
  ['graphic-design', 'meta.title', 'Graphic Design | Logos & Brand Identity | Saudi Arabia', null],
  ['graphic-design', 'meta.description', 'Graphic design for businesses in Saudi Arabia: logos, brand identities, social media graphics and 3D menu cards. Digital design only.', 'التصميم الجرافيكي للشركات في السعودية: شعارات وهويات بصرية وتصاميم وسائل التواصل وقوائم طعام ثلاثية الأبعاد. تصميم رقمي فقط.'],
  ['web-development', 'meta.description', 'Website development for businesses in Saudi Arabia: business websites, landing pages and online stores, built in English or Arabic.', 'تطوير المواقع للشركات في السعودية: مواقع شركات وصفحات هبوط ومتاجر إلكترونية، بالعربية أو الإنجليزية.'],
  ['business-automation', 'meta.description', 'Business automation and custom AI agents for businesses in Saudi Arabia: connected tools, automated WhatsApp and lead handling.', 'أتمتة الأعمال ووكلاء ذكاء اصطناعي مخصصون للشركات في السعودية: ربط الأدوات وأتمتة واتساب والتعامل مع العملاء المحتملين.'],
  ['ai-visibility', 'meta.description', null, 'كيف يجد ChatGPT وGemini وPerplexity محتوى الويب ويستشهدون به، وما نستطيع التأثير فيه، وماذا يشمل الظهور في الذكاء الاصطناعي للشركات السعودية.'],
];
const pages = {}; let n = 0, bad = 0;
for (const [id, key, en, ar] of E) {
  const page = (pages[id] = pages[id] || C.loadPage(id, 'sa')); const f = page.fields[key];
  for (const [lang, txt] of [['en', en], ['ar', ar]]) {
    if (txt === null) continue; const e = f[lang];
    if (e.reviewStatus !== 'draft') { console.log(`REFUSE ${id}.${key}.${lang}: not draft (${e.reviewStatus})`); bad++; continue; }
    if (key === 'meta.description' && txt.length > 160) { console.log(`REFUSE ${id}.${key}.${lang}: ${txt.length} chars`); bad++; continue; }
    if (e.text === txt) continue;
    console.log(`${APPLY ? 'EDIT ' : 'WOULD'} ${id}.${key}.${lang} (${txt.length} chars)`); n++;
    if (APPLY) { e.history = e.history || []; e.history.push({ text: e.text, replacedAt: new Date().toISOString(), by: 'content-seo-metadata', previous: { reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt } }); e.text = txt; }
  }
}
if (bad) process.exit(2);
for (const id of Object.keys(pages)) { const v = C.validatePage(pages[id]); if (v.errors.length) { v.errors.forEach((x) => console.log('ERROR ' + id + ' ' + x)); process.exit(2); } }
if (APPLY) { for (const id of Object.keys(pages)) C.savePage(pages[id]); console.log(`saved (${n} change(s))`); } else console.log(`dry run (${n} change(s))`);
