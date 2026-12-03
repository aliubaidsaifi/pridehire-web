#!/usr/bin/env node
/**
 * Batch A corrections (owner decisions, 2026-12-01) for the four service hubs. English and Arabic are changed together so they stay in step.
 *  - the three repeated sentences are removed (performance marketing Q1, creative Q1 and Q9), meaning kept;
 *  - commitments the owner has not confirmed are removed or softened: phone response hours, adding a second language later, specific SEO reporting and
 *    deliverables, the advertising fee structure, tracking always being set up first, specific B2B lead-generation deliverables, Arabic design capability,
 *    revision rounds. Nothing new is promised: replacement sentences reuse only facts already confirmed (scope agreed in writing before work starts, remote
 *    delivery from India, contact by form or WhatsApp, the free audit).
 *   node scripts/content-batch-a-corrections.js            dry run
 *   node scripts/content-batch-a-corrections.js --apply    writes content/sa/<hub>.json
 * Each change: exact old English text required (refuses otherwise), English 40-60 words for answers, old text kept in `history`, field stays `draft`. Nothing approved.
 */
const C = require('../lib/content-review.js');
const APPLY = process.argv.includes('--apply');
const wc = (t) => C.stripLinks(t).trim().split(/\s+/).length;
const L = (a) => a; // readability

const EDITS = [
  // ───────── website-software-development
  ['website-software-development', 'sections.2.answer',
    'Yes. We build websites in English, in Arabic, or in both languages with a language switch. Arabic pages are laid out right to left, with Arabic headings and page titles, so they read naturally for Saudi visitors. You can start with one language and add the other later.',
    'Yes. We build websites in English, in Arabic, or in both languages with a language switch. Arabic pages are laid out right to left, with Arabic headings and page titles, so they read naturally for Saudi visitors. Tell us which languages you need and we agree it with you in the scope.',
    'نعم. نبني المواقع بالعربية أو بالإنجليزية أو باللغتين مع زر للتبديل بينهما. تُصمَّم الصفحات العربية من اليمين إلى اليسار، بعناوين وعناوين صفحات عربية، لتبدو طبيعية للزائر السعودي. أخبرنا بما تحتاجه من لغات ونتفق عليه معك ضمن النطاق.'],
  ['website-software-development', 'sections.8.answer',
    'You contact us through the form, by phone or on WhatsApp. We reply with the next step and agree the scope with you in writing before any work begins. The work is delivered remotely by our team in India, and we stay in touch as it progresses.',
    'You contact us through the form or on WhatsApp. We reply with the next step and agree the scope with you in writing before any work begins. The work is delivered remotely by our team in India. Tell us what your business does and what you want the website or system to achieve.',
    'تتواصل معنا عبر النموذج أو واتساب. نرد عليك بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء أي عمل. يُنفَّذ العمل عن بُعد بواسطة فريقنا في الهند. أخبرنا بما يقدمه نشاطك وما تريد أن يحققه الموقع أو النظام.'],
  // ───────── seo-digital-growth
  ['seo-digital-growth', 'answer',
    'Pride Hire helps businesses in Saudi Arabia become easier to find on Google and in AI search. We cover technical SEO, Arabic and English SEO, local SEO and AI search visibility. We never promise rankings, and we report only what we can measure.',
    'Pride Hire helps businesses in Saudi Arabia become easier to find on Google and in AI search. We cover technical SEO, Arabic and English SEO, local SEO and AI search visibility. We never promise rankings.',
    'تساعد Pride Hire الشركات في السعودية على أن يسهل العثور عليها في جوجل وفي البحث بالذكاء الاصطناعي. نغطي السيو التقني والسيو العربي والإنجليزي والسيو المحلي والظهور في البحث بالذكاء الاصطناعي. لا نعد بترتيب معين.'],
  ['seo-digital-growth', 'sections.1.answer',
    'We offer [technical SEO](/sa/en/technical-seo), [Arabic SEO](/sa/en/arabic-seo), [local SEO](/sa/en/local-seo) and [AI search visibility](/sa/en/ai-visibility). English SEO is part of our work on every English page, so it does not need a separate service. Each service has its own page explaining what we do and what we need from you.',
    'We offer [technical SEO](/sa/en/technical-seo), [Arabic SEO](/sa/en/arabic-seo), [local SEO](/sa/en/local-seo) and [AI search visibility](/sa/en/ai-visibility). English SEO is covered on this page, so it does not need a separate service. Each service has its own page explaining what we do and what we need from you.',
    'نقدم [السيو التقني](/sa/ar/technical-seo) و[السيو العربي](/sa/ar/arabic-seo) و[السيو المحلي](/sa/ar/local-seo) و[الظهور في البحث بالذكاء الاصطناعي](/sa/ar/ai-visibility). والسيو الإنجليزي مشمول في هذه الصفحة، فلا يحتاج إلى خدمة مستقلة. لكل خدمة صفحة توضح ما نفعله وما نحتاجه منك.'],
  ['seo-digital-growth', 'sections.3.answer',
    'It depends on your competition, your website and your starting point, so we do not give a fixed time. Search results change gradually. We agree what we will do and how we will measure progress, and we report honestly. Progress is shared in plain language.',
    'It depends on your competition, your website and your starting point, so we do not give a fixed time. Search results change gradually. Before any work starts we agree with you in writing what we will do, so you know what to expect from the work.',
    'يعتمد ذلك على المنافسة وعلى موقعك ونقطة البداية، لذلك لا نعطي مدة ثابتة. تتغير نتائج البحث تدريجيًا. وقبل بدء أي عمل نتفق معك كتابةً على ما سننفذه، لتعرف ما تتوقعه من العمل.'],
  ['seo-digital-growth', 'sections.4.answer',
    'No. No one can honestly guarantee a ranking, because search engines decide it and competitors keep changing. We guarantee clear work, clear reporting and no hidden tactics, and we explain every change we make. You will always know what was done and why.',
    'No. No one can honestly guarantee a ranking, because search engines decide it and competitors keep changing. We do not promise rankings. What we can do is look at your site, tell you what we see, and agree with you in writing what work we would do.',
    'لا. لا أحد يستطيع أن يضمن ترتيبًا بصدق، لأن محركات البحث هي التي تقرره والمنافسون يتغيرون باستمرار. نحن لا نعد بترتيب معين. ما نستطيعه هو أن نراجع موقعك ونخبرك بما نراه ونتفق معك كتابةً على العمل الذي سننفذه.'],
  ['seo-digital-growth', 'sections.6.answer',
    'You receive the work we agreed in writing for the service you chose, such as a technical review with the findings explained, improvements to your pages, or an Arabic content plan. We do not promise a ranking, and we explain each change we make.',
    'You receive the work we agree with you in writing for the service you chose, and the written scope lists exactly what is included. We do not promise a ranking. Each service page explains what that service covers, and we confirm the details with you before work starts.',
    'تتسلم العمل الذي نتفق عليه معك كتابةً للخدمة التي اخترتها، ويبين النطاق المكتوب ما هو مشمول بالتحديد. لا نعد بترتيب معين. وتشرح كل صفحة خدمة ما تغطيه، ونؤكد معك التفاصيل قبل بدء العمل.'],
  ['seo-digital-growth', 'sections.7.answer',
    'Your website address, what you sell, who your customers are and which cities or languages matter most. If you already use Google Search Console or Analytics, tell us. If you do not, we will explain what is needed and why.',
    'Your website address, what you sell, who your customers are and which cities or languages matter most. Tell us which tools you already use to follow your website\'s results, if any. We confirm with you what we need before work starts.',
    'عنوان موقعك وما تبيعه ومن هم عملاؤك وأي المدن أو اللغات أهم لك. أخبرنا بالأدوات التي تستخدمها لمتابعة نتائج موقعك، إن وُجدت. ونؤكد معك ما نحتاجه قبل بدء العمل.'],
  // ───────── performance-marketing-lead-generation
  ['performance-marketing-lead-generation', 'answer',
    'Pride Hire runs paid campaigns and sets up lead tracking for businesses in Saudi Arabia. We cover Google Ads, Meta Ads, B2B lead generation, and the WhatsApp, CRM and tracking set-up that shows which campaign brings each enquiry. We report honestly and promise no results.',
    'Pride Hire runs paid campaigns and sets up lead tracking for businesses in Saudi Arabia. We cover Google Ads, Meta Ads, B2B lead generation, and the WhatsApp, CRM and tracking set-up that shows which campaign brings each enquiry. We promise no results.',
    'تدير Pride Hire الحملات الإعلانية المدفوعة وتعد تتبع العملاء المحتملين للشركات في السعودية. نغطي إعلانات جوجل وإعلانات ميتا وتوليد العملاء المحتملين للشركات، وإعداد واتساب والعملاء والتتبع الذي يبين أي حملة جلبت كل استفسار. لا نعد بنتائج.'],
  ['performance-marketing-lead-generation', 'sections.1.answer',
    'We offer [Google Ads](/sa/en/google-ads), [Meta Ads](/sa/en/meta-ads), [B2B lead generation](/sa/en/b2b-lead-generation), and [WhatsApp, CRM and lead tracking](/sa/en/whatsapp-crm-lead-tracking). Each service has its own page, with what is included and how we report. Each service has its own page explaining what is included, how we report and what we need from you.',
    'We offer [Google Ads](/sa/en/google-ads), [Meta Ads](/sa/en/meta-ads), [B2B lead generation](/sa/en/b2b-lead-generation), and [WhatsApp, CRM and lead tracking](/sa/en/whatsapp-crm-lead-tracking). Each service has its own page explaining what is included and what we need from you. You can start with the one closest to your goal and add the others later, when it makes sense for your business.',
    'نقدم [إعلانات جوجل](/sa/ar/google-ads) و[إعلانات ميتا](/sa/ar/meta-ads) و[توليد العملاء المحتملين للشركات](/sa/ar/b2b-lead-generation) و[واتساب والعملاء وتتبع الاستفسارات](/sa/ar/whatsapp-crm-lead-tracking). لكل خدمة صفحة توضح ما تشمله وما نحتاجه منك. ويمكنك البدء بالأقرب إلى هدفك وإضافة الباقي لاحقًا حين يناسب نشاطك.'],
  ['performance-marketing-lead-generation', 'sections.3.answer',
    'You pay the advertising budget directly to the platform, such as Google or Meta. Our fee for managing the work is separate and agreed in writing in advance, so you can always see where the money goes. Our fee is never hidden inside the advertising budget.',
    'The advertising budget is spent on the advertising platform, such as Google or Meta. How our own work is charged is agreed with you in writing before anything starts, so there are no surprises. Ask us before you commit if anything about the cost is unclear.',
    'تُنفَق ميزانية الإعلانات على منصة الإعلان نفسها، مثل جوجل أو ميتا. أما كيفية احتساب أتعاب عملنا فنتفق عليها معك كتابةً قبل بدء أي شيء، فلا مفاجآت. واسألنا قبل أن تلتزم إن كان أي أمر في التكلفة غير واضح.'],
  ['performance-marketing-lead-generation', 'sections.4.answer',
    'No. Results depend on your offer, your market and your website, so we do not promise a number of leads or a cost per lead. We set up tracking first, so every enquiry can be traced to its source. Tracking is the foundation of every report we give you.',
    'No. Results depend on your offer, your market and your website, so we do not promise a number of leads or a cost per lead. Where tracking is part of the agreed scope, it shows which source each enquiry came from, so you can see what is working.',
    'لا. تعتمد النتائج على عرضك وسوقك وموقعك، لذلك لا نعد بعدد من الاستفسارات ولا بتكلفة معينة لكل استفسار. وحيث يكون التتبع جزءًا من النطاق المتفق عليه، فإنه يبين مصدر كل استفسار، لترى ما الذي ينجح.'],
  ['performance-marketing-lead-generation', 'sections.6.answer',
    'The work agreed in writing for the service you chose, such as campaign set-up, ad text and designs, an enquiry page, and tracking that shows where enquiries come from. The advertising budget is paid by you directly to the platform.',
    'The work we agree with you in writing for the service you chose. The written scope lists exactly what is included, so you know what you are getting before anything starts. Each service page explains what that service covers. The advertising budget itself is spent on the advertising platform.',
    'العمل الذي نتفق معه معك كتابةً للخدمة التي اخترتها. ويبين النطاق المكتوب ما هو مشمول بالتحديد، فتعرف ما ستحصل عليه قبل بدء أي شيء. وتشرح كل صفحة خدمة ما تغطيه. وتُنفَق ميزانية الإعلانات نفسها على منصة الإعلان.'],
  ['performance-marketing-lead-generation', 'sections.8.answer',
    'You contact us through the form or on WhatsApp with your goal. We reply with the next step and agree the scope and our fee with you in writing before any campaign starts. The work is delivered remotely by our team in India.',
    'You contact us through the form or on WhatsApp with your goal. We reply with the next step and agree the scope with you in writing before any campaign starts. The work is delivered remotely by our team in India. Tell us who your customers are and what counts as a good enquiry for you.',
    'تتواصل معنا عبر النموذج أو واتساب بهدفك. نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء أي حملة. يُنفَّذ العمل عن بُعد بواسطة فريقنا في الهند. أخبرنا من هم عملاؤك وما الذي يُعد استفسارًا جيدًا لك.'],
  // ───────── creative-branding
  ['creative-branding', 'sections.1.answer',
    'We offer [graphic design](/sa/en/graphic-design), [logo design and corporate branding](/sa/en/logo-and-branding), [restaurant menu design](/sa/en/restaurant-menu-design) and [QR menus](/sa/en/qr-menus). Each has its own page that explains what is included and what we need from you. Each page explains what is included and what we need from you.',
    'We offer [graphic design](/sa/en/graphic-design), [logo design and corporate branding](/sa/en/logo-and-branding), [restaurant menu design](/sa/en/restaurant-menu-design) and [QR menus](/sa/en/qr-menus). Each has its own page that explains what is included and what we need from you. You can choose one service or combine several, for example a logo with a menu and a QR code.',
    'نقدم [التصميم الجرافيكي](/sa/ar/graphic-design) و[تصميم الشعارات والهوية المؤسسية](/sa/ar/logo-and-branding) و[تصميم قوائم المطاعم](/sa/ar/restaurant-digital-menu) و[قوائم QR](/sa/ar/qr-menus). لكل خدمة صفحة توضح ما تشمله وما نحتاجه منك. ويمكنك اختيار خدمة واحدة أو الجمع بين عدة خدمات، مثل شعار مع قائمة ورمز QR.'],
  ['creative-branding', 'sections.3.answer',
    'Tell us which languages you need and we agree it in the scope. We design layouts that work for right-to-left Arabic and left-to-right English, so each version reads properly. Both versions follow the same brand, so the Arabic and English designs look like one business.',
    'Tell us which languages you need and we agree it with you in the scope before design begins. Whether a design needs an Arabic version, an English version or both is confirmed with you first, so you know exactly what you will receive.',
    'أخبرنا باللغات التي تحتاجها ونتفق عليها معك ضمن النطاق قبل بدء التصميم. ويُؤكَّد معك أولًا إن كان التصميم يحتاج إلى نسخة عربية أو إنجليزية أو الاثنتين، لتعرف تمامًا ما ستتسلمه.'],
  ['creative-branding', 'sections.8.answer',
    'Contact us through the form or on WhatsApp. We reply with the next step and agree the scope in writing before design begins. We share drafts with you for feedback and refine them. The work is delivered remotely by our team in India.',
    'Contact us through the form or on WhatsApp. We reply with the next step and agree the scope in writing before design begins. The work is delivered remotely by our team in India. Tell us what you need and which languages the design must support.',
    'تواصل معنا عبر النموذج أو واتساب. نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء التصميم. يُنفَّذ العمل عن بُعد بواسطة فريقنا في الهند. أخبرنا بما تحتاجه وباللغات التي يجب أن يدعمها التصميم.'],
  ['creative-branding', 'sections.9.answer',
    'Send us a short description of your business and what you need through the [contact page](/sa/en/contact), or request a [free website audit](/sa/en/free-audit). We reply with the next step. We reply with the next step and agree the scope with you in writing before any work begins.',
    'Send us a short description of your business and what you need through the [contact page](/sa/en/contact), or request a [free website audit](/sa/en/free-audit). We reply with the next step and agree the scope with you in writing before any work begins. Tell us which languages you need and whether you already have a logo.',
    'أرسل لنا وصفًا موجزًا لنشاطك وما تحتاجه عبر [صفحة التواصل](/sa/ar/contact)، أو اطلب [تدقيقًا مجانيًا لموقعك](/sa/ar/free-audit). نرد بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء أي عمل. أخبرنا باللغات التي تحتاجها وهل لديك شعار بالفعل.'],
];
const pages = {}; let bad = 0, n = 0;
for (const [id, key, enOld, enNew, arNew] of EDITS) {
  const page = (pages[id] = pages[id] || C.loadPage(id, 'sa')); const f = page.fields[key];
  if (f.en.text !== enOld) { console.log(`REFUSE ${id}.${key}: English text differs from the expected old text`); bad++; continue; }
  if (f.words) { const w = wc(enNew); if (w < f.words[0] || w > f.words[1]) { console.log(`REFUSE ${id}.${key}: new English text ${w} words (need ${f.words[0]}-${f.words[1]})`); bad++; continue; } }
  if (f.en.reviewStatus !== 'draft' || f.ar.reviewStatus !== 'draft') { console.log(`REFUSE ${id}.${key}: not draft`); bad++; continue; }
  console.log(`${APPLY ? 'EDIT ' : 'WOULD'} ${id}.${key} (${wc(enNew)} words)`); n++;
  if (!APPLY) continue;
  for (const [lang, txt] of [['en', enNew], ['ar', arNew]]) {
    const e = f[lang]; e.history = e.history || [];
    e.history.push({ text: e.text, replacedAt: new Date().toISOString(), by: 'content-batch-a-corrections', previous: { reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt } });
    e.text = txt;
  }
}
if (bad) { console.log(`\n${bad} refusal(s); nothing written.`); process.exit(2); }
for (const id of Object.keys(pages)) { const v = C.validatePage(pages[id]); if (v.errors.length) { v.errors.forEach((e) => console.log(`ERROR ${id}: ${e}`)); process.exit(2); } }
if (APPLY) { for (const id of Object.keys(pages)) C.savePage(pages[id]); console.log(`\nsaved ${n} field(s) in ${Object.keys(pages).length} hubs (all still draft)`); } else console.log(`\ndry run: ${n} field(s)`);
