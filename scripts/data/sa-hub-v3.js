// Homepage (hub) record, English and Arabic side by side. Consumed by scripts/content-homepage-v3.js. EVERYTHING is written as `draft`.
// Decisions applied (owner, 2026-11-30): four approved categories; no Al Khobar / in-person / representative wording anywhere; NO process section;
// the held sentence "Every project starts with a conversation about your business." is NOT used; hero.support, trust.* are retired (kept in history).
// Arabic is a non-native draft: it stays draft until a native reviewer has reviewed it.
// List fields: one entry per line. "Name | text" pairs; usecases.items "Title | text | tag; tag; tag"; links "Label | /sa/<lang>/path".

const L = (...a) => a.join('\n');

module.exports = {
  'meta.title': ['Pride Hire | Websites, SEO, Ads & Design for Saudi Businesses', 'Pride Hire | مواقع وسيو وإعلانات وتصميم للشركات في السعودية'],
  'meta.description': ['Pride Hire builds websites and software, improves search visibility, runs Google and Meta ads and designs brand material for businesses across Saudi Arabia.', 'تبني Pride Hire المواقع والبرمجيات، وتحسّن الظهور في البحث، وتدير حملات إعلانات جوجل وميتا، وتصمم المواد البصرية للشركات في المملكة العربية السعودية.'],
  'h1': ['Websites, search, ads and design for businesses across Saudi Arabia.', 'مواقع وبحث وإعلانات وتصميم للشركات في المملكة العربية السعودية.'],
  'answer': ['Pride Hire builds websites and software, improves search visibility, sets up Google and Meta ad campaigns, and designs brand material for businesses in Saudi Arabia. Our team works remotely from India, and everything we deliver is digital.', 'تبني Pride Hire المواقع والبرمجيات، وتحسّن الظهور في نتائج البحث، وتعدّ حملات إعلانات جوجل وميتا، وتصمم المواد البصرية للشركات في السعودية. يعمل فريقنا عن بُعد من الهند، وكل ما نسلمه رقمي.'],
  'hero.label': ['Digital agency for Saudi businesses', 'وكالة رقمية للشركات السعودية'],
  'hero.chips': [L('Digital services only', 'Remote team in India', 'English and Arabic'), L('خدمات رقمية فقط', 'فريق يعمل عن بُعد من الهند', 'العربية والإنجليزية')],
  'hero.tiles': [L('Websites & software', 'Search visibility', 'Brand & design'), L('المواقع والبرمجيات', 'الظهور في البحث', 'الهوية والتصميم')],
  'cta.text': ['Request a Custom Quote', 'اطلب عرض سعر مخصصًا'],
  'cta.secondary.text': ['Request a Free Consultation', 'اطلب استشارة مجانية'],
  'cta.whatsapp.text': ['Message us on WhatsApp', 'راسلنا على واتساب'],

  'what.label': ['What we do', 'ما نقدمه'],
  'what.title': ['One team for the digital side of your business.', 'فريق واحد للجانب الرقمي من نشاطك.'],
  'what.body': [
    'Coordinating a web developer, an SEO specialist, an ad account and a designer separately takes time. Pride Hire covers all four from one remote team, so you can start with the one thing you need most and add the rest when it makes sense. Everything we deliver is digital.',
    'تنسيق العمل بين مطور مواقع ومختص سيو وحساب إعلانات ومصمم، كلٌّ على حدة، يستغرق وقتًا. تغطي Pride Hire هذه الجوانب الأربعة من فريق واحد يعمل عن بُعد، فتبدأ بما تحتاجه أكثر وتضيف الباقي حين يناسبك. وكل ما نسلمه رقمي.'],
  'what.problems': [
    L('You need a website, or the one you have does not explain what you do.', 'People searching for what you offer cannot find you.', 'You want paid ads to reach the right people, and to see what happens after the click.', 'Your logo, menus and presentations do not look like one business.'),
    L('تحتاج إلى موقع، أو أن موقعك الحالي لا يشرح ما تقدمه.', 'من يبحثون عمّا تقدمه لا يجدونك.', 'تريد أن تصل إعلاناتك المدفوعة إلى الأشخاص المناسبين، وأن ترى ما يحدث بعد النقرة.', 'شعارك وقوائمك وعروضك التقديمية لا تبدو كأنها لنشاط واحد.')],

  'categories.title': ['Four ways we help your business grow', 'أربع طرق نساعد بها نشاطك على النمو'],
  'categories.intro': ['Choose one service or combine them.', 'اختر خدمة واحدة أو اجمع بين عدة خدمات.'],

  'cat.1.title': ['Website & Software Development', 'تطوير المواقع والبرمجيات'],
  'cat.1.positioning': ['Website development and digital business systems that help companies establish and improve their online operations.', 'تطوير المواقع وأنظمة الأعمال الرقمية التي تساعد الشركات على بناء حضورها وعملياتها عبر الإنترنت وتحسينها.'],
  'cat.1.items': [null, L('مواقع الشركات | مواقع تعرّف بنشاطك على الإنترنت.', 'صفحات الهبوط | صفحات مركّزة تُبنى حول عرض واحد أو حملة واحدة.', 'المتاجر الإلكترونية | متاجر على الإنترنت لعرض المنتجات وبيعها.', 'البرمجيات المخصصة | برمجيات تُبنى حول عملية محددة في نشاطك.', 'أتمتة الأعمال الأساسية | مساعدة في أتمتة المهام البسيطة المتكررة.', 'إعداد نظام عملاء مبسّط | إعداد نظام مبسّط لتنظيم بيانات العملاء.')],
  'cat.1.links': [L('All website and software services | /sa/en/website-software-development'), L('جميع خدمات المواقع والبرمجيات | /sa/ar/website-software-development')],

  'cat.2.title': ['SEO & Digital Growth', 'السيو والنمو الرقمي'],
  'cat.2.positioning': ['Helping Saudi businesses improve search visibility, organic discovery and digital presence.', 'مساعدة الشركات السعودية على تحسين الظهور في البحث والوصول العضوي وحضورها الرقمي.'],
  'cat.2.items': [null, L('خدمات السيو | نهج منظم لتسهل رؤيتك في نتائج البحث.', 'السيو التقني | مساعدة محركات البحث على زحف موقعك وأرشفته وقراءته.', 'سيو الصفحات | عناوين ومحتوى منظم حول ما تقدمه كل صفحة.', 'السيو المحلي | ظهور في البحث المحلي حيث يكون نشاطك مؤهلًا لذلك.', 'تحسين الإجابات (AEO) | محتوى منظم ليجده محرك الإجابات ويقتبس منه.', 'الظهور في الذكاء الاصطناعي | مساعدة مساعدات الذكاء الاصطناعي على الوصول إلى صفحاتك وفهمها.')],
  'cat.2.links': [L('All SEO and digital growth services | /sa/en/seo-digital-growth'), L('جميع خدمات السيو والنمو الرقمي | /sa/ar/seo-digital-growth')],

  'cat.3.title': ['Performance Marketing & Lead Generation', 'التسويق بالأداء وتوليد العملاء المحتملين'],
  'cat.3.positioning': ['Helping businesses attract relevant prospects and improve marketing performance.', 'مساعدة الشركات على جذب عملاء مهتمين وتحسين أداء تسويقها.'],
  'cat.3.items': [null, L('إعلانات جوجل | حملات على جوجل للوصول إلى من يبحثون عمّا تقدمه.', 'إعلانات ميتا | حملات على فيسبوك وإنستغرام للوصول إلى جمهورك.', 'توليد العملاء للشركات | دعم في جلب عملاء محتملين للأنشطة التي تبيع لأنشطة أخرى.', 'تتبع التحويلات | قياس يبين الإجراءات التي تلي النقر على الإعلان.', 'إعداد GA4 وGTM والبكسل | إعداد تحليلات جوجل 4 ومدير وسوم جوجل وبكسلات الإعلانات لموقعك.')],
  'cat.3.links': [L('All performance marketing services | /sa/en/performance-marketing-lead-generation'), L('جميع خدمات التسويق بالأداء | /sa/ar/performance-marketing-lead-generation')],

  'cat.4.title': ['Creative & Branding Solutions', 'الحلول الإبداعية والهوية البصرية'],
  'cat.4.positioning': ['Digital design and branding solutions that help businesses present a consistent identity across digital channels.', 'تصميم رقمي وحلول هوية تساعد الشركات على تقديم هوية متسقة عبر القنوات الرقمية.'],
  'cat.4.items': [null, L('التصميم الرقمي | تصاميم رقمية تُسلَّم كملفات للاستخدام على الشاشات.', 'الشعار والهوية والدليل | شعار والألوان والخطوط المرافقة له ودليل لاستخدامها.', 'البروشورات والكتالوجات والعروض | بروشورات وكتالوجات وعروض تقديمية للشركات مصممة كملفات رقمية.', 'تصميم قوائم المطاعم — رقمي فقط | تخطيطات قوائم تُسلَّم كملفات رقمية.', 'قوائم بمظهر ثلاثي الأبعاد ثابت | صور ثابتة بمظهر ثلاثي الأبعاد للقوائم، وليست تفاعلية.', 'إنشاء رموز QR | رموز QR تقود إلى رابط قائمتك أو ملف PDF تستضيفه أنت.')],
  'cat.4.links': [L('All creative and branding services | /sa/en/creative-branding', 'SFDA menu labelling guide | /sa/en/sfda-menu-labelling'), L('جميع خدمات الإبداع والهوية | /sa/ar/creative-branding', 'دليل بيانات قوائم الطعام | /sa/ar/sfda-menu-labelling')],

  'usecases.label': ['Use cases', 'أمثلة على الاستخدام'],
  'usecases.title': ['Where our services fit', 'أين تناسب خدماتنا نشاطك'],
  'usecases.intro': ['A few examples of how businesses can combine what we offer.', 'أمثلة قليلة على كيف يمكن للشركات الجمع بين ما نقدمه.'],
  'usecases.items': [
    L('Restaurants and cafés | Digital menu design, QR codes that link to your menu, and a brand identity to match. | Restaurant menu design; Static 3D-style menus; QR code generation; Logo & identity',
      'Professional firms | A clear website, visibility in local search, and presentation material that looks like it belongs with them. | Business websites; Local SEO; Brochures & presentations',
      'Startups and new businesses | A landing page, a logo with brand guidelines, and ads to reach your first customers. | Landing pages; Logo, identity & guidelines; Google Ads & Meta Ads',
      'Growing companies | Search visibility, paid ads, conversion tracking and a basic CRM to keep customer details in one place. | SEO services; Google Ads; GA4, GTM & Pixel; Basic CRM setup'),
    L('المطاعم والمقاهي | تصميم قوائم رقمية، ورموز QR تقود إلى قائمتك، وهوية بصرية تنسجم معها. | تصميم قوائم المطاعم؛ قوائم ثلاثية الأبعاد ثابتة؛ إنشاء رموز QR؛ الشعار والهوية',
      'الشركات المهنية | موقع واضح، وظهور في البحث المحلي، ومواد عرض تليق بها. | مواقع الشركات؛ السيو المحلي؛ البروشورات والعروض',
      'الشركات الناشئة والجديدة | صفحة هبوط، وشعار مع دليل هوية، وإعلانات للوصول إلى أول عملائك. | صفحات الهبوط؛ الشعار والهوية والدليل؛ إعلانات جوجل وميتا',
      'الشركات النامية | ظهور في البحث، وإعلانات مدفوعة، وتتبع للتحويلات، ونظام عملاء مبسّط يجمع بياناتهم في مكان واحد. | خدمات السيو؛ إعلانات جوجل؛ GA4 وGTM والبكسل؛ إعداد نظام عملاء مبسّط')],

  'why.label': ['Why Pride Hire', 'لماذا Pride Hire'],
  'why.title': ['A clear way of working.', 'طريقة عمل واضحة.'],
  'why.lead': ['We keep the scope, the language and the reporting simple.', 'نُبقي النطاق واللغة والتقارير بسيطة.'],
  'why.items': [
    L('One team, four services | Websites, search, ads and design are handled by one team, so nothing falls between suppliers.', 'Digital services only | We deliver websites, campaigns and design files. We do not provide printing, hardware, installation or delivery.', 'Arabic and English | We build websites and pages in Arabic, English or both, laid out correctly for each language.', 'Scope agreed in writing | We agree the scope with you in writing before work starts, and report in plain language.'),
    L('فريق واحد، أربع خدمات | المواقع والبحث والإعلانات والتصميم يتولاها فريق واحد، فلا يضيع شيء بين الموردين.', 'خدمات رقمية فقط | نسلّم مواقع وحملات وملفات تصميم، ولا نوفر الطباعة ولا الأجهزة ولا التركيب ولا التوصيل.', 'العربية والإنجليزية | نبني المواقع والصفحات بالعربية أو الإنجليزية أو بهما، بتخطيط صحيح لكل لغة.', 'نطاق مكتوب ومتفق عليه | نتفق معك كتابةً على النطاق قبل بدء العمل، ونقدم تقاريرنا بلغة واضحة.')],

  'faq.label': ['Questions', 'أسئلة'],
  'faq.title': ['Frequently asked questions', 'الأسئلة الشائعة'],
  'faq.side': ['Answers to the questions we hear most. If yours is not here, send us a message.', 'إجابات عن الأسئلة التي نتلقاها أكثر. وإن لم تجد سؤالك هنا، فراسلنا.'],
  'sections.1.heading': ['Which businesses in Saudi Arabia do you work with?', 'مع أي شركات في السعودية تعملون؟'],
  'sections.1.answer': ['We work with businesses across Saudi Arabia, in any city, because our services are digital and provided remotely by our team in India. Tell us where you are and what you need, and we will reply with the next step and how we would work together.', 'نعمل مع شركات في أنحاء السعودية، في أي مدينة، لأن خدماتنا رقمية يقدمها فريقنا عن بُعد من الهند. أخبرنا أين أنت وما تحتاجه، وسنرد عليك بالخطوة التالية وكيف سنعمل معًا.'],
  'sections.2.heading': ['What does "digital services only" mean?', 'ماذا تعني عبارة «خدمات رقمية فقط»؟'],
  'sections.2.answer': [null, 'تقدم Pride Hire خدمات رقمية فقط في السعودية. لا نقدم الطباعة ولا المنتجات المادية ولا الأجهزة ولا التركيب ولا التوصيل. كل ما ننتجه خدمة أو ملف رقمي، مثل موقع أو إعداد حملة أو ملف تصميم أو رمز QR.'],
  'sections.3.heading': ['Can I combine services from different categories?', 'هل يمكنني الجمع بين خدمات من فئات مختلفة؟'],
  'sections.3.answer': [null, 'نعم. يمكنك الاستعانة بنا في خدمة واحدة أو الجمع بين عدة خدمات، مثل موقع مع سيو، أو شعار مع دليل هوية وعرض تقديمي. أخبرنا بما تحتاجه وسنشرح كيف تتكامل الخدمات وأيها يأتي أولًا.'],
  'sections.4.heading': ['Should I start with SEO or advertising?', 'هل أبدأ بالسيو أم بالإعلانات؟'],
  'sections.4.answer': [null, 'يعمل السيو على ظهورك في البحث بمرور الوقت، بينما تضع إعلانات جوجل وميتا نشاطك أمام الناس عبر حملات مدفوعة. تعتمد نقطة البداية المناسبة على أهدافك. أخبرنا عن نشاطك وسنوصي بالبدء من أين.'],
  'sections.5.heading': ['How much do your services cost?', 'كم تبلغ تكلفة خدماتكم؟'],
  'sections.5.answer': [null, 'لا ننشر أسعارًا ثابتة. كل مشروع مختلف، لذلك نراجع ما تحتاجه ونعد عرض سعر مخصصًا. يمكنك طلب عرض سعر أو استشارة مجانية عبر نموذج التواصل، أو مراسلتنا على واتساب. أخبرنا عن نشاطك.'],
  'closing.title': [null, 'أخبرنا بما تحتاجه.'],
  'closing.sub': ['Request a custom quote or a free consultation, or message us on WhatsApp.', 'اطلب عرض سعر مخصصًا أو استشارة مجانية، أو راسلنا على واتساب.'],
};

// Fields whose English text is kept as it is (only Arabic is added). Retired fields (text set to null, previous text kept in history).
module.exports.RETIRE = ['hero.support', 'trust.title', 'trust.items', 'trust.link', 'related', 'sections.6.heading', 'sections.6.answer', 'sections.7.heading', 'sections.7.answer', 'sections.8.heading', 'sections.8.answer'];
