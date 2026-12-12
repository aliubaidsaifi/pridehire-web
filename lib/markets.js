/**
 * MARKET CONFIG — the single source of truth for everything that varies by market or locale.
 *
 * TO ADD A MARKET (e.g. India): append ONE entry to MARKETS below, then
 *   1. add a root layout:  app/in/layout.js  (copy app/sa/en/layout.js, change the ids)  — or app/in/(en)/ + app/in/hi/ for several languages
 *   2. add the pages under that folder
 *   3. list equivalent pages in lib/locale-pages.js so hreflang and the sitemap link them reciprocally.
 * Nothing else changes: metadata, hreflang, sitemap, schema contact points and html lang/dir all read from here.
 *
 * `live: false` means "configured but no routes exist yet" — it is excluded from hreflang and the sitemap.
 */

import BRAND from './brand.js';
import LAUNCH from './launch.js';

// Canonical host. Verified: apex pridehire.com already 301s to www at the hosting level.
export const CANONICAL_HOST = 'https://www.pridehire.com';

export const ORG = {
  name: BRAND.name,
  email: BRAND.email,
  logoPath: '/logo.png',
  ogImagePath: '/og-image.png', // 1200x630, created 2026-12-01 (brand colours, logo, plain tagline; no claims)
  // sameAs must contain ONLY profiles we control: built from BRAND.social, filled URLs only.
  sameAs: Object.values(BRAND.social).filter(Boolean),

  // Government registration (shown in the footer and emitted as Organization.identifier).
  udyam: 'UDYAM-UP-58-0109076',

  // One global address — the real Indian registered address, as on the Google Business Profile. Never per-market, never Saudi.
  // SCHEMA ONLY: emitted as Organization.address (PostalAddress). It is deliberately NOT printed anywhere in visible text.
  address: {
    streetAddress: '3413, Kareem Nagar',
    addressLocality: 'Muzaffarnagar',
    addressRegion: 'Uttar Pradesh',
    postalCode: '251002',
    addressCountry: 'IN',
  },
  // Footer location block (visible). No street, locality or pincode; no "Head Office" (we have no offices).
  officeLabel: null,
  addressDisplay: BRAND.regionList.join('\n'),
};

/**
 * Phone numbers — each number is stored ONCE here; every tel:/wa.me link, display string and schema field derives from this.
 *   e164      schema `telephone` and tel: links
 *   whatsapp  wa.me path (digits only)
 *   display   human format (only used where a page chooses to display it)
 * A phone line is NOT a premises: no number here implies an office or justifies LocalBusiness schema.
 */
export const PHONES = BRAND.phones; // stored once in lib/brand.js

// NOTE: hasFullAddress() and formatAddress() are currently unused — they exist for a possible future full-address footer.
/** True once every address field is real (not null). */
export const hasFullAddress = () => ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode'].every((k) => !!ORG.address[k]);

/** The single printed form of the address: "street, locality, region postalcode, India". Footer renders exactly this string. */
export const formatAddress = () => {
  const a = ORG.address;
  return `${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}, India`;
};

/**
 * Local areas shown in the home-page "Areas we serve" chips (plain text, no links). Display only: NOT used for schema (areaServed above stays country-level).
 * Owner-supplied 2026-12-06. The Saudi list is for the Saudi pages when they adopt the section.
 */
export const SERVICE_AREAS = {
  global: ['Muzaffarnagar', 'Meerut', 'Shamli', 'Saharanpur'],
  sa: ['Khobar', 'Dammam', 'Dhahran'],
};
export const areasFor = (marketId = 'global') => SERVICE_AREAS[marketId] || SERVICE_AREAS.global;

/**
 * PRICING: the "Starting from" prices of the pricing section, per market (INR for India, SAR for Saudi Arabia). Owner-supplied 2026-12.
 * HOW TO EDIT: change `from` (whole currency units) or the bullets / note of a plan. `service` is the contact-form service the "Get exact quote" button preselects.
 * The section renders ONLY when every plan of the market has a real price (pricingReady below): while any `from` is null nothing is shown.
 * Saudi prices stay hidden in practice until the Saudi pages go live (live flag above); the Arabic pages do not show the English pricing section.
 */
export const PRICING = {
  global:
  {
    currency: 'INR', locale: 'en-IN',
    plans: [
      { id: 'business-website', name: 'Business website', from: 14999, service: 'Website Development', bullets: ['Up to 6 pages', 'Mobile-first design', 'WhatsApp button and enquiry form', 'Basic SEO setup (titles, sitemap, Google listing link)', '1 month of support'], note: 'Domain and hosting billed separately.' },
      { id: 'ecommerce-website', name: 'E-commerce store', from: 34999, service: 'Website Development', bullets: ['Shopify or WooCommerce setup', 'Up to 25 products added', 'UPI/Razorpay payments', 'Shipping and tax setup', 'Mobile-first design with WhatsApp button and enquiry form', 'Basic SEO setup', 'Training for your team'] },
      { id: 'monthly-marketing', name: 'Monthly marketing', from: 9999, per: 'month', service: 'Meta Ads', bullets: ['12 social media posts', 'Meta ads campaign management', 'Monthly report', 'WhatsApp support'], note: 'Ad budget is paid separately to Meta/Google.' },
    ],
  },
  sa:
  {
    currency: 'SAR', locale: 'en-SA',
    plans: [
      { id: 'business-website', name: 'Business website', from: 3500, service: 'Website & Software Development', bullets: ['Up to 6 pages', 'Mobile-first design', 'WhatsApp button and enquiry form', 'Basic SEO setup (titles, sitemap, Google listing link)', '1 month of support'], note: 'Domain and hosting billed separately.' },
      { id: 'ecommerce-website', name: 'E-commerce store', from: 7500, service: 'Website & Software Development', bullets: ['Shopify, WooCommerce, Salla or Zid setup', 'Up to 25 products added', 'mada/Apple Pay payments', 'Shipping and tax setup', 'Mobile-first design with WhatsApp button and enquiry form', 'Basic SEO setup', 'Training for your team'] },
      { id: 'monthly-marketing', name: 'Monthly marketing', from: 2500, per: 'month', service: 'Performance Marketing & Lead Generation', bullets: ['12 social media posts', 'Meta ads campaign management', 'Monthly report', 'WhatsApp support'], note: 'Ad budget is paid separately to Meta/Google.' },
    ],
  },
};
export const pricingFor = (marketId = 'global') => PRICING[marketId] || PRICING.global;
/** True only when every plan has a real price: the pricing section is hidden otherwise. */
export const pricingReady = (marketId = 'global') => pricingFor(marketId).plans.every((p) => Number.isFinite(p.from) && p.from > 0);
export const formatPrice = (marketId, amount) => { const m = pricingFor(marketId); return new Intl.NumberFormat(m.locale, { style: 'currency', currency: m.currency, maximumFractionDigits: 0 }).format(amount); };

/** Display names for market countries (used by schema and /llms.txt so they cannot drift). */
export const COUNTRY_NAMES = { SA: 'Saudi Arabia', IN: 'India' };

export const MARKETS = {
  /** Global English — root of the site and the x-default. */
  global: {
    id: 'global',
    country: null,
    phone: PHONES.IN.e164, // the global site's contact line is the Indian number
    whatsapp: PHONES.IN.whatsapp,
    phoneDisplay: PHONES.IN.display,
    currency: null, // TODO(owner): pricing currency for the global audience
    timezone: 'Asia/Kolkata',
    businessHours: { label: 'Mon – Sat', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], opens: null, closes: null }, // TODO(owner): times
    hoursLabel: BRAND.hours, // top utility bar (display only; owner-supplied 2026-12-06)
    areaServed: [], // no country claim for the global audience
    live: true,
    locales: {
      // og:locale is language_TERRITORY with an UNDERSCORE (en_SA); hreflang/lang use a HYPHEN (en-SA). Do not mix them up.
      // The global site targets no single country, so it declares bare 'en' instead of the misleading en_US
      // (the Open Graph default). If a platform dislikes a bare language, use a territory we actually target, e.g. 'en_IN'.
      en: { path: '', hreflang: 'en', lang: 'en', dir: 'ltr', ogLocale: 'en', live: true },
    },
  },

  /** Saudi Arabia — configured, NOT live. Routes arrive in Phase 3 with real content. */
  sa: {
    id: 'sa',
    country: 'SA',
    // Saudi CONTACT LINE for Saudi customers — not an office. No address is attached and it must never be paired with LocalBusiness.
    phone: PHONES.SA.e164,
    whatsapp: PHONES.SA.whatsapp,
    phoneDisplay: PHONES.SA.display,
    contactPoint: { contactType: 'sales' },
    currency: 'SAR',
    timezone: 'Asia/Riyadh',
    businessHours: { label: null, days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'], opens: null, closes: null }, // TODO(owner): confirm days/times
    hoursLabel: 'Sun–Thu 9–6 KSA', // top utility bar (display only; owner-supplied 2026-12-06). Arabic wording lives in components/UtilityBar.js (needs the native review)
    areaServed: ['SA'],
    serving: true, // we serve Saudi clients now (drives Organization/Service areaServed); `live` is about routes, not service
    // 'ar' is deliberately absent: there is no Arabic page, font-in-use or RTL page yet, so we cannot honour Arabic enquiries.
    // Add 'ar' back in the SAME commit that ships the first reviewed Arabic page (tracked in SEO-TODO.md).
    availableLanguage: ['en'],
    live: { en: LAUNCH.sa.en === true, ar: LAUNCH.sa.ar === true }, // launch switches (lib/launch.js): sa.live.en / sa.live.ar are the PUBLIC switches; sa.ar 'preview' (served, noindex) is not live (see saLangServed)
    locales: {
      en: { path: '/sa/en', hreflang: 'en-SA', lang: 'en-SA', dir: 'ltr', ogLocale: 'en_SA', live: LAUNCH.sa.en === true }, // lib/launch.js
      ar: { path: '/sa/ar', hreflang: 'ar-SA', lang: 'ar-SA', dir: 'rtl', ogLocale: 'ar_SA', live: LAUNCH.sa.ar === true },
    },
  },

  /** India — configured, NOT live (no /in routes yet). Holds the Indian contact line for schema. */
  in: {
    id: 'in',
    country: 'IN',
    phone: PHONES.IN.e164,
    whatsapp: PHONES.IN.whatsapp,
    phoneDisplay: PHONES.IN.display,
    contactPoint: { contactType: 'sales' },
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    businessHours: null, // TODO(owner)
    areaServed: ['IN'],
    // Cities listed on the Google Business Profile (service-area business, no public premises). Emitted in Organization.areaServed.
    serviceAreas: [
      { name: 'Muzaffarnagar', region: 'Uttar Pradesh' },
      { name: 'Shamli', region: 'Uttar Pradesh' },
      { name: 'Meerut', region: 'Uttar Pradesh' },
      { name: 'Saharanpur', region: 'Uttar Pradesh' },
    ],
    serving: true, // the Indian entity and its live clients are here today
    availableLanguage: ['en'],
    live: false,
    locales: {
      en: { path: '/in', hreflang: 'en-IN', lang: 'en-IN', dir: 'ltr', ogLocale: 'en_IN', live: false },
    },
  },
  // Note: UK English is `en-GB` (en-UK is invalid).
};

export const getMarket = (id = 'global') => MARKETS[id] || MARKETS.global;
export const getLocale = (marketId = 'global', localeKey = 'en') => getMarket(marketId).locales[localeKey] || getMarket(marketId).locales.en;

/** Phone/WhatsApp for a market, falling back to the global (real) number when the market has none yet. */
export function contactFor(marketId = 'global') {
  const m = getMarket(marketId);
  return {
    phone: m.phone || MARKETS.global.phone,
    whatsapp: m.whatsapp || MARKETS.global.whatsapp,
    display: m.phoneDisplay || MARKETS.global.phoneDisplay,
  };
}
export const waLink = (marketId = 'global', text) =>
  `https://wa.me/${contactFor(marketId).whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const telLink = (marketId = 'global') => `tel:${contactFor(marketId).phone}`;

/** Absolute URL on the canonical host. No trailing slash anywhere (the root is the bare host, matching what Next renders). */
export function absoluteUrl(path = '/') {
  if (!path || path === '/') return CANONICAL_HOST;
  return `${CANONICAL_HOST}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Is this market locale open to the public? A market with per-language switches (Saudi: lib/launch.js) uses them; others use the market flag. */
export function marketLocaleOn(m, locale) { return m.live && typeof m.live === 'object' ? m.live[locale] === true : !!m.live; }
export const isLocaleLaunched = (marketId, locale) => marketLocaleOn(getMarket(marketId), locale);

/** Saudi: is this language SERVED in production? English when live; Arabic when live OR in 'preview' (reviewable, noindex). */
export const saLangServed = (lang) => (lang === 'ar' ? LAUNCH.sa.ar === true || LAUNCH.sa.ar === 'preview' : LAUNCH.sa.en === true);
/** Saudi Arabic is in the non-public review state (lib/launch.js sa.ar = 'preview'): draft Arabic renders, always noindex. */
export const saArPreview = () => LAUNCH.sa.ar === 'preview';

/** Live (market, locale) pairs — used by hreflang, sitemap and schema. */
export function liveLocales() {
  const out = [];
  for (const m of Object.values(MARKETS)) {
    for (const [key, l] of Object.entries(m.locales)) if (marketLocaleOn(m, key) && l.live) out.push({ market: m.id, locale: key, ...l });
  }
  return out;
}
