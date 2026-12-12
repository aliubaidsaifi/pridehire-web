import { MARKETS, ORG, PRICING, formatPrice } from '@/lib/markets';
import BRAND from '@/lib/brand';
import PORTFOLIO from '@/lib/portfolio';

// Contact details, address and locale live in lib/markets.js (single source of truth) — do not hardcode them here.
export const SITE = {
  name: ORG.name,
  tagline: 'Premium digital solutions that grow your business.',
  description: 'Pride Hire helps businesses generate more leads, customers and sales with premium digital solutions — websites, design, ads and automation.',
  email: ORG.email,
  contactEmail: ORG.email,
  phone: MARKETS.global.phone,
  whatsapp: MARKETS.global.whatsapp,
  cta: { primary: BRAND.cta.primary, secondary: 'Contact Us' },
};
export const OFFICES = [
  { label: ORG.officeLabel, address: ORG.addressDisplay },
];

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const TRUST_POINTS = ['Transparent Communication', 'Latest Technologies', 'Results Driven', 'Long Term Partnership'];

export const TRUST_BADGES = ['Free Consultation', BRAND.facts[1]];
export const BUSINESS_HOURS = MARKETS.global.businessHours.label;

export const SERVICES = [
  { slug: 'website-development', path: '/services/web-development', title: 'Website Development', outcome: 'High-converting websites built to generate leads and sales.', points: ['Mobile-first', 'Built to convert', 'Fast loading'] },
  { slug: 'graphic-design', path: '/services/graphic-design', title: 'Graphic Design', outcome: 'Logos, brand identity and creative design that builds trust.', points: ['Logo design', 'Brand identity', 'Marketing materials'] },
  { slug: 'business-automation', path: '/services/web-development/business-automation', title: 'Business Automation', outcome: 'Automate workflows, save time and never miss a lead again.', points: ['Auto-replies', 'Follow-ups', 'CRM automation'] },
  { slug: 'meta-ads', path: '/services/marketing/meta-ads', title: 'Meta Ads', outcome: 'Facebook & Instagram campaigns that fill your calendar.', points: ['Lead campaigns', 'Retargeting', 'Creative that converts'] },
  { slug: 'google-ads', path: '/services/marketing/google-ads', title: 'Google Ads', outcome: 'Reach people ready to buy — show up first on Google today.', points: ['Search & Maps ads', 'Call tracking', 'ROI-focused'] },
  { slug: 'seo', path: '/services/marketing/seo', title: 'SEO', outcome: 'Get discovered by customers searching on Google organically.', points: ['Local SEO', 'Google Business Profile', 'Rank higher'] },
];



export const WHY = [
  { title: 'Transparent Communication', body: 'No jargon, no hidden fees. You always know what we are working on, why we are doing it, and what results to expect. Regular updates keep you fully in control.' },
  { title: 'Latest Technologies', body: 'We stay ahead of the curve — using cutting-edge tools, frameworks and AI-powered automation to deliver faster, smarter and more effective digital solutions.' },
  { title: 'Results Driven', body: 'Every decision we make is tied to your business goals. We measure success by the leads, sales and growth we generate for your business — not vanity metrics.' },
  { title: 'Long Term Partnership', body: 'We are not a one-project agency. We invest in your success for the long haul — growing alongside your business and continuously improving your digital presence.' },
];

export const PROCESS = [
  { step: 'Audit', body: 'We review your site, Google presence and competitors — free.' },
  { step: 'Plan', body: 'A clear, honest plan and quote. You decide what makes sense.' },
  { step: 'Build', body: 'We design, build and launch — fast, and built to convert.' },
  { step: 'Grow', body: 'SEO, ads and improvements that turn traffic into customers.' },
];

// ---- India home page content (redesign, 2026-12-06). Only statements the site already makes elsewhere, plus the facts the owner confirmed. No ratings, client counts or results. ----
// Hero showcase screenshot: set `src` to a file in /public (e.g. /showcase/home.webp) when a real project screenshot is supplied; until then a neutral wireframe illustration is shown.
export const HOME_SHOWCASE = { src: null, alt: 'A website we built, shown in a browser window' };
// Selected-work screenshots, by project name. Empty until the owner supplies screenshots with permission; the cards then show the abstract brand artwork.
export const HOME_WORK_IMAGES = {};

export const HOME_WHY = [
  { icon: 'shield', title: 'Honest advice', body: 'Clear answers and straight quotes. If you do not need a new website, we will tell you.' },
  { icon: 'target', title: 'Built to bring leads', body: 'Every page, ad and campaign is tied to enquiries and calls, not vanity metrics.' },
  { icon: 'users', title: 'One team for web, design & ads', body: 'Websites, design, ads and automation from one team, so everything works together.' },
];

export const HOME_PROOF = {
  checklist: ['You own your website, domain and accounts', 'No lock-in contracts and no hidden fees', 'A free audit first, so you know what you actually need'],
  stats: [{ value: '2', label: 'Countries', note: 'India & Saudi Arabia' }, { value: String(BRAND.auditHours), label: 'Hours', note: 'free audit' }, { value: '4', label: 'Core services', note: 'web, design, marketing, branding' }, { value: '2025', label: 'Since', note: 'Pride Hire' }],
};

// The four service groups of the home accordion (the six services, grouped). `links` are real service pages; `chips` without an href are plain labels from SERVICES.points.
export const HOME_SERVICE_GROUPS = [
  { id: 'web', icon: 'code', title: 'Web & Automation', text: 'High-converting websites, plus automation that replies to enquiries and never misses a lead.', href: '/services/web-development', chips: [{ label: 'Website Development', href: '/services/web-development' }, { label: 'Business Automation', href: '/services/web-development/business-automation' }] },
  { id: 'design', icon: 'palette', title: 'Graphic Design', text: 'Logos, brand identity and creative design that builds trust.', href: '/services/graphic-design', chips: [{ label: 'Logo design' }, { label: 'Marketing materials' }, { label: 'Ad creatives' }] },
  { id: 'marketing', icon: 'megaphone', title: 'Marketing', text: 'Reach people ready to buy and get discovered on Google, Facebook and Instagram.', href: '/services/marketing', chips: [{ label: 'Google Ads', href: '/services/marketing/google-ads' }, { label: 'Meta Ads', href: '/services/marketing/meta-ads' }, { label: 'SEO', href: '/services/marketing/seo' }] },
  { id: 'branding', icon: 'badge', title: 'Branding', text: 'The same premium look across your site, socials, ads and print.', href: '/services/branding', chips: [{ label: 'Brand identity' }, { label: 'Brand kit' }, { label: 'Asset delivery' }] },
];

// Home accordion card (India): which hero illustration and which three links go with each service group (component/home page: app/(global)/page.js). Anchors point at the hub page cards.
export const HOME_SERVICE_CARDS = {
  web: { art: 'web', links: [{ label: 'Business websites', href: '/services/web-development#business-websites' }, { label: 'Landing pages', href: '/services/web-development#landing-pages' }, { label: 'Business automation', href: '/services/web-development/business-automation' }] },
  design: { art: 'design', links: [{ label: 'Visiting cards', href: '/services/graphic-design#visiting-cards' }, { label: 'Flex & banners', href: '/services/graphic-design#flex-banners' }, { label: 'Social media posts', href: '/services/graphic-design#social-media-posts' }] },
  marketing: { art: 'marketing', links: [{ label: 'SEO', href: '/services/marketing/seo' }, { label: 'Google Ads', href: '/services/marketing/google-ads' }, { label: 'Meta Ads', href: '/services/marketing/meta-ads' }] },
  branding: { art: 'brand', links: [{ label: 'Logo design', href: '/services/branding#logo-design' }, { label: 'Brand identity', href: '/services/branding#brand-identity' }, { label: 'Packaging', href: '/services/branding#packaging' }] },
};

// Industries we serve (home). One plain line each, describing what we build for them, with no result or client claim. No links yet: /industries/<slug> pages come later.
export const HOME_INDUSTRIES = [
  { slug: 'restaurants-cafes', icon: 'restaurant', name: 'Restaurants & cafés', text: 'Websites and local search that help hungry customers find you.' },
  { slug: 'clinics-healthcare', icon: 'heart', name: 'Clinics & healthcare', text: 'Clear, trustworthy websites that make booking an appointment easy.' },
  { slug: 'retail-shops', icon: 'bag', name: 'Retail shops', text: 'An online presence and ads that bring customers to your shop.' },
  { slug: 'construction-real-estate', icon: 'building', name: 'Construction & real estate', text: 'Professional websites and lead campaigns for projects and listings.' },
  { slug: 'salons-beauty', icon: 'scissors', name: 'Salons & beauty', text: 'Booking-friendly sites and creatives that keep your calendar full.' },
  { slug: 'education-coaching', icon: 'cap', name: 'Education & coaching', text: 'Websites and campaigns that turn enquiries into enrolments.' },
];

export const HOME_PROCESS = [
  { icon: 'listen', step: 'Listen', body: 'We learn your business, your goals and your customers.' },
  { icon: 'plan', step: 'Plan', body: 'A clear, honest plan and quote. You decide what makes sense.' },
  { icon: 'design', step: 'Design', body: 'Layouts and content built to turn visitors into enquiries.' },
  { icon: 'build', step: 'Build', body: 'We build it fast, mobile-first and built to convert.' },
  { icon: 'launch', step: 'Launch', body: 'We test speed and devices, then go live.' },
  { icon: 'grow', step: 'Grow', body: 'SEO, ads and improvements that turn traffic into customers.' },
];

// India home process: the same four-step timeline as the service pages (Discover, Design, Build, Launch & grow). One line each, no timelines or promises.
export const HOME_PROCESS_STEPS = [
  { step: 'Discover', body: 'We learn your business, your goals and your customers.' },
  { step: 'Design', body: 'Layouts and content built to turn visitors into enquiries.' },
  { step: 'Build', body: 'We build it fast, mobile-first and made to convert.' },
  { step: 'Launch & grow', body: 'We test speed and devices, go live, then keep improving with SEO, ads and your feedback.' },
];

// Home page FAQs: only statements already made elsewhere on the site (no timelines, no figures, no results).
export const HOME_FAQS = [
  // prices come from lib/markets.js (PRICING), so this answer can never drift from the /pricing page
  { q: 'How much does it cost?', a: `Business websites start from ${formatPrice('global', PRICING.global.plans[0].from)} and e-commerce stores from ${formatPrice('global', PRICING.global.plans[1].from)}. See /pricing for what’s included; you get an exact quote after a free call.`, link: { text: '/pricing', href: '/pricing' } },
  { q: 'Do you lock me into a contract?', a: 'No. There are no lock-in contracts. You own your website, domain and accounts.' },
  { q: 'Do I really need a new website?', a: 'Maybe not. That is exactly what the free audit tells you, honestly.' },
];

export const VALUES_CLOSING = 'Trust is earned through honesty. Growth is earned through excellence.';

// Detail content keyed by the flat slugs. Used by the /lp landing pages only: the India /services pages now come from content/in/services/*.js (components/ServicePage.js).
export const SERVICE_DETAILS = {
  'website-development': {
    heroTitle: 'Websites that turn visitors into customers',
    intro: 'A website should do more than look good — it should bring you enquiries while you sleep. We build fast, modern, mobile-first sites designed around one goal: turning the people who land on your page into people who contact you.',
    criteria: [
      { title: 'Built to convert', body: 'Every page is designed to guide visitors toward calling, booking or enquiring — not just to look pretty.' },
      { title: 'Fast on every device', body: 'Built to load quickly on phones and desktops, because slow sites lose customers before they even see you.' },
      { title: 'Found on Google', body: 'Clean, SEO-ready structure so search engines understand and rank your business.' },
      { title: 'Yours to keep', body: 'You own the website, domain and every account. No lock-in, no hostage situations.' },
    ],
    stages: ['Discovery & goals', 'Design & content', 'Development', 'Testing & speed', 'Launch', 'Support & growth'],
  },
  'graphic-design': {
    heroTitle: 'Design that makes you look established',
    intro: 'People judge your business in seconds. Strong, consistent design tells them you are professional, trustworthy and worth their money — before they read a single word. We craft the logos, brand kits and visuals that make small businesses look premium.',
    criteria: [
      { title: 'Memorable identity', body: 'A logo and brand system that stands out and sticks in your customers’ minds.' },
      { title: 'Consistent everywhere', body: 'The same premium look across your site, socials, ads and print — building instant recognition.' },
      { title: 'Built for conversions', body: 'Ad creatives and graphics designed to stop the scroll and drive action.' },
      { title: 'Ready to use', body: 'Print-ready and web-ready files delivered in every format you’ll ever need.' },
    ],
    stages: ['Brand discovery', 'Concepts', 'Refinement', 'Brand kit', 'Asset delivery', 'Ongoing design'],
  },
  'business-automation': {
    heroTitle: 'Automate the busywork, never miss a lead',
    intro: 'You didn’t start a business to answer the same message fifty times a day. We set up smart automation that handles enquiries, follow-ups and repetitive tasks — so leads get instant replies and nothing slips through the cracks.',
    criteria: [
      { title: 'Instant lead response', body: 'Every enquiry gets an immediate, professional reply — even at 2am.' },
      { title: 'Automated follow-ups', body: 'Gentle reminders that turn maybes into customers, without you lifting a finger.' },
      { title: 'Everything connected', body: 'Your forms, inbox, CRM and calendar working together as one system.' },
      { title: 'AI where it helps', body: 'Smart replies and workflows that save hours every week.' },
    ],
    stages: ['Audit your workflow', 'Map automations', 'Build & connect', 'Test', 'Go live', 'Optimise'],
  },
  'meta-ads': {
    heroTitle: 'Facebook & Instagram ads that fill your calendar',
    intro: 'Billions of people scroll Meta every day — including your future customers. We build targeted Facebook and Instagram campaigns that put your business in front of the right people and turn attention into real enquiries.',
    criteria: [
      { title: 'The right audience', body: 'Laser-targeted to the people most likely to buy — not wasted on everyone else.' },
      { title: 'Scroll-stopping creative', body: 'Ads designed to grab attention and drive action in a crowded feed.' },
      { title: 'Retargeting that works', body: 'Bring back the people who showed interest but didn’t enquire the first time.' },
      { title: 'Clear reporting', body: 'You always know exactly what you spent and what it brought in.' },
    ],
    stages: ['Strategy', 'Audience research', 'Creative', 'Launch', 'Optimise', 'Scale'],
  },
  'google-ads': {
    heroTitle: 'Show up first when people are ready to buy',
    intro: 'When someone searches for what you offer, they’re ready to act. Google Ads puts you at the very top of that moment. We run lean, ROI-focused Search and Maps campaigns that bring in calls and enquiries from day one.',
    criteria: [
      { title: 'Buyer-intent keywords', body: 'We target searches from people ready to hire, not just browse.' },
      { title: 'Call tracking', body: 'Every lead is traceable, so you know exactly which ads bring the phone calls.' },
      { title: 'No wasted spend', body: 'Tight targeting and negative keywords keep every dollar working.' },
      { title: 'Full ownership', body: 'The ad account is yours, with plain-English monthly reporting.' },
    ],
    stages: ['Keyword research', 'Campaign build', 'Landing pages', 'Launch', 'Optimise', 'Report'],
  },
  'seo': {
    heroTitle: 'Get found on Google — free, long-term traffic',
    intro: 'SEO is the work that makes your business the answer Google gives when someone searches for what you do. It takes time, but it compounds — bringing free, high-intent traffic month after month, long after the work is done.',
    criteria: [
      { title: 'Local visibility', body: 'Rank in Maps and local searches where your customers actually are.' },
      { title: 'On-page SEO', body: 'Pages structured so Google understands exactly what you offer and where.' },
      { title: 'Google Business Profile', body: 'Optimised and managed to drive calls, directions and bookings.' },
      { title: 'Honest reporting', body: 'Clear monthly reports on rankings and traffic — no vanity metrics.' },
    ],
    stages: ['SEO audit', 'Keyword strategy', 'On-page fixes', 'Local SEO', 'Content', 'Monthly growth'],
  },
};

// Blog posts — empty for now; add entries and the blog grid appears automatically.
export const POSTS = [];


// PORTFOLIO: the project list lives in lib/portfolio.js (name, slug, category, services, year, liveUrl, image, oneLiner). India pages show all of it; the Saudi homes keep
// SA_PORTFOLIO_PROJECTS below. Waleed Advertising was removed from the India site and stays out of every Saudi page (content/sa/_blocklist.json). No description, result, metric or testimonial exists for any entry.
export const PORTFOLIO_PROJECTS = PORTFOLIO.PROJECTS;
export const SA_PORTFOLIO_PROJECTS = PORTFOLIO.forMarket('sa'); // the India projects except the ads-only one (owner, 2026-12); no Waleed
export const PORTFOLIO_NAMES = PORTFOLIO_PROJECTS.map((p) => p.name);
export const MIN_STRIP_NAMES = 3; // the home page "Selected clients and projects" strip is hidden when fewer names than this remain

export const LANDING = {
  'website-development': {
    badge: 'Website Development',
    hero: 'Websites that turn clicks into customers',
    sub: 'Fast, modern, mobile-first websites built with one goal — to generate leads and sales for your business.',
    benefits: [
      { title: 'Built to convert', body: 'Every page guides visitors toward calling, booking or enquiring.' },
      { title: 'Built for speed', body: 'Built to load quickly, because slow sites lose customers.' },
      { title: 'Mobile-first', body: 'Looks and works perfectly on every phone, tablet and desktop.' },
      { title: 'Found on Google', body: 'SEO-ready structure so customers actually find you.' },
      { title: 'You own it all', body: 'Your website, domain and accounts — no lock-in, ever.' },
      { title: 'Ongoing support', body: 'We stay with you after launch to keep everything running.' },
    ],
    faqs: [
      { q: 'How long does a website take?', a: 'It depends on the number of pages and how ready your content is. We agree the timeline with you before work starts.' },
      { q: 'Do I own the website?', a: 'Yes — completely. The website, domain and all accounts are in your name from day one.' },
      { q: 'Will it work on mobile?', a: 'Absolutely. Every site we build is mobile-first and tested across all devices.' },
      { q: 'What does it cost?', a: 'It depends on what the website needs. We agree the price with you upfront, with no hidden fees.' },
    ],
    category: 'Websites',
  },
  'graphic-design': {
    badge: 'Graphic Design',
    hero: 'Design that makes you look premium',
    sub: 'Logos, branding and creative that build instant trust and set you apart from the competition.',
    benefits: [
      { title: 'Memorable identity', body: 'A logo and brand that sticks in your customers’ minds.' },
      { title: 'Consistent everywhere', body: 'The same premium look across site, socials, ads and print.' },
      { title: 'Built to convert', body: 'Ad creatives designed to stop the scroll and drive action.' },
      { title: 'Files you can use', body: 'Print-ready and web-ready files in the formats we agree.' },
      { title: 'Clear timelines', body: 'We agree timelines with you before work starts.' },
      { title: 'Refined with you', body: 'We refine the design with your feedback.' },
    ],
    faqs: [
      { q: 'What design work do you do?', a: 'Logos, full brand identities, social media creatives, ad graphics, and print-ready marketing materials.' },
      { q: 'How do revisions work?', a: 'We agree how revisions work with you before design starts.' },
      { q: 'Which files will I get?', a: 'We agree the file formats with you before work starts, for web and print as needed.' },
      { q: 'How long does a logo take?', a: 'It depends on the scope. We agree the timeline with you before work starts.' },
    ],
    category: 'Branding',
  },
  'business-automation': {
    badge: 'Business Automation',
    hero: 'Automate the busywork, never miss a lead',
    sub: 'Smart automation that replies to enquiries instantly, follows up automatically and saves you hours every week.',
    benefits: [
      { title: 'Instant replies', body: 'Every enquiry gets a professional response — even at 2am.' },
      { title: 'Automatic follow-ups', body: 'Turn maybes into customers without lifting a finger.' },
      { title: 'Everything connected', body: 'Forms, inbox, CRM and calendar working as one system.' },
      { title: 'AI where it helps', body: 'Smart replies and workflows that save real hours.' },
      { title: 'Never lose a lead', body: 'Every enquiry captured, tracked and followed up.' },
      { title: 'More time for you', body: 'Stop doing repetitive work — focus on your customers.' },
    ],
    faqs: [
      { q: 'What can you automate?', a: 'Lead responses, follow-up messages, booking reminders, CRM updates, and repetitive admin tasks.' },
      { q: 'Do I need technical skills?', a: 'No — we set everything up and hand you a simple system that just works.' },
      { q: 'Will it work with my tools?', a: 'We connect with most popular tools — email, WhatsApp, calendars, CRMs and forms.' },
      { q: 'How long does set-up take?', a: 'It depends on what is being automated. We agree the timeline with you before work starts.' },
    ],
    category: 'Automation',
  },
  'meta-ads': {
    badge: 'Meta Ads',
    hero: 'Facebook & Instagram ads that fill your calendar',
    sub: 'Targeted Meta campaigns that put your business in front of the right people — and turn attention into real enquiries.',
    benefits: [
      { title: 'The right audience', body: 'Audiences chosen to match your customers.' },
      { title: 'Scroll-stopping creative', body: 'Ads designed to grab attention and drive action.' },
      { title: 'Retargeting that works', body: 'Bring back people who showed interest but didn’t enquire.' },
      { title: 'Clear reporting', body: 'Know exactly what you spent and what it brought in.' },
      { title: 'Clear plan first', body: 'We agree the plan with you before any campaign goes live.' },
      { title: 'No lock-in', body: 'Stay because it works, not because of a contract.' },
    ],
    faqs: [
      { q: 'How much should I spend?', a: 'We’ll recommend a starting budget based on your goals — you’re always in control of the spend.' },
      { q: 'How soon do leads come in?', a: 'It depends on your budget, audience and offer. We do not promise a number of enquiries or a timeline.' },
      { q: 'Do you make the creatives?', a: 'Yes — we design the ad visuals and copy as part of the service.' },
      { q: 'Who owns the ad account?', a: 'You do. The account stays in your name with full access and reporting.' },
    ],
    category: 'Meta Ads',
  },
  'google-ads': {
    badge: 'Google Ads',
    hero: 'Show up first when people are ready to buy',
    sub: 'Lean, ROI-focused Google Search and Maps campaigns that bring in calls and enquiries from day one.',
    benefits: [
      { title: 'Buyer-intent keywords', body: 'Reach people ready to hire, not just browse.' },
      { title: 'Call tracking', body: 'Every lead traceable to the ad that brought it.' },
      { title: 'Focused targeting', body: 'Targeting is aimed at people searching for what you sell.' },
      { title: 'Search ads', body: 'Your ads can appear when people search for what you sell.' },
      { title: 'Full ownership', body: 'Your ad account, your data, plain-English reports.' },
      { title: 'You set the budget', body: 'You decide the budget, and we agree the plan before any campaign runs.' },
    ],
    faqs: [
      { q: 'How fast do Google Ads work?', a: 'Unlike SEO, ads can start appearing as soon as a campaign is live. We do not promise a number of calls or enquiries.' },
      { q: 'How much does it cost?', a: 'You set the advertising budget. We agree the plan with you before any campaign runs.' },
      { q: 'Do you track phone calls?', a: 'Yes — we set up call tracking so you know exactly which ads drive calls.' },
      { q: 'Will I own the account?', a: 'Always. The Google Ads account is yours with full transparency.' },
    ],
    category: 'Google Ads',
  },
  'seo': {
    badge: 'SEO',
    hero: 'Get found by customers searching on Google',
    sub: 'Local and on-page SEO to help customers who search for what you offer find your business.',
    benefits: [
      { title: 'Local visibility', body: 'Rank in Maps and local searches where customers are.' },
      { title: 'On-page SEO', body: 'Pages structured so Google understands your business.' },
      { title: 'Google Business Profile', body: 'Optimised to drive calls, directions and bookings.' },
      { title: 'Organic search', body: 'SEO works on unpaid search results, not paid ads.' },
      { title: 'Honest reporting', body: 'Clear monthly reports — no vanity metrics.' },
      { title: 'Enquiries in focus', body: 'We focus on the searches that matter to your business.' },
    ],
    faqs: [
      { q: 'How long does SEO take?', a: 'SEO is gradual and results vary. We do not promise a timeline or a ranking.' },
      { q: 'Can you guarantee #1?', a: 'No honest agency can guarantee a specific position. We guarantee real work and honest reporting.' },
      { q: 'What is local SEO?', a: 'It’s ranking for searches in your area — like “plumber near me” — where your customers actually are.' },
      { q: 'Do you manage Google Business?', a: 'Yes — optimising your Google Business Profile is a core part of local SEO.' },
    ],
    category: 'SEO',
  },
};