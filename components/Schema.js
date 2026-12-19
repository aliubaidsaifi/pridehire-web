import { SITE, SERVICES } from '@/lib/site';
import { CANONICAL_HOST, ORG, MARKETS, COUNTRY_NAMES, absoluteUrl } from '@/lib/markets';
import { getLastModified } from '@/lib/content-dates';

const BASE = CANONICAL_HOST;
const ld = (schema) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
const dropNulls = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined && v !== ''));

/** The founder: Person node for Organization.founder. Real person (lib/team.js); LinkedIn/photo added only when supplied there. */
export const FOUNDER = { name: 'Muhammad Suhail', jobTitle: 'Founder & Sr Graphic Designer', slug: 'muhammad-suhail' };
export function founderPerson() {
  return dropNulls({ '@type': 'Person', '@id': `${BASE}/#founder`, name: FOUNDER.name, jobTitle: FOUNDER.jobTitle, url: absoluteUrl('/about'), worksFor: { '@id': `${BASE}/#organization` } });
}
/** The blog author (writes and publishes the posts): Developer. One Person node reused by every Article / BlogPosting author. */
export const AUTHOR = { name: 'Ubaid Saifi', jobTitle: 'Developer', slug: 'ubaid-saifi' };
export function authorPerson() {
  return dropNulls({ '@type': 'Person', '@id': `${BASE}/#author`, name: AUTHOR.name, jobTitle: AUTHOR.jobTitle, url: absoluteUrl('/about'), worksFor: { '@id': `${BASE}/#organization` } });
}

/** Countries we actively serve (market.serving === true). Drives Organization.areaServed and Service.areaServed. */
export function servedCountries() {
  return Object.values(MARKETS).filter((m) => m.serving && m.country).map((m) => ({ '@type': 'Country', name: COUNTRY_NAMES[m.country] || m.country }));
}

/** City service areas (from markets' serviceAreas). schema.org City has no addressRegion property, so region/country sit in a nested PostalAddress. */
function serviceCities() {
  return Object.values(MARKETS).filter((m) => m.serving && m.serviceAreas).flatMap((m) =>
    m.serviceAreas.map((c) => ({ '@type': 'City', name: c.name, address: { '@type': 'PostalAddress', addressRegion: c.region, addressCountry: m.country } })));
}

/** One contactPoint per market that declares `contactPoint` and has a phone (India, Saudi). Phone lines only — no addresses attached. */
function contactPoints() {
  return Object.values(MARKETS)
    .filter((m) => m.contactPoint && m.phone)
    .map((m) => dropNulls({
      '@type': 'ContactPoint',
      contactType: m.contactPoint.contactType,
      telephone: m.phone,
      email: ORG.email,
      areaServed: m.areaServed?.length ? m.areaServed : undefined,
      availableLanguage: m.availableLanguage,
    }));
}

// Organization — NOT LocalBusiness: we have no premises in the markets we serve. Address is the real (Indian) entity only.
export function OrganizationSchema({ logoPath = ORG.logoPath } = {}) {
  const served = [...servedCountries(), ...serviceCities()];
  return ld({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE}/#organization`,
    name: ORG.name,
    url: absoluteUrl('/'),
    logo: `${BASE}${logoPath}`,
    description: SITE.description,
    email: ORG.email,
    identifier: { '@type': 'PropertyValue', name: 'Udyam Registration Number', value: ORG.udyam },
    address: { '@type': 'PostalAddress', ...dropNulls(ORG.address) },
    founder: founderPerson(),
    areaServed: served.length ? served : undefined,
    contactPoint: contactPoints(),
    sameAs: ORG.sameAs,
  });
}

// No SearchAction: the site has no search endpoint, and Google retired the sitelinks search box. Do not add one without a real search page.
export function WebsiteSchema({ inLanguage = 'en' } = {}) {
  return ld({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE}/#website`,
    name: ORG.name,
    url: absoluteUrl('/'),
    inLanguage,
    publisher: { '@id': `${BASE}/#organization` },
  });
}

export function ServiceSchema({ name, description, slug, path }) {
  const served = servedCountries();
  return ld({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: { '@id': `${BASE}/#organization` },
    areaServed: served.length ? served : undefined,
    url: absoluteUrl(path || `/services/${slug}`),
  });
}

/** Service node for a Saudi service page: only what the page itself says (name, description, who provides it, where, the page URL). No ratings, prices or results. */
export function SaServiceSchema({ path, name, description, locale = 'en-SA' }) {
  const served = servedCountries();
  return ld(dropNulls({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name,
    description,
    provider: { '@id': `${BASE}/#organization` },
    areaServed: served.length ? served : undefined,
    url: absoluteUrl(path),
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: absoluteUrl(path), availableLanguage: String(locale).startsWith('ar') ? 'ar' : 'en' },
  }));
}

/** Service node of a city landing page: areaServed is the CITY (and its country), the parent service page is linked via isRelatedTo. No ratings, prices or results. */
export function CityAreaSchema({ name, description, path, city, market = 'global', parentPath, locale = 'en' }) {
  const m = MARKETS[market === 'sa' ? 'sa' : 'in'];
  const region = market === 'sa' ? 'Eastern Province' : 'Uttar Pradesh';
  return ld(dropNulls({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name,
    description,
    provider: { '@id': `${BASE}/#organization` },
    areaServed: { '@type': 'City', name: city, address: { '@type': 'PostalAddress', addressRegion: region, addressCountry: m.country } },
    url: absoluteUrl(path),
    isRelatedTo: parentPath ? { '@type': 'Service', url: absoluteUrl(parentPath) } : undefined,
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: absoluteUrl(path), availableLanguage: String(locale).startsWith('ar') ? 'ar' : 'en' },
  }));
}

/** WebPage node carrying a real dateModified (from lib/content-dates.js, never the build time). */
export function WebPageSchema({ path, name, description, type = 'WebPage', locale = 'en', lastReviewed, crumbs, crumbName }) {
  const modified = getLastModified(path);
  // BreadcrumbList on every page: a top-level page gets Home > this page automatically; pages that build their own trail pass `crumbs={false}` (or their own list).
  const isRoot = path === '/' || path === '/sa/en' || path === '/sa/ar';
  const ar = String(locale).startsWith('ar');
  const home = path.startsWith('/sa/') ? { name: ar ? 'الرئيسية' : 'Home', path: ar ? '/sa/ar' : '/sa/en' } : { name: 'Home', path: '/' };
  const trail = crumbs === false || isRoot ? null : (crumbs || [home, { name: crumbName || name, path }]);
  return (<>
    {trail && <BreadcrumbSchema items={trail} />}
    {ld(dropNulls({
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: locale,
    isPartOf: { '@id': `${BASE}/#website` },
    about: { '@id': `${BASE}/#organization` },
    dateModified: modified || undefined,
    lastReviewed: lastReviewed || undefined, // only passed for pages that show a visible "reviewed" line
    }))}
  </>);
}

export function FaqSchema({ faqs = [] }) {
  if (!faqs.length) return null;
  return ld({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  });
}

export function BreadcrumbSchema({ items = [] }) {
  if (!items.length) return null;
  return ld({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  });
}

/** One team member (About page). jobTitle + worksFor Pride Hire; image and LinkedIn only when supplied. */
export function PersonSchema({ member }) {
  return ld(dropNulls({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    image: member.photo ? `${BASE}${member.photo}` : undefined,
    sameAs: member.linkedin ? [member.linkedin] : undefined,
    worksFor: { '@type': 'Organization', '@id': `${BASE}/#organization`, name: ORG.name },
  }));
}

/** /pricing: one Service whose offers are the plans, each an Offer with a priceSpecification (minPrice, priceCurrency). */
export function PricingSchema({ plans, currency, path = '/pricing', areaServed = 'IN', name = 'Websites, e-commerce stores and monthly marketing' }) {
  return ld({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE}${path}#service`,
    name,
    provider: { '@type': 'Organization', '@id': `${BASE}/#organization`, name: ORG.name },
    areaServed,
    url: absoluteUrl(path),
    offers: plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      url: absoluteUrl(path),
      priceCurrency: currency,
      priceSpecification: { '@type': 'PriceSpecification', minPrice: p.from, priceCurrency: currency, description: p.per ? `Starting price per ${p.per}` : 'Starting price, one-time' },
    })),
  });
}
