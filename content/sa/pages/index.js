// Saudi round 4: the rich layer of the Saudi pricing, portfolio and about pages and of the article pages (blog index, AI visibility, SFDA guide).
// Identity, meta, h1, answer and FAQ of each page come from content/sa/<page>.json (so nav, approval, hreflang and the language switch keep working); this file holds the rest of the
// visible words. English is for the owner to approve (scripts/approve-sa-en.js); EVERY Arabic string here is a DRAFT for the native review (listed by reviewRows()).
// No unproven claims: no results, no numbers beyond the SAR prices in lib/markets.js, no in-person meeting, office or Saudi-team wording.

const pricing = {
  en: {
    eyebrow: 'Pricing', from: 'Starting from', month: 'month', mostPopular: 'Most popular', quote: 'Get exact quote', plansAria: 'Plans and starting prices',
    compare: { eyebrow: 'Compare', title: 'What’s', accent: 'included.', lead: 'The same plans side by side. A dash means it is not part of the starting price; ask us and we will quote it.', feature: 'Feature', caption: 'What is included in each plan', aria: 'Plan comparison table, scrolls sideways on small screens', included: 'Included', notIncluded: 'Not in the starting price' },
    addons: { eyebrow: 'Add-ons', title: 'Extras you can', accent: 'add.', lead: 'Not part of the plans above. Each one is quoted for your project.', onRequest: 'Priced on request', items: ['Domain & hosting setup', 'Extra pages', 'Logo design', 'Business card design', 'Google Business Profile setup', 'Monthly website care'] },
    factors: { eyebrow: 'The final price', title: 'What affects', accent: 'the price.', lead: 'These are the things that move a quote up or down.', items: [['Number of pages', 'More pages mean more design, writing and testing.'], ['Content writing', 'Whether you bring the text and photos or we write and source them.'], ['Features', 'Booking, filters, member areas and other extras beyond the basics.'], ['Integrations', 'Payment, CRM, WhatsApp and other tools connected to your site.'], ['Languages', 'Each extra language is more content to write, check and maintain.'], ['Timeline', 'A tighter deadline can change how the work is planned.']] },
    faq: { eyebrow: 'FAQ', title: 'Straight', accent: 'answers.', lead: 'The questions business owners ask us first.', ask: 'Still have questions?' },
    // one row per feature, one cell per plan [Business website, E-commerce store, Monthly marketing]; true = included, null = not in the starting price, string = text
    rows: [
      ['Pages', 'Up to 6', null, null], ['Mobile-first design', true, true, null], ['WhatsApp button and enquiry form', true, true, null], ['SEO setup', 'Basic: titles, sitemap, Google listing link', true, null],
      ['Platform setup', null, 'Shopify, WooCommerce, Salla or Zid', null], ['Products added', null, 'Up to 25', null], ['Payments', null, 'mada / Apple Pay', null], ['Shipping and tax setup', null, true, null],
      ['Social media posts', null, null, '12 per month'], ['Ads management', null, null, 'Meta ads campaigns'], ['Monthly report', null, null, true], ['Support', '1 month', 'Training for your team', 'WhatsApp support'],
    ],
    plans: {},
  },
  ar: {
    eyebrow: 'الأسعار', from: 'ابتداءً من', month: 'شهر', mostPopular: 'الأكثر طلبًا', quote: 'اطلب عرض سعر دقيق', plansAria: 'الباقات وأسعار البداية',
    compare: { eyebrow: 'مقارنة', title: 'ما', accent: 'تتضمنه الباقات.', lead: 'الباقات نفسها جنبًا إلى جنب. الشَّرطة تعني أن البند ليس ضمن سعر البداية؛ اسألنا وسنعطيك عرض سعر له.', feature: 'الميزة', caption: 'ما تتضمنه كل باقة', aria: 'جدول مقارنة الباقات، يُمرَّر جانبيًا على الشاشات الصغيرة', included: 'مشمول', notIncluded: 'غير مشمول في سعر البداية' },
    addons: { eyebrow: 'إضافات', title: 'إضافات يمكنك', accent: 'طلبها.', lead: 'ليست ضمن الباقات أعلاه. يُسعَّر كل منها بحسب مشروعك.', onRequest: 'يُسعَّر عند الطلب', items: ['إعداد النطاق والاستضافة', 'صفحات إضافية', 'تصميم شعار', 'تصميم بطاقة أعمال', 'إعداد ملف النشاط في جوجل', 'صيانة شهرية للموقع'] },
    factors: { eyebrow: 'السعر النهائي', title: 'ما الذي يؤثر', accent: 'في السعر.', lead: 'هذه هي الأمور التي ترفع عرض السعر أو تخفضه.', items: [['عدد الصفحات', 'كلما زادت الصفحات زاد التصميم والكتابة والاختبار.'], ['كتابة المحتوى', 'هل تأتي بالنصوص والصور أم نكتبها ونوفرها نحن.'], ['المزايا', 'الحجوزات والفلاتر ومناطق الأعضاء وغيرها مما يتجاوز الأساسيات.'], ['الربط', 'الدفع ونظام العملاء وواتساب وأدوات أخرى مرتبطة بموقعك.'], ['اللغات', 'كل لغة إضافية تعني محتوى أكثر يُكتب ويُراجع ويُصان.'], ['الجدول الزمني', 'قد يغيّر الموعد الأضيق طريقة تخطيط العمل.']] },
    faq: { eyebrow: 'الأسئلة الشائعة', title: 'إجابات', accent: 'مباشرة.', lead: 'أول ما يسألنا عنه أصحاب الأعمال.', ask: 'هل لديك أسئلة أخرى؟' },
    rows: [
      ['الصفحات', 'حتى 6', null, null], ['تصميم للجوال أولًا', true, true, null], ['زر واتساب ونموذج استفسار', true, true, null], ['إعداد السيو', 'أساسي: العناوين وخريطة الموقع ورابط قائمة جوجل', true, null],
      ['إعداد المنصة', null, 'Shopify أو WooCommerce أو سلة أو زد', null], ['المنتجات المضافة', null, 'حتى 25', null], ['المدفوعات', null, 'مدى / Apple Pay', null], ['إعداد الشحن والضريبة', null, true, null],
      ['منشورات التواصل الاجتماعي', null, null, '12 شهريًا'], ['إدارة الإعلانات', null, null, 'حملات إعلانات ميتا'], ['تقرير شهري', null, null, true], ['الدعم', 'شهر واحد', 'تدريب لفريقك', 'دعم عبر واتساب'],
    ],
    // Arabic wording of the three plans in lib/markets.js PRICING.sa (the prices themselves always come from there)
    plans: {
      'business-website': { name: 'موقع شركة', bullets: ['حتى 6 صفحات', 'تصميم للجوال أولًا', 'زر واتساب ونموذج استفسار', 'إعداد سيو أساسي (العناوين وخريطة الموقع ورابط قائمة جوجل)', 'شهر واحد من الدعم'], note: 'النطاق والاستضافة يُحاسبان بشكل منفصل.' },
      'ecommerce-website': { name: 'متجر إلكتروني', bullets: ['إعداد Shopify أو WooCommerce أو سلة أو زد', 'إضافة حتى 25 منتجًا', 'مدفوعات مدى / Apple Pay', 'إعداد الشحن والضريبة', 'تصميم للجوال أولًا مع زر واتساب ونموذج استفسار', 'إعداد سيو أساسي', 'تدريب لفريقك'] },
      'monthly-marketing': { name: 'تسويق شهري', bullets: ['12 منشورًا على التواصل الاجتماعي', 'إدارة حملات إعلانات ميتا', 'تقرير شهري', 'دعم عبر واتساب'], note: 'ميزانية الإعلانات تُدفع بشكل منفصل إلى ميتا/جوجل.' },
    },
  },
};

const portfolio = {
  en: { eyebrow: 'Portfolio', projectsTitle: 'Selected projects', filterAria: 'Filter projects by category', all: 'All', yourTurn: { eyebrow: 'Your turn', title: 'Want your project', accent: 'here?', lead: 'Start with a free audit of your website and Google presence.', audit: 'Get a free audit', talk: 'Talk to us' } },
  ar: { eyebrow: 'الأعمال', projectsTitle: 'مشاريع مختارة', filterAria: 'تصفية المشاريع بحسب الفئة', all: 'الكل', yourTurn: { eyebrow: 'دورك الآن', title: 'تريد مشروعك', accent: 'هنا؟', lead: 'ابدأ بتدقيق مجاني لموقعك وحضورك في جوجل.', audit: 'احصل على تدقيق مجاني', talk: 'تحدث إلينا' } },
};

const about = {
  en: {
    eyebrow: 'About us', primary: 'Get a free audit', ghost: 'See our work',
    story: { eyebrow: 'Our story', title: 'Why Pride Hire', accent: 'exists.', paragraphs: [
      'Pride Hire started in 2025. We had seen local businesses pay agencies for websites that looked good but brought no customers, then get tied into deals they could not leave.',
      'So we built the opposite: a small team where you work directly with the people doing the work, with honest advice and a clear quote before anything starts.',
      'We work remotely from India with businesses in Saudi Arabia, over WhatsApp, phone and email. Everything we deliver is digital.',
    ] },
    team: { eyebrow: 'The team', title: 'The people', accent: 'behind the work.', lead: 'A small team, so you always talk to the person doing the work.', linkedin: 'on LinkedIn', members: {} },
    values: { eyebrow: 'What we believe', title: 'Four things', accent: 'we hold to.', lead: 'The rules we work by, whatever the size of the project.', items: [
      ['Honest advice', 'We tell you what you need and what you do not, even when that means a smaller project.'],
      ['Built to bring leads', 'Every page, ad and design is judged by one thing: does it help a customer call, message or book?'],
      ['One team', 'You talk to the people doing the work. Design, build and marketing sit together, so nothing gets lost between agencies.'],
      ['We stay after launch', 'Launch is the start. We keep improving, fixing and reporting, and you own everything we build.'],
    ] },
    process: { eyebrow: 'How we work', title: 'Our working', accent: 'process.', lead: 'Six clear steps from the first conversation to growth.', stepWord: 'Step' },
    dont: { eyebrow: 'Our promises', title: 'What we', accent: 'don’t do.', lead: 'The things that make agencies hard to trust, and that we leave out on purpose.', items: [
      'We do not publish made-up testimonials or ratings.',
      'We do not lock you in. You can stop whenever you want.',
      'We do not guarantee search rankings. Nobody honestly can.',
      'We do not hide fees. You get a clear quote before work starts.',
      'We do not keep your website, domain or accounts. Once paid, they are yours.',
    ] },
    faq: { eyebrow: 'FAQ', title: 'Your questions,', accent: 'answered.', lead: 'Short answers to the questions business owners ask first.', ask: 'Still have questions?' },
  },
  ar: {
    eyebrow: 'من نحن', primary: 'احصل على تدقيق مجاني', ghost: 'اطلع على أعمالنا',
    story: { eyebrow: 'قصتنا', title: 'لماذا وُجدت', accent: 'Pride Hire.', paragraphs: [
      'بدأت Pride Hire عام 2025. رأينا أنشطة محلية تدفع لوكالات مقابل مواقع جميلة المظهر لكنها لا تجلب عملاء، ثم ترتبط باتفاقات لا تستطيع الخروج منها.',
      'فبنينا النقيض: فريقًا صغيرًا تتعامل فيه مباشرة مع من ينفّذ العمل، بنصيحة صادقة وعرض سعر واضح قبل أن يبدأ أي شيء.',
      'نعمل عن بُعد من الهند مع شركات في المملكة العربية السعودية، عبر واتساب والهاتف والبريد الإلكتروني. وكل ما نسلمه رقمي.',
    ] },
    team: { eyebrow: 'الفريق', title: 'الأشخاص', accent: 'خلف العمل.', lead: 'فريق صغير، لذلك تتحدث دائمًا مع من ينفّذ العمل.', linkedin: 'على لينكدإن', members: {
      'ubaid-saifi': { role: 'المؤسس ومطوّر رئيسي', bio: 'يبني المواقع والأتمتة، وهو نقطة اتصالك الرئيسية.' },
      'muhammad-suhail': { role: 'قائد التصميم والهوية البصرية', bio: 'يصمم الشعارات والهويات البصرية والمطبوعات وتصاميم الإعلانات.' },
    } },
    values: { eyebrow: 'ما نؤمن به', title: 'أربعة أمور', accent: 'نلتزم بها.', lead: 'القواعد التي نعمل بها، مهما كان حجم المشروع.', items: [
      ['نصيحة صادقة', 'نخبرك بما تحتاجه وما لا تحتاجه، حتى لو كان ذلك يعني مشروعًا أصغر.'],
      ['مبني لجلب العملاء', 'نحكم على كل صفحة وإعلان وتصميم بمعيار واحد: هل يساعد العميل على الاتصال أو المراسلة أو الحجز؟'],
      ['فريق واحد', 'تتحدث مع من ينفّذ العمل. التصميم والبناء والتسويق في مكان واحد، فلا يضيع شيء بين الوكالات.'],
      ['نبقى بعد الإطلاق', 'الإطلاق بداية. نواصل التحسين والإصلاح وإعداد التقارير، وأنت تملك كل ما نبنيه.'],
    ] },
    process: { eyebrow: 'كيف نعمل', title: 'آلية', accent: 'عملنا.', lead: 'ست خطوات واضحة من أول محادثة إلى النمو.', stepWord: 'الخطوة' },
    dont: { eyebrow: 'وعودنا', title: 'ما', accent: 'لا نفعله.', lead: 'الأمور التي تجعل الوكالات صعبة الثقة، ونتركها عمدًا.', items: [
      'لا ننشر شهادات أو تقييمات مختلقة.',
      'لا نقيّدك بارتباط. يمكنك التوقف متى شئت.',
      'لا نضمن ترتيبًا في نتائج البحث. لا أحد يستطيع ذلك بصدق.',
      'لا نخفي الرسوم. تحصل على عرض سعر واضح قبل بدء العمل.',
      'لا نحتفظ بموقعك أو نطاقك أو حساباتك. بعد السداد تصبح ملكك.',
    ] },
    faq: { eyebrow: 'الأسئلة الشائعة', title: 'أسئلتكم،', accent: 'مجاب عنها.', lead: 'إجابات قصيرة عن أول ما يسأل عنه أصحاب الأعمال.', ask: 'هل لديك أسئلة أخرى؟' },
  },
};

// Article pages (blog index, AI visibility, SFDA guide): labels and the per-article category chip / cover. Author line on every article.
const articles = {
  en: {
    home: 'Home', onPage: 'On this page', author: 'Ubaid Saifi, Founder', byline: 'By', readMin: 'min read', readArticle: 'Read the article', allPosts: 'All posts', filterAria: 'Filter by category', noPosts: 'No articles in this category yet.',
    related: 'Related service', learnMore: 'Learn more', reviewed: 'Reviewed', breadcrumb: 'Breadcrumb', wa: 'Message us on WhatsApp',
    cats: { 'ai-visibility': 'AI visibility', 'sfda-menu-labelling': 'SFDA guide' }, covers: { 'ai-visibility': 'ai-search-visibility', 'sfda-menu-labelling': '' },
    blogEyebrow: 'Blog',
  },
  ar: {
    home: 'الرئيسية', onPage: 'في هذه الصفحة', author: 'عبيد سيفي، المؤسس', byline: 'بقلم', readMin: 'دقيقة قراءة', readArticle: 'اقرأ المقال', allPosts: 'كل المقالات', filterAria: 'تصفية بحسب الفئة', noPosts: 'لا توجد مقالات في هذه الفئة بعد.',
    related: 'خدمة ذات صلة', learnMore: 'اعرف المزيد', reviewed: 'روجع في', breadcrumb: 'مسار التنقل', wa: 'راسلنا على واتساب',
    cats: { 'ai-visibility': 'الظهور في الذكاء الاصطناعي', 'sfda-menu-labelling': 'دليل هيئة الغذاء والدواء' }, covers: { 'ai-visibility': 'ai-search-visibility', 'sfda-menu-labelling': '' },
    blogEyebrow: 'المدونة',
  },
};

// ---- Arabic review rows: [English, Arabic, where] pairs, walked in parallel (the en and ar trees have the same shape; `members` has no English side and is added by hand)
function pairs(en, ar, where, out) {
  if (typeof en === 'string' && typeof ar === 'string') { if (/[؀-ۿ]/.test(ar) && en !== ar) out.push([en, ar, where]); return; }
  if (Array.isArray(en) && Array.isArray(ar)) { en.forEach((v, i) => pairs(v, ar[i], where, out)); return; }
  if (en && ar && typeof en === 'object' && typeof ar === 'object') for (const k of Object.keys(en)) pairs(en[k], ar[k], where, out);
}
const ALL = { pricing, portfolio, about, articles };
function reviewRows() {
  const out = [];
  for (const [id, v] of Object.entries(ALL)) pairs(v.en, v.ar, `Saudi page layout (new, in code): ${id}`, out);
  const en = pricing.en.plans; // plan names and bullets: the English side is in lib/markets.js
  for (const [id, p] of Object.entries(pricing.ar.plans)) out.push([`(English plan "${id}" in lib/markets.js)`, [p.name, ...p.bullets, p.note || ''].filter(Boolean).join(' | '), 'Saudi pricing plans (new, in code)']);
  for (const [slug, m] of Object.entries(about.ar.team.members)) out.push([`(team member ${slug}: role and bio)`, `${m.role} | ${m.bio}`, 'Saudi about page: team (new, in code)']);
  void en;
  const seen = new Set();
  return out.filter((r) => { const k = r[0] + '|' + r[1]; if (seen.has(k)) return false; seen.add(k); return true; });
}

module.exports = { pricing, portfolio, about, articles, reviewRows };
