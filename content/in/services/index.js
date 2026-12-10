// India services: the overview page and the four hubs with their sub-pages. ONE place for the structure, used by the routes, the navbar mega menu, the sitemap and llms.txt.
// Only pages that have real content are listed. Planned sub-pages without content are tracked in docs/saudi/MASTER-TRACKER.md ("content needed"), not created here.
const web = require('./web-development');
const automation = require('./business-automation');
const design = require('./graphic-design');
const marketing = require('./marketing');
const seo = require('./seo');
const googleAds = require('./google-ads');
const metaAds = require('./meta-ads');
const branding = require('./branding');

const OVERVIEW = {
  path: '/services',
  kind: 'overview',
  title: 'Services',
  metaTitle: 'Services',
  description: 'Websites, automation, graphic design, SEO, Google Ads, Meta Ads and branding from one team. Pride Hire helps local businesses get found and win more customers.',
  eyebrow: 'Our services',
  h1: 'Everything you need to',
  accent: 'get more customers',
  answer: 'Pride Hire offers four services for businesses in India and Saudi Arabia: web development with business automation, graphic design, marketing (SEO, Google Ads and Meta Ads) and branding. Choose one or combine them. A free audit comes first, so you know what you actually need before you spend anything.',
  steps: [
    { icon: 'listen', step: 'Audit', body: 'We review your site, Google presence and competitors, free.' },
    { icon: 'plan', step: 'Plan', body: 'A clear, honest plan and quote. You decide what makes sense.' },
    { icon: 'build', step: 'Build', body: 'We design, build and launch, fast and built to convert.' },
    { icon: 'grow', step: 'Grow', body: 'SEO, ads and improvements that turn traffic into customers.' },
  ],
  faqs: [
    { q: 'Which service should I start with?', a: 'It depends on your business. The free audit looks at your website and Google presence and tells you honestly where to start.' },
    { q: 'Can I combine services?', a: 'Yes. Websites, design, marketing and branding work best together, and one team handles all of them.' },
    { q: 'Do you lock me into a contract?', a: 'No. There are no lock-in contracts. You own your website, domain and accounts.' },
    { q: 'How much do your services cost?', a: 'It depends on what you need. You get a clear quote after your free audit, with no hidden fees.' },
    { q: 'Do you work with businesses outside India?', a: 'Yes. We work with businesses in India and Saudi Arabia, and Saudi Arabia has its own pages in English and Arabic.' },
  ],
  subs: ['/services/web-development', '/services/graphic-design', '/services/marketing', '/services/branding'],
};

const RICH = require('./rich');
for (const p of [automation, design, marketing, seo, googleAds, metaAds, branding]) p.rich = RICH[p.path];

const LIST = [OVERVIEW, web, automation, design, marketing, seo, googleAds, metaAds, branding];
const BY_PATH = Object.fromEntries(LIST.map((p) => [p.path, p]));
const HUBS = [web, design, marketing, branding];
const subsOf = (hub) => (hub.subs || []).map((p) => BY_PATH[p]).filter(Boolean);
// Old (flat) URL -> new URL. Used by next.config.js for the 301s and by the tests.
const MOVED = {
  '/services/website-development': '/services/web-development',
  '/services/business-automation': '/services/web-development/business-automation',
  '/services/seo': '/services/marketing/seo',
  '/services/google-ads': '/services/marketing/google-ads',
  '/services/meta-ads': '/services/marketing/meta-ads',
};

const MENU = require('./menu');

module.exports = { LIST, BY_PATH, HUBS, OVERVIEW, subsOf, MOVED, MENU };
