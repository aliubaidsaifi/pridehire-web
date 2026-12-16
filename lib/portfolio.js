// PORTFOLIO DATA (India pages). One entry per project, shown on /portfolio, the home "Selected work" (best 6) and the home client strip (all names).
//
// HOW TO EDIT: change a field here; nothing else needs touching.
//   name      exact spelling shown on the site
//   slug      screenshot file: public/work/<slug>.webp (1440x900 above the fold, under 150 KB). No file = typographic tile.
//   category  'Website' | 'E-commerce' | 'Branding' | 'Ads'  ('' = unknown: the card shows no chip and is only listed under "All")
//   services  what Pride Hire did, e.g. ['Website design', 'SEO']  ([] = unknown: nothing is shown)
//   year      e.g. 2025 ('' = hidden)
//   liveUrl   working public link ('' = no "Visit site" button). Any URL that returns 200 and is not a login page may be used (test-final-checks fetches every shown link).
//   image     '/work/<slug>.webp' once the screenshot is saved in public/work/ (scripts/test-portfolio.js checks the file exists), else ''
//   oneLiner  one honest sentence, no metrics ('' = hidden)
//   previewUrl  address that is NOT shown as a link (use it while a site is behind a login, e.g. Heatlands on Vercel: keep liveUrl '' and no image until the page is public).
// Do not add results, numbers or claims we cannot prove. Waleed Advertising is shown on the India and Saudi sites (owner, 2026-12): category only, no description until the owner supplies one.
// CommonJS, no Node modules, so the pages, the client components and the Node tests can all load it.

const PROJECTS = [
  { name: 'Modora Élan', slug: 'modora-elan', category: 'E-commerce', services: ['Meta Ads'], year: '', liveUrl: 'https://modoraelan.myshopify.com/', previewUrl: '', image: '/work/modora-elan.webp', oneLiner: '' },
  { name: 'Heatlands Construction Ltd.', slug: 'heatlands-construction', category: '', services: [], year: '', liveUrl: '', previewUrl: 'https://heatlands-kpc2b9qcv-aliubaidsaifis-projects.vercel.app/', image: '', oneLiner: '' },
  { name: 'The IT Guys LLC', slug: 'the-it-guys', category: 'Website', services: [], year: '', liveUrl: 'https://www.theitguys.xyz/', previewUrl: '', image: '/work/the-it-guys.webp', oneLiner: '' },
  { name: 'Honey Bagh', slug: 'honey-bagh', category: 'E-commerce', services: ['Website', 'Online shop'], year: '', previewUrl: '', liveUrl: 'https://honeybagh.com', image: '/work/honey-bagh.webp', oneLiner: '' },
  { name: 'Shahi Dawakhana', slug: 'shahi-dawakhana', category: 'Website', services: [], year: '', liveUrl: 'https://shahidawakhanah.vercel.app/', previewUrl: '', image: '/work/shahi-dawakhana.webp', oneLiner: '' },
  { name: 'QVerseway', slug: 'qverseway', category: 'Website', services: [], year: '', liveUrl: 'https://qverseway.com/', previewUrl: '', image: '/work/qverseway.webp', oneLiner: '' },
  { name: 'Adynext', slug: 'adynext', category: 'Website', services: [], year: '', liveUrl: 'https://adynext.com', previewUrl: '', image: '/work/adynext.webp', oneLiner: '' },
  { name: 'Waleed Advertising', slug: 'waleed-advertising', category: 'Website', services: [], year: '', liveUrl: 'https://waleedadv.com', previewUrl: '', image: '/work/waleed-advertising.webp', oneLiner: 'Company website for an advertising and printing firm.' },
  // Ads work only: we ran their Meta campaigns, we did NOT build their website. No "Visit site" link and no website screenshot. previewUrl is just their address for reference.
  // To show an ad creative, save it as public/work/delhi-dhamaka-sale-ad.webp (under 150 KB) and set image: '/work/delhi-dhamaka-sale-ad.webp' (a *-ad.webp image is shown as a plain picture, no browser frame).
  { name: 'Delhi Dhamaka Sale', slug: 'delhi-dhamaka-sale', category: 'Ads', services: ['Meta Ads', 'Click-to-WhatsApp campaigns'], year: '', liveUrl: '', previewUrl: 'https://delhidhamakasale.com', image: '', oneLiner: 'Ran Meta click-to-WhatsApp ad campaigns for a gift and crockery store.' },
];

const CATEGORIES = ['Website', 'E-commerce', 'Branding', 'Ads'];

// The Saudi site reuses the India projects (owner, 2026-12) EXCEPT the ads-only Delhi Dhamaka Sale.
const SA_EXCLUDE = ['delhi-dhamaka-sale'];
/** The projects shown for a market: everything on the India / global site; the Saudi set drops SA_EXCLUDE. */
const forMarket = (market = 'global') => (market === 'sa' ? PROJECTS.filter((p) => !SA_EXCLUDE.includes(p.slug)) : PROJECTS);

/** Best six for the home page: projects with a real screenshot first, then the rest in the list order. */
const featured = (n = 6, market = 'global') => { const l = forMarket(market); return [...l.filter((p) => p.image), ...l.filter((p) => !p.image)].slice(0, n); };

module.exports = { PROJECTS, CATEGORIES, featured, forMarket };
