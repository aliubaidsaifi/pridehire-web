// Saudi service pages, category 4: creative & branding. English + DRAFT Arabic for native review.
// De-duplicated: graphic-design = social posts, brochures, print and digital creatives; logo-and-branding = logo and brand identity;
// ALL 3D / QR menu content lives on restaurant-digital-menu and qr-menus only. No results are promised.
const B = (icon, title, body, extra = {}) => ({ icon, title, body, ...extra });
const H = (eyebrow, lines, accent, lead, facts, chips) => ({ eyebrow, lines, accent, lead, facts: facts.map(([icon, label]) => ({ icon, label })), chips: chips.map(([icon, label]) => ({ icon, label })) });
const STACK = ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Canva', 'After Effects', 'Arabic typography'];
const MENU_STACK = ['QR codes', 'WhatsApp ordering', 'Arabic and English menus', 'Google Business Profile', 'Mobile-first pages', '3D food visuals'];

module.exports = {
  'creative-branding': {
    art: 'brand', icon: 'palette',
    en: {
      outcome: 'Logos, brand identity, social and print design, and digital menus for businesses in Saudi Arabia.',
      hero: H('Creative & branding', ['Design that looks'], 'like your business.', 'Logo and brand identity, social posts and print, and digital menus for restaurants and cafés, in Arabic and English.', [['palette', 'Arabic and English design'], ['design', 'Brand identity'], ['restaurant', 'Digital menus']], [['palette', 'Brand'], ['restaurant', 'Menus']]),
      stack: STACK,
      build: { eyebrow: 'What we do', title: 'Creative work for', accent: 'your business.', lead: 'Pick the piece you need. They also work well together.', featured: 3,
        items: [B('design', 'Graphic design', 'Social posts, brochures, and print and digital creatives.', { href: '/sa/en/graphic-design', cta: 'See graphic design' }), B('palette', 'Logo and branding', 'A logo and a brand identity you can use everywhere.', { href: '/sa/en/logo-and-branding', cta: 'See logo and branding' }), B('restaurant', 'Restaurant digital menu', 'A digital menu for restaurants and cafés, with optional 3D food visuals.', { href: '/sa/en/restaurant-digital-menu', cta: 'See digital menus' }), B('grid', 'QR menus', 'A QR code that opens your menu on a customer’s phone.', { href: '/sa/en/qr-menus', cta: 'See QR menus' }), B('code', 'Arabic and English', 'Designs set up properly for right-to-left and left-to-right.'), B('shield', 'You keep the files', 'You receive the working files and own the finished designs.')] },
    },
    ar: {
      outcome: 'شعارات وهوية بصرية وتصميم للتواصل الاجتماعي والمطبوعات وقوائم رقمية لأنشطة في السعودية.',
      hero: H('الإبداع والهوية', ['تصميم يشبه'], 'نشاطك.', 'شعار وهوية بصرية ومنشورات ومطبوعات وقوائم رقمية للمطاعم والمقاهي، بالعربية والإنجليزية.', [['palette', 'تصميم عربي وإنجليزي'], ['design', 'هوية بصرية'], ['restaurant', 'قوائم رقمية']], [['palette', 'الهوية'], ['restaurant', 'القوائم']]),
      stack: STACK,
      build: { eyebrow: 'ما نقوم به', title: 'أعمال إبداعية', accent: 'لنشاطك.', lead: 'اختر ما تحتاجه. وهي تعمل جيدًا معًا أيضًا.', featured: 3,
        items: [B('design', 'التصميم الجرافيكي', 'منشورات اجتماعية وبروشورات وتصاميم مطبوعة ورقمية.', { href: '/sa/ar/graphic-design', cta: 'التصميم الجرافيكي' }), B('palette', 'الشعار والهوية', 'شعار وهوية بصرية تستخدمها في كل مكان.', { href: '/sa/ar/logo-and-branding', cta: 'الشعار والهوية' }), B('restaurant', 'قائمة المطعم الرقمية', 'قائمة رقمية للمطاعم والمقاهي، مع صور ثلاثية الأبعاد اختيارية.', { href: '/sa/ar/restaurant-digital-menu', cta: 'القوائم الرقمية' }), B('grid', 'قوائم QR', 'رمز QR يفتح قائمتك على هاتف العميل.', { href: '/sa/ar/qr-menus', cta: 'قوائم QR' }), B('code', 'عربي وإنجليزي', 'تصاميم مُعدّة بشكل صحيح للكتابة من اليمين إلى اليسار والعكس.'), B('shield', 'الملفات لك', 'تستلم الملفات المفتوحة وتملك التصاميم النهائية.')] },
    },
  },

  'graphic-design': {
    art: 'brand', icon: 'design',
    en: {
      outcome: 'Social posts, brochures, and print and digital creatives in Arabic and English.',
      hero: H('Graphic design', ['Graphic design'], 'for social, print and digital.', 'Social media posts, brochures, flyers and other print and digital creatives, designed in Arabic and English to match your brand.', [['design', 'Social, print and digital'], ['code', 'Arabic and English'], ['check', 'Editable files included']], [['design', 'Social posts'], ['palette', 'Print-ready']]),
      stack: STACK,
      build: { eyebrow: 'What we design', title: 'Creative pieces', accent: 'you can use.', lead: 'For logos and brand identity, see logo and branding. This page is for the everyday pieces.', featured: 3,
        items: [B('design', 'Social media posts', 'Post and story designs in a consistent look, in Arabic and English.'), B('grid', 'Brochures and flyers', 'Printed and PDF materials that explain your offer clearly.'), B('palette', 'Print-ready files', 'Files prepared with the sizes and formats your printer needs.'), B('megaphone', 'Ad creatives', 'Banners and ad images sized for the platforms you use.'), B('code', 'Right-to-left typesetting', 'Arabic text set properly, with the right fonts and spacing.'), B('check', 'Editable files', 'You receive editable files so you can update them later.')] },
    },
    ar: {
      outcome: 'منشورات اجتماعية وبروشورات وتصاميم مطبوعة ورقمية بالعربية والإنجليزية.',
      hero: H('التصميم الجرافيكي', ['التصميم الجرافيكي'], 'للتواصل الاجتماعي والمطبوعات والمنصات الرقمية.', 'منشورات وبروشورات ونشرات وتصاميم مطبوعة ورقمية أخرى، بالعربية والإنجليزية بما يناسب هويتك.', [['design', 'اجتماعي ومطبوع ورقمي'], ['code', 'عربي وإنجليزي'], ['check', 'ملفات قابلة للتعديل']], [['design', 'منشورات اجتماعية'], ['palette', 'جاهز للطباعة']]),
      stack: STACK,
      build: { eyebrow: 'ما نصممه', title: 'قطع إبداعية', accent: 'تستخدمها فعلًا.', lead: 'للشعارات والهوية البصرية راجع صفحة الشعار والهوية. هذه الصفحة للقطع اليومية.', featured: 3,
        items: [B('design', 'منشورات التواصل الاجتماعي', 'تصاميم منشورات وقصص بمظهر متسق، بالعربية والإنجليزية.'), B('grid', 'بروشورات ونشرات', 'مواد مطبوعة وملفات PDF تشرح عرضك بوضوح.'), B('palette', 'ملفات جاهزة للطباعة', 'ملفات مجهّزة بالمقاسات والصيغ التي تحتاجها المطبعة.'), B('megaphone', 'تصاميم الإعلانات', 'لافتات وصور إعلانية بمقاسات المنصات التي تستخدمها.'), B('code', 'تنضيد عربي', 'نص عربي مضبوط بالخطوط والمسافات الصحيحة.'), B('check', 'ملفات قابلة للتعديل', 'تستلم ملفات يمكن تعديلها لاحقًا.')] },
    },
  },

  'logo-and-branding': {
    art: 'brand', icon: 'palette',
    en: {
      outcome: 'A logo and brand identity you can use everywhere, in Arabic and English.',
      hero: H('Logo & branding', ['A logo and identity'], 'built to be used.', 'A logo and brand identity for your business, with colours, type and simple rules, working in both Arabic and English.', [['palette', 'Logo and identity'], ['code', 'Arabic and English versions'], ['check', 'All files delivered']], [['palette', 'Logo'], ['badge', 'Brand guide']]),
      stack: STACK,
      build: { eyebrow: 'What you get', title: 'A brand you can', accent: 'actually use.', lead: 'For posts, brochures and print, see graphic design. This page is for the identity itself.', featured: 3,
        items: [B('palette', 'Logo design', 'A logo, with a short explanation of the idea behind it.'), B('code', 'Arabic and English versions', 'A matching logo for each language where you need one.'), B('design', 'Colours and type', 'A colour palette and fonts that work in both scripts.'), B('badge', 'Brand guide', 'A short guide on how to use the logo, colours and fonts.'), B('grid', 'Logo files', 'Files in the formats you need for print, web and social.'), B('shield', 'You own it', 'You own the final logo and the files.')] },
    },
    ar: {
      outcome: 'شعار وهوية بصرية تستخدمها في كل مكان، بالعربية والإنجليزية.',
      hero: H('الشعار والهوية', ['شعار وهوية'], 'صُمّما للاستخدام.', 'شعار وهوية بصرية لنشاطك، بألوان وخطوط وقواعد بسيطة، تعمل بالعربية والإنجليزية.', [['palette', 'الشعار والهوية'], ['code', 'نسخ عربية وإنجليزية'], ['check', 'تسليم جميع الملفات']], [['palette', 'الشعار'], ['badge', 'دليل الهوية']]),
      stack: STACK,
      build: { eyebrow: 'ما تحصل عليه', title: 'هوية يمكنك', accent: 'استخدامها فعلًا.', lead: 'للمنشورات والبروشورات والمطبوعات راجع التصميم الجرافيكي. هذه الصفحة للهوية نفسها.', featured: 3,
        items: [B('palette', 'تصميم الشعار', 'شعار مع شرح موجز للفكرة وراءه.'), B('code', 'نسخ عربية وإنجليزية', 'شعار مطابق لكل لغة تحتاجها.'), B('design', 'الألوان والخطوط', 'لوحة ألوان وخطوط تعمل مع الكتابتين.'), B('badge', 'دليل الهوية', 'دليل موجز لاستخدام الشعار والألوان والخطوط.'), B('grid', 'ملفات الشعار', 'ملفات بالصيغ التي تحتاجها للطباعة والويب والتواصل.'), B('shield', 'الملكية لك', 'تملك الشعار النهائي والملفات.')] },
    },
  },

  'restaurant-digital-menu': {
    art: 'menu', icon: 'restaurant',
    en: {
      outcome: 'A digital menu for restaurants and cafés in Saudi Arabia, in Arabic and English, with optional 3D food visuals.',
      hero: H('Restaurant digital menu', ['A digital menu your'], 'guests can open.', 'A mobile menu in Arabic and English for restaurants and cafés, with an optional 3D view of your dishes and a QR code for every table.', [['restaurant', 'Arabic and English'], ['grid', 'QR code included'], ['chat', 'WhatsApp ordering option']], [['restaurant', 'Digital menu'], ['design', '3D dishes, optional']]),
      stack: MENU_STACK,
      build: { eyebrow: 'What is included', title: 'Everything a menu', accent: 'needs.', lead: 'We build the menu, set up the QR code and, if you want it, add 3D visuals of your dishes.', featured: 3,
        items: [B('restaurant', 'A mobile menu', 'Categories, dishes, photos and prices, easy to read on a phone.'), B('code', 'Arabic and English', 'Both languages, with a language switch for your guests.'), B('grid', 'QR code for tables', 'A QR code you can print for tables, windows and flyers.'), B('design', '3D food visuals, optional', 'An optional 3D view of selected dishes, made from your own photos.'), B('chat', 'WhatsApp ordering, optional', 'A button that sends the guest’s order to your WhatsApp.'), B('check', 'You update it', 'Change prices and items yourself, or ask us to do it.')] },
    },
    ar: {
      outcome: 'قائمة رقمية للمطاعم والمقاهي في السعودية، بالعربية والإنجليزية، مع صور ثلاثية الأبعاد اختيارية.',
      hero: H('قائمة المطعم الرقمية', ['قائمة رقمية يفتحها'], 'ضيوفك.', 'قائمة للجوال بالعربية والإنجليزية للمطاعم والمقاهي، مع عرض ثلاثي الأبعاد اختياري لأطباقك ورمز QR لكل طاولة.', [['restaurant', 'عربي وإنجليزي'], ['grid', 'رمز QR مرفق'], ['chat', 'خيار الطلب عبر واتساب']], [['restaurant', 'قائمة رقمية'], ['design', 'أطباق ثلاثية الأبعاد، اختياري']]),
      stack: MENU_STACK,
      build: { eyebrow: 'ما يشمله', title: 'كل ما تحتاجه', accent: 'القائمة.', lead: 'نبني القائمة ونُعدّ رمز QR، وإن أردت نضيف صورًا ثلاثية الأبعاد لأطباقك.', featured: 3,
        items: [B('restaurant', 'قائمة للجوال', 'تصنيفات وأطباق وصور وأسعار، سهلة القراءة على الهاتف.'), B('code', 'عربي وإنجليزي', 'اللغتان معًا، مع مفتاح تبديل اللغة لضيوفك.'), B('grid', 'رمز QR للطاولات', 'رمز QR يمكنك طباعته للطاولات والواجهات والنشرات.'), B('design', 'صور ثلاثية الأبعاد، اختياري', 'عرض ثلاثي الأبعاد اختياري لأطباق مختارة، من صورك أنت.'), B('chat', 'الطلب عبر واتساب، اختياري', 'زر يرسل طلب الضيف إلى واتساب الخاص بك.'), B('check', 'التحديث بيدك', 'غيّر الأسعار والأصناف بنفسك، أو اطلب منا ذلك.')] },
    },
  },

  'qr-menus': {
    art: 'menu', icon: 'grid',
    en: {
      outcome: 'A QR code that opens your menu on a customer’s phone, with no app to install.',
      hero: H('QR menus', ['A QR code that opens'], 'your menu.', 'A simple QR menu for restaurants and cafés: guests scan, the menu opens in their browser, in Arabic or English.', [['grid', 'No app to install'], ['code', 'Arabic and English'], ['check', 'Print-ready QR']], [['grid', 'QR menu'], ['restaurant', 'Cafés and restaurants']]),
      stack: MENU_STACK,
      build: { eyebrow: 'What is included', title: 'A simple QR menu,', accent: 'done properly.', lead: 'For a fuller menu with 3D visuals and ordering options, see restaurant digital menu.', featured: 3,
        items: [B('grid', 'QR code', 'A QR code that stays the same even when you update the menu.'), B('restaurant', 'Menu page', 'A clean mobile page with your categories, dishes and prices.'), B('code', 'Arabic and English', 'Both languages, set up for right-to-left and left-to-right.'), B('design', 'Print-ready table cards', 'Table cards and stickers with your branding.'), B('check', 'Easy updates', 'Change prices and items without reprinting the code.'), B('shield', 'You own it', 'The menu and its address belong to you.')] },
    },
    ar: {
      outcome: 'رمز QR يفتح قائمتك على هاتف العميل، دون الحاجة إلى تثبيت تطبيق.',
      hero: H('قوائم QR', ['رمز QR يفتح'], 'قائمتك.', 'قائمة QR بسيطة للمطاعم والمقاهي: يمسح الضيف الرمز فتفتح القائمة في المتصفح، بالعربية أو الإنجليزية.', [['grid', 'لا تطبيق للتثبيت'], ['code', 'عربي وإنجليزي'], ['check', 'رمز جاهز للطباعة']], [['grid', 'قائمة QR'], ['restaurant', 'مقاهٍ ومطاعم']]),
      stack: MENU_STACK,
      build: { eyebrow: 'ما يشمله', title: 'قائمة QR بسيطة،', accent: 'منفّذة بإتقان.', lead: 'لقائمة أكمل مع صور ثلاثية الأبعاد وخيارات طلب، راجع قائمة المطعم الرقمية.', featured: 3,
        items: [B('grid', 'رمز QR', 'رمز QR يبقى كما هو حتى عند تحديث القائمة.'), B('restaurant', 'صفحة القائمة', 'صفحة جوال أنيقة بتصنيفاتك وأطباقك وأسعارك.'), B('code', 'عربي وإنجليزي', 'اللغتان معًا، مُعدّتان للكتابة من اليمين إلى اليسار والعكس.'), B('design', 'بطاقات طاولة جاهزة للطباعة', 'بطاقات وملصقات للطاولات بهويتك.'), B('check', 'تحديث سهل', 'غيّر الأسعار والأصناف دون إعادة طباعة الرمز.'), B('shield', 'الملكية لك', 'القائمة وعنوانها ملك لك.')] },
    },
  },
};
