// Internal-link plan for the blog (CJS so node scripts can read it). Every published post links to TWO service pages and ONE city page; every India service page links to TWO posts
// ("Related guides"; see content/in/services/rich.js `guides`). A post may override these in its front matter (`services: [..]`, `city: '/..'`).
// scripts/test-internal-links.js fails when a post lacks 2 + 1 links, a service lacks 2 guides, a link target does not exist, or a page is an orphan (no internal link points to it).
const POST_LINKS = {
  'flex-banner-design-for-shops': { services: ['/services/graphic-design', '/services/branding'], city: '/graphic-design-muzaffarnagar' },
  'visiting-card-design-size-content-printing': { services: ['/services/graphic-design', '/services/branding'], city: '/graphic-design-muzaffarnagar' },
  'google-maps': { services: ['/services/marketing/seo', '/services/marketing'], city: '/digital-marketing-muzaffarnagar' },
  'seo-basics': { services: ['/services/marketing/seo', '/services/marketing'], city: '/digital-marketing-muzaffarnagar' },
  'landing-page-vs-website': { services: ['/services/web-development', '/services/marketing/google-ads'], city: '/website-design-muzaffarnagar' },
  'meta-ads-vs-google-ads-local-business': { services: ['/services/marketing/meta-ads', '/services/marketing/google-ads'], city: '/digital-marketing-muzaffarnagar' },
  'shopify-vs-wordpress-online-store-india': { services: ['/services/web-development', '/services/web-development/business-automation'], city: '/website-design-meerut' },
  'show-up-in-chatgpt-and-google-ai-answers': { services: ['/services/marketing/seo', '/services/marketing'], city: '/digital-marketing-muzaffarnagar' },
  'website-cost-small-business-india': { services: ['/services/web-development', '/services/marketing/seo'], city: '/website-design-muzaffarnagar' },
  'whatsapp-business-for-small-businesses': { services: ['/services/web-development/business-automation', '/services/marketing/meta-ads'], city: '/website-design-muzaffarnagar' },
  // drafts (not published yet, links ready for the day they are)
  'website-cost': { services: ['/services/web-development', '/services/marketing/seo'], city: '/website-design-muzaffarnagar' },
  'google-business-profile-setup-guide': { services: ['/services/marketing/seo', '/services/marketing'], city: '/digital-marketing-muzaffarnagar' },
  'get-more-google-reviews': { services: ['/services/marketing/seo', '/services/marketing'], city: '/digital-marketing-muzaffarnagar' },
  'website-vs-instagram-for-business': { services: ['/services/web-development', '/services/marketing/meta-ads'], city: '/website-design-muzaffarnagar' },
  // Saudi English drafts (market: sa): service + city paths are /sa/en pages
  'sfda-calorie-labelling-on-menus': { services: ['/sa/en/restaurant-digital-menu', '/sa/en/sfda-menu-labelling'], city: '/sa/en/restaurant-digital-menu/al-khobar' },
  'salla-vs-zid-vs-shopify': { services: ['/sa/en/ecommerce-websites', '/sa/en/web-development'], city: '/sa/en/website-design/al-khobar' },
  'website-cost-in-saudi-arabia': { services: ['/sa/en/web-development', '/sa/en/pricing'], city: '/sa/en/website-design/dammam' },
  'zatca-e-invoicing-for-websites': { services: ['/sa/en/ecommerce-websites', '/sa/en/web-development'], city: '/sa/en/website-design/dhahran' },
  'whatsapp-chatbot-for-small-business': { services: ['/services/web-development/business-automation', '/services/web-development'], city: '/website-design-meerut' },
};

// India service pages -> their two "Related guides" (post slugs). Must be PUBLISHED posts.
const SERVICE_GUIDES = {
  '/services/web-development': ['website-cost-small-business-india', 'landing-page-vs-website'],
  '/services/web-development/business-automation': ['whatsapp-business-for-small-businesses', 'shopify-vs-wordpress-online-store-india'],
  '/services/graphic-design': ['visiting-card-design-size-content-printing', 'flex-banner-design-for-shops'],
  '/services/branding': ['visiting-card-design-size-content-printing', 'flex-banner-design-for-shops'],
  '/services/marketing': ['meta-ads-vs-google-ads-local-business', 'show-up-in-chatgpt-and-google-ai-answers'],
  '/services/marketing/seo': ['seo-basics', 'google-maps'],
  '/services/marketing/google-ads': ['meta-ads-vs-google-ads-local-business', 'landing-page-vs-website'],
  '/services/marketing/meta-ads': ['meta-ads-vs-google-ads-local-business', 'whatsapp-business-for-small-businesses'],
};

// Saudi service pages -> their two "Related guides". A key is a Saudi JSON article id (ai-visibility, sfda-menu-labelling: English + Arabic) or the slug of a Saudi English post
// (content/blog, market: sa). The Arabic pages show a guides block only when BOTH guides exist in Arabic (today only the two JSON articles do).
const G = (a, b) => [a, b];
const WEB = G('website-cost-in-saudi-arabia', 'ai-visibility');
const SEO = G('ai-visibility', 'website-cost-in-saudi-arabia');
const MENU = G('sfda-menu-labelling', 'sfda-calorie-labelling-on-menus');
const SA_SERVICE_GUIDES = {
  'website-software-development': WEB, 'web-development': WEB, 'industrial-websites': WEB, 'landing-pages': WEB,
  'ecommerce-websites': G('salla-vs-zid-vs-shopify', 'zatca-e-invoicing-for-websites'),
  'business-automation': G('zatca-e-invoicing-for-websites', 'website-cost-in-saudi-arabia'),
  'seo-digital-growth': SEO, 'technical-seo': SEO, 'arabic-seo': SEO, 'local-seo': SEO,
  'performance-marketing-lead-generation': SEO, 'google-ads': SEO, 'meta-ads': SEO, 'b2b-lead-generation': SEO, 'whatsapp-crm-lead-tracking': SEO,
  'creative-branding': WEB, 'graphic-design': WEB, 'logo-and-branding': WEB,
  'restaurant-digital-menu': MENU, 'qr-menus': MENU,
};

module.exports = { POST_LINKS, SERVICE_GUIDES, SA_SERVICE_GUIDES };
