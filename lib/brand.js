/**
 * BRAND: every repeated fact and phrase of the India / global site, written ONCE (owner, 2026-12). Pages, components, content files, metadata, schema and llms files read from here,
 * so wording cannot drift between pages. scripts/test-brand.js fails if an old variant ("Get Free Website Audit", "Start a project", "24h", "Modora Elan" ...) comes back.
 *
 * CommonJS on purpose: the content files (content/in/services/*.js) are CommonJS and lib/markets.js (ES module) imports this file too.
 * Saudi pages keep their own approved copy (content/sa, lib/sa-home-copy.js) and do not read the phrases below.
 */
const BRAND = {
  name: 'Pride Hire',
  founded: 2025,
  /** Copyright year: always the current year (computed, never typed). */
  copyrightYear: () => new Date().getFullYear(),

  email: 'contact@pridehire.com',
  phones: {
    IN: { e164: '+919456615609', whatsapp: '919456615609', display: '+91 94566 15609' },
    SA: { e164: '+966551881213', whatsapp: '966551881213', display: '+966 55 188 1213' },
  },
  /** WhatsApp number (digits) and the plain chat link of the India line. Market-aware links with a text come from waLink() in lib/markets.js. */
  whatsapp: { number: '919456615609', url: 'https://wa.me/919456615609' },

  /** Social profiles. An icon (footer, top bar) and the Organization schema sameAs entry appear ONLY for a filled URL: leave '' until the real profile exists (never '#'). */
  social: {
    linkedin: 'https://www.linkedin.com/company/pride-hire/',
    facebook: 'https://www.facebook.com/people/Pride-Hire/61592868505254/', // the owner's share link https://www.facebook.com/share/1Eq2ipdUN5/ resolved to this page (tracking query removed)
    instagram: 'https://www.instagram.com/pridehire',
  },

  hours: 'Mon–Sat 10–7 IST',
  /** Where we work. The cities stay in schema areaServed only (lib/markets.js), never in visible text. */
  regionList: ['India', 'Remote, worldwide'],
  regions: 'India · Remote, worldwide',
  /** Home hero eyebrow: matches the footer regions. */
  heroEyebrow: 'Digital agency · India & worldwide',

  replyTime: 'within one business day',
  auditHours: 24,
  auditTime: 'Free audit in 24 hours',
  auditWithin: 'within 24 hours',

  /** The three confirmed projects, exact spelling. */
  projects: ['Modora Élan', 'Heatlands Construction Ltd.', 'The IT Guys LLC'],

  /** Button and link labels. One label per job, used everywhere on the India pages. */
  cta: {
    nav: 'Get Free Audit',
    primary: 'Start your project',
    secondary: 'See our work',
    submit: 'Get my free quote',
    whatsapp: 'WhatsApp us',
  },

  /** The three short facts under the home hero. */
  facts: ['Free audit in 24 hours', 'No lock-in contracts', 'WhatsApp support'],
};

module.exports = BRAND;
