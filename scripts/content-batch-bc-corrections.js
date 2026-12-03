#!/usr/bin/env node
/**
 * The owner's Batch A decisions (2026-12-01) applied to the service pages that carry the same unconfirmed commitments (Batches B and C), so they are not
 * reviewed twice: SEO/ad reporting and schedules, the fee structure, "tracking first", revision rounds and draft cycles, specific B2B deliverables, and
 * Arabic ad/design capability. Commitments are removed or softened; replacements reuse only confirmed facts (scope agreed in writing before work starts,
 * remote delivery, contact by form or WhatsApp). English and Arabic change together; old text goes to `history`; fields stay `draft`; nothing is approved.
 *   node scripts/content-batch-bc-corrections.js [--apply]
 */
const C = require('../lib/content-review.js');
const APPLY = process.argv.includes('--apply');
const wc = (t) => C.stripLinks(t).trim().split(/\s+/).length;
const E = [
  ['google-ads', 'meta.description',
    'Google Ads campaigns for businesses in Saudi Arabia, in Arabic and English: keyword research, ads, landing pages, conversion tracking and clear reports.',
    'Google Ads campaigns for businesses in Saudi Arabia, in Arabic and English: keyword research, ads, landing pages and conversion tracking.',
    'حملات إعلانات جوجل للشركات في السعودية بالعربية والإنجليزية: بحث عن الكلمات المفتاحية وإعلانات وصفحات هبوط وتتبع للتحويلات.'],
  ['google-ads', 'answer',
    'Google Ads shows your business to people at the moment they search for what you sell. We plan, set up and manage Google Ads campaigns for businesses in Saudi Arabia, in Arabic and English, with conversion tracking and clear reports, and we promise no specific results.',
    'Google Ads shows your business to people at the moment they search for what you sell. We plan, set up and manage Google Ads campaigns for businesses in Saudi Arabia, in Arabic and English, with conversion tracking, and we promise no specific results.',
    'تعرض إعلانات جوجل نشاطك على الناس لحظة بحثهم عما تبيعه. نخطط حملات إعلانات جوجل ونعدّها ونديرها للشركات في السعودية، بالعربية والإنجليزية، مع تتبع للتحويلات، ولا نعد بنتائج محددة.'],
  ['google-ads', 'sections.3.answer',
    'Keyword research, campaign set-up, ad writing, a suitable landing page, conversion tracking and regular reports. We agree the exact scope in writing before work starts, and you pay the advertising budget directly to Google. Reports arrive on a schedule we agree with you.',
    'Keyword research, campaign set-up, ad writing, a suitable landing page and conversion tracking. We agree the exact scope in writing before work starts. The advertising budget itself is spent on Google. Each service page explains what that service covers. Ask us if anything is unclear before you commit.',
    'بحث عن الكلمات المفتاحية وإعداد الحملات وكتابة الإعلانات وصفحة هبوط مناسبة وتتبع التحويلات. نتفق كتابةً على النطاق بالتحديد قبل بدء العمل. وتُنفَق ميزانية الإعلانات نفسها على جوجل. واسألنا قبل أن تلتزم إن كان أي أمر غير واضح.'],
  ['google-ads', 'sections.4.answer',
    'We set up tracking first, so each form submission and WhatsApp click is recorded against its campaign. Reports then show what was spent and what enquiries came in. We do not claim results that cannot be measured. If something is not working, we say so and change it.',
    'Where tracking is part of the agreed scope, each form submission and WhatsApp click is recorded against its campaign, so you can see which enquiries came in. We do not claim results that cannot be measured. If something is not working, we say so and change it.',
    'حيث يكون التتبع جزءًا من النطاق المتفق عليه، يُسجَّل كل نموذج مرسل ونقرة على واتساب مقابل حملته، لتعرف الاستفسارات التي وصلت. ولا ندّعي نتائج لا يمكن قياسها. وإذا لم ينجح شيء نقول ذلك ونغيّره.'],
  ['google-ads', 'sections.8.answer',
    'Contact us through the form or on WhatsApp. We reply with the next step and agree the scope and our fee with you in writing before any campaign starts. We set up tracking first, then the campaign, and the work is done remotely.',
    'Contact us through the form or on WhatsApp. We reply with the next step and agree the scope with you in writing before any campaign starts. The work is done remotely by our team in India. Tell us your goal and the customers you want to reach.',
    'تواصل معنا عبر النموذج أو واتساب. نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء أي حملة. يُنفَّذ العمل عن بُعد بواسطة فريقنا في الهند. أخبرنا بهدفك والعملاء الذين تريد الوصول إليهم.'],
  ['meta-ads', 'sections.2.answer',
    'We start with who your customers are: where they live, their interests, and what they respond to. We then test a small number of audiences and ads and keep what brings enquiries, instead of spreading the budget thinly. Small tests come first, before larger budgets.',
    'We start with who your customers are: where they live, their interests, and what they respond to. We then test a small number of audiences and ads and keep what brings enquiries, instead of spreading the budget thinly. We agree the audience with you before anything runs.',
    'نبدأ بمن هم عملاؤك: أين يعيشون وما اهتماماتهم وما الذي يتفاعلون معه. ثم نختبر عددًا قليلًا من الجماهير والإعلانات ونُبقي ما يجلب استفسارات، بدل توزيع الميزانية على نطاق واسع. ونتفق معك على الجمهور قبل تشغيل أي شيء.'],
  ['meta-ads', 'sections.3.answer',
    'Yes. We can design the images and write the ad text in Arabic or English, working with our [graphic design](/sa/en/graphic-design) service so that the ads match your brand. The images and the words in the ad matter, so we draft both with you before anything runs.',
    'Ad images and ad text are part of what we can prepare, in the languages you need, and we agree this in the scope. Our [graphic design](/sa/en/graphic-design) service can help the ads match your brand. Tell us which languages the ads need, and we confirm in writing what we will deliver before anything runs.',
    'يمكن أن يكون إعداد صور الإعلانات ونصوصها جزءًا من عملنا، باللغات التي تحتاجها، ونتفق على ذلك ضمن النطاق. وقد تساعد خدمة [التصميم الجرافيكي](/sa/ar/graphic-design) في أن تنسجم الإعلانات مع هويتك. أخبرنا باللغات التي تحتاجها الإعلانات، ونؤكد لك كتابةً ما سنسلمه قبل تشغيل أي شيء.'],
  ['meta-ads', 'sections.4.heading',
    'How do you report on the campaigns?', 'How do you measure the campaigns?', 'كيف تقيسون الحملات؟'],
  ['meta-ads', 'sections.4.answer',
    'We set up tracking first and report on what was spent and which enquiries came in, in plain language. You pay the advertising budget directly to Meta. We do not promise a number of leads. Every report is written in plain language, with no jargon.',
    'Where tracking is part of the agreed scope, it shows which enquiries came in and where they came from. The advertising budget itself is spent on Meta. We do not promise a number of leads. We explain what is and is not measured, in plain language.',
    'حيث يكون التتبع جزءًا من النطاق المتفق عليه، فإنه يبين الاستفسارات التي وصلت ومصدرها. وتُنفَق ميزانية الإعلانات نفسها على ميتا. ولا نعد بعدد من العملاء المحتملين. ونوضح ما يُقاس وما لا يُقاس بلغة واضحة.'],
  ['meta-ads', 'sections.8.answer',
    'Contact us through the form or on WhatsApp with your goal. We reply with the next step and agree the scope and our fee with you in writing before any campaign runs. We start with small tests, and the work is delivered remotely.',
    'Contact us through the form or on WhatsApp with your goal. We reply with the next step and agree the scope with you in writing before any campaign runs. The work is delivered remotely. Tell us who your customers are and what you want to promote.',
    'تواصل معنا عبر النموذج أو واتساب بهدفك. نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل تشغيل أي حملة. يُنفَّذ العمل عن بُعد. أخبرنا من هم عملاؤك وما الذي تريد الترويج له.'],
  ['b2b-lead-generation', 'sections.2.answer',
    'We define the type of company and decision-maker you want, then use targeted advertising and a focused enquiry page to reach them. Each enquiry is recorded with where it came from, so you can see what is working. The page speaks to one type of company at a time.',
    'We start by agreeing with you which type of company and which decision-maker you want to reach. What we then build is agreed in the written scope. Where tracking is part of the scope, each enquiry is recorded with where it came from, so you can see what is working.',
    'نبدأ بالاتفاق معك على نوع الشركة وصاحب القرار الذي تريد الوصول إليه. وما نبنيه بعد ذلك يُتفق عليه في النطاق المكتوب. وحيث يكون التتبع جزءًا من النطاق، يُسجَّل كل استفسار مع مصدره، لتعرف ما الذي ينجح.'],
  ['b2b-lead-generation', 'sections.8.answer',
    'Contact us through the form or on WhatsApp and describe who you sell to. We reply with the next step and agree the scope and our fee with you in writing before any campaign starts. The work is delivered remotely by our team in India.',
    'Contact us through the form or on WhatsApp and describe who you sell to. We reply with the next step and agree the scope with you in writing before any campaign starts. The work is delivered remotely by our team in India.',
    'تواصل معنا عبر النموذج أو واتساب وصف لمن تبيع. نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء أي حملة. يُنفَّذ العمل عن بُعد بواسطة فريقنا في الهند.'],
  ['logo-and-branding', 'sections.4.answer',
    'You tell us about your business and customers, we propose a direction, you give feedback, and we refine it. We agree the number of rounds and the scope in writing first, so the process stays clear for both sides. Nothing is final until you approve it.',
    'You tell us about your business and customers, and we agree the scope with you in writing before design begins. What happens between the first proposal and the final files is agreed in that scope, so the process stays clear for both sides. Nothing is final until you approve it.',
    'تخبرنا عن نشاطك وعملائك، ونتفق معك كتابةً على النطاق قبل بدء التصميم. وما يجري بين المقترح الأول والملفات النهائية يُتفق عليه في ذلك النطاق، لتبقى العملية واضحة للطرفين. ولا يُعتمد شيء حتى توافق عليه.'],
  ['logo-and-branding', 'sections.8.answer',
    'Contact us through the form or on WhatsApp. We reply with the next step and agree the scope and the number of revisions with you in writing before design begins. You review drafts, we refine them, and the work is delivered remotely.',
    'Contact us through the form or on WhatsApp. We reply with the next step and agree the scope with you in writing before design begins. The work is delivered remotely. Tell us about your business and which languages the logo needs.',
    'تواصل معنا عبر النموذج أو واتساب. نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء التصميم. يُنفَّذ العمل عن بُعد. أخبرنا عن نشاطك وباللغات التي يحتاجها الشعار.'],
];
const pages = {}; let bad = 0, n = 0;
for (const [id, key, enOld, enNew, arNew] of E) {
  const page = (pages[id] = pages[id] || C.loadPage(id, 'sa')); const f = page.fields[key];
  if (f.en.text !== enOld) { console.log(`REFUSE ${id}.${key}: English text differs from the expected old text`); bad++; continue; }
  if (f.en.reviewStatus !== 'draft' || f.ar.reviewStatus !== 'draft') { console.log(`REFUSE ${id}.${key}: not draft`); bad++; continue; }
  if (f.words) { const w = wc(enNew); if (w < f.words[0] || w > f.words[1]) { console.log(`REFUSE ${id}.${key}: ${w} words (need ${f.words[0]}-${f.words[1]})`); bad++; continue; } }
  if (key === 'meta.description' && enNew.length > 160) { console.log(`REFUSE ${id}.${key}: ${enNew.length} chars`); bad++; continue; }
  console.log(`${APPLY ? 'EDIT ' : 'WOULD'} ${id}.${key} (${wc(enNew)} words)`); n++;
  if (!APPLY) continue;
  for (const [lang, txt] of [['en', enNew], ['ar', arNew]]) { const e = f[lang]; e.history = e.history || []; e.history.push({ text: e.text, replacedAt: new Date().toISOString(), by: 'content-batch-bc-corrections', previous: { reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt } }); e.text = txt; }
}
if (bad) { console.log(`\n${bad} refusal(s); nothing written.`); process.exit(2); }
for (const id of Object.keys(pages)) { const v = C.validatePage(pages[id]); if (v.errors.length) { v.errors.forEach((x) => console.log(`ERROR ${id}: ${x}`)); process.exit(2); } }
if (APPLY) { for (const id of Object.keys(pages)) C.savePage(pages[id]); console.log(`\nsaved ${n} field(s) in ${Object.keys(pages).length} pages (all still draft)`); } else console.log(`\ndry run: ${n} field(s)`);
