// Saudi service pages, category 2: SEO & digital growth (the hub and technical SEO, Arabic SEO, local SEO). English + a DRAFT Arabic for the native review.
// AI visibility stays an approved article (MarketContentPage) and is linked from the hub. No rankings, timelines or results are promised.
const B = (icon, title, body, extra = {}) => ({ icon, title, body, ...extra });
const H = (eyebrow, lines, accent, lead, facts, chips) => ({ eyebrow, lines, accent, lead, facts: facts.map(([icon, label]) => ({ icon, label })), chips: chips.map(([icon, label]) => ({ icon, label })) });
const STACK = ['Google Search Console', 'Google Business Profile', 'Google Analytics', 'Schema.org', 'hreflang', 'Core Web Vitals'];

module.exports = {
  'seo-digital-growth': {
    art: 'seo', icon: 'search',
    en: {
      outcome: 'Help your business appear when customers search, in English and Arabic.',
      hero: H('SEO & digital growth', ['Be found on Google'], 'in English and Arabic.', 'Technical SEO, Arabic SEO and local SEO that help customers in Saudi Arabia find your business, with honest reporting and no promised rankings.', [['search', 'English and Arabic'], ['chart', 'Honest reporting'], ['shield', 'No promised rankings']], [['search', 'Found on Google'], ['pin', 'Local search']]),
      stack: STACK,
      build: { eyebrow: 'What we do', title: 'Search work that', accent: 'makes sense.', lead: 'Pick the service that matches your problem, or start with a free audit and we will tell you where to begin.', featured: 3,
        items: [B('build', 'Technical SEO', 'Speed, structure and indexing, so search engines can read your site.', { href: '/sa/en/technical-seo', cta: 'See technical SEO' }), B('code', 'Arabic SEO', 'Arabic pages written and set up for how people in Saudi Arabia search.', { href: '/sa/en/arabic-seo', cta: 'See Arabic SEO' }), B('pin', 'Local SEO', 'Google Business Profile and local pages for businesses customers visit or that serve an area.', { href: '/sa/en/local-seo', cta: 'See local SEO' }), B('chat', 'AI visibility', 'How AI assistants choose sources, and what you can and cannot influence.', { href: '/sa/en/ai-visibility', cta: 'Read the guide' }), B('chart', 'Honest reporting', 'A clear report on the work done and real traffic, with no vanity numbers.'), B('shield', 'No lock-in', 'You own your website, accounts and content.')] },
    },
    ar: {
      outcome: 'ساعد نشاطك على الظهور عندما يبحث العملاء، بالعربية والإنجليزية.',
      hero: H('السيو والنمو الرقمي', ['اظهر في جوجل'], 'بالعربية والإنجليزية.', 'سيو تقني وسيو عربي وسيو محلي يساعد العملاء في السعودية على إيجاد نشاطك، مع تقارير صادقة ودون وعود بترتيب معيّن.', [['search', 'عربي وإنجليزي'], ['chart', 'تقارير صادقة'], ['shield', 'بلا وعود بالترتيب']], [['search', 'ظهور في جوجل'], ['pin', 'البحث المحلي']]),
      stack: STACK,
      build: { eyebrow: 'ما نقوم به', title: 'عمل بحثي', accent: 'منطقي.', lead: 'اختر الخدمة التي تناسب مشكلتك، أو ابدأ بتدقيق مجاني وسنخبرك من أين تبدأ.', featured: 3,
        items: [B('build', 'السيو التقني', 'السرعة والبنية والفهرسة، لتتمكن محركات البحث من قراءة موقعك.', { href: '/sa/ar/technical-seo', cta: 'السيو التقني' }), B('code', 'السيو العربي', 'صفحات عربية تُكتب وتُعدّ بحسب طريقة البحث في السعودية.', { href: '/sa/ar/arabic-seo', cta: 'السيو العربي' }), B('pin', 'السيو المحلي', 'ملف النشاط في جوجل وصفحات محلية للأنشطة التي يزورها العملاء أو التي تخدم منطقة.', { href: '/sa/ar/local-seo', cta: 'السيو المحلي' }), B('chat', 'الظهور في الذكاء الاصطناعي', 'كيف تختار مساعدات الذكاء الاصطناعي مصادرها، وما الذي تستطيع التأثير فيه وما لا تستطيع.', { href: '/sa/ar/ai-visibility', cta: 'اقرأ الدليل' }), B('chart', 'تقارير صادقة', 'تقرير واضح بالعمل المنجز والزيارات الحقيقية، دون أرقام شكلية.'), B('shield', 'بلا عقود إلزامية', 'أنت تملك موقعك وحساباتك ومحتواك.')] },
    },
  },

  'technical-seo': {
    art: 'seo', icon: 'build',
    en: {
      outcome: 'Speed, structure and indexing, so search engines can find and understand your pages.',
      hero: H('Technical SEO', ['Technical SEO'], 'for websites in Saudi Arabia.', 'We make sure search engines can find, read and understand your website, in English and Arabic, and tell you plainly what to fix.', [['build', 'Speed and structure'], ['code', 'English and Arabic'], ['chart', 'Plain-language report']], [['search', 'Crawlable'], ['launch', 'Loads fast']]),
      stack: STACK,
      build: { eyebrow: 'What we check', title: 'What a technical review', accent: 'covers.', lead: 'The behind-the-scenes work that lets search engines reach and understand your pages.', featured: 3,
        items: [B('search', 'Crawling and indexing', 'Whether search engines can reach your pages and which ones they list.'), B('launch', 'Speed on mobile', 'How fast pages load on a phone, and what slows them.'), B('grid', 'Page structure', 'Titles, headings and links that make each page clear.'), B('code', 'Language tags', 'Each English page points to its Arabic version and the reverse, with the right language declared.'), B('badge', 'Structured data', 'Markup that helps search engines understand what a page is about.'), B('build', 'Fixes, if you want them', 'Some fixes are small changes, others need development work, and we agree which ones with you.')] },
    },
    ar: {
      outcome: 'السرعة والبنية والفهرسة، لتجد محركات البحث صفحاتك وتفهمها.',
      hero: H('السيو التقني', ['السيو التقني'], 'للمواقع في المملكة العربية السعودية.', 'نتأكد من أن محركات البحث تستطيع إيجاد موقعك وقراءته وفهمه، بالعربية والإنجليزية، ونخبرك بوضوح بما يجب إصلاحه.', [['build', 'السرعة والبنية'], ['code', 'عربي وإنجليزي'], ['chart', 'تقرير بلغة بسيطة']], [['search', 'قابل للزحف'], ['launch', 'تحميل سريع']]),
      stack: STACK,
      build: { eyebrow: 'ما نفحصه', title: 'ما الذي تشمله', accent: 'المراجعة التقنية.', lead: 'العمل الخفي الذي يتيح لمحركات البحث الوصول إلى صفحاتك وفهمها.', featured: 3,
        items: [B('search', 'الزحف والفهرسة', 'هل تستطيع محركات البحث الوصول إلى صفحاتك وأيها تدرجه.'), B('launch', 'السرعة على الجوال', 'سرعة تحميل الصفحات على الجوال، وما يبطئها.'), B('grid', 'بنية الصفحات', 'عناوين وروابط تجعل كل صفحة واضحة.'), B('code', 'وسوم اللغة', 'تشير كل صفحة إنجليزية إلى نسختها العربية والعكس، مع تحديد اللغة الصحيحة.'), B('badge', 'البيانات المنظمة', 'وسوم تساعد محركات البحث على فهم موضوع الصفحة.'), B('build', 'الإصلاحات، إن أردتها', 'بعض الإصلاحات تغييرات صغيرة وبعضها يحتاج تطويرًا، ونتفق معك على ما نتولاه.')] },
    },
  },

  'arabic-seo': {
    art: 'seo', icon: 'code',
    en: {
      outcome: 'Arabic pages written and set up for how people in Saudi Arabia search.',
      hero: H('Arabic SEO', ['Arabic SEO'], 'for Saudi Arabia.', 'Arabic pages written, structured and tagged for how people in Saudi Arabia search, working alongside your English pages.', [['code', 'Real Arabic, not a plug-in'], ['search', 'Arabic search terms'], ['chart', 'Honest reporting']], [['search', 'Arabic searches'], ['code', 'Right-to-left']]),
      stack: STACK,
      build: { eyebrow: 'What we do', title: 'SEO that works', accent: 'in Arabic.', lead: 'Arabic search is not English search translated. We work with how customers actually phrase what they need.', featured: 3,
        items: [B('search', 'Arabic search terms', 'The words and phrases your customers use, chosen with you.'), B('design', 'Arabic page content', 'Pages written in Arabic for your audience, reviewed with you before they go live.'), B('code', 'Right-to-left set-up', 'Direction, punctuation and layout set up correctly on every Arabic page.'), B('grid', 'English and Arabic together', 'Each English page points to its Arabic version and the reverse.'), B('pin', 'Local wording', 'Place names and phrasing that match how people in your area search.'), B('chart', 'Honest reporting', 'A clear report on the work done and real traffic.')] },
    },
    ar: {
      outcome: 'صفحات عربية تُكتب وتُعدّ بحسب طريقة البحث في السعودية.',
      hero: H('السيو العربي', ['السيو العربي'], 'للمملكة العربية السعودية.', 'صفحات عربية تُكتب وتُنظَّم وتُوسَم بحسب طريقة البحث في السعودية، وتعمل إلى جانب صفحاتك الإنجليزية.', [['code', 'عربية حقيقية لا إضافة جاهزة'], ['search', 'مصطلحات بحث عربية'], ['chart', 'تقارير صادقة']], [['search', 'عمليات بحث عربية'], ['code', 'من اليمين إلى اليسار']]),
      stack: STACK,
      build: { eyebrow: 'ما نقوم به', title: 'سيو ينجح', accent: 'بالعربية.', lead: 'البحث بالعربية ليس بحثًا بالإنجليزية مترجمًا. نعمل بحسب الطريقة التي يصيغ بها العملاء ما يحتاجونه.', featured: 3,
        items: [B('search', 'مصطلحات البحث العربية', 'الكلمات والعبارات التي يستخدمها عملاؤك، تُختار معك.'), B('design', 'محتوى الصفحات العربية', 'صفحات تُكتب بالعربية لجمهورك، وتُراجع معك قبل نشرها.'), B('code', 'إعداد الاتجاه من اليمين إلى اليسار', 'الاتجاه وعلامات الترقيم والتخطيط تُضبط بشكل صحيح في كل صفحة عربية.'), B('grid', 'العربية والإنجليزية معًا', 'كل صفحة إنجليزية تشير إلى نسختها العربية والعكس.'), B('pin', 'الصياغة المحلية', 'أسماء أماكن وصياغات تطابق كيف يبحث الناس في منطقتك.'), B('chart', 'تقارير صادقة', 'تقرير واضح بالعمل المنجز والزيارات الحقيقية.')] },
    },
  },

  'local-seo': {
    art: 'seo', icon: 'pin',
    en: {
      outcome: 'Google Business Profile and local pages for businesses customers visit or that serve an area.',
      hero: H('Local SEO', ['Local SEO'], 'for businesses in Saudi Arabia.', 'Help nearby customers find your business on Google and Maps, for businesses with a real shop, office or service area.', [['pin', 'Maps and local search'], ['badge', 'Google Business Profile'], ['chart', 'Honest reporting']], [['pin', 'Found nearby'], ['search', 'Local pages']]),
      stack: STACK,
      build: { eyebrow: 'What we do', title: 'Be found by customers', accent: 'nearby.', lead: 'Local SEO suits businesses with a real shop, office, clinic or workshop that customers visit, or a genuine service area.', featured: 3,
        items: [B('badge', 'Google Business Profile', 'Your profile set up and kept in good order, with correct details and categories.'), B('pin', 'Local pages', 'Pages for the areas you genuinely serve, with accurate information.'), B('chat', 'Reviews and questions', 'Guidance on asking for reviews and answering questions properly.'), B('code', 'English and Arabic listings', 'Your details consistent in both languages wherever you are listed.'), B('search', 'Local search terms', 'The searches nearby customers use, chosen with you.'), B('chart', 'Honest reporting', 'A clear report on calls, direction requests and real traffic.')] },
    },
    ar: {
      outcome: 'ملف النشاط في جوجل وصفحات محلية للأنشطة التي يزورها العملاء أو التي تخدم منطقة.',
      hero: H('السيو المحلي', ['السيو المحلي'], 'للشركات في المملكة العربية السعودية.', 'ساعد العملاء القريبين على إيجاد نشاطك في جوجل والخرائط، للأنشطة التي لها محل أو مكتب أو منطقة خدمة حقيقية.', [['pin', 'الخرائط والبحث المحلي'], ['badge', 'ملف النشاط في جوجل'], ['chart', 'تقارير صادقة']], [['pin', 'يجدك القريبون'], ['search', 'صفحات محلية']]),
      stack: STACK,
      build: { eyebrow: 'ما نقوم به', title: 'ليجدك العملاء', accent: 'القريبون.', lead: 'يناسب السيو المحلي الأنشطة التي لها محل أو مكتب أو عيادة أو ورشة يزورها العملاء، أو منطقة خدمة حقيقية.', featured: 3,
        items: [B('badge', 'ملف النشاط في جوجل', 'ملفك مُعدّ ومرتب، بتفاصيل وتصنيفات صحيحة.'), B('pin', 'صفحات محلية', 'صفحات للمناطق التي تخدمها فعلًا، بمعلومات دقيقة.'), B('chat', 'التقييمات والأسئلة', 'إرشاد حول طلب التقييمات والرد على الأسئلة بالشكل الصحيح.'), B('code', 'قوائم بالعربية والإنجليزية', 'بياناتك متسقة باللغتين أينما أُدرجت.'), B('search', 'مصطلحات البحث المحلي', 'عمليات البحث التي يستخدمها العملاء القريبون، تُختار معك.'), B('chart', 'تقارير صادقة', 'تقرير واضح بالمكالمات وطلبات الاتجاهات والزيارات الحقيقية.')] },
    },
  },
};
