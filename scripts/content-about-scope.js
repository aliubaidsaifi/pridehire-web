#!/usr/bin/env node
// Aligns two About-page answers with the four approved categories (they still listed the old four services). Exact old -> new replacement, history kept,
// edited fields return to draft, nothing approved.  node scripts/content-about-scope.js [--apply]
const C = require('../lib/content-review.js');
const APPLY = process.argv.includes('--apply');
const page = C.loadPage('about', 'sa');
const wc = (t) => C.stripLinks(t).trim().split(/\s+/).length;
const EDITS = [
  ['answer',
    'Pride Hire is an Indian digital agency. We build websites and digital menus, automate business workflows with AI agents, and do digital design for businesses in Saudi Arabia. We work remotely.',
    'Pride Hire is an Indian digital agency. We build websites and software, improve search visibility, run Google and Meta ad campaigns, and design brand material for businesses in Saudi Arabia. We work remotely from India, and everything we deliver is digital.',
    'Pride Hire وكالة رقمية هندية. نبني المواقع والبرمجيات، ونحسّن الظهور في البحث، وندير حملات إعلانات جوجل وميتا، ونصمم المواد البصرية للشركات في المملكة العربية السعودية. نعمل عن بُعد من الهند، وكل ما نسلمه رقمي.'],
  ['sections.2.answer',
    'We offer four services: [website development](/sa/en/web-development), [digital menus for restaurants](/sa/en/restaurant-menu-design), [business automation and AI agents](/sa/en/business-automation), and [digital graphic design](/sa/en/graphic-design). Design is digital only, and we do not print. You can hire us for one service or combine them.',
    'We offer four categories of service: [website and software development](/sa/en/website-software-development), [SEO and digital growth](/sa/en/seo-digital-growth), [performance marketing and lead generation](/sa/en/performance-marketing-lead-generation), and [creative and branding solutions](/sa/en/creative-branding). Everything is digital, and we do not print. You can hire us for one service or combine them.',
    'نقدم أربع فئات من الخدمات: [تطوير المواقع والبرمجيات](/sa/ar/website-software-development) و[السيو والنمو الرقمي](/sa/ar/seo-digital-growth) و[التسويق بالأداء وتوليد العملاء المحتملين](/sa/ar/performance-marketing-lead-generation) و[الحلول الإبداعية والهوية البصرية](/sa/ar/creative-branding). وكل شيء رقمي، ونحن لا نطبع. ويمكنك طلب خدمة واحدة أو الجمع بينها.'],
];
let bad = 0;
for (const [key, enOld, enNew, arNew] of EDITS) {
  const f = page.fields[key];
  if (f.en.text !== enOld) { console.log(`REFUSE ${key}: English text differs from the expected old text`); bad++; continue; }
  if (f.words && (wc(enNew) < f.words[0] || wc(enNew) > f.words[1])) { console.log(`REFUSE ${key}: ${wc(enNew)} words`); bad++; continue; }
  console.log(`${APPLY ? 'EDIT ' : 'WOULD'} about.${key} (en ${f.en.reviewStatus} -> draft; ar -> draft), ${wc(enNew)} words`);
  if (!APPLY) continue;
  for (const [lang, txt] of [['en', enNew], ['ar', arNew]]) {
    const e = f[lang]; e.history = e.history || [];
    e.history.push({ text: e.text, replacedAt: new Date().toISOString(), by: 'content-about-scope', previous: { reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt } });
    e.text = txt; e.reviewStatus = 'draft'; e.reviewedBy = null; e.reviewedAt = null; e.approvedBy = null; e.approvedAt = null;
  }
}
if (bad) process.exit(2);
const v = C.validatePage(page); if (v.errors.length) { v.errors.forEach((e) => console.log('ERROR ' + e)); process.exit(2); }
if (APPLY) { C.savePage(page); console.log('saved'); }
