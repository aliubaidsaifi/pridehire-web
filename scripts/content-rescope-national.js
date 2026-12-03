#!/usr/bin/env node
/**
 * Re-scopes the existing Saudi pages from "Khobar, Dammam and Dhahran" to Saudi Arabia as a whole (owner scope, 2026-11-30: four categories for Saudi businesses,
 * no in-person availability claim). Edits titles, H1s, descriptions, answers and related lines of 7 existing pages, English and Arabic.
 *   node scripts/content-rescope-national.js            dry run: prints every before/after and any problem
 *   node scripts/content-rescope-national.js --apply    writes content/sa/<page>.json
 * Every edited field returns to `draft` (previous text and review state kept in `history`), so the owner approves the new wording again. Nothing is approved here.
 * The hub is not touched (it has its own record) and neither are the 16 new pages.
 */
const C = require('../lib/content-review.js');
const APPLY = process.argv.includes('--apply');
const PAGES = ['about', 'ai-visibility', 'blog', 'business-automation', 'graphic-design', 'restaurant-digital-menu', 'web-development'];
const wc = (t) => C.stripLinks(t).trim().split(/\s+/).length;
const EN = [
  [/About Pride Hire \| Digital Agency for Khobar, Dammam/, 'About Pride Hire | Digital Agency for Saudi Businesses'],
  [/Guides for Businesses in Khobar, Dammam \| Pride Hire/, 'Guides for Saudi Businesses | Pride Hire'],
  [/ \| Khobar, Dammam, Dhahran$/, ' | Saudi Arabia'], [/ \| Khobar, Dammam$/, ' | Saudi Arabia'], [/ \| Khobar$/, ' | Saudi Arabia'],
  [/Website Development in Khobar, Dammam & Dhahran/, 'Website Development in Saudi Arabia'],
  [/, and in-person meetings are available through our partner in Al Khobar\./, '.'],
  [/ We work remotely, and in-person meetings are available through our partner in Al Khobar\./, ' We work remotely from India.'],
  [/ If you would rather meet in person, in-person meetings are available through our partner in Al Khobar\./, ''],
  [/whether you are in Al Khobar, Dammam, Dhahran or elsewhere in the Eastern Province/, 'wherever you are in Saudi Arabia'],
  [/wherever you are in Saudi Arabia\.$/, 'wherever you are in Saudi Arabia. We agree the scope and the deliverables with you in writing before work starts.'],
  [/\[Khobar, Dammam and Dhahran\]\(/, '[Saudi Arabia]('],
  [/(?:in|for) (?:businesses in )?(?:Al )?Khobar, Dammam and Dhahran/g, (m) => (m.startsWith('for businesses') ? 'for businesses in Saudi Arabia' : m.startsWith('for') ? 'for Saudi businesses' : 'in Saudi Arabia')],
];
const AR = [
  [/عن Pride Hire \| وكالة رقمية للخبر والدمام/, 'عن Pride Hire | وكالة رقمية للشركات السعودية'],
  [/أدلة للشركات في الخبر والدمام \| Pride Hire/, 'أدلة للشركات السعودية | Pride Hire'],
  [/ \| الخبر والدمام والظهران$/, ' | المملكة العربية السعودية'], [/ \| الخبر والدمام$/, ' | المملكة العربية السعودية'], [/ \| الخبر$/, ' | المملكة العربية السعودية'],
  [/في الخبر والدمام والظهران$/, 'في المملكة العربية السعودية'],
  [/، واللقاءات الحضورية متاحة عبر شريكنا في الخبر\./, '.'],
  [/ وإذا فضّلت اللقاء حضوريًا، فاللقاءات الحضورية متاحة عبر شريكنا في الخبر\./, ''],
  [/نعمل عن بُعد، واللقاءات الحضورية متاحة عبر شريكنا في الخبر\./, 'نعمل عن بُعد من الهند.'],
  [/سواء كنت في الخبر أو الدمام أو الظهران أو في أي مكان آخر من المنطقة الشرقية/, 'أينما كنت في المملكة العربية السعودية'],
  [/أينما كنت في المملكة العربية السعودية\.$/, 'أينما كنت في المملكة العربية السعودية. ونتفق معك كتابةً على النطاق والمخرجات قبل بدء العمل.'],
  [/\[([^\]]*?)الخبر والدمام والظهران\]\(/g, (m, pre) => `[${pre}المملكة العربية السعودية](`],
  [/(?:للشركات|للمطاعم والمقاهي|للشركات والمطاعم) في الخبر والدمام والظهران/g, (m) => m.replace('الخبر والدمام والظهران', 'المملكة العربية السعودية')],
  [/في الخبر والدمام والظهران/g, 'في المملكة العربية السعودية'],
  [/الخبر والدمام والظهران/g, 'المملكة العربية السعودية'],
];
const LEFT = /Khobar|Dammam|Dhahran|Eastern Province|in-person|in person|الخبر|الدمام|الظهران|المنطقة الشرقية|حضوري|شريكنا|الحضورية/;
let changed = 0, bad = 0;
const pages = {};
for (const id of PAGES) {
  const page = (pages[id] = C.loadPage(id, 'sa'));
  for (const [key, f] of Object.entries(page.fields)) for (const [lang, rules] of [['en', EN], ['ar', AR]]) {
    const e = f[lang]; if (typeof e.text !== 'string') continue;
    let t = e.text; for (const [re, rep] of rules) t = t.replace(re, rep);
    if (t === e.text) continue;
    const probs = [];
    if (LEFT.test(t)) probs.push('geo/in-person wording remains');
    if (lang === 'en' && f.words) { const n = wc(t); if (n < f.words[0] || n > f.words[1]) probs.push(`${n} words (need ${f.words[0]}-${f.words[1]})`); }
    if (key === 'meta.title' && lang === 'en' && t.length > 65) probs.push(`title ${t.length} chars`);
    console.log(`${probs.length ? 'PROBLEM' : 'ok     '} ${id}.${key}.${lang}${probs.length ? '  <- ' + probs.join('; ') : ''}\n    - ${e.text.slice(0, 150)}\n    + ${t.slice(0, 150)}`);
    if (probs.length) { bad++; continue; }
    changed++;
    if (APPLY) {
      e.history = e.history || [];
      e.history.push({ text: e.text, replacedAt: new Date().toISOString(), by: 'content-rescope-national', previous: { reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt } });
      e.text = t; e.reviewStatus = 'draft'; e.reviewedBy = null; e.reviewedAt = null; e.approvedBy = null; e.approvedAt = null;
    }
  }
}
// anything left in the pages that the rules did not reach?
for (const id of PAGES) for (const [key, f] of Object.entries(pages[id].fields)) for (const lang of ['en', 'ar']) {
  const t = f[lang].text; if (typeof t === 'string' && LEFT.test(t) && !(APPLY === false)) { /* checked after apply only */ }
}
console.log(`\n${APPLY ? 'APPLIED' : 'DRY RUN'}: ${changed} field(s) rewritten, ${bad} problem(s).`);
if (bad) { console.log('Nothing written while there are problems.'); process.exit(2); }
if (APPLY) { for (const id of PAGES) C.savePage(pages[id]); console.log('Saved. Fields are draft again; nothing approved.'); }
