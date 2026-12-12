/** @type {import('next').NextConfig} */

// Permanent redirects. Every source resolves in exactly one hop.
const OLD_NZ_URLS = ['web-design-auckland', 'seo-auckland', 'google-ads-auckland', 'meta-ads-auckland', 'ecommerce-auckland'];

// Saudi English moved from /sa to /sa/en (approved migration). These are real 301s (statusCode, not `permanent`, which would send 308),
// one hop to the FINAL url (slash variants included), query strings are kept by Next. Keep for at least 12 months.
// Explicit list on purpose, no catch-all: an unknown /sa/<anything> must stay a proper 404. /sa/ar/* is never redirected.
const SA_MOVED = ['web-development', 'graphic-design', 'business-automation', 'about', 'blog', 'sfda-menu-labelling', 'ai-visibility', 'contact', 'free-audit'];
// Renamed Saudi pages: full old path -> full final path (one hop). The restaurant page now has ONE slug in both languages: /sa/{en,ar}/restaurant-digital-menu.
const SA_RENAMED = { '/sa/restaurant-digital-menu': '/sa/en/restaurant-digital-menu', '/sa/restaurant-menu-design': '/sa/en/restaurant-digital-menu', '/sa/en/restaurant-menu-design': '/sa/en/restaurant-digital-menu' };
// TEMPORARY (302) while Saudi English is not live: the Saudi home, the Arabic home and every old indexed Saudi URL go to / so nobody lands on a 404. Active only in a production
// build WITHOUT the preview switch (PH_SHOW_SA=1) and only while lib/launch.js says sa.en is false; it switches itself off when sa.en becomes true. /sa/en/sfda-menu-labelling
// (approved, live) is deliberately NOT listed and keeps working, and so does its old /sa/sfda-menu-labelling 301.
const LAUNCH = require('./lib/launch');
const SA_TEMP_ACTIVE = process.env.NODE_ENV === 'production' && process.env.PH_SHOW_SA !== '1' && LAUNCH.sa.en !== true;
const SA_TEMP_SLUGS = ['web-development', 'about', 'blog', 'graphic-design', 'business-automation', 'ai-visibility', 'restaurant-digital-menu', 'restaurant-menu-design', 'free-audit', 'contact'];
const SA_TEMP_302 = !SA_TEMP_ACTIVE ? [] : [
  ...['/sa', '/sa/en', '/sa/ar', ...SA_TEMP_SLUGS.map((x) => `/sa/${x}`), '/sa/en/restaurant-menu-design'].flatMap((p) => [
    { source: p, destination: '/', statusCode: 302 },
    { source: `${p}/`, destination: '/', statusCode: 302 },
  ]),
];
const SA_REDIRECTS = [
  ...SA_TEMP_302,
  { source: '/sa', destination: '/sa/en', statusCode: 301 },
  { source: '/sa/', destination: '/sa/en', statusCode: 301 },
  ...SA_MOVED.flatMap((slug) => [
    { source: `/sa/${slug}`, destination: `/sa/en/${slug}`, statusCode: 301 },
    { source: `/sa/${slug}/`, destination: `/sa/en/${slug}`, statusCode: 301 },
  ]),
  ...Object.entries(SA_RENAMED).flatMap(([from, to]) => [
    { source: from, destination: to, statusCode: 301 },
    { source: `${from}/`, destination: to, statusCode: 301 },
  ]),
  // trailing-slash variants of the NEW urls: also a 301 straight to the canonical no-slash URL
  { source: '/sa/en/', destination: '/sa/en', statusCode: 301 },
  { source: '/sa/en/:path+/', destination: '/sa/en/:path+', statusCode: 301 },
];

// India services moved into hubs (2026-12-07). Real 301s, one hop to the final URL, with and without a trailing slash. The map lives with the content (content/in/services/index.js).
const IN_SERVICE_REDIRECTS = Object.entries(require('./content/in/services').MOVED).flatMap(([from, to]) => [
  { source: from, destination: to, statusCode: 301 },
  { source: `${from}/`, destination: to, statusCode: 301 },
]);

const nextConfig = {
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  // Next's built-in trailing-slash 308 runs BEFORE custom redirects, which made /some-page/ a 2-hop chain.
  // We turn it off and replicate it as the LAST rule below, so every URL still resolves in exactly one hop.
  skipTrailingSlashRedirect: true,
  // The content JSON (content/sa, content/in), the blog posts and lib/site.js (read at runtime by lib/content-review.js) are read from disk at runtime, by a path the bundler
  // cannot follow. List them here so the deployment includes exactly these files instead of the bundler tracing the whole project.
  outputFileTracingIncludes: { '/**/*': ['./content/sa/*.json', './content/in/*.json', './content/blog/**/*', './lib/site.js'] },
  experimental: { globalNotFound: true }, // 404 page for unmatched URLs when there are multiple root layouts (see app/global-not-found.js)
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
  // Baseline security headers on every response (no CSP: Google Tag Manager and the analytics scripts need a tailored policy, listed as owner/follow-up work)
  async headers() {
    return [...(LAUNCH.sa.ar === true ? [] : [{ source: '/sa/ar/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }, { source: '/sa/ar', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]), { source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }];
  },
  async redirects() {
    return [
      // The New Zealand pages were removed: every /nz URL, and the old top-level slugs that used to redirect there, now go to the home page in one 301 hop.
      { source: '/nz/:path*', destination: '/', statusCode: 301 },
      ...OLD_NZ_URLS.flatMap((slug) => [
        { source: `/${slug}/`, destination: '/', statusCode: 301 },
        { source: `/${slug}`, destination: '/', statusCode: 301 },
      ]),
      ...SA_REDIRECTS,
      ...IN_SERVICE_REDIRECTS,
      // No project case-study pages are published (names only on /portfolio): any old /portfolio/<slug> URL goes to the portfolio in one 301 hop.
      { source: '/portfolio/:path+/', destination: '/portfolio', statusCode: 301 },
      { source: '/portfolio/:path+', destination: '/portfolio', statusCode: 301 },
      // The old draft article URL goes to its replacement (published 2026-12): the small business website cost guide.
      { source: '/blog/website-cost/', destination: '/blog/website-cost-small-business-india', statusCode: 301 },
      { source: '/blog/website-cost', destination: '/blog/website-cost-small-business-india', statusCode: 301 },
      { source: '/:path+/', destination: '/:path+', permanent: true }, // trailing-slash normalisation (must stay last)
    ];
  },
};
module.exports = nextConfig;
