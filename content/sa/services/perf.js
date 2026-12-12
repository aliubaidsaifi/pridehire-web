// Saudi service pages, category 3: performance marketing and lead generation. English + DRAFT Arabic for native review.
// No results, costs per lead or return figures are promised anywhere.
const B = (icon, title, body, extra = {}) => ({ icon, title, body, ...extra });
const H = (eyebrow, lines, accent, lead, facts, chips) => ({ eyebrow, lines, accent, lead, facts: facts.map(([icon, label]) => ({ icon, label })), chips: chips.map(([icon, label]) => ({ icon, label })) });
const STACK = ['Google Ads', 'Meta Ads', 'WhatsApp Business', 'Google Analytics', 'Looker Studio', 'Meta Pixel'];

module.exports = {
  'performance-marketing-lead-generation': {
    art: 'ads', icon: 'megaphone',
    en: {
      outcome: 'Paid campaigns and lead tracking that show which enquiries came from which ad.',
      hero: H('Performance marketing', ['Ads that bring'], 'real enquiries.', 'Google Ads, Meta Ads and lead tracking for businesses in Saudi Arabia, with clear reports on what you spent and what came back.', [['megaphone', 'Google and Meta'], ['chat', 'WhatsApp lead tracking'], ['chart', 'Clear reporting']], [['megaphone', 'Paid campaigns'], ['chat', 'WhatsApp leads']]),
      stack: STACK,
      build: { eyebrow: 'What we do', title: 'Paid marketing with', accent: 'clear reporting.', lead: 'Choose a channel, or let us recommend one after hearing about your business.', featured: 3,
        items: [B('search', 'Google Ads', 'Ads for people searching for what you offer.', { href: '/sa/en/google-ads', cta: 'See Google Ads' }), B('megaphone', 'Meta Ads', 'Facebook and Instagram ads that reach the right audience.', { href: '/sa/en/meta-ads', cta: 'See Meta Ads' }), B('users', 'B2B lead generation', 'Targeted campaigns to reach decision-makers at other businesses.', { href: '/sa/en/b2b-lead-generation', cta: 'See B2B lead generation' }), B('chat', 'WhatsApp and CRM tracking', 'Know which ad each enquiry came from, and what happened next.', { href: '/sa/en/whatsapp-crm-lead-tracking', cta: 'See lead tracking' }), B('chart', 'Honest reporting', 'Spend, enquiries and results in a plain report, with no inflated numbers.'), B('shield', 'You own the accounts', 'Ad accounts and data stay in your name.')] },
    },
    ar: {
      outcome: 'حملات مدفوعة وتتبّع للعملاء المحتملين يوضّح مصدر كل استفسار.',
      hero: H('التسويق بالأداء', ['إعلانات تجلب'], 'استفسارات حقيقية.', 'إعلانات جوجل وميتا وتتبّع العملاء المحتملين لأنشطة في السعودية، مع تقارير واضحة بما أُنفق وما عاد.', [['megaphone', 'جوجل وميتا'], ['chat', 'تتبّع واتساب'], ['chart', 'تقارير واضحة']], [['megaphone', 'حملات مدفوعة'], ['chat', 'عملاء عبر واتساب']]),
      stack: STACK,
      build: { eyebrow: 'ما نقوم به', title: 'تسويق مدفوع', accent: 'بتقارير واضحة.', lead: 'اختر قناة، أو دعنا نوصِ بواحدة بعد أن نسمع عن نشاطك.', featured: 3,
        items: [B('search', 'إعلانات جوجل', 'إعلانات لمن يبحث عمّا تقدمه.', { href: '/sa/ar/google-ads', cta: 'إعلانات جوجل' }), B('megaphone', 'إعلانات ميتا', 'إعلانات فيسبوك وإنستغرام تصل إلى الجمهور المناسب.', { href: '/sa/ar/meta-ads', cta: 'إعلانات ميتا' }), B('users', 'توليد العملاء للشركات', 'حملات موجهة للوصول إلى أصحاب القرار في الشركات الأخرى.', { href: '/sa/ar/b2b-lead-generation', cta: 'توليد العملاء للشركات' }), B('chat', 'تتبّع واتساب وإدارة العملاء', 'اعرف من أي إعلان جاء كل استفسار، وماذا حدث بعده.', { href: '/sa/ar/whatsapp-crm-lead-tracking', cta: 'تتبّع العملاء' }), B('chart', 'تقارير صادقة', 'الإنفاق والاستفسارات والنتائج في تقرير بسيط بلا أرقام مبالغ فيها.'), B('shield', 'الحسابات باسمك', 'حسابات الإعلانات والبيانات تبقى باسمك.')] },
    },
  },

  'google-ads': {
    art: 'ads', icon: 'search',
    en: {
      outcome: 'Search ads that reach people looking for what you offer, with tracking from click to enquiry.',
      hero: H('Google Ads', ['Google Ads'], 'for businesses in Saudi Arabia.', 'Search ads for people already looking for what you offer, in English and Arabic, with tracking from click to enquiry.', [['search', 'English and Arabic ads'], ['chat', 'Call and WhatsApp tracking'], ['chart', 'Clear reporting']], [['search', 'Search ads'], ['pin', 'Targeted by area']]),
      stack: STACK,
      build: { eyebrow: 'What we do', title: 'Google Ads that', accent: 'you can read.', lead: 'We set up, run and report on your campaigns in plain language.', featured: 3,
        items: [B('plan', 'Account set-up', 'Campaigns, ad groups and budgets structured around what you sell.'), B('code', 'English and Arabic ads', 'Ads written in the language your customers search in.'), B('pin', 'Area targeting', 'Show ads to people in the areas you serve.'), B('chat', 'Enquiry tracking', 'Calls, forms and WhatsApp clicks recorded against each campaign.'), B('chart', 'Monthly report', 'Spend, clicks and enquiries explained plainly.'), B('shield', 'Your account, your data', 'The ad account is in your name, and you can see everything.')] },
    },
    ar: {
      outcome: 'إعلانات بحث تصل إلى من يبحث عمّا تقدمه، مع تتبّع من النقرة إلى الاستفسار.',
      hero: H('إعلانات جوجل', ['إعلانات جوجل'], 'للأنشطة في المملكة العربية السعودية.', 'إعلانات بحث لمن يبحث فعلًا عمّا تقدمه، بالعربية والإنجليزية، مع تتبّع من النقرة إلى الاستفسار.', [['search', 'إعلانات بالعربية والإنجليزية'], ['chat', 'تتبّع المكالمات وواتساب'], ['chart', 'تقارير واضحة']], [['search', 'إعلانات البحث'], ['pin', 'استهداف بحسب المنطقة']]),
      stack: STACK,
      build: { eyebrow: 'ما نقوم به', title: 'إعلانات جوجل', accent: 'يمكنك فهمها.', lead: 'نُعدّ حملاتك ونديرها ونكتب تقاريرها بلغة بسيطة.', featured: 3,
        items: [B('plan', 'إعداد الحساب', 'حملات ومجموعات إعلانية وميزانيات مبنية على ما تبيعه.'), B('code', 'إعلانات بالعربية والإنجليزية', 'إعلانات بلغة بحث عملائك.'), B('pin', 'الاستهداف بحسب المنطقة', 'إظهار الإعلانات لمن هم في المناطق التي تخدمها.'), B('chat', 'تتبّع الاستفسارات', 'المكالمات والنماذج ونقرات واتساب مسجلة لكل حملة.'), B('chart', 'تقرير شهري', 'الإنفاق والنقرات والاستفسارات بشرح بسيط.'), B('shield', 'حسابك وبياناتك', 'حساب الإعلانات باسمك، وترى كل شيء.')] },
    },
  },

  'meta-ads': {
    art: 'ads', icon: 'megaphone',
    en: {
      outcome: 'Facebook and Instagram ads that reach the right audience and lead to WhatsApp or a form.',
      hero: H('Meta Ads', ['Meta Ads'], 'on Facebook and Instagram.', 'Facebook and Instagram ads for businesses in Saudi Arabia, leading to WhatsApp, a call or a form, with clear reporting.', [['megaphone', 'Facebook and Instagram'], ['chat', 'WhatsApp enquiries'], ['chart', 'Clear reporting']], [['megaphone', 'Social ads'], ['design', 'Creative included']]),
      stack: STACK,
      build: { eyebrow: 'What we do', title: 'Meta Ads from', accent: 'idea to report.', lead: 'We plan the audience and the message, make the creative if you want it, run the campaign and report on it.', featured: 3,
        items: [B('target', 'Audience planning', 'Who to reach, based on your customers and your area.'), B('design', 'Ad creative', 'Images, short videos and copy in English and Arabic, if you want us to make them.'), B('chat', 'WhatsApp as the goal', 'Ads that open a WhatsApp chat with your business.'), B('chart', 'Tracking', 'Pixel and event set-up so results are recorded properly.'), B('grid', 'Testing', 'Variations tried and compared, with the findings shared.'), B('shield', 'Your account, your data', 'The ad account is in your name, and you can see everything.')] },
    },
    ar: {
      outcome: 'إعلانات فيسبوك وإنستغرام تصل إلى الجمهور المناسب وتقود إلى واتساب أو نموذج.',
      hero: H('إعلانات ميتا', ['إعلانات ميتا'], 'على فيسبوك وإنستغرام.', 'إعلانات فيسبوك وإنستغرام لأنشطة في السعودية، تقود إلى واتساب أو مكالمة أو نموذج، مع تقارير واضحة.', [['megaphone', 'فيسبوك وإنستغرام'], ['chat', 'استفسارات واتساب'], ['chart', 'تقارير واضحة']], [['megaphone', 'إعلانات اجتماعية'], ['design', 'التصميم متاح']]),
      stack: STACK,
      build: { eyebrow: 'ما نقوم به', title: 'إعلانات ميتا من', accent: 'الفكرة إلى التقرير.', lead: 'نخطط للجمهور والرسالة، ونصمم الإعلان إن أردت، وندير الحملة ونكتب تقريرها.', featured: 3,
        items: [B('target', 'تخطيط الجمهور', 'من نصل إليه، بناءً على عملائك ومنطقتك.'), B('design', 'تصميم الإعلانات', 'صور ومقاطع قصيرة ونصوص بالعربية والإنجليزية، إن أردت أن نصممها.'), B('chat', 'واتساب هو الهدف', 'إعلانات تفتح محادثة واتساب مع نشاطك.'), B('chart', 'التتبّع', 'إعداد البكسل والأحداث لتسجيل النتائج بشكل صحيح.'), B('grid', 'الاختبار', 'نجرّب صيغًا متعددة ونقارن بينها ونشارك ما وجدناه.'), B('shield', 'حسابك وبياناتك', 'حساب الإعلانات باسمك، وترى كل شيء.')] },
    },
  },

  'b2b-lead-generation': {
    art: 'ads', icon: 'users',
    en: {
      outcome: 'Targeted campaigns to reach decision-makers at other businesses and collect their enquiries.',
      hero: H('B2B lead generation', ['B2B lead generation'], 'for Saudi companies.', 'Targeted campaigns and landing pages that reach decision-makers at other businesses and record each enquiry properly.', [['users', 'Reach decision-makers'], ['chat', 'WhatsApp and form leads'], ['chart', 'Clear reporting']], [['users', 'B2B audiences'], ['target', 'Targeted']]),
      stack: STACK,
      build: { eyebrow: 'What we do', title: 'Lead generation for', accent: 'longer sales.', lead: 'B2B buyers take longer to decide. We help you reach the right people and keep track of every enquiry.', featured: 3,
        items: [B('target', 'Audience definition', 'Which companies, roles and areas to reach, agreed with you.'), B('design', 'Landing page', 'A focused page that explains your offer and collects the enquiry.'), B('megaphone', 'Campaigns', 'Google and Meta campaigns aimed at that audience.'), B('chat', 'Enquiry follow-up', 'Every enquiry recorded, with a simple process for who replies and when.'), B('chart', 'Reporting', 'Spend, enquiries and their quality, explained plainly.'), B('shield', 'No guaranteed results', 'We report honestly. We do not promise a number of leads or sales.')] },
    },
    ar: {
      outcome: 'حملات موجهة للوصول إلى أصحاب القرار في الشركات الأخرى وجمع استفساراتهم.',
      hero: H('توليد العملاء للشركات', ['توليد العملاء للشركات'], 'للشركات السعودية.', 'حملات وصفحات هبوط موجهة تصل إلى أصحاب القرار في الشركات الأخرى وتسجّل كل استفسار بشكل صحيح.', [['users', 'الوصول إلى أصحاب القرار'], ['chat', 'عملاء عبر واتساب والنماذج'], ['chart', 'تقارير واضحة']], [['users', 'جمهور الشركات'], ['target', 'موجّه']]),
      stack: STACK,
      build: { eyebrow: 'ما نقوم به', title: 'توليد العملاء', accent: 'للمبيعات الأطول.', lead: 'يحتاج مشتري الشركات وقتًا أطول للقرار. نساعدك على الوصول إلى الأشخاص المناسبين وتتبّع كل استفسار.', featured: 3,
        items: [B('target', 'تحديد الجمهور', 'أي الشركات والوظائف والمناطق نستهدف، يُتفق عليها معك.'), B('design', 'صفحة هبوط', 'صفحة مركّزة تشرح عرضك وتجمع الاستفسار.'), B('megaphone', 'الحملات', 'حملات جوجل وميتا موجهة لهذا الجمهور.'), B('chat', 'متابعة الاستفسارات', 'كل استفسار مسجّل، مع آلية بسيطة لمن يرد ومتى.'), B('chart', 'التقارير', 'الإنفاق والاستفسارات وجودتها بشرح بسيط.'), B('shield', 'لا نتائج مضمونة', 'نقدم تقارير صادقة. لا نعد بعدد محدد من العملاء أو المبيعات.')] },
    },
  },

  'whatsapp-crm-lead-tracking': {
    art: 'ads', icon: 'chat',
    en: {
      outcome: 'Know which ad each WhatsApp enquiry came from, and what happened to it next.',
      hero: H('WhatsApp & CRM lead tracking', ['Know where every'], 'enquiry came from.', 'We connect your ads, website and WhatsApp to a simple record, so you can see which source produced each enquiry and what happened next.', [['chat', 'WhatsApp enquiries'], ['chart', 'Source of each lead'], ['shield', 'Your data, your account']], [['chat', 'WhatsApp'], ['grid', 'Lead record']]),
      stack: ['WhatsApp Business', 'Google Analytics', 'Meta Pixel', 'Google Sheets', 'Looker Studio', 'Zoho CRM'],
      build: { eyebrow: 'What we set up', title: 'A clear record of', accent: 'every enquiry.', lead: 'Many enquiries arrive on WhatsApp and are lost in a busy phone. We help you keep a record.', featured: 3,
        items: [B('chat', 'Click-to-WhatsApp links', 'Links and buttons that tell you which page or ad started the chat.'), B('grid', 'A simple lead record', 'A shared sheet or CRM where each enquiry is logged with its source.'), B('chart', 'Reporting', 'Enquiries by source, and what became a customer.'), B('automation', 'Follow-up reminders', 'Simple reminders so no enquiry is forgotten.'), B('users', 'Team hand-over', 'A clear process for who replies and how it is recorded.'), B('shield', 'Your data', 'Records stay in accounts you own.')] },
    },
    ar: {
      outcome: 'اعرف من أي إعلان جاء كل استفسار على واتساب، وماذا حدث له بعد ذلك.',
      hero: H('تتبّع العملاء عبر واتساب وإدارة العملاء', ['اعرف مصدر'], 'كل استفسار.', 'نربط إعلاناتك وموقعك وواتساب بسجل بسيط، لترى أي مصدر أتى بكل استفسار وماذا حدث بعده.', [['chat', 'استفسارات واتساب'], ['chart', 'مصدر كل عميل'], ['shield', 'بياناتك وحسابك']], [['chat', 'واتساب'], ['grid', 'سجل العملاء']]),
      stack: ['WhatsApp Business', 'Google Analytics', 'Meta Pixel', 'Google Sheets', 'Looker Studio', 'Zoho CRM'],
      build: { eyebrow: 'ما نُعدّه', title: 'سجل واضح', accent: 'لكل استفسار.', lead: 'كثير من الاستفسارات تصل عبر واتساب وتضيع في هاتف مزدحم. نساعدك على الاحتفاظ بسجل.', featured: 3,
        items: [B('chat', 'روابط واتساب القابلة للتتبّع', 'روابط وأزرار تخبرك أي صفحة أو إعلان بدأ المحادثة.'), B('grid', 'سجل عملاء بسيط', 'جدول مشترك أو نظام إدارة عملاء يُسجَّل فيه كل استفسار مع مصدره.'), B('chart', 'التقارير', 'الاستفسارات بحسب المصدر، وما تحوّل منها إلى عميل.'), B('automation', 'تذكيرات المتابعة', 'تذكيرات بسيطة حتى لا يُنسى أي استفسار.'), B('users', 'تسليم الفريق', 'آلية واضحة لمن يرد وكيف يُسجَّل.'), B('shield', 'بياناتك', 'السجلات تبقى في حسابات تملكها.')] },
    },
  },
};
