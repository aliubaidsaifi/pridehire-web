// City / location landing pages (SEO growth). Data only; rendered on the shared ServicePage template by lib/city-pages.js.
//   India (global market, English):  /website-design-muzaffarnagar, /website-design-meerut, /graphic-design-muzaffarnagar, /digital-marketing-muzaffarnagar
//   Saudi English:                   /sa/en/restaurant-digital-menu/{al-khobar,dammam,dhahran}, /sa/en/website-design/{al-khobar,dammam,dhahran}
//   Saudi Arabic (DRAFT, served only while sa.ar is 'preview', always noindex; needs native review): the same six pages under /sa/ar.
// Rules: no invented clients, numbers or statistics; no in-person claims for Saudi; prices come from PRICING at render time via {{price:<id>}} / {{inr:<id>}} tokens.
// Local context is limited to well-known public facts about each place (what the area is known for), never claims about our own presence there beyond what the site already says.
// CJS on purpose: node scripts (tests, validation) require this file directly.

// ---------------------------------------------------------------------------------------------------- India
const IN_CITY = {
  muzaffarnagar: {
    name: 'Muzaffarnagar',
    context: 'Muzaffarnagar in western Uttar Pradesh is a trading and manufacturing city, known for its jaggery and sugar, paper and steel businesses. Pride Hire is based here, so we know how local shops, factories and service businesses actually find customers: Google Maps, WhatsApp and word of mouth.',
    near: 'Shamli, Meerut and Saharanpur',
  },
  meerut: {
    name: 'Meerut',
    context: 'Meerut is a large trading city in western Uttar Pradesh, known for sports goods, publishing and wholesale trade, and close to Delhi NCR. We work with Meerut businesses online, by WhatsApp, phone and video call, so you do not need to travel to get a website started.',
    near: 'Muzaffarnagar',
  },
};

const IN_PAGES = [
  {
    key: 'in-website-design-muzaffarnagar', market: 'in', service: 'web', city: 'muzaffarnagar',
    path: '/website-design-muzaffarnagar', parent: '/services/web-development', art: 'web',
    en: {
      title: 'Website Design in Muzaffarnagar', metaTitle: 'Website Design in Muzaffarnagar', crumb: 'Website design in Muzaffarnagar',
      description: 'Pride Hire designs fast, mobile-first business websites in Muzaffarnagar: company sites, landing pages and online stores. Free website audit on WhatsApp.',
      hero: { eyebrow: 'Muzaffarnagar', lines: ['Website design', 'in Muzaffarnagar'], accent: 'that brings enquiries.', lead: 'Fast, mobile-first websites for Muzaffarnagar businesses, built by a team based in the city.' },
      answer: 'Pride Hire designs and builds fast, mobile-first websites for Muzaffarnagar businesses: company sites, landing pages and online stores. You own the website, the domain and every account, and we agree the scope in writing before work starts. Message us on WhatsApp for a free website audit and a clear quote.',
      localHeading: 'Websites for Muzaffarnagar businesses',
      localBody: ['Most customers in Muzaffarnagar now search on their phone before they call or visit: "near me" searches, Google Maps, then WhatsApp. A website that loads quickly on a phone and makes it one tap to call or message is what turns that search into an enquiry.', '{{city-context}}'],
      faqs: [
        { q: 'Do you build websites for businesses in Muzaffarnagar?', a: 'Yes. Pride Hire is based in Muzaffarnagar and builds business websites, landing pages and online stores for shops, factories, clinics, schools and service businesses here and nearby.' },
        { q: 'How much does a website cost in Muzaffarnagar?', a: 'Business websites start from {{inr:business-website}} and online stores from {{inr:ecommerce-website}}. See our [pricing page](/pricing) for what is included; you get an exact quote after a free call.' },
        { q: 'Will my website work well on phones?', a: 'Yes. Every site is built mobile-first and tested on phones and desktops before it goes live, with a WhatsApp button and enquiry form on every page that needs one.' },
        { q: 'Can you make my website show up on Google in Muzaffarnagar?', a: 'We build a search-ready structure into every site, but nobody can honestly promise a ranking. Local visibility also depends on your Google Business Profile and reviews, which we can set up as a separate service.' },
        { q: 'Do I own my website and domain?', a: 'Yes. The website, the domain and every account are in your name, and there is no lock-in contract.' },
      ],
    },
  },
  {
    key: 'in-website-design-meerut', market: 'in', service: 'web', city: 'meerut',
    path: '/website-design-meerut', parent: '/services/web-development', art: 'web',
    en: {
      title: 'Website Design in Meerut', metaTitle: 'Website Design in Meerut', crumb: 'Website design in Meerut',
      description: 'Pride Hire designs fast, mobile-first business websites for Meerut businesses: company sites, landing pages and online stores, delivered online. Free audit on WhatsApp.',
      hero: { eyebrow: 'Meerut', lines: ['Website design', 'in Meerut'], accent: 'that brings enquiries.', lead: 'Fast, mobile-first websites for Meerut businesses, delivered online with WhatsApp support.' },
      answer: 'Pride Hire designs and builds fast, mobile-first websites for Meerut businesses: company sites, landing pages and online stores. We work online, by WhatsApp, phone and video call. You own the website, the domain and every account, and we agree the scope in writing first. Ask for a free website audit.',
      localHeading: 'Websites for Meerut businesses',
      localBody: ['Meerut buyers, whether retail customers or wholesale and trade buyers, check a business online before they get in touch. A clear website with your products, your contact details and a WhatsApp button helps them reach you quickly.', '{{city-context}}'],
      faqs: [
        { q: 'Do you work with businesses in Meerut?', a: 'Yes. Pride Hire is based in nearby Muzaffarnagar and delivers its work online, so we build websites for Meerut businesses without you needing to travel. We talk by WhatsApp, phone and video call.' },
        { q: 'How much does a website cost for a business in Meerut?', a: 'Business websites start from {{inr:business-website}} and online stores from {{inr:ecommerce-website}}. See our [pricing page](/pricing) for what is included; you get an exact quote after a free call.' },
        { q: 'What types of websites can you build?', a: 'Company websites, landing pages for an offer or campaign, and online stores. We recommend the simplest option that fits what your business needs to do.' },
        { q: 'Can you make my website show up on Google in Meerut?', a: 'We build a search-ready structure into every site, but nobody can honestly promise a ranking. Local visibility also depends on your Google Business Profile and reviews, which we can set up as a separate service.' },
        { q: 'Do I own my website and domain?', a: 'Yes. The website, the domain and every account are in your name, and there is no lock-in contract.' },
      ],
    },
  },
  {
    key: 'in-graphic-design-muzaffarnagar', market: 'in', service: 'graphic', city: 'muzaffarnagar',
    path: '/graphic-design-muzaffarnagar', parent: '/services/graphic-design', art: 'design',
    en: {
      title: 'Graphic Design in Muzaffarnagar', metaTitle: 'Graphic Design in Muzaffarnagar', crumb: 'Graphic design in Muzaffarnagar',
      description: 'Logos, visiting cards, flex banners, brochures and social media creatives for Muzaffarnagar businesses, designed by Pride Hire. Free quote on WhatsApp.',
      hero: { eyebrow: 'Muzaffarnagar', lines: ['Graphic design', 'in Muzaffarnagar'], accent: 'that looks professional.', lead: 'Logos, cards, banners and social creatives for Muzaffarnagar businesses, from a team based in the city.' },
      answer: 'Pride Hire designs logos, visiting cards, flex banners, brochures and social media creatives for Muzaffarnagar businesses. We send a design for your approval before anything is printed or posted, and you keep the final files. Message us on WhatsApp with what you need and we will send a clear quote.',
      localHeading: 'Design for Muzaffarnagar businesses',
      localBody: ['A shop board, a visiting card and an Instagram post are often the first things a customer sees. Clear, consistent design makes a local business look established, whether it is a shop on a busy road or a business that sells through WhatsApp.', '{{city-context}}'],
      faqs: [
        { q: 'What graphic design do you do in Muzaffarnagar?', a: 'Logos and brand identity, visiting cards, flex banners, brochures and flyers, posters, menu cards and social media creatives.' },
        { q: 'Can you design a flex banner for my shop?', a: 'Yes. We design shopfront and event banners at the size you need and share a proof for your approval before you send anything to print. See our [flex banner design guide](/blog/flex-banner-design-for-shops).' },
        { q: 'How much does graphic design cost?', a: 'It depends on what you need: a visiting card is different from a full brand identity. Send us a message with the details and we reply with a clear quote.' },
        { q: 'Do I get the final design files?', a: 'Yes. You keep the final files, so you can reprint or update them later without coming back to us.' },
        { q: 'Do you also build websites and run ads?', a: 'Yes. Many clients start with a logo and then add a website or social media marketing. We keep the design consistent across all of it.' },
      ],
    },
  },
  {
    key: 'in-digital-marketing-muzaffarnagar', market: 'in', service: 'marketing', city: 'muzaffarnagar',
    path: '/digital-marketing-muzaffarnagar', parent: '/services/marketing', art: 'perf',
    en: {
      title: 'Digital Marketing in Muzaffarnagar', metaTitle: 'Digital Marketing in Muzaffarnagar', crumb: 'Digital marketing in Muzaffarnagar',
      description: 'SEO, Google Business Profile, Google Ads and Meta Ads for Muzaffarnagar businesses, with plain-English monthly reports. Pride Hire is based in the city.',
      hero: { eyebrow: 'Muzaffarnagar', lines: ['Digital marketing', 'in Muzaffarnagar'], accent: 'you can measure.', lead: 'SEO, local visibility and Meta and Google ads for Muzaffarnagar businesses, with reports in plain English.' },
      answer: 'Pride Hire runs digital marketing for Muzaffarnagar businesses: SEO, Google Business Profile and Maps visibility, Google Ads and Meta Ads on Facebook and Instagram. You own your ad accounts and listings, there is no lock-in contract, and you get a plain-English report on what was spent and what it brought in.',
      localHeading: 'Marketing for Muzaffarnagar businesses',
      localBody: ['Local customers in Muzaffarnagar look for a business on Google Maps, ask on WhatsApp and check Instagram or Facebook before they decide. Marketing works best when your listing, your ads and your website all say the same thing and every enquiry lands in one place.', '{{city-context}}'],
      faqs: [
        { q: 'What digital marketing services do you offer in Muzaffarnagar?', a: 'SEO, local visibility on Google Maps, Google Ads, Meta Ads on Facebook and Instagram, social media management and plain-English reporting.' },
        { q: 'How much does digital marketing cost?', a: 'Monthly marketing starts from {{inr:monthly-marketing}} a month. Ad budget is paid separately to Meta or Google. See our [pricing page](/pricing) for what is included.' },
        { q: 'Will you guarantee leads or rankings?', a: 'No. Nobody can honestly guarantee rankings or a number of leads. We set up tracking so you can see what was spent and which enquiries it brought.' },
        { q: 'Who owns the ad accounts and the Google listing?', a: 'You do. Ad accounts and listings stay in your name, and there is no lock-in contract.' },
        { q: 'Should I start with Meta Ads or Google Ads?', a: 'It depends on whether customers are already searching for what you sell. Our guide to [Meta Ads vs Google Ads for a local business](/blog/meta-ads-vs-google-ads-local-business) explains how to choose.' },
      ],
    },
  },
];

// ---------------------------------------------------------------------------------------------------- Saudi Arabia
// Eastern Province cities. Facts used are public and general: Al Khobar (waterfront Corniche, restaurants and cafes, causeway to Bahrain), Dammam (the Eastern Province's administrative
// and commercial centre, King Abdulaziz Port), Dhahran (Saudi Aramco's headquarters, King Fahd University of Petroleum and Minerals). The three cities form one connected metropolitan area.
const SA_CITY = {
  'al-khobar': {
    en: 'Al Khobar', ar: 'الخبر',
    ctxEn: 'Al Khobar is known for its waterfront Corniche, busy restaurant and cafe streets and its road link to Bahrain. It is one of the three connected cities of the Eastern Province that we serve, with Dammam and Dhahran.',
    ctxAr: 'تشتهر الخبر بكورنيشها على الواجهة البحرية وشوارع المطاعم والمقاهي النشطة وطريقها إلى البحرين. وهي إحدى المدن الثلاث المتصلة في المنطقة الشرقية التي نخدمها، إلى جانب الدمام والظهران.',
  },
  dammam: {
    en: 'Dammam', ar: 'الدمام',
    ctxEn: 'Dammam is the administrative and commercial centre of the Eastern Province and home to King Abdulaziz Port. It is one of the three connected cities of the Eastern Province that we serve, with Al Khobar and Dhahran.',
    ctxAr: 'الدمام هي المركز الإداري والتجاري للمنطقة الشرقية وفيها ميناء الملك عبدالعزيز. وهي إحدى المدن الثلاث المتصلة في المنطقة الشرقية التي نخدمها، إلى جانب الخبر والظهران.',
  },
  dhahran: {
    en: 'Dhahran', ar: 'الظهران',
    ctxEn: 'Dhahran is known as the home of Saudi Aramco\'s headquarters and of King Fahd University of Petroleum and Minerals. It is one of the three connected cities of the Eastern Province that we serve, with Al Khobar and Dammam.',
    ctxAr: 'تُعرف الظهران بوجود المقر الرئيسي لأرامكو السعودية وجامعة الملك فهد للبترول والمعادن. وهي إحدى المدن الثلاث المتصلة في المنطقة الشرقية التي نخدمها، إلى جانب الخبر والدمام.',
  },
};

// Per service: copy templates in both languages. `{c}` = city name. Parent = the existing Saudi service page id.
const SA_SERVICE = {
  menu: {
    base: 'restaurant-digital-menu', slug: 'restaurant-digital-menu', art: 'menu',
    extraLinks: [{ id: 'sfda-menu-labelling', en: 'SFDA calorie labelling on menus', ar: 'وضع السعرات الحرارية على القوائم (هيئة الغذاء والدواء)' }, { id: 'qr-menus', en: 'QR menus', ar: 'قوائم QR' }],
    en: (c) => ({
      title: `Restaurant Digital Menu in ${c}`, crumb: `Restaurant digital menu in ${c}`,
      description: `Digital menus for restaurants and cafes in ${c}: a mobile-friendly menu with a QR code and WhatsApp ordering link, in English and Arabic. Free consultation.`,
      hero: { eyebrow: c, lines: ['Restaurant digital menu', `in ${c}`], accent: 'in English and Arabic.', lead: `A fast, mobile-friendly menu for ${c} restaurants and cafes, with a QR code and a WhatsApp link.` },
      answer: `Pride Hire builds digital menus for restaurants and cafes in ${c}: a fast, mobile-friendly menu in English and Arabic that guests open from a QR code. You can update prices and items yourself, and add a WhatsApp link for questions or orders. Message us on WhatsApp for a free consultation and a clear quote.`,
      localHeading: `Digital menus for ${c} restaurants and cafes`,
      localBody: ['Guests increasingly scan a QR code, read the menu on their phone and share the link with friends. A digital menu that loads quickly and reads well in both English and Arabic means every guest, resident or visitor, can read it in their own language.', '{{city-context}}', 'If you serve food, a menu that shows calories can also help you prepare for SFDA calorie labelling. Read our guide to [SFDA calorie labelling on menus](/sa/en/sfda-menu-labelling) for what the rule asks of you, and check the current requirements with the SFDA.'],
      faqs: [
        { q: `Do you build digital menus for restaurants in ${c}?`, a: `Yes. We build mobile-friendly digital menus for restaurants, cafes and food businesses in ${c}, in English and Arabic, with a QR code your guests can scan. We work online by WhatsApp, phone and video call.` },
        { q: 'Can guests order through the menu?', a: 'Your menu can include a WhatsApp link so guests can ask a question or send an order message. Full online ordering and payments are a larger website project, and we will tell you what fits.' },
        { q: 'Can I update prices and items myself?', a: 'Yes. We set the menu up so that you can change items, prices and photos without a developer, and we help with the first changes.' },
        { q: 'Does the menu support Arabic and English?', a: 'Yes. We design right-to-left Arabic and left-to-right English properly, not just translate it, so both read cleanly on a phone.' },
        { q: 'How much does a digital menu cost?', a: 'It depends on the number of items, languages and extras. You get a clear quote after a free call. For full websites, see our [pricing page](/sa/en/pricing).' },
      ],
    }),
    ar: (c) => ({
      title: `قائمة طعام رقمية للمطاعم في ${c}`, crumb: `قائمة طعام رقمية في ${c}`,
      description: `قوائم طعام رقمية للمطاعم والمقاهي في ${c}: قائمة سريعة تناسب الجوال برمز QR ورابط واتساب، بالعربية والإنجليزية. استشارة مجانية.`,
      hero: { eyebrow: c, lines: ['قائمة طعام رقمية', `في ${c}`], accent: 'بالعربية والإنجليزية.', lead: `قائمة سريعة تناسب الجوال لمطاعم ومقاهي ${c}، برمز QR ورابط واتساب.` },
      answer: `تبني Pride Hire قوائم طعام رقمية للمطاعم والمقاهي في ${c}: قائمة سريعة تناسب الجوال بالعربية والإنجليزية يفتحها الضيوف من رمز QR. يمكنك تحديث الأسعار والأصناف بنفسك، وإضافة رابط واتساب للاستفسار أو الطلب. راسلنا على واتساب للحصول على استشارة مجانية وعرض سعر واضح.`,
      localHeading: `قوائم رقمية لمطاعم ومقاهي ${c}`,
      localBody: ['يمسح الضيوف رمز QR ويقرؤون القائمة على جوالهم ويشاركون الرابط مع أصدقائهم. القائمة الرقمية السريعة التي تُقرأ جيدًا بالعربية والإنجليزية تتيح لكل ضيف، مقيمًا كان أو زائرًا، قراءتها بلغته.', '{{city-context}}', 'إذا كنت تقدّم الطعام، فإن قائمة تعرض السعرات الحرارية تساعدك على الاستعداد لوضع السعرات على القوائم. اطّلع على دليلنا عن [وضع السعرات الحرارية على القوائم](/sa/ar/sfda-menu-labelling) لتعرف ما تطلبه القاعدة، وتحقق من المتطلبات الحالية لدى هيئة الغذاء والدواء.'],
      faqs: [
        { q: `هل تبنون قوائم طعام رقمية للمطاعم في ${c}؟`, a: `نعم. نبني قوائم رقمية تناسب الجوال للمطاعم والمقاهي ومنشآت الأغذية في ${c}، بالعربية والإنجليزية، مع رمز QR يمسحه ضيوفك. نعمل عن بُعد عبر واتساب والهاتف والاتصال المرئي.` },
        { q: 'هل يستطيع الضيوف الطلب من القائمة؟', a: 'يمكن أن تتضمن قائمتك رابط واتساب ليسأل الضيف أو يرسل طلبه برسالة. الطلب الكامل عبر الإنترنت والدفع مشروع موقع أكبر، وسنخبرك بما يناسبك.' },
        { q: 'هل أستطيع تحديث الأسعار والأصناف بنفسي؟', a: 'نعم. نجهّز القائمة بحيث تغيّر الأصناف والأسعار والصور دون مطوّر، ونساعدك في التعديلات الأولى.' },
        { q: 'هل تدعم القائمة العربية والإنجليزية؟', a: 'نعم. نصمّم العربية من اليمين إلى اليسار والإنجليزية من اليسار إلى اليمين تصميمًا صحيحًا وليس مجرد ترجمة، ليُقرآ بوضوح على الجوال.' },
        { q: 'كم تكلفة القائمة الرقمية؟', a: 'تعتمد على عدد الأصناف واللغات والإضافات. تحصل على عرض سعر واضح بعد مكالمة مجانية. وللمواقع الكاملة اطّلع على [صفحة الأسعار](/sa/ar/pricing).' },
      ],
    }),
  },
  web: {
    base: 'web-development', slug: 'website-design', art: 'web',
    extraLinks: [{ id: 'ecommerce-websites', en: 'E-commerce websites', ar: 'المتاجر الإلكترونية' }, { id: 'landing-pages', en: 'Landing pages', ar: 'صفحات الهبوط' }],
    en: (c) => ({
      title: `Website Design in ${c}`, crumb: `Website design in ${c}`,
      description: `Fast, mobile-first business websites for ${c} companies, in English and Arabic, with WhatsApp enquiries. Pride Hire works online. Free consultation.`,
      hero: { eyebrow: c, lines: ['Website design', `in ${c}`], accent: 'in English and Arabic.', lead: `Fast, mobile-first websites for ${c} businesses, with WhatsApp enquiries built in.` },
      answer: `Pride Hire designs and builds fast, mobile-first business websites for companies in ${c}, in English and Arabic, with a WhatsApp button and enquiry form. Business websites start from {{price:business-website}} and online stores from {{price:ecommerce-website}}. We work online, and you get an exact quote after a free call.`,
      localHeading: `Websites for ${c} businesses`,
      localBody: ['Customers in the Eastern Province check a business on their phone before they call. A website that loads quickly, reads properly in Arabic and English and lets visitors message you on WhatsApp turns that visit into an enquiry.', '{{city-context}}', 'We work online by WhatsApp, phone and video call, so there is nothing for you to travel to. Our hours are Sunday to Thursday, 9 to 6 Saudi time.'],
      faqs: [
        { q: `Do you build websites for companies in ${c}?`, a: `Yes. We build business websites, landing pages and online stores for companies in ${c} and across the Eastern Province. We work online, by WhatsApp, phone and video call.` },
        { q: `How much does a website cost in ${c}?`, a: 'Business websites start from {{price:business-website}} and online stores from {{price:ecommerce-website}}. See our [pricing page](/sa/en/pricing) for what is included; you get an exact quote after a free call.' },
        { q: 'Will the website work in Arabic and English?', a: 'Yes. We design right-to-left Arabic and left-to-right English properly, not just translate it, so both read cleanly on phones and desktops.' },
        { q: 'Can customers pay with mada or Apple Pay?', a: 'For online stores, yes: we set up mada and Apple Pay checkout, and we build on Salla, Zid, Shopify or WooCommerce depending on what suits your business.' },
        { q: 'Do I own the website and domain?', a: 'Yes. The website, the domain and every account are in your name, and there is no lock-in contract.' },
      ],
    }),
    ar: (c) => ({
      title: `تصميم مواقع في ${c}`, crumb: `تصميم مواقع في ${c}`,
      description: `مواقع شركات سريعة تناسب الجوال لشركات ${c}، بالعربية والإنجليزية مع استفسارات واتساب. نعمل عن بُعد. استشارة مجانية.`,
      hero: { eyebrow: c, lines: ['تصميم مواقع', `في ${c}`], accent: 'بالعربية والإنجليزية.', lead: `مواقع سريعة تناسب الجوال لشركات ${c}، مع استفسارات واتساب جاهزة.` },
      answer: `تصمّم Pride Hire وتبني مواقع شركات سريعة تناسب الجوال لشركات ${c}، بالعربية والإنجليزية، مع زر واتساب ونموذج استفسار. تبدأ المواقع التجارية من {{price:business-website}} والمتاجر الإلكترونية من {{price:ecommerce-website}}. نعمل عن بُعد، وتحصل على عرض سعر دقيق بعد مكالمة مجانية.`,
      localHeading: `مواقع لشركات ${c}`,
      localBody: ['يتحقق العملاء في المنطقة الشرقية من النشاط على جوالهم قبل الاتصال. الموقع السريع الذي يُقرأ جيدًا بالعربية والإنجليزية ويتيح مراسلتك على واتساب يحوّل الزيارة إلى استفسار.', '{{city-context}}', 'نعمل عن بُعد عبر واتساب والهاتف والاتصال المرئي، فلا حاجة للسفر. ساعات العمل من الأحد إلى الخميس، من 9 إلى 6 بتوقيت السعودية.'],
      faqs: [
        { q: `هل تبنون مواقع لشركات في ${c}؟`, a: `نعم. نبني مواقع تجارية وصفحات هبوط ومتاجر إلكترونية لشركات ${c} وفي المنطقة الشرقية. نعمل عن بُعد عبر واتساب والهاتف والاتصال المرئي.` },
        { q: `كم تكلفة الموقع في ${c}؟`, a: 'تبدأ المواقع التجارية من {{price:business-website}} والمتاجر الإلكترونية من {{price:ecommerce-website}}. اطّلع على [صفحة الأسعار](/sa/ar/pricing) لمعرفة ما يشمله كل سعر، وستحصل على عرض سعر دقيق بعد مكالمة مجانية.' },
        { q: 'هل يعمل الموقع بالعربية والإنجليزية؟', a: 'نعم. نصمّم العربية من اليمين إلى اليسار والإنجليزية من اليسار إلى اليمين تصميمًا صحيحًا وليس مجرد ترجمة، لتُقرأ بوضوح على الجوال وسطح المكتب.' },
        { q: 'هل يستطيع العملاء الدفع بمدى أو أبل باي؟', a: 'للمتاجر الإلكترونية نعم: نجهّز الدفع بمدى وأبل باي، ونبني على سلة أو زد أو شوبيفاي أو ووكومرس بحسب ما يناسب نشاطك.' },
        { q: 'هل أملك الموقع والنطاق؟', a: 'نعم. الموقع والنطاق وجميع الحسابات باسمك، ولا يوجد عقد يقيّدك.' },
      ],
    }),
  },
};

const SA_PAGES = [];
for (const [svcKey, svc] of Object.entries(SA_SERVICE)) {
  for (const [cityKey, city] of Object.entries(SA_CITY)) {
    SA_PAGES.push({
      key: `sa-${svc.slug}-${cityKey}`, market: 'sa', service: svcKey, city: cityKey, base: svc.base, art: svc.art,
      paths: { en: `/sa/en/${svc.slug}/${cityKey}`, ar: `/sa/ar/${svc.slug}/${cityKey}` },
      extraLinks: svc.extraLinks,
      en: { ...svc.en(city.en), cityContext: city.ctxEn },
      ar: { ...svc.ar(city.ar), cityContext: city.ctxAr },
    });
  }
}

// Index page of a Saudi city series: /sa/en/website-design (and the /sa/ar draft) lists the three city pages. Breadcrumbs of those city pages run Home > Website design > City.
const SA_INDEX = {
  web: {
    slug: 'website-design', base: 'web-development', service: 'web',
    paths: { en: '/sa/en/website-design', ar: '/sa/ar/website-design' },
    en: {
      title: 'Website Design in Al Khobar, Dammam and Dhahran', crumb: 'Website design', metaTitle: 'Website Design in Al Khobar, Dammam and Dhahran',
      description: 'Fast, mobile-first business websites in English and Arabic for companies in Al Khobar, Dammam and Dhahran. Pride Hire works online. Free consultation.',
      eyebrow: 'Eastern Province', pickLead: 'Choose your city to see how we work with businesses there.', parentLead: 'See the full service:', parentLabel: 'Web development',
      answer: 'Pride Hire designs and builds fast, mobile-first business websites in English and Arabic for companies in Al Khobar, Dammam and Dhahran. We work online, by WhatsApp, phone and video call. Business websites start from {{price:business-website}}. Choose your city below, or message us for a free consultation and a clear quote.',
      cardCta: 'Website design in',
    },
    ar: {
      title: 'تصميم مواقع في الخبر والدمام والظهران', crumb: 'تصميم مواقع', metaTitle: 'تصميم مواقع في الخبر والدمام والظهران',
      description: 'مواقع شركات سريعة تناسب الجوال بالعربية والإنجليزية لشركات الخبر والدمام والظهران. تعمل Pride Hire عن بُعد. استشارة مجانية.',
      eyebrow: 'المنطقة الشرقية', pickLead: 'اختر مدينتك لتعرف كيف نعمل مع الأعمال هناك.', parentLead: 'اطّلع على الخدمة كاملة:', parentLabel: 'تطوير المواقع',
      answer: 'تصمّم Pride Hire وتبني مواقع شركات سريعة تناسب الجوال بالعربية والإنجليزية لشركات الخبر والدمام والظهران. نعمل عن بُعد عبر واتساب والهاتف والاتصال المرئي. تبدأ المواقع التجارية من {{price:business-website}}. اختر مدينتك أدناه، أو راسلنا للحصول على استشارة مجانية وعرض سعر واضح.',
      cardCta: 'تصميم مواقع في',
    },
  },
};

module.exports = { IN_CITY, IN_PAGES, SA_CITY, SA_PAGES, SA_INDEX };
