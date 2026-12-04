import { MARKETS, ORG } from '@/lib/markets';

// Contact details, address and locale live in lib/markets.js (single source of truth) — do not hardcode them here.
export const SITE = {
  name: ORG.name,
  tagline: 'Premium digital solutions that grow your business.',
  description: 'Pride Hire helps businesses generate more leads, customers and sales with premium digital solutions — websites, design, ads and automation.',
  email: ORG.email,
  contactEmail: ORG.email,
  phone: MARKETS.global.phone,
  whatsapp: MARKETS.global.whatsapp,
  cta: { primary: 'Get Free Website Audit', secondary: 'Contact Us' },
};
export const OFFICES = [
  { label: ORG.officeLabel, address: ORG.addressDisplay },
];

export const NAV = [
  
   { label: 'Company', href: '/about' },
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const TRUST_POINTS = ['Transparent Communication', 'Latest Technologies', 'Results Driven', 'Long Term Partnership'];

// Removed from the live site on 2026-12-02 (owner decision): the client-name strip, the star rating and the six headline statistics (rating 5.0, 100+ projects,
// 5 countries, 5+ years, 100% satisfaction, 24h response) had no verifying evidence. Do not reinstate any of them without evidence and permission.
export const TRUST_BADGES = ['Free Consultation', 'No Long-Term Contracts'];
export const BUSINESS_HOURS = MARKETS.global.businessHours.label;

export const SERVICES = [
  { slug: 'website-development', title: 'Website Development', outcome: 'High-converting websites built to generate leads and sales.', points: ['Mobile-first', 'Built to convert', 'Fast loading'] },
  { slug: 'graphic-design', title: 'Graphic Design', outcome: 'Logos, brand identity and creative design that builds trust.', points: ['Logo design', 'Brand identity', 'Marketing materials'] },
  { slug: 'business-automation', title: 'Business Automation', outcome: 'Automate workflows, save time and never miss a lead again.', points: ['Auto-replies', 'Follow-ups', 'CRM automation'] },
  { slug: 'meta-ads', title: 'Meta Ads', outcome: 'Facebook & Instagram campaigns that fill your calendar.', points: ['Lead campaigns', 'Retargeting', 'Creative that converts'] },
  { slug: 'google-ads', title: 'Google Ads', outcome: 'Reach people ready to buy — show up first on Google today.', points: ['Search & Maps ads', 'Call tracking', 'ROI-focused'] },
  { slug: 'seo', title: 'SEO', outcome: 'Get discovered by customers searching on Google organically.', points: ['Local SEO', 'Google Business Profile', 'Rank higher'] },
];



export const WHY = [
  { title: 'Transparent Communication', body: 'No jargon, no hidden fees. You always know what we are working on, why we are doing it, and what results to expect. Regular updates keep you fully in control.' },
  { title: 'Latest Technologies', body: 'We stay ahead of the curve — using cutting-edge tools, frameworks and AI-powered automation to deliver faster, smarter and more effective digital solutions.' },
  { title: 'Results Driven', body: 'Every decision we make is tied to your business goals. We measure success by the leads, sales and growth we generate for your business — not vanity metrics.' },
  { title: 'Long Term Partnership', body: 'We are not a one-project agency. We invest in your success for the long haul — growing alongside your business and continuously improving your digital presence.' },
];

// ARCHIVED 2026-12-02 (owner decision): these four named testimonials have no verifying evidence or permission and are not shown anywhere. Kept as a historical record only;
// do not render, quote or re-import them without evidence and the reviewer's permission.
export const ARCHIVED_REVIEWS = [
  { name: 'Sarah Mitchell', business: 'Mitchell Dental', role: 'Practice Owner', rating: 5, comment: 'Pride Hire rebuilt our website and within two months our new-patient bookings nearly doubled. Honest, fast and no nonsense.' },
  { name: 'James Patel', business: 'Patel Plumbing', role: 'Director', rating: 5, comment: "They told me I didn't need half of what my last agency sold me. The phone hasn't stopped ringing since the Google Ads went live." },
  { name: 'Emma Thompson', business: 'Coastal Roofing', role: 'Owner', rating: 5, comment: "Ranked #1 on Google for our main service in four months. Clear reporting every month — I always know what I'm paying for." },
  { name: 'David Chen', business: 'Chen Electrical', role: 'Founder', rating: 5, comment: "Genuinely the easiest agency I've worked with. No lock-in contract, no jargon, just results. Highly recommend." },
];

// PORTFOLIO VISIBILITY (owner decision, 2026-11-30): none of these six entries has verified evidence (no source, client permission or
// original report). They are PRESERVED here unchanged as historical records but are not rendered anywhere. Only slugs listed in
// PUBLIC_PROJECT_SLUGS (below) can appear publicly, and only after the owner approves the page and its assets. Nothing is deleted.
const ARCHIVED_RESULTS = [
  { slug: 'modora-elan', client: 'Modora Élan', tag: 'E-commerce · Fashion', category: 'Websites', blurb: 'A premium modest-wear store built to convert.', metric: '2.4×', label: 'more sales', image: '/portfolio/modora-elan.webp' },
  { slug: 'salonflow', client: 'SalonFlow', tag: 'SaaS · Salon ERP', category: 'Automation', blurb: 'A platform that runs the whole salon.', metric: '30+', label: 'salons', image: '/portfolio/salonflow.webp' },
  { slug: 'auckland-plumbing', client: 'Auckland Plumbing', tag: 'Local · Trades', category: 'Google Ads', blurb: 'Website, local SEO and ads that got the phone ringing.', metric: '3.2×', label: 'more calls', image: '/portfolio/auckland-plumbing.webp' },
  { slug: 'smile-dental', client: 'Smile Dental', tag: 'Healthcare · Dental', category: 'SEO', blurb: 'A booking-first redesign that filled the calendar.', metric: '+48', label: 'bookings/mo', image: '/portfolio/smile-dental.webp' },
  { slug: 'north-shore-roofing', client: 'North Shore Roofing', tag: 'Branding · Trades', category: 'Branding', blurb: 'A brand refresh and local SEO that hit #1.', metric: '#1', label: 'on Google', image: '/portfolio/north-shore-roofing.webp' },
  { slug: 'coastal-electric', client: 'Coastal Electric', tag: 'Local · Electrical', category: 'Meta Ads', blurb: 'A lead-gen system where every dollar is tracked.', metric: '2.1×', label: 'more leads', image: '/portfolio/coastal-electric.webp' },
];
export const PROJECT_CATEGORIES = ['All Projects', 'Websites', 'Branding', 'SEO', 'Google Ads', 'Meta Ads', 'Automation'];

export const PROCESS = [
  { step: 'Audit', body: 'We review your site, Google presence and competitors — free.' },
  { step: 'Plan', body: 'A clear, honest plan and quote. You decide what makes sense.' },
  { step: 'Build', body: 'We design, build and launch — fast, and built to convert.' },
  { step: 'Grow', body: 'SEO, ads and improvements that turn traffic into customers.' },
];

// Home page FAQs: only statements already made elsewhere on the site (no timelines, no figures, no results).
export const HOME_FAQS = [
  { q: 'How much does it cost?', a: 'It depends on what you need. You get a clear quote after your free audit, with no hidden fees.' },
  { q: 'Do you lock me into a contract?', a: 'No. There are no lock-in contracts. You own your website, domain and accounts.' },
  { q: 'Do I really need a new website?', a: 'Maybe not. That is exactly what the free audit tells you, honestly.' },
];

export const FAQS = [
  { q: 'How much does it cost?', a: 'It depends on what you need. You’ll get a clear, fixed quote after your free audit — with no surprises and no hidden fees.' },
  { q: 'Do you lock me into a contract?', a: 'No. There are no lock-in contracts. You own your website, domain and accounts.' },
  { q: 'How long does it take?', a: 'Most local-business websites go live in 2–4 weeks. SEO and ads build momentum over the following weeks.' },
  { q: 'Do I really need a new website?', a: 'Maybe not. That’s exactly what the free audit tells you — honestly.' },
  { q: 'Do you work outside Auckland?', a: 'Yes — we focus on Auckland and greater New Zealand, but work with good businesses anywhere.' },
];

export const VALUES_CLOSING = 'Trust is earned through honesty. Growth is earned through excellence.';

// Strings LocalPage used to hardcode — now data, text unchanged. Per-page override: set `eyebrow` / `whyBody` on a LOCAL_PAGES entry.
export const LOCAL_PAGE_DEFAULTS = {
  eyebrow: 'Auckland · New Zealand',
  whyBody: "We're an Auckland-based team that tells you the truth: what will work, what won't, and what it should cost. No lock-in contracts — you own your website, domain and accounts.",
};

export const LOCAL_PAGES = [
  { slug: 'web-design-auckland', title: 'Web Design Auckland', h1: 'Web Design in Auckland that wins you customers', intro: 'Premium, fast, mobile-first websites for Auckland businesses — designed to turn visitors into calls, bookings and sales.', benefits: ['Loads in under 2 seconds', 'Designed to convert visitors into enquiries', 'Mobile-first for how Kiwis actually browse', 'SEO-ready from day one'], keywords: 'web design Auckland, website designer Auckland, Auckland web development' },
  { slug: 'seo-auckland', title: 'SEO Auckland', h1: 'SEO in Auckland that gets your phone ringing', intro: 'Rank on Google when Aucklanders search for your service — local SEO, Google Business Profile and content that brings real enquiries.', benefits: ['Rank for “near me” and suburb searches', 'Google Business Profile optimisation', 'Honest monthly reporting', 'No lock-in contracts'], keywords: 'SEO Auckland, local SEO Auckland, Auckland SEO agency' },
  { slug: 'google-ads-auckland', title: 'Google Ads Auckland', h1: 'Google Ads in Auckland that pay for themselves', intro: 'Show up first on Google today. ROI-focused Search and Maps campaigns with call tracking — so you know exactly what every dollar returns.', benefits: ['Leads from day one', 'Call tracking on every campaign', 'Suburb-level targeting', 'Transparent ad spend — you own the account'], keywords: 'Google Ads Auckland, PPC Auckland, Google Ads agency Auckland' },
  { slug: 'meta-ads-auckland', title: 'Meta Ads Auckland', h1: 'Facebook & Instagram Ads for Auckland businesses', intro: 'Reach new local customers on Facebook and Instagram with creative that converts and lead campaigns that fill your calendar.', benefits: ['Local audience targeting', 'Lead forms that actually get filled', 'Retargeting website visitors', 'Creative done for you'], keywords: 'Meta Ads Auckland, Facebook Ads Auckland, Instagram Ads Auckland' },
  { slug: 'ecommerce-auckland', title: 'Ecommerce Auckland', h1: 'Ecommerce websites in Auckland built to sell', intro: 'Shopify and custom online stores for NZ businesses — fast product pages, smooth checkout and marketing that drives sales.', benefits: ['Shopify or fully custom builds', 'Optimised product pages', 'Secure NZ payment options', 'Email & ads integration'], keywords: 'ecommerce Auckland, Shopify developer Auckland, online store NZ' },
];

// Rich detail content for each service page (/services/<slug>).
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


// Per-project case study content (/portfolio/<slug>)
const ARCHIVED_PROJECT_DETAILS = {
  'modora-elan': {
    headline: 'A premium modest-wear store built to convert browsers into buyers.',
    intro: 'Modora Élan needed an online store that felt as premium as the clothing itself — fast, elegant, and built so that browsing turns into buying rather than bouncing.',
    timeline: '5 weeks',
    services: ['Ecommerce Development', 'UI/UX Design', 'Performance'],
    challenge: 'The original store was slow, the product pages buried the details customers actually care about, and the checkout lost people halfway through. Traffic was fine — sales weren’t.',
    solution: [
      'Rebuilt the store from scratch with a fast, modern stack',
      'Redesigned product pages around clear photos, sizing and trust signals',
      'Simplified the checkout down to the fewest possible steps',
      'Optimised images and load speed for mobile shoppers',
    ],
    results: [
      { value: '2.4×', label: 'more online sales' },
      { value: '<2s', label: 'page load time' },
      { value: '-38%', label: 'cart abandonment' },
    ],
  },
  'salonflow': {
    headline: 'A multi-tenant platform that runs the whole salon, not just the calendar.',
    intro: 'SalonFlow is a salon management platform built to replace the notebook, the WhatsApp group and three different apps — bookings, staff, inventory and revenue in one place.',
    timeline: '8 weeks',
    services: ['Web Application', 'UI/UX Design', 'Multi-tenant Architecture'],
    challenge: 'Salon owners were juggling paper diaries and spreadsheets. Double-bookings were common, no-shows went untracked, and nobody knew which services actually made money.',
    solution: [
      'Built a multi-tenant platform so each salon gets its own secure space',
      'Designed a booking calendar staff can actually use during a busy day',
      'Added automated reminders to cut no-shows',
      'Built revenue and staff-performance reporting in plain English',
    ],
    results: [
      { value: '30+', label: 'salons onboarded' },
      { value: '-45%', label: 'no-shows' },
      { value: '1 place', label: 'instead of 4 tools' },
    ],
  },
  'auckland-plumbing': {
    headline: 'A website, local SEO and ads that got the phone ringing again.',
    intro: 'A well-established plumbing business with great reviews and almost no online presence. The work was there — the customers just couldn’t find them.',
    timeline: '6 weeks',
    services: ['Website Development', 'Local SEO', 'Google Ads'],
    challenge: 'Their site was six years old, slow on mobile, and invisible on Google. Nearly every job came from word of mouth — great for loyalty, terrible for growth.',
    solution: [
      'Built a fast, mobile-first site with the phone number always one tap away',
      'Optimised their Google Business Profile and fixed their listings',
      'Created suburb-level service pages for local searches',
      'Ran Search and Maps ads with call tracking from day one',
    ],
    results: [
      { value: '3.2×', label: 'more calls in 60 days' },
      { value: 'Top 3', label: 'on Google Maps' },
      { value: '24h', label: 'to first lead from ads' },
    ],
  },
  'smile-dental': {
    headline: 'A booking-first redesign that filled the appointment book.',
    intro: 'A modern dental practice whose website looked fine but made booking an appointment harder than it needed to be.',
    timeline: '4 weeks',
    services: ['Website Development', 'Local SEO', 'UI/UX Design'],
    challenge: 'New patients had to hunt for the phone number, the site wasn’t ranking for local searches, and the practice was losing enquiries to competitors with worse dentistry but better websites.',
    solution: [
      'Redesigned around one action: book an appointment',
      'Put booking and phone in reach on every screen',
      'Optimised the Google Business Profile and Maps presence',
      'Rewrote service pages around what patients actually search for',
    ],
    results: [
      { value: '+48', label: 'new bookings / month' },
      { value: 'Top 3', label: 'in the Maps pack' },
      { value: '2×', label: 'website enquiries' },
    ],
  },
  'north-shore-roofing': {
    headline: 'A brand refresh and local SEO that took them to #1.',
    intro: 'A roofing company doing excellent work under a brand that looked like it belonged to a different decade — and ranking nowhere for the searches that mattered.',
    timeline: '4 months',
    services: ['Branding', 'Website Development', 'Local SEO'],
    challenge: 'Their brand didn’t reflect the quality of their work, and they were nowhere on Google for their main money keyword. Competitors with half the reviews were taking the calls.',
    solution: [
      'Refreshed the brand identity for a modern, trustworthy look',
      'Built a website designed to earn quote requests',
      'Ran a focused local SEO campaign around their key service terms',
      'Set up a simple system for collecting reviews after every job',
    ],
    results: [
      { value: '#1', label: 'on Google for their main term' },
      { value: '4×', label: 'quote requests' },
      { value: '5.0', label: 'average review rating' },
    ],
  },
  'coastal-electric': {
    headline: 'A lead-gen system where every dollar is accounted for.',
    intro: 'An electrical contractor who’d been burned by an agency running ads with no reporting and no idea whether any of it worked.',
    timeline: '3 weeks',
    services: ['Google Ads', 'Call Tracking', 'Landing Pages'],
    challenge: 'Thousands spent on ads, zero visibility into results. No call tracking, no conversion data — just a monthly invoice and a vague promise.',
    solution: [
      'Rebuilt the campaigns from scratch, targeting only real service areas',
      'Set up call tracking so every lead is traceable to a campaign',
      'Built focused landing pages instead of sending traffic to the homepage',
      'Gave them a plain-English monthly report — and full account ownership',
    ],
    results: [
      { value: '2.1×', label: 'more enquiries' },
      { value: '-34%', label: 'cost per lead' },
      { value: '100%', label: 'of spend accounted for' },
    ],
  },
};

/** Slugs allowed to render publicly. EMPTY on purpose: add a slug only after the owner approves that project's page, assets and evidence. */
// PORTFOLIO (owner decision, 2026-12-03): the three projects the owner confirmed. NAMES ONLY, in this order, shown on the global/India pages with neutral placeholder tiles.
// Modora Elan is Pride Hire's own brand, not a client, and is labelled that way. Removed by the owner: Honey Bagh, Adynext, Waleed Advertising, Shahi Dawakhana (and earlier
// Beezhive Job Board, ProCart). No description, deliverable, technology, result, metric, testimonial or link exists for any entry; add those only when the owner supplies
// evidence and permission (then the entry becomes a case study via PUBLIC_PROJECT_SLUGS). Waleed Advertising also stays out of every Saudi page (content/sa/_blocklist.json).
export const PORTFOLIO_PROJECTS = [
  { name: 'Modora Elan', label: 'Our own brand' },
  { name: 'Heatlands Construction Ltd.' },
  { name: 'The IT Guys LLC' },
];
export const PORTFOLIO_NAMES = PORTFOLIO_PROJECTS.map((p) => p.name);
export const MIN_STRIP_NAMES = 3; // the home page "Selected clients and projects" strip is hidden when fewer names than this remain
export const PUBLIC_PROJECT_SLUGS = [];
export const ARCHIVED_PROJECTS = { results: ARCHIVED_RESULTS, details: ARCHIVED_PROJECT_DETAILS }; // evidence/history access only; never import into a page
export const RESULTS = ARCHIVED_RESULTS.filter((p) => PUBLIC_PROJECT_SLUGS.includes(p.slug));
export const PROJECT_DETAILS = Object.fromEntries(Object.entries(ARCHIVED_PROJECT_DETAILS).filter(([slug]) => PUBLIC_PROJECT_SLUGS.includes(slug)));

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