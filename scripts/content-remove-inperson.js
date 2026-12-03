#!/usr/bin/env node
/**
 * Removes the unconfirmed Al Khobar in-person-meeting wording from the existing Saudi pages (owner instruction, 2026-11-30:
 * "Do not claim Al Khobar in-person meeting availability. Remove that wording from launch copy until separately confirmed").
 *   node scripts/content-remove-inperson.js           dry run
 *   node scripts/content-remove-inperson.js --apply   writes content/sa/<page>.json
 * Each edit is an EXACT old -> new text replacement (refuses if the current text differs). An edited field goes back to `draft` in the edited
 * language, its previous text and review state are kept in `history`, so it needs the owner's approval again. Nothing is approved here.
 * The hub is NOT touched here: its homepage copy is rewritten as part of the homepage record.
 */
const C = require('../lib/content-review.js');
const APPLY = process.argv.includes('--apply');
const SECTION_EN_OLD = 'Remotely, by phone and WhatsApp. Our team works from India. If you would rather meet in person, in-person meetings are available through our partner in Al Khobar. Because the work is delivered online, it makes no difference to how we work whether you are in Al Khobar, Dammam, Dhahran or elsewhere in the Eastern Province.';
const SECTION_EN_NEW = 'Remotely, by phone and WhatsApp. Our team works from India. Because the work is delivered online, it makes no difference to how we work whether you are in Al Khobar, Dammam, Dhahran or elsewhere in the Eastern Province. We agree the scope and the deliverables with you in writing before work starts.';
const SECTION_AR_OLD = 'عن بُعد، عبر الهاتف وواتساب. يعمل فريقنا من الهند. وإذا فضّلت اللقاء حضوريًا، فاللقاءات الحضورية متاحة عبر شريكنا في الخبر. ولأن العمل يُنجز عبر الإنترنت، فلا فرق في طريقة عملنا سواء كنت في الخبر أو الدمام أو الظهران أو في أي مكان آخر من المنطقة الشرقية.';
const SECTION_AR_NEW = 'عن بُعد، عبر الهاتف وواتساب. يعمل فريقنا من الهند. ولأن العمل يُنجز عبر الإنترنت، فلا فرق في طريقة عملنا سواء كنت في الخبر أو الدمام أو الظهران أو في أي مكان آخر من المنطقة الشرقية. ونتفق معك كتابةً على النطاق والمخرجات قبل بدء العمل.';

const EDITS = [
  ['business-automation', 'sections.6.answer', SECTION_EN_OLD, SECTION_EN_NEW, SECTION_AR_OLD, SECTION_AR_NEW],
  ['graphic-design', 'sections.7.answer', SECTION_EN_OLD, SECTION_EN_NEW, SECTION_AR_OLD, SECTION_AR_NEW],
  ['restaurant-digital-menu', 'sections.7.answer', SECTION_EN_OLD, SECTION_EN_NEW, SECTION_AR_OLD, SECTION_AR_NEW],
  ['web-development', 'sections.5.answer', SECTION_EN_OLD, SECTION_EN_NEW, SECTION_AR_OLD, SECTION_AR_NEW],
  ['contact', 'remote',
    'We work remotely from India, and in person through our partner in Al Khobar.', 'We work remotely from India.',
    'نعمل عن بُعد من الهند، وحضوريًا عبر شريكنا في الخبر.', 'نعمل عن بُعد من الهند.'],
  ['web-development', 'answer',
    'Pride Hire designs and builds websites for businesses in Al Khobar, Dammam and Dhahran: company sites, landing pages and online stores, in English or Arabic. We work remotely from India, with in-person meetings available through our partner in Al Khobar. We agree the scope with you in writing before work starts.',
    'Pride Hire designs and builds websites for businesses in Al Khobar, Dammam and Dhahran: company sites, landing pages and online stores, in English or Arabic. We work remotely from India and agree the scope with you in writing before work starts. Tell us what your business does and who your customers are.',
    'تصمم Pride Hire وتبني مواقع إلكترونية للشركات في الخبر والدمام والظهران: مواقع شركات وصفحات هبوط ومتاجر إلكترونية، بالعربية أو الإنجليزية. نعمل عن بُعد من الهند، ويمكن ترتيب اللقاءات الحضورية عبر شريكنا في الخبر. ونتفق معك كتابةً على نطاق العمل قبل البدء.',
    'تصمم Pride Hire وتبني مواقع إلكترونية للشركات في الخبر والدمام والظهران: مواقع شركات وصفحات هبوط ومتاجر إلكترونية، بالعربية أو الإنجليزية. نعمل عن بُعد من الهند ونتفق معك كتابةً على نطاق العمل قبل البدء. أخبرنا بما يقدمه نشاطك ومن هم عملاؤك.'],
];
const words = (t) => C.stripLinks(t).trim().split(/\s+/).length;
let bad = 0;
const byPage = {};
for (const [id, key, enOld, enNew, arOld, arNew] of EDITS) {
  const page = (byPage[id] = byPage[id] || C.loadPage(id, 'sa'));
  const f = page.fields[key];
  for (const [lang, o, n] of [['en', enOld, enNew], ['ar', arOld, arNew]]) {
    const e = f[lang];
    if (e.text !== o) { console.log(`REFUSE ${id}.${key}.${lang}: current text differs from the expected old text`); bad++; continue; }
    if (lang === 'en' && f.words && (words(n) < f.words[0] || words(n) > f.words[1])) { console.log(`REFUSE ${id}.${key}.en: new text ${words(n)} words (need ${f.words[0]}-${f.words[1]})`); bad++; continue; }
    console.log(`${APPLY ? 'EDIT  ' : 'WOULD '} ${id}.${key}.${lang}  (${e.reviewStatus} -> draft)  ${lang === 'en' ? words(n) + ' words' : ''}`);
    if (!APPLY) continue;
    e.history = e.history || [];
    e.history.push({ text: e.text, replacedAt: new Date().toISOString(), by: 'content-remove-inperson',
      previous: { reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt } });
    e.text = n; e.reviewStatus = 'draft'; e.reviewedBy = null; e.reviewedAt = null; e.approvedBy = null; e.approvedAt = null;
  }
}
if (bad) { console.log(`\n${bad} refusal(s); nothing written.`); process.exit(2); }
if (APPLY) { for (const id of Object.keys(byPage)) C.savePage(byPage[id]); console.log(`\nWrote ${Object.keys(byPage).length} page(s).`); }
else console.log('\nDry run only. Re-run with --apply.');
