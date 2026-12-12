// Saudi service pages: the parts shared by every page of a category (process, cost drivers, integrations, questions, areas, page labels), in English and Arabic.
// Arabic is a DRAFT (machine-quality, for the native review); every Arabic string written here is listed in the Arabic review package (scripts/build-arabic-package.js reads sa-services-review.js).
// Only statements the site already makes elsewhere: no timelines, prices, rankings or results. Page-specific content lives in web.js / seo.js / perf.js / creative.js.

const step = (icon, s, body) => ({ icon, step: s, body });

// ---- Page labels (the template's own words)
const L = {
  en: {
    home: 'Home', breadcrumb: 'Breadcrumb', whatsapp: 'Message us on WhatsApp', hubSubsLead: 'Choose a service to see what is included.', more: 'Learn more', stepWord: 'Step',
    faq: 'FAQ', faqLead: 'Short answers to the questions business owners ask first.', ask: 'Still have questions?', faqTitle: 'Your questions,', faqAccent: 'answered.',
    subNav: 'On this page', tech: 'What we work with', navOverview: 'Overview', navBuild: 'What we deliver', navServices: 'Services', navProcess: 'Process', navPricing: 'Pricing', navFaq: 'FAQ',
    barWa: 'WhatsApp', barCall: 'Call', inShort: 'In short', ghost: 'What we deliver', swipe: 'Swipe sideways to see every column', pricingWord: 'Pricing', costWord: 'Cost', subsAccent: 'services.',
    form: { aria: 'Quick enquiry', name: 'Your name *', phone: 'Phone number *', service: 'Service (optional)', sending: 'Sending…', thanks: 'Thank you, {name}!', thanksBody: 'We’ve received your enquiry and will get back to you within one business day.', sendError: 'Couldn’t send. Call or WhatsApp us instead.', errName: 'Please enter your name.', errPhone: 'Please enter your phone number.', errPhoneBad: 'That phone number doesn’t look right. Use 7 to 15 digits; a leading + is fine.' },
    ctaTitle: 'Ready to', ctaAccent: 'grow your business?', callUs: 'Call us', hours: 'Sun–Thu 9–6 KSA', ctaLead: 'Tell us what you need and we will reply on WhatsApp or by phone, or start with a free audit of your website and Google presence.',
  },
  ar: {
    home: 'الرئيسية', breadcrumb: 'مسار التنقل', whatsapp: 'راسلنا على واتساب', hubSubsLead: 'اختر خدمة لتعرف ما تتضمنه.', more: 'اعرف المزيد', stepWord: 'الخطوة',
    faq: 'الأسئلة الشائعة', faqLead: 'إجابات قصيرة عن أول ما يسأل عنه أصحاب الأعمال.', ask: 'هل لديك أسئلة أخرى؟', faqTitle: 'أسئلتكم،', faqAccent: 'مجاب عنها.',
    subNav: 'في هذه الصفحة', tech: 'ما نعمل به', navOverview: 'نظرة عامة', navBuild: 'ما نقدمه', navServices: 'الخدمات', navProcess: 'آلية العمل', navPricing: 'الأسعار', navFaq: 'الأسئلة',
    barWa: 'واتساب', barCall: 'اتصال', inShort: 'باختصار', ghost: 'ما نقدمه', swipe: 'مرّر جانبًا لعرض كل الأعمدة', pricingWord: 'الأسعار', costWord: 'التكلفة', subsAccent: 'الخدمات.',
    form: { aria: 'طلب سريع', name: 'الاسم *', phone: 'رقم الهاتف *', service: 'الخدمة (اختياري)', sending: 'جارٍ الإرسال…', thanks: 'شكرًا لك، {name}!', thanksBody: 'استلمنا طلبك وسنعاود التواصل معك خلال يوم عمل واحد.', sendError: 'تعذّر الإرسال. اتصل بنا أو راسلنا على واتساب.', errName: 'يرجى إدخال اسمك.', errPhone: 'يرجى إدخال رقم هاتفك.', errPhoneBad: 'رقم الهاتف غير صحيح. استخدم من 7 إلى 15 رقمًا، ويمكن أن يبدأ بعلامة +.' },
    ctaTitle: 'مستعد لـ', ctaAccent: 'تنمية نشاطك؟', callUs: 'اتصل بنا', hours: 'الأحد–الخميس 9–6 بتوقيت السعودية', ctaLead: 'أخبرنا بما تحتاج وسنرد عليك عبر واتساب أو الهاتف، أو ابدأ بتدقيق مجاني لموقعك وحضورك في جوجل.',
  },
};

// ---- Areas (the map itself comes from lib/service-areas.js: Al Khobar / Dammam / Dhahran, with Arabic names)
const AREAS = {
  en: { eyebrow: 'Where we work', title: 'Serving the Eastern Province,', accent: 'delivering across Saudi Arabia.' },
  ar: { eyebrow: 'أين نعمل', title: 'نخدم المنطقة الشرقية،', accent: 'ونُسلّم في أنحاء المملكة.' },
};

// ---- Per category
const CAT = {
  web: {
    en: {
      process: { eyebrow: 'How we work', title: 'From idea', accent: 'to launch.', lead: 'Four clear steps, with you involved at every one.' },
      steps: [step('listen', 'Discover', 'We learn your business, your customers and what a visit should lead to.'), step('design', 'Design', 'Layouts and content planned around enquiries, in English and Arabic, and agreed with you first.'), step('build', 'Build', 'We build it mobile-first, then test speed and devices.'), step('launch', 'Launch & support', 'We go live, then help with fixes and the next improvements.')],
      cost: {
        eyebrow: 'Pricing', title: 'What drives', accent: 'the cost.', lead: 'Every project is different. These are the things that move a quote up or down, and you get a clear price after your free audit.', caption: 'How project scope changes the cost of a website.', head: ['Factor', 'Smaller scope', 'Larger scope'],
        rows: [['Pages', 'A few core pages', 'Many pages, sections or templates'], ['Languages', 'One language', 'English and Arabic, with right-to-left layouts'], ['Content', 'You supply the text and photos', 'We write, edit and source it for you'], ['Functionality', 'Information and an enquiry form', 'Bookings, accounts, payments or a custom tool'], ['Integrations', 'None, or one or two', 'CRM, payments, invoicing and automation'], ['Design', 'A clean, proven layout', 'Fully custom design and illustration']],
      },
      integrations: {
        eyebrow: 'Integrations', title: 'Make your website work', accent: 'with your business.', lead: 'Connect your website to WhatsApp, payments and the tools you already use, so enquiries flow without extra work.',
        items: [{ title: 'WhatsApp enquiries', body: 'Chat buttons and click-to-message links that open straight into WhatsApp.' }, { title: 'Payments', body: 'mada and Apple Pay checkout for products, bookings and deposits.' }, { title: 'CRM / lead sheet', body: 'Every enquiry lands in a sheet or CRM, so nothing gets lost.' }, { title: 'Google Analytics & Tag Manager', body: 'Know which pages and campaigns bring enquiries.' }, { title: 'Google Business Profile', body: 'Your site and your Google listing, linked and consistent.' }, { title: 'Invoicing', body: 'ZATCA-ready invoice setup that connects to your billing.' }],
        note: 'Not every site needs every integration. We add only what your business will actually use.',
      },
      questions: {
        eyebrow: 'Before you sign', title: 'Questions to ask', accent: 'before you sign.', lead: 'Put these to any agency, including us.',
        items: [{ q: 'Will Arabic be designed, or only translated?', hint: 'Right-to-left layouts need real design, not a plug-in.' }, { q: 'Who owns the code, the hosting and the domain?', hint: 'The answer should be you, in writing.' }, { q: 'Can my team edit pages without a developer?', hint: 'Ask to see the editor before you commit.' }, { q: 'What SEO is done at launch?', hint: 'Titles, headings, structure and speed, not a promise of rankings.' }, { q: 'How fast is it on a phone, and how is that measured?', hint: 'Ask which tool, which pages and which device.' }, { q: 'What happens after launch?', hint: 'Fixes, updates and who you call when something breaks.' }],
        closing: 'Good answers are specific.',
      },
      perform: {
        eyebrow: 'Built to perform', title: 'Fast, findable,', accent: 'built to convert.',
        features: [{ icon: 'launch', title: 'Fast loading', body: 'Light pages and optimised images, tested on a phone.' }, { icon: 'phone', title: 'Responsive', body: 'Designed for the phone first, then scaled up cleanly.' }, { icon: 'search', title: 'SEO-ready', body: 'Clean structure, titles and headings search engines can read.' }, { icon: 'shield', title: 'Secure', body: 'HTTPS on, forms protected and software kept up to date.' }],
        checkTitle: 'What we check before launch', checkLead: 'We do not publish scores we have not measured. Here is what every site goes through before it goes live.',
        checks: ['Speed on a real phone', 'Layout on small and large screens, left-to-right and right-to-left', 'Page titles, descriptions and headings', 'Forms and WhatsApp links, end to end', 'Contrast, keyboard use and image text', 'HTTPS, analytics and tracking set up'],
      },
    },
    ar: {
      process: { eyebrow: 'آلية العمل', title: 'من الفكرة', accent: 'إلى الإطلاق.', lead: 'أربع خطوات واضحة، وأنت شريك في كل واحدة منها.' },
      steps: [step('listen', 'نكتشف', 'نتعرف على نشاطك وعملائك وما يجب أن تقود إليه كل زيارة.'), step('design', 'نصمم', 'تصاميم ومحتوى مبنيان حول الاستفسارات، بالعربية والإنجليزية، ويُعتمدان معك أولًا.'), step('build', 'ننفذ', 'نبني الموقع للجوال أولًا، ثم نختبر السرعة والأجهزة.'), step('launch', 'نطلق وندعم', 'ننشر الموقع، ثم نساعدك في التصحيحات والتحسينات التالية.')],
      cost: {
        eyebrow: 'الأسعار', title: 'ما الذي يحدد', accent: 'التكلفة.', lead: 'كل مشروع مختلف. هذه هي العوامل التي ترفع عرض السعر أو تخفضه، وتحصل على سعر واضح بعد التدقيق المجاني.', caption: 'كيف يغيّر نطاق المشروع تكلفة الموقع.', head: ['العامل', 'نطاق أصغر', 'نطاق أكبر'],
        rows: [['الصفحات', 'بضع صفحات أساسية', 'صفحات وأقسام وقوالب كثيرة'], ['اللغات', 'لغة واحدة', 'العربية والإنجليزية، مع تصميم من اليمين إلى اليسار'], ['المحتوى', 'تزوّدنا بالنصوص والصور', 'نكتب ونحرر ونوفر المحتوى لك'], ['الوظائف', 'معلومات ونموذج استفسار', 'حجوزات أو حسابات أو مدفوعات أو أداة مخصصة'], ['الربط', 'لا شيء، أو واحد أو اثنان', 'نظام عملاء ومدفوعات وفواتير وأتمتة'], ['التصميم', 'تصميم نظيف مجرَّب', 'تصميم ورسوم مخصصة بالكامل']],
      },
      integrations: {
        eyebrow: 'الربط', title: 'اجعل موقعك يعمل', accent: 'مع نشاطك.', lead: 'اربط موقعك بواتساب والمدفوعات والأدوات التي تستخدمها، لتصل الاستفسارات دون جهد إضافي.',
        items: [{ title: 'استفسارات واتساب', body: 'أزرار محادثة وروابط مراسلة تفتح واتساب مباشرة.' }, { title: 'المدفوعات', body: 'دفع عبر مدى وApple Pay للمنتجات والحجوزات والعربون.' }, { title: 'نظام العملاء / جدول الاستفسارات', body: 'كل استفسار يصل إلى جدول أو نظام عملاء، فلا يضيع شيء.' }, { title: 'تحليلات جوجل ومدير العلامات', body: 'اعرف أي الصفحات والحملات تجلب الاستفسارات.' }, { title: 'ملف النشاط في جوجل', body: 'موقعك وقائمتك في جوجل، مرتبطان ومتسقان.' }, { title: 'الفواتير', body: 'إعداد فواتير جاهز لمتطلبات هيئة الزكاة والضريبة والجمارك ومرتبط بنظام الفوترة لديك.' }],
        note: 'ليس كل موقع بحاجة إلى كل أنواع الربط. نضيف فقط ما ستستخدمه فعلًا.',
      },
      questions: {
        eyebrow: 'قبل أن توقّع', title: 'أسئلة اسألها', accent: 'قبل أن توقّع.', lead: 'اطرحها على أي وكالة، ونحن منها.',
        items: [{ q: 'هل ستُصمَّم العربية أم ستُترجم فقط؟', hint: 'التصميم من اليمين إلى اليسار يحتاج تصميمًا حقيقيًا لا إضافة جاهزة.' }, { q: 'من يملك الكود والاستضافة والنطاق؟', hint: 'يجب أن تكون الإجابة: أنت، كتابةً.' }, { q: 'هل يستطيع فريقي تعديل الصفحات دون مطوّر؟', hint: 'اطلب رؤية أداة التحرير قبل الالتزام.' }, { q: 'ما أعمال السيو عند الإطلاق؟', hint: 'العناوين والعناوين الفرعية والبنية والسرعة، لا وعدًا بالترتيب.' }, { q: 'ما سرعة الموقع على الجوال وكيف تُقاس؟', hint: 'اسأل عن الأداة والصفحات والجهاز.' }, { q: 'ماذا يحدث بعد الإطلاق؟', hint: 'التصحيحات والتحديثات ومن تتصل به عند حدوث عطل.' }],
        closing: 'الإجابات الجيدة محددة.',
      },
      perform: {
        eyebrow: 'مصمم للأداء', title: 'سريع، ومرئي،', accent: 'ومصمم للتحويل.',
        features: [{ icon: 'launch', title: 'تحميل سريع', body: 'صفحات خفيفة وصور محسّنة، مختبرة على الجوال.' }, { icon: 'phone', title: 'متجاوب', body: 'مصمم للجوال أولًا ثم يتوسع بسلاسة للشاشات الأكبر.' }, { icon: 'search', title: 'جاهز للسيو', body: 'بنية وعناوين تستطيع محركات البحث قراءتها.' }, { icon: 'shield', title: 'آمن', body: 'تشفير HTTPS ونماذج محمية وبرمجيات محدّثة.' }],
        checkTitle: 'ما نفحصه قبل الإطلاق', checkLead: 'لا ننشر نتائج لم نقسها. هذا ما يمر به كل موقع قبل نشره.',
        checks: ['السرعة على جوال حقيقي', 'التخطيط على الشاشات الصغيرة والكبيرة، من اليسار إلى اليمين ومن اليمين إلى اليسار', 'عناوين الصفحات والأوصاف والعناوين الفرعية', 'النماذج وروابط واتساب من البداية إلى النهاية', 'التباين واستخدام لوحة المفاتيح ونصوص الصور', 'تفعيل HTTPS والتحليلات والتتبع'],
      },
    },
  },
  seo: {
    en: {
      process: { eyebrow: 'How we work', title: 'From audit', accent: 'to steady growth.', lead: 'Four clear steps, explained in plain language.' },
      steps: [step('listen', 'Audit', 'We review your site, listings and competitors to see what holds you back.'), step('plan', 'Plan', 'We choose the searches and fixes that matter for your business and agree them with you.'), step('build', 'Fix', 'We improve pages, structure and listings, in English and Arabic.'), step('grow', 'Report', 'A clear report on what changed and what comes next, with no vanity numbers.')],
      cost: {
        eyebrow: 'Pricing', title: 'What drives', accent: 'the cost.', lead: 'SEO is gradual and every business starts from a different place. These are the things that move a quote, and you get a clear price after your free audit.', caption: 'How project scope changes the cost of SEO work.', head: ['Factor', 'Smaller scope', 'Larger scope'],
        rows: [['Site size', 'A few pages', 'Many pages or several sites'], ['Languages', 'One language', 'English and Arabic, with correct language tags'], ['Starting point', 'A healthy site with small fixes', 'Technical problems that need development work'], ['Competition', 'A narrow local market', 'Crowded searches in a large market'], ['Content', 'You supply it', 'We write or rewrite it'], ['Reporting', 'A short monthly summary', 'A detailed report and review call']],
      },
      questions: {
        eyebrow: 'Before you sign', title: 'Questions to ask', accent: 'before you sign.', lead: 'Put these to any SEO provider, including us.',
        items: [{ q: 'Do you promise rankings?', hint: 'Nobody can honestly promise a position on Google.' }, { q: 'What will you change on my site, and who approves it?', hint: 'You should see and agree the changes first.' }, { q: 'How do you handle Arabic and English pages?', hint: 'Each page should point to its other-language version.' }, { q: 'What will the report show?', hint: 'Work done and real traffic, not a list of keywords.' }, { q: 'Who owns the accounts and content?', hint: 'You, in writing.' }],
        closing: 'Honest answers are specific.',
      },
    },
    ar: {
      process: { eyebrow: 'آلية العمل', title: 'من التدقيق', accent: 'إلى نمو ثابت.', lead: 'أربع خطوات واضحة، تُشرح بلغة بسيطة.' },
      steps: [step('listen', 'التدقيق', 'نراجع موقعك وقوائمك ومنافسيك لنرى ما يعيقك.'), step('plan', 'التخطيط', 'نختار عمليات البحث والإصلاحات المهمة لنشاطك ونتفق عليها معك.'), step('build', 'الإصلاح', 'نحسّن الصفحات والبنية والقوائم، بالعربية والإنجليزية.'), step('grow', 'التقرير', 'تقرير واضح بما تغيّر وما يلي، دون أرقام شكلية.')],
      cost: {
        eyebrow: 'الأسعار', title: 'ما الذي يحدد', accent: 'التكلفة.', lead: 'السيو عمل تدريجي وكل نشاط يبدأ من نقطة مختلفة. هذه هي العوامل التي تغيّر عرض السعر، وتحصل على سعر واضح بعد التدقيق المجاني.', caption: 'كيف يغيّر نطاق المشروع تكلفة أعمال السيو.', head: ['العامل', 'نطاق أصغر', 'نطاق أكبر'],
        rows: [['حجم الموقع', 'بضع صفحات', 'صفحات كثيرة أو عدة مواقع'], ['اللغات', 'لغة واحدة', 'العربية والإنجليزية، مع وسوم اللغة الصحيحة'], ['نقطة البداية', 'موقع سليم يحتاج إصلاحات صغيرة', 'مشكلات تقنية تحتاج أعمال تطوير'], ['المنافسة', 'سوق محلي ضيق', 'عمليات بحث مزدحمة في سوق كبير'], ['المحتوى', 'تزوّدنا به', 'نكتبه أو نعيد كتابته'], ['التقارير', 'ملخص شهري قصير', 'تقرير مفصل ومكالمة مراجعة']],
      },
      questions: {
        eyebrow: 'قبل أن توقّع', title: 'أسئلة اسألها', accent: 'قبل أن توقّع.', lead: 'اطرحها على أي مزوّد خدمة سيو، ونحن منهم.',
        items: [{ q: 'هل تعدون بترتيب معيّن؟', hint: 'لا أحد يستطيع أن يعد بمركز في جوجل بصدق.' }, { q: 'ماذا ستغيّرون في موقعي ومن يعتمد ذلك؟', hint: 'يجب أن ترى التغييرات وتوافق عليها أولًا.' }, { q: 'كيف تتعاملون مع الصفحات العربية والإنجليزية؟', hint: 'يجب أن تشير كل صفحة إلى نسختها بلغة أخرى.' }, { q: 'ماذا سيعرض التقرير؟', hint: 'الأعمال المنجزة والزيارات الحقيقية، لا قائمة كلمات.' }, { q: 'من يملك الحسابات والمحتوى؟', hint: 'أنت، كتابةً.' }],
        closing: 'الإجابات الصادقة محددة.',
      },
    },
  },
  perf: {
    en: {
      process: { eyebrow: 'How we work', title: 'From brief', accent: 'to enquiries.', lead: 'Four clear steps, with you approving each one.' },
      steps: [step('listen', 'Brief', 'We learn what you sell, who buys it and what a good enquiry looks like.'), step('plan', 'Plan', 'A clear plan, budget split and tracking set-up, agreed with you before spend starts.'), step('launch', 'Launch', 'We build the campaign or system and test it end to end.'), step('grow', 'Improve', 'We review the results with you and improve what works.')],
      cost: {
        eyebrow: 'Pricing', title: 'What drives', accent: 'the cost.', lead: 'Our fee depends on the work. The advertising budget is separate and paid to the platform. You get a clear quote after your free audit.', caption: 'How project scope changes the cost of campaign work.', head: ['Factor', 'Smaller scope', 'Larger scope'],
        rows: [['Channels', 'One platform', 'Several platforms working together'], ['Languages', 'One language', 'English and Arabic creative and pages'], ['Creative', 'You supply images and text', 'We design and write it'], ['Tracking', 'Calls and forms', 'WhatsApp, CRM and full lead tracking'], ['Reporting', 'A short monthly summary', 'A detailed report and review call'], ['Ad budget', 'Paid separately to the platform', 'Paid separately to the platform']],
      },
      questions: {
        eyebrow: 'Before you sign', title: 'Questions to ask', accent: 'before you sign.', lead: 'Put these to any agency, including us.',
        items: [{ q: 'Who owns the ad account?', hint: 'It should be yours, with us added as a user.' }, { q: 'What exactly is the management fee, and what is the ad budget?', hint: 'They are two separate costs.' }, { q: 'How will you track enquiries?', hint: 'Calls, forms and WhatsApp should all be counted.' }, { q: 'What do you report each month?', hint: 'Spend, enquiries and what you changed.' }, { q: 'Do you promise results?', hint: 'Nobody can promise leads or sales honestly.' }],
        closing: 'Honest answers are specific.',
      },
    },
    ar: {
      process: { eyebrow: 'آلية العمل', title: 'من الطلب', accent: 'إلى الاستفسارات.', lead: 'أربع خطوات واضحة، وتوافق أنت على كل منها.' },
      steps: [step('listen', 'الطلب', 'نتعرف على ما تبيعه ومن يشتريه وكيف يبدو الاستفسار الجيد.'), step('plan', 'التخطيط', 'خطة واضحة وتوزيع للميزانية وإعداد للتتبع، يُتفق عليها معك قبل بدء الإنفاق.'), step('launch', 'الإطلاق', 'نبني الحملة أو النظام ونختبره من البداية إلى النهاية.'), step('grow', 'التحسين', 'نراجع النتائج معك ونحسّن ما ينجح.')],
      cost: {
        eyebrow: 'الأسعار', title: 'ما الذي يحدد', accent: 'التكلفة.', lead: 'أتعابنا تعتمد على العمل. أما ميزانية الإعلانات فمنفصلة وتُدفع للمنصة. وتحصل على عرض سعر واضح بعد التدقيق المجاني.', caption: 'كيف يغيّر نطاق المشروع تكلفة أعمال الحملات.', head: ['العامل', 'نطاق أصغر', 'نطاق أكبر'],
        rows: [['القنوات', 'منصة واحدة', 'عدة منصات تعمل معًا'], ['اللغات', 'لغة واحدة', 'تصاميم وصفحات بالعربية والإنجليزية'], ['التصميم', 'تزوّدنا بالصور والنصوص', 'نصمم ونكتب'], ['التتبع', 'مكالمات ونماذج', 'واتساب ونظام عملاء وتتبع كامل للعملاء المحتملين'], ['التقارير', 'ملخص شهري قصير', 'تقرير مفصل ومكالمة مراجعة'], ['ميزانية الإعلانات', 'تُدفع للمنصة بشكل منفصل', 'تُدفع للمنصة بشكل منفصل']],
      },
      questions: {
        eyebrow: 'قبل أن توقّع', title: 'أسئلة اسألها', accent: 'قبل أن توقّع.', lead: 'اطرحها على أي وكالة، ونحن منها.',
        items: [{ q: 'من يملك حساب الإعلانات؟', hint: 'يجب أن يكون لك، ونُضاف نحن كمستخدمين.' }, { q: 'ما مقدار أتعاب الإدارة بالضبط، وما ميزانية الإعلانات؟', hint: 'هما تكلفتان منفصلتان.' }, { q: 'كيف ستتتبعون الاستفسارات؟', hint: 'يجب احتساب المكالمات والنماذج وواتساب.' }, { q: 'ماذا تُبلغون عنه كل شهر؟', hint: 'الإنفاق والاستفسارات وما غيّرتموه.' }, { q: 'هل تعدون بنتائج؟', hint: 'لا أحد يستطيع الوعد بعملاء محتملين أو مبيعات بصدق.' }],
        closing: 'الإجابات الصادقة محددة.',
      },
    },
  },
  creative: {
    en: {
      process: { eyebrow: 'How we work', title: 'From brief', accent: 'to finished files.', lead: 'Four clear steps, with your approval at each one.' },
      steps: [step('listen', 'Brief', 'You tell us about your business, your customers and any existing logo, colours or designs.'), step('design', 'Concepts', 'We design options and you choose a direction.'), step('build', 'Refine', 'We revise the chosen design with you until it is right.'), step('launch', 'Deliver', 'You receive the final files, ready to use in print and on screen.')],
      cost: {
        eyebrow: 'Pricing', title: 'What drives', accent: 'the cost.', lead: 'Design work varies with how much is needed. You get a clear quote before any work begins.', caption: 'How project scope changes the cost of design work.', head: ['Factor', 'Smaller scope', 'Larger scope'],
        rows: [['Quantity', 'One design', 'A full set of designs'], ['Languages', 'One language', 'English and Arabic versions'], ['Starting point', 'You have a logo and colours', 'We create the identity first'], ['Revisions', 'A short round of changes', 'Several rounds with more people approving'], ['Formats', 'Digital files only', 'Many sizes and formats'], ['Content', 'You supply text and photos', 'We write and source it']],
      },
    },
    ar: {
      process: { eyebrow: 'آلية العمل', title: 'من الطلب', accent: 'إلى الملفات النهائية.', lead: 'أربع خطوات واضحة، وبموافقتك في كل منها.' },
      steps: [step('listen', 'الطلب', 'تخبرنا عن نشاطك وعملائك وعن أي شعار أو ألوان أو تصاميم قائمة.'), step('design', 'المفاهيم', 'نصمم خيارات وتختار الاتجاه.'), step('build', 'التحسين', 'نعدّل التصميم المختار معك حتى يصبح كما تريد.'), step('launch', 'التسليم', 'تستلم الملفات النهائية جاهزة للاستخدام في الطباعة وعلى الشاشة.')],
      cost: {
        eyebrow: 'الأسعار', title: 'ما الذي يحدد', accent: 'التكلفة.', lead: 'يختلف عمل التصميم بحسب حجم المطلوب. وتحصل على عرض سعر واضح قبل بدء أي عمل.', caption: 'كيف يغيّر نطاق المشروع تكلفة أعمال التصميم.', head: ['العامل', 'نطاق أصغر', 'نطاق أكبر'],
        rows: [['الكمية', 'تصميم واحد', 'مجموعة كاملة من التصاميم'], ['اللغات', 'لغة واحدة', 'نسخ بالعربية والإنجليزية'], ['نقطة البداية', 'لديك شعار وألوان', 'ننشئ الهوية أولًا'], ['التعديلات', 'جولة قصيرة من التغييرات', 'عدة جولات مع أكثر من معتمِد'], ['الصيغ', 'ملفات رقمية فقط', 'مقاسات وصيغ كثيرة'], ['المحتوى', 'تزوّدنا بالنصوص والصور', 'نكتب ونوفر المحتوى']],
      },
    },
  },
};

module.exports = { L, AREAS, CAT };
