// Which source files make up each URL. Shared by scripts/lastmod.js (writes dates) and scripts/check-lastmod.js (build-time report).
const S = require('../content/in/services');
const DATA = 'lib/site.js';
const G = 'app/(global)';

const SOURCES = {
  '/': [`${G}/page.js`, 'components/Hero.js', 'components/Services.js', 'components/WhyUs.js', 'components/HomeApproach.js', 'components/ClientStrip.js', 'components/PortfolioShowcase.js', 'components/ProcessSteps.js', 'components/HomeFaq.js', 'components/BlogPreview.js', 'components/AuditCTA.js', DATA],
  '/about': [`${G}/about/page.js`, 'components/CompanyMedia.js'],
  '/services': [`${G}/services/page.js`, 'components/ServicePage.js', 'content/in/services/index.js'],
  '/portfolio': [`${G}/portfolio/page.js`, 'components/PortfolioShowcase.js', DATA],
  '/blog': [`${G}/blog/page.js`, 'components/BlogGrid.js'],
  '/contact': [`${G}/contact/page.js`, 'components/ContactClient.js'],
  '/free-audit': [`${G}/free-audit/page.js`, 'components/FreeAuditClient.js'],
  '/privacy': [`${G}/privacy/page.js`],
  '/terms': [`${G}/terms/page.js`],
};
// India service pages (hubs and sub-pages): the route file for their kind, the shared template and their own content file
for (const p of S.LIST.filter((x) => x.kind !== 'overview')) {
  SOURCES[p.path] = [p.kind === 'hub' ? `${G}/services/[hub]/page.js` : `${G}/services/[hub]/[sub]/page.js`, 'components/ServicePage.js', `content/in/services/${p.path.split('/').pop()}.js`];
}

module.exports = { SOURCES };
