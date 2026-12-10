// CONTENT of the /pricing page (India). The plan names, prices and inclusions live in lib/markets.js (PRICING); this file holds the rest.
//
// COMPARE: one row per feature, one cell per plan in PRICING order [Business website, E-commerce store, Monthly marketing].
//   true = included (tick) · null = not part of the starting price (dash) · string = shown as text.
//   Cells come ONLY from the owner's inclusion lists (2026-12). A dash means "not listed in that plan's starting price", not "impossible": the table note says so.
// Owner confirmed (2026-12): the e-commerce store includes mobile-first design, the WhatsApp button and enquiry form, and basic SEO setup.
const COMPARE = [
  { feature: 'Pages', cells: ['Up to 6', null, null] },
  { feature: 'Mobile-first design', cells: [true, true, null] },
  { feature: 'WhatsApp button and enquiry form', cells: [true, true, null] },
  { feature: 'SEO setup', cells: ['Basic: titles, sitemap, Google listing link', true, null] },
  { feature: 'Shopify or WooCommerce setup', cells: [null, true, null] },
  { feature: 'Products added', cells: [null, 'Up to 25', null] },
  { feature: 'Payments', cells: [null, 'UPI/Razorpay', null] },
  { feature: 'Shipping and tax setup', cells: [null, true, null] },
  { feature: 'Social media posts', cells: [null, null, '12 per month'] },
  { feature: 'Ads management', cells: [null, null, 'Meta ads campaigns'] },
  { feature: 'Monthly report', cells: [null, null, true] },
  { feature: 'Support', cells: ['1 month', 'Training for your team', 'WhatsApp support'] },
];

// No prices here on purpose: "Priced on request".
const ADDONS = ['Domain & hosting setup', 'Extra pages', 'Logo design', 'Visiting card design', 'Google Business Profile setup', 'Monthly website care'];

const FACTORS = [
  { title: 'Number of pages', body: 'More pages mean more design, writing and testing.' },
  { title: 'Content writing', body: 'Whether you bring the text and photos or we write and source them.' },
  { title: 'Features', body: 'Booking, filters, member areas and other extras beyond the basics.' },
  { title: 'Integrations', body: 'Payment, CRM, WhatsApp and other tools connected to your site.' },
  { title: 'Languages', body: 'Each extra language is more content to write, check and maintain.' },
  { title: 'Timeline', body: 'A tighter deadline can change how the work is planned.' },
];

// 4 questions; the same list renders the accordion and the FAQPage schema. No tax wording anywhere on the site (owner, 2026-12).
const FAQS = [
  { q: 'Do I pay upfront?', a: 'We take 50% to start and 50% before launch. The exact payment terms are written in your quote before any work begins.' },
  { q: 'What’s not included?', a: 'Domain and hosting are billed separately, and ad budget is paid directly to Meta or Google. Anything not listed on a plan, such as extra pages, is quoted on request.' },
  { q: 'Can I start small and upgrade?', a: 'Yes. You can start with a business website and add pages, an online shop or monthly marketing later. Each addition is quoted separately.' },
  { q: 'Is the ad budget included?', a: 'No. The ad budget is paid separately to Meta or Google. Monthly marketing covers managing your campaigns.' },
];

module.exports = { COMPARE, ADDONS, FACTORS, FAQS };
