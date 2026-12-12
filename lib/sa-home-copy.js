/**
 * Copy for the Saudi homepage sections that the content file (content/sa/hub.json) does not carry (CommonJS, so the Arabic review-package builder can read it too).
 * Everything the content file already has (H1, answer, categories, FAQ, why, closing, CTA labels) is used from there via homeView(); this file adds only the short
 * labels the shared home layout needs. Each entry is [English, Arabic, status]:
 *   status 'existing' = the Arabic text is already in an approved/reviewed place (content file or SA_UI), reused unchanged;
 *   status 'new'      = NEW Arabic written for this layout, a machine-quality draft that MUST go to the native reviewer (scripts/build-arabic-package.js lists every
 *                       'new' entry in the "Labels written in code" table). Do not treat these as final Arabic.
 * Layout-only values (the accent tail of the H1) are not copy and are not reviewed.
 */
const N = 'new';
const E = 'existing';

const T = {
  eyebrow: ['Digital agency · Al Khobar, Dammam & Dhahran', 'وكالة رقمية · الخبر والدمام والظهران', N],
  trust1: ['Arabic & English', 'العربية والإنجليزية', E],
  trust2: ['WhatsApp support', 'دعم عبر واتساب', N],
  trust3: ['Free audit in 24h', 'تدقيق مجاني خلال 24 ساعة', N],

  clientsEyebrow: ['Projects we’ve worked on', 'مشاريع عملنا عليها', N],
  ownBrand: ['Our own brand', 'علامتنا الخاصة', N],

  serviceLabel: ['Service', 'خدمة', N],

  restEyebrow: ['For restaurants & cafés', 'للمطاعم والمقاهي', N],
  restTitle: ['Menus designed for', 'قوائم مصممة', N],
  restAccent: ['your restaurant or café', 'لمطعمك أو مقهاك', N],
  restLead: ['Digital menu design, QR menus and calorie labelling for food businesses in Saudi Arabia, delivered as digital files.', 'تصميم قوائم رقمية وقوائم QR وبيانات السعرات الحرارية للمطاعم والمقاهي في السعودية، تُسلَّم كملفات رقمية.', N],
  restCheck1: ['Digital & QR menus', 'قوائم رقمية وقوائم QR', N],
  restCheck2: ['3D menu design', 'تصميم قوائم ثلاثية الأبعاد', N],
  restCheck3: ['Digital menu boards', 'لوحات قوائم رقمية', N],
  restCheck4: ['Menus ready for SFDA calorie display', 'قوائم جاهزة لعرض السعرات الحرارية وفق هيئة الغذاء والدواء', N],
  restButton: ['See digital menus', 'استعرض القوائم الرقمية', N],

  indEyebrow: ['Industries', 'القطاعات', N],
  indTitle: ['Industries we serve', 'القطاعات التي نخدمها', N],
  indLead: ['Saudi businesses, from the first website to steady enquiries.', 'شركات سعودية، من أول موقع إلى استفسارات منتظمة.', N],
  ind1: ['Restaurants & cafés', 'المطاعم والمقاهي', N], ind1t: ['Digital menus, QR menus and a website that shows your food.', 'قوائم رقمية وقوائم QR وموقع يعرض أطباقك.', N],
  ind2: ['Contracting & industrial', 'المقاولات والصناعة', N], ind2t: ['Clear company websites that present your projects and capabilities.', 'مواقع واضحة للشركات تعرض مشاريعك وقدراتك.', N],
  ind3: ['Retail', 'التجزئة', N], ind3t: ['An online presence and ads that bring customers to your shop.', 'حضور على الإنترنت وإعلانات تقود العملاء إلى متجرك.', N],
  ind4: ['Clinics', 'العيادات', N], ind4t: ['Clear websites that make it easy to book an appointment.', 'مواقع واضحة تسهّل حجز الموعد.', N],
  ind5: ['Real estate', 'العقارات', N], ind5t: ['Websites and lead campaigns for projects and listings.', 'مواقع وحملات لجذب العملاء المحتملين للمشاريع والعقارات.', N],
  ind6: ['Logistics', 'الخدمات اللوجستية', N], ind6t: ['Professional websites and B2B lead generation for transport and supply companies.', 'مواقع احترافية وتوليد عملاء للشركات لشركات النقل والإمداد.', N],

  workEyebrow: ['Selected work', 'أعمال مختارة', N],
  workTitle: ['Projects we have worked on', 'مشاريع عملنا عليها', N],
  workLead: ['A selection of our projects.', 'مجموعة مختارة من مشاريعنا.', N],
  workAll: ['See all projects', 'عرض كل المشاريع', N],

  why1: ['Arabic and English, done properly', 'العربية والإنجليزية، بإتقان', N], why1t: ['Pages are written and laid out for each language, including full right-to-left Arabic.', 'صفحات تُكتب وتُصمَّم لكل لغة، بما في ذلك العربية بالكامل من اليمين إلى اليسار.', N],
  why2: ['Fast replies on WhatsApp, in Arabic or English', 'ردود سريعة على واتساب، بالعربية أو الإنجليزية', N], why2t: ['Send us a message on WhatsApp or call us. We reply in the language you write in.', 'راسلنا على واتساب أو اتصل بنا. نرد عليك باللغة التي تكتب بها.', N],
  why3: ['One team for web, SEO and ads', 'فريق واحد للمواقع والسيو والإعلانات', N], why3t: ['Websites, search, ads and design are handled by one team, so nothing falls between suppliers.', 'المواقع والبحث والإعلانات والتصميم يتولاها فريق واحد، فلا يضيع شيء بين الموردين.', E],

  procEyebrow: ['How we work', 'كيف نعمل', E],
  procTitle: ['Our working process', 'مراحل عملنا', N],
  procLead: ['Six clear steps from the first conversation to growth.', 'ست خطوات واضحة من أول محادثة إلى النمو.', N],
  stepWord: ['Step', 'الخطوة', N],
  step1: ['Listen', 'نستمع', N], step1t: ['We learn your business, your goals and your customers.', 'نتعرف على نشاطك وأهدافك وعملائك.', N],
  step2: ['Plan', 'نخطط', N], step2t: ['A clear, honest plan and quote. You decide what makes sense.', 'خطة وعرض سعر واضحان وصادقان، وأنت تقرر ما يناسبك.', N],
  step3: ['Design', 'نصمم', N], step3t: ['Layouts and content built to turn visitors into enquiries.', 'تصاميم ومحتوى تحوّل الزوار إلى استفسارات.', N],
  step4: ['Build', 'ننفذ', N], step4t: ['We build it fast, mobile-first and built to convert.', 'نبني الموقع بسرعة، للجوال أولًا، ومهيّأً لجلب العملاء.', N],
  step5: ['Launch', 'نطلق', N], step5t: ['We test speed and devices, then go live.', 'نختبر السرعة والأجهزة ثم ننشر.', N],
  step6: ['Grow', 'ننمّي', N], step6t: ['SEO, ads and improvements that turn traffic into customers.', 'سيو وإعلانات وتحسينات تحوّل الزيارات إلى عملاء.', N],

  areasEyebrow: ['Areas we serve', 'المناطق التي نخدمها', N],
  areasTitle: ['Businesses in the Eastern Province', 'شركات في المنطقة الشرقية', N],
  areasLead: ['We work with businesses in these cities and deliver remotely across Saudi Arabia.', 'نعمل مع الشركات في هذه المدن، ونُسلّم عن بُعد في أنحاء المملكة.', N],
  area1: ['Al Khobar', 'الخبر', N], area2: ['Dammam', 'الدمام', N], area3: ['Dhahran', 'الظهران', N],

  artChip1: ['Built to convert', 'مصمم لجلب العملاء', N],
  artChip2: ['WhatsApp ready', 'جاهز لواتساب', N],
  footAbout: ['Websites, design and digital marketing for businesses in Saudi Arabia, with honest advice and a team that replies on WhatsApp.', 'مواقع وتصميم وتسويق رقمي للشركات في المملكة العربية السعودية، مع نصيحة صادقة وفريق يرد عبر واتساب.', N],
  footServices: ['Services', 'الخدمات', N],
  footCompany: ['Company', 'الشركة', N],
  footMarket: ['Market', 'السوق', N],
  footSaudi: ['Saudi Arabia', 'السعودية', N],
  footIndia: ['India', 'الهند', N],
  cookieSettings: ['Cookie settings', 'إعدادات ملفات تعريف الارتباط', E],
  pcWebsite: ['Website', 'موقع إلكتروني', N], pcEcommerce: ['E-commerce', 'متجر إلكتروني', N], pcBranding: ['Branding', 'هوية بصرية', N], pcAds: ['Ads', 'إعلانات', N],
  psMeta: ['Meta Ads', 'إعلانات ميتا', N], psWebsite: ['Website', 'موقع إلكتروني', N], psShop: ['Online shop', 'متجر إلكتروني', N], psWa: ['Click-to-WhatsApp campaigns', 'حملات النقر للتواصل عبر واتساب', N],
  pVisit: ['Visit site', 'زيارة الموقع', N], pVisitAria: ['Visit {name} website (opens in a new tab)', 'زيارة موقع {name} (يُفتح في نافذة جديدة)', N],
  nfTitle: ['This page took a day off.', 'هذه الصفحة في إجازة اليوم.', N],
  nfBody: ['The page you are looking for does not exist or has moved. Let’s get you back on track.', 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعدك إلى المسار الصحيح.', N],
  nfHome: ['Back to home', 'العودة إلى الرئيسية', N],
  nfServices: ['See our services', 'استعرض خدماتنا', N],
  waGreeting: ['Hi Pride Hire, I’m interested in {what}', 'مرحباً Pride Hire، أرغب في الاستفسار عن {what}', N],
  waFallback: ['Pride Hire services', 'خدمات Pride Hire', N],
  waLabel: ['Chat with us on WhatsApp', 'تواصل معنا عبر واتساب', N],

  askMore: ['Still have questions?', 'هل لديك أسئلة أخرى؟', N],

  ctaCall: ['Call us', 'اتصل بنا', N],
  footHeading: ['Let’s build something that', 'لنبنِ شيئاً', N],
  footAccent: ['brings you customers.', 'يجلب لك العملاء.', N],
  footWa: ['WhatsApp us', 'تواصل معنا عبر واتساب', N],
  ctaHours: ['Sun–Thu 9–6 KSA', 'الأحد–الخميس 9–6 بتوقيت السعودية', E],
  formAria: ['Quick enquiry', 'طلب سريع', N],
  formName: ['Your name *', 'الاسم *', N],
  formPhone: ['Phone number *', 'رقم الهاتف *', N],
  formService: ['Service (optional)', 'الخدمة (اختياري)', N],
  formSending: ['Sending…', 'جارٍ الإرسال…', N],
  formThanks: ['Thank you, {name}!', 'شكرًا لك، {name}!', N],
  formThanksBody: ['We’ve received your enquiry and will get back to you within one business day.', 'استلمنا طلبك وسنعاود التواصل معك خلال يوم عمل واحد.', N],
  formSendError: ['Couldn’t send. Call or WhatsApp us instead.', 'تعذّر الإرسال. اتصل بنا أو راسلنا على واتساب.', N],
  errName: ['Please enter your name.', 'يرجى إدخال اسمك.', N],
  errPhone: ['Please enter your phone number.', 'يرجى إدخال رقم هاتفك.', N],
  errPhoneBad: ['That phone number doesn’t look right. Use 7 to 15 digits; a leading + is fine.', 'رقم الهاتف غير صحيح. استخدم من 7 إلى 15 رقمًا، ويمكن أن يبدأ بعلامة +.', E],
};

/** The strings for one language: { key: text }. */
function copyFor(lang) {
  const i = lang === 'ar' ? 1 : 0;
  const out = {};
  for (const k of Object.keys(T)) out[k] = T[k][i];
  return out;
}

/** Rows for the Arabic review package: only the NEW Arabic ([English, Arabic, where]). */
function reviewRows() {
  return Object.entries(T).filter(([, v]) => v[2] === N).map(([k, v]) => [v[0], v[1], `Saudi homepage layout (new, in code): ${k}`]);
}

module.exports = { copyFor, reviewRows, T };
