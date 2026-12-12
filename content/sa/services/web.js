// Saudi service pages, category 1: website & software development (the hub and its five services). English + a DRAFT Arabic for the native review.
// Shape per page: { art, icon, en: {...}, ar: {...} }; each language has outcome (card text), hero, stack, build and optional compare / integrations / extras.
// The shared parts (process, pricing drivers, questions, integrations, areas, labels) come from _shared.js. No timelines, prices, rankings or results are claimed.
const B = (icon, title, body, extra = {}) => ({ icon, title, body, ...extra });
const H = (eyebrow, lines, accent, lead, facts, chips, url) => ({ eyebrow, lines, accent, lead, facts: facts.map(([icon, label]) => ({ icon, label })), chips: chips.map(([icon, label]) => ({ icon, label })), ...(url ? { url } : {}) });
const STACK = ['Next.js', 'React', 'WordPress', 'Shopify', 'Tailwind', 'Node.js', 'Salla', 'Zid', 'mada', 'Apple Pay'];
const URL = 'yourbusiness.sa';

// Platform comparison (Saudi): Salla and Zid join the usual options.
const COMPARE_EN = {
  eyebrow: 'Choosing a platform', title: 'Which platform', accent: 'fits your business?', lead: 'We build on all of these and tell you honestly which suits you.',
  caption: 'Website and store platforms compared: what each is best for, what to watch out for and who updates it.', head: ['Option', 'Best for', 'Watch out for', 'Who updates it'],
  rows: [
    ['WordPress', 'Content-led sites and blogs that your team edits often.', 'Plugins need regular updates and can slow a site if overused.', 'You or your team in the dashboard; we can handle updates.'],
    ['Custom build (Next.js)', 'Fast, custom-designed sites and web applications with specific needs.', 'Content changes may need a developer unless an editor is built in.', 'We update it, or you through an editor added to the build.'],
    ['Shopify', 'Online stores with products, payments and shipping set up.', 'Monthly platform and app fees; limits on custom behaviour.', 'You, in the Shopify admin.'],
    ['Salla', 'Saudi e-commerce platforms with Arabic storefronts, mada and Apple Pay, and local shipping built in.', 'Monthly plan and app fees; limits on custom behaviour.', 'You, in the Salla admin.'],
    ['Zid', 'Saudi e-commerce platforms with Arabic storefronts, mada and Apple Pay, and local shipping built in.', 'Monthly plan and app fees; limits on custom behaviour.', 'You, in the Zid admin.'],
  ],
};
const COMPARE_AR = {
  eyebrow: 'اختيار المنصة', title: 'أي منصة', accent: 'تناسب نشاطك؟', lead: 'نعمل على كل هذه المنصات ونخبرك بصدق بما يناسبك.',
  caption: 'مقارنة منصات المواقع والمتاجر: ما الأنسب لكل منها وما يجب الانتباه له ومن يحدّثها.', head: ['الخيار', 'الأنسب لـ', 'انتبه إلى', 'من يحدّثها'],
  rows: [
    ['ووردبريس', 'مواقع المحتوى والمدونات التي يحررها فريقك كثيرًا.', 'الإضافات تحتاج تحديثًا منتظمًا وقد تبطئ الموقع إن زادت.', 'أنت أو فريقك من لوحة التحكم، ونتولى التحديثات إن أردت.'],
    ['تطوير مخصص (Next.js)', 'مواقع وتطبيقات ويب سريعة بتصميم مخصص ولها احتياجات محددة.', 'قد يحتاج تغيير المحتوى إلى مطوّر ما لم تُضف أداة تحرير.', 'نحدّثه نحن، أو أنت عبر أداة تحرير تُضاف للمشروع.'],
    ['Shopify', 'متاجر إلكترونية بمنتجات ومدفوعات وشحن جاهزة.', 'رسوم شهرية للمنصة والتطبيقات، وحدود على التخصيص.', 'أنت، من لوحة Shopify.'],
    ['سلة', 'منصات متاجر إلكترونية سعودية بواجهات متجر عربية، مع مدى وApple Pay وشحن محلي مدمج.', 'رسوم باقة شهرية وتطبيقات، وحدود على التخصيص.', 'أنت، من لوحة سلة.'],
    ['زد', 'منصات متاجر إلكترونية سعودية بواجهات متجر عربية، مع مدى وApple Pay وشحن محلي مدمج.', 'رسوم باقة شهرية وتطبيقات، وحدود على التخصيص.', 'أنت، من لوحة زد.'],
  ],
};

module.exports = {
  // ---- hub
  'website-software-development': {
    art: 'web', icon: 'code',
    en: {
      outcome: 'Websites, online stores and business systems that help companies sell and run online.',
      hero: H('Website & software development', ['Websites and software'], 'for businesses in Saudi Arabia.', 'Business websites, online stores, landing pages and automation, built mobile-first in English and Arabic by one team.', [['phone', 'Mobile-first'], ['code', 'English and Arabic'], ['shield', 'You own the site']], [['launch', 'Loads fast'], ['grid', 'Responsive']], URL),
      stack: STACK,
      build: { eyebrow: 'What we build', title: 'Everything your business needs', accent: 'online.', lead: 'Choose one service or combine several. Each has its own page with what is included and what we need from you.', featured: 3,
        items: [B('building', 'Business websites', 'Clear company sites that explain what you do and make it easy to get in touch.', { href: '/sa/en/web-development', cta: 'See business websites' }), B('grid', 'Industrial websites', 'Websites for contracting, manufacturing and supply companies that present projects and capabilities.', { href: '/sa/en/industrial-websites', cta: 'See industrial websites' }), B('bag', 'Online stores', 'Stores with products, checkout and the payments your customers use.', { href: '/sa/en/ecommerce-websites', cta: 'See online stores' }), B('target', 'Landing pages', 'Focused pages for an offer or a campaign, built to turn clicks into enquiries.', { href: '/sa/en/landing-pages', cta: 'See landing pages' }), B('automation', 'Business automation', 'Connect forms, WhatsApp and email so enquiries get a quick reply.', { href: '/sa/en/business-automation', cta: 'See business automation' }), B('code', 'Custom software', 'Tools and portals for the way your business works, built to grow with you.')] },
    },
    ar: {
      outcome: 'مواقع ومتاجر إلكترونية وأنظمة أعمال تساعد الشركات على البيع والعمل عبر الإنترنت.',
      hero: H('تطوير المواقع والبرمجيات', ['مواقع وبرمجيات'], 'للشركات في المملكة العربية السعودية.', 'مواقع أعمال ومتاجر إلكترونية وصفحات هبوط وأتمتة، تبدأ بالجوال، بالعربية والإنجليزية، من فريق واحد.', [['phone', 'جوال أولًا'], ['code', 'عربي وإنجليزي'], ['shield', 'الموقع ملكك']], [['launch', 'تحميل سريع'], ['grid', 'متجاوب']], URL),
      stack: STACK,
      build: { eyebrow: 'ما نبنيه', title: 'كل ما يحتاجه نشاطك', accent: 'عبر الإنترنت.', lead: 'اختر خدمة واحدة أو اجمع عدة خدمات. لكل خدمة صفحتها التي توضح ما تتضمنه وما نحتاجه منك.', featured: 3,
        items: [B('building', 'مواقع الأعمال', 'مواقع واضحة للشركات تشرح ما تقدمه وتسهّل التواصل معك.', { href: '/sa/ar/web-development', cta: 'مواقع الأعمال' }), B('grid', 'المواقع الصناعية', 'مواقع لشركات المقاولات والتصنيع والتوريد تعرض مشاريعها وقدراتها.', { href: '/sa/ar/industrial-websites', cta: 'المواقع الصناعية' }), B('bag', 'المتاجر الإلكترونية', 'متاجر بمنتجات وإتمام طلب ووسائل الدفع التي يستخدمها عملاؤك.', { href: '/sa/ar/ecommerce-websites', cta: 'المتاجر الإلكترونية' }), B('target', 'صفحات الهبوط', 'صفحات مركّزة لعرض أو حملة، مصممة لتحويل النقرات إلى استفسارات.', { href: '/sa/ar/landing-pages', cta: 'صفحات الهبوط' }), B('automation', 'أتمتة الأعمال', 'اربط النماذج وواتساب والبريد ليصل الرد على الاستفسارات سريعًا.', { href: '/sa/ar/business-automation', cta: 'أتمتة الأعمال' }), B('code', 'برمجيات مخصصة', 'أدوات وبوابات تناسب طريقة عمل نشاطك وتنمو معك.')] },
    },
  },

  // ---- Business websites
  'web-development': {
    art: 'web', icon: 'code',
    en: {
      outcome: 'Clear, fast company websites that bring calls and WhatsApp enquiries.',
      hero: H('Business websites', ['Business websites'], 'that bring you enquiries.', 'Clear, fast, mobile-first websites in English and Arabic, built to turn visitors into calls and WhatsApp messages.', [['phone', 'Mobile-first'], ['chat', 'WhatsApp-ready'], ['shield', 'You own the site']], [['launch', 'Loads fast'], ['grid', 'English & Arabic']], URL),
      stack: STACK,
      build: { eyebrow: 'What we build', title: 'Websites for businesses', accent: 'in Saudi Arabia.', lead: 'Professional company websites that explain what you do and make it easy to call, message or ask for a quote.', featured: 3,
        items: [B('building', 'Company websites', 'Clear pages for your services, your team and your contact details, written for your customers.'), B('chat', 'WhatsApp and enquiry forms', 'Buttons and forms that send enquiries straight to your phone or inbox.'), B('code', 'English and Arabic', 'Pages written and laid out for each language, including full right-to-left Arabic.'), B('search', 'Search-ready structure', 'Clean titles, headings and structure so search engines can understand your business.'), B('design', 'Website redesign', 'A fresher, faster site when your current one looks dated or brings no enquiries.'), B('shield', 'Yours to keep', 'You own the website, the domain and every account. There is no lock-in contract.')] },
      compare: COMPARE_EN,
    },
    ar: {
      outcome: 'مواقع شركات واضحة وسريعة تجلب المكالمات واستفسارات واتساب.',
      hero: H('مواقع الأعمال', ['مواقع للأعمال'], 'تجلب لك الاستفسارات.', 'مواقع واضحة وسريعة تبدأ بالجوال، بالعربية والإنجليزية، مصممة لتحويل الزوار إلى مكالمات ورسائل واتساب.', [['phone', 'جوال أولًا'], ['chat', 'جاهز لواتساب'], ['shield', 'الموقع ملكك']], [['launch', 'تحميل سريع'], ['grid', 'عربي وإنجليزي']], URL),
      stack: STACK,
      build: { eyebrow: 'ما نبنيه', title: 'مواقع لشركات', accent: 'في المملكة العربية السعودية.', lead: 'مواقع احترافية للشركات تشرح ما تقدمه وتسهّل الاتصال والمراسلة وطلب عرض السعر.', featured: 3,
        items: [B('building', 'مواقع الشركات', 'صفحات واضحة لخدماتك وفريقك وبيانات التواصل، مكتوبة لعملائك.'), B('chat', 'واتساب ونماذج الاستفسار', 'أزرار ونماذج ترسل الاستفسارات مباشرة إلى هاتفك أو بريدك.'), B('code', 'العربية والإنجليزية', 'صفحات تُكتب وتُصمَّم لكل لغة، بما في ذلك العربية الكاملة من اليمين إلى اليسار.'), B('search', 'بنية جاهزة للبحث', 'عناوين وبنية نظيفة تساعد محركات البحث على فهم نشاطك.'), B('design', 'إعادة تصميم الموقع', 'موقع أحدث وأسرع حين يبدو موقعك الحالي قديمًا أو لا يجلب استفسارات.'), B('shield', 'الموقع ملكك', 'أنت تملك الموقع والنطاق وكل الحسابات، ولا توجد عقود إلزامية.')] },
      compare: COMPARE_AR,
    },
  },

  // ---- Industrial websites
  'industrial-websites': {
    art: 'web', icon: 'building',
    en: {
      outcome: 'Company websites for contracting, manufacturing and supply businesses.',
      hero: H('Industrial websites', ['Industrial websites'], 'for companies in Saudi Arabia.', 'Clear company websites for contracting, manufacturing and supply businesses, presenting your projects and capabilities in English and Arabic.', [['building', 'Built for B2B'], ['code', 'English and Arabic'], ['shield', 'You own the site']], [['grid', 'Projects & services'], ['chat', 'Quote requests']], 'yourcompany.sa'),
      stack: STACK,
      build: { eyebrow: 'What we build', title: 'Websites that present', accent: 'your company clearly.', lead: 'Buyers check a supplier online before they call. We build the pages that answer their first questions.', featured: 3,
        items: [B('building', 'Company profile', 'Who you are, what you make or deliver and how to reach the right person.'), B('grid', 'Services and capabilities', 'A page for each service, with what is included and what you need from the customer.'), B('chart', 'Projects', 'Completed work presented clearly, with only information you are happy to publish.'), B('mail', 'Quote requests', 'A form that collects the details you need to price a job.'), B('code', 'English and Arabic', 'Both languages designed properly, for local and international buyers.'), B('search', 'Search-ready structure', 'Titles, headings and structure that help buyers find you for what you do.')] },
    },
    ar: {
      outcome: 'مواقع شركات للمقاولات والتصنيع والتوريد.',
      hero: H('المواقع الصناعية', ['مواقع صناعية'], 'للشركات في المملكة العربية السعودية.', 'مواقع واضحة لشركات المقاولات والتصنيع والتوريد، تعرض مشاريعك وقدراتك بالعربية والإنجليزية.', [['building', 'مصمم لقطاع الأعمال'], ['code', 'عربي وإنجليزي'], ['shield', 'الموقع ملكك']], [['grid', 'المشاريع والخدمات'], ['chat', 'طلبات عروض الأسعار']], 'yourcompany.sa'),
      stack: STACK,
      build: { eyebrow: 'ما نبنيه', title: 'مواقع تعرّف', accent: 'بشركتك بوضوح.', lead: 'يتحقق المشترون من المورّد عبر الإنترنت قبل الاتصال. نبني الصفحات التي تجيب عن أسئلتهم الأولى.', featured: 3,
        items: [B('building', 'نبذة عن الشركة', 'من أنتم، وماذا تصنعون أو تقدمون، وكيف يصل العميل إلى الشخص المناسب.'), B('grid', 'الخدمات والقدرات', 'صفحة لكل خدمة، توضح ما تشمله وما تحتاجونه من العميل.'), B('chart', 'المشاريع', 'أعمال منجزة تُعرض بوضوح، بمعلومات ترغبون في نشرها فقط.'), B('mail', 'طلبات عروض الأسعار', 'نموذج يجمع التفاصيل التي تحتاجونها لتسعير العمل.'), B('code', 'العربية والإنجليزية', 'اللغتان مصممتان بإتقان، للمشترين المحليين والدوليين.'), B('search', 'بنية جاهزة للبحث', 'عناوين وبنية تساعد المشترين على إيجادكم بحسب ما تقدمونه.')] },
    },
  },

  // ---- Online stores
  'ecommerce-websites': {
    art: 'web', icon: 'bag',
    en: {
      outcome: 'Online stores with products, checkout and the payments Saudi customers use.',
      hero: H('Online stores', ['Online stores'], 'that sell in Saudi Arabia.', 'Online stores in English and Arabic with product pages, mada and Apple Pay checkout, and shipping set up the way you work.', [['bag', 'Products and checkout'], ['code', 'English and Arabic'], ['shield', 'You own the store']], [['bag', 'mada & Apple Pay'], ['phone', 'Mobile-first']], 'yourstore.sa'),
      stack: STACK,
      build: { eyebrow: 'What we build', title: 'Stores that make it', accent: 'easy to buy.', lead: 'Whether you start on Salla, Zid or Shopify, or want a custom store, we set it up around your products and how you ship.', featured: 3,
        items: [B('bag', 'Product pages', 'Clear photos, descriptions and options for each product, in both languages.'), B('check', 'Checkout and payments', 'mada and Apple Pay checkout, with the payment methods you choose set up.'), B('launch', 'Shipping setup', 'Delivery options and rates set up the way you ship.'), B('chat', 'WhatsApp enquiries', 'A WhatsApp button for customers who prefer to ask first.'), B('automation', 'Orders and invoicing', 'Order notifications and ZATCA-ready invoice setup that connects to your billing.'), B('code', 'English and Arabic', 'Both languages designed properly, including right-to-left checkout.')] },
      compare: COMPARE_EN,
    },
    ar: {
      outcome: 'متاجر إلكترونية بمنتجات وإتمام طلب ووسائل الدفع التي يستخدمها العملاء في السعودية.',
      hero: H('المتاجر الإلكترونية', ['متاجر إلكترونية'], 'تبيع في المملكة العربية السعودية.', 'متاجر إلكترونية بالعربية والإنجليزية بصفحات منتجات ودفع عبر مدى وApple Pay وشحن مُعدّ بالطريقة التي تعمل بها.', [['bag', 'منتجات وإتمام الطلب'], ['code', 'عربي وإنجليزي'], ['shield', 'المتجر ملكك']], [['bag', 'مدى وApple Pay'], ['phone', 'جوال أولًا']], 'yourstore.sa'),
      stack: STACK,
      build: { eyebrow: 'ما نبنيه', title: 'متاجر تجعل الشراء', accent: 'سهلًا.', lead: 'سواء بدأت على سلة أو زد أو Shopify، أو أردت متجرًا مخصصًا، نُعدّه حول منتجاتك وطريقة الشحن لديك.', featured: 3,
        items: [B('bag', 'صفحات المنتجات', 'صور وأوصاف وخيارات واضحة لكل منتج، باللغتين.'), B('check', 'إتمام الطلب والدفع', 'دفع عبر مدى وApple Pay، مع إعداد وسائل الدفع التي تختارها.'), B('launch', 'إعداد الشحن', 'خيارات توصيل وأسعار مُعدّة بالطريقة التي تشحن بها.'), B('chat', 'استفسارات واتساب', 'زر واتساب للعملاء الذين يفضلون السؤال أولًا.'), B('automation', 'الطلبات والفواتير', 'إشعارات الطلبات وإعداد فواتير جاهز لمتطلبات هيئة الزكاة والضريبة والجمارك ومرتبط بنظام الفوترة.'), B('code', 'العربية والإنجليزية', 'اللغتان مصممتان بإتقان، بما في ذلك إتمام الطلب من اليمين إلى اليسار.')] },
      compare: COMPARE_AR,
    },
  },

  // ---- Landing pages
  'landing-pages': {
    art: 'web', icon: 'target',
    en: {
      outcome: 'Focused pages for an offer or a campaign, built to turn clicks into enquiries.',
      hero: H('Landing pages', ['Landing pages'], 'for campaigns in Saudi Arabia.', 'One focused page for one offer, in English or Arabic, built to turn clicks from ads into calls, forms and WhatsApp messages.', [['target', 'One clear goal'], ['phone', 'Mobile-first'], ['chat', 'WhatsApp-ready']], [['launch', 'Loads fast'], ['target', 'Built to convert']], URL),
      stack: STACK,
      build: { eyebrow: 'What we build', title: 'Pages built for', accent: 'one job.', lead: 'A landing page asks the visitor to do one thing. We design it around that action and measure it.', featured: 3,
        items: [B('target', 'One offer, one action', 'A single message and a clear button, with nothing that pulls visitors away.'), B('phone', 'Mobile-first layout', 'Designed for the phone first, because most ad clicks happen there.'), B('chat', 'Forms and WhatsApp', 'A short form and a WhatsApp button that send the enquiry to you.'), B('chart', 'Tracking set up', 'We set up tracking so you can see which ads bring enquiries.'), B('code', 'English or Arabic', 'Written and laid out for the language of your audience, including right-to-left.'), B('launch', 'Fast loading', 'Light pages that load quickly on a phone.')] },
    },
    ar: {
      outcome: 'صفحات مركّزة لعرض أو حملة، مصممة لتحويل النقرات إلى استفسارات.',
      hero: H('صفحات الهبوط', ['صفحات هبوط'], 'لحملاتك في المملكة العربية السعودية.', 'صفحة واحدة مركّزة لعرض واحد، بالعربية أو الإنجليزية، مصممة لتحويل نقرات الإعلانات إلى مكالمات ونماذج ورسائل واتساب.', [['target', 'هدف واحد واضح'], ['phone', 'جوال أولًا'], ['chat', 'جاهز لواتساب']], [['launch', 'تحميل سريع'], ['target', 'مصمم للتحويل']], URL),
      stack: STACK,
      build: { eyebrow: 'ما نبنيه', title: 'صفحات مبنية', accent: 'لمهمة واحدة.', lead: 'صفحة الهبوط تطلب من الزائر أمرًا واحدًا. نصممها حول هذا الإجراء ونقيسه.', featured: 3,
        items: [B('target', 'عرض واحد، إجراء واحد', 'رسالة واحدة وزر واضح، دون ما يشتّت الزائر.'), B('phone', 'تصميم للجوال أولًا', 'مصمم للجوال أولًا لأن أغلب نقرات الإعلانات تحدث عليه.'), B('chat', 'نماذج وواتساب', 'نموذج قصير وزر واتساب يرسلان الاستفسار إليك.'), B('chart', 'إعداد التتبع', 'نُعدّ التتبع لترى أي الإعلانات تجلب الاستفسارات.'), B('code', 'عربي أو إنجليزي', 'مكتوبة ومصممة للغة جمهورك، بما في ذلك من اليمين إلى اليسار.'), B('launch', 'تحميل سريع', 'صفحات خفيفة تُحمَّل بسرعة على الجوال.')] },
    },
  },

  // ---- Business automation
  'business-automation': {
    art: 'automation', icon: 'automation',
    en: {
      outcome: 'Connected tools and automated replies so enquiries are answered quickly.',
      hero: H('Business automation', ['Business automation'], 'for businesses in Saudi Arabia.', 'Connect your website, WhatsApp, forms and email so enquiries get a quick reply, reach the right person and are never lost.', [['automation', 'Fewer manual tasks'], ['chat', 'WhatsApp-ready'], ['shield', 'You own the accounts']], [['chat', 'Quick replies'], ['automation', 'Connected tools']]),
      stack: ['WhatsApp', 'Google Sheets', 'Webhooks', 'Email', 'CRM'],
      build: { eyebrow: 'What we build', title: 'Automation that saves', accent: 'time every day.', lead: 'We start with the tasks you repeat most and connect the tools you already use.', featured: 3,
        items: [B('chat', 'WhatsApp replies', 'Automatic first replies and click-to-message flows, with a person taking over when needed.'), B('mail', 'Form and email routing', 'Every enquiry goes to the right person, with a copy saved for you.'), B('chart', 'Lead sheet or CRM', 'Enquiries logged in a sheet or CRM, so nothing gets lost.'), B('automation', 'Connected tools', 'Your website, forms, calendar and messaging tools sharing information.'), B('users', 'Custom AI agents', 'Software that handles a task in conversation, or makes a judgement call, within limits you set.'), B('shield', 'You stay in control', 'You own the accounts, and we agree each automation with you in writing first.')] },
    },
    ar: {
      outcome: 'أدوات مترابطة وردود آلية ليصل الرد على الاستفسارات بسرعة.',
      hero: H('أتمتة الأعمال', ['أتمتة الأعمال'], 'للشركات في المملكة العربية السعودية.', 'اربط موقعك وواتساب والنماذج والبريد ليصل الرد على الاستفسارات بسرعة، ويصل كل استفسار إلى الشخص المناسب ولا يضيع.', [['automation', 'مهام يدوية أقل'], ['chat', 'جاهز لواتساب'], ['shield', 'الحسابات ملكك']], [['chat', 'ردود سريعة'], ['automation', 'أدوات مترابطة']]),
      stack: ['WhatsApp', 'Google Sheets', 'Webhooks', 'Email', 'CRM'],
      build: { eyebrow: 'ما نبنيه', title: 'أتمتة توفر', accent: 'الوقت كل يوم.', lead: 'نبدأ بالمهام التي تكررها أكثر ونربط الأدوات التي تستخدمها أصلًا.', featured: 3,
        items: [B('chat', 'ردود واتساب', 'ردود أولى تلقائية ومسارات مراسلة، مع تدخّل شخص عند الحاجة.'), B('mail', 'توجيه النماذج والبريد', 'كل استفسار يصل إلى الشخص المناسب، مع نسخة محفوظة لك.'), B('chart', 'جدول عملاء أو نظام عملاء', 'استفسارات مسجّلة في جدول أو نظام عملاء، فلا يضيع شيء.'), B('automation', 'أدوات مترابطة', 'موقعك ونماذجك وتقويمك وأدوات المراسلة تتبادل المعلومات.'), B('users', 'وكلاء ذكاء اصطناعي مخصصون', 'برمجيات تتولى مهمة في محادثة أو تتخذ قرارًا، ضمن حدود تضعها أنت.'), B('shield', 'التحكم بيدك', 'أنت تملك الحسابات، ونتفق معك كتابةً على كل أتمتة أولًا.')] },
    },
  },
};
