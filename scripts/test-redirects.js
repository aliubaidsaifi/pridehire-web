/**
 * Redirect regression test for the Saudi English move /sa -> /sa/en (Phase 1). Read-only: it only sends GET requests.
 *   node scripts/test-redirects.js [baseUrl]        (default: PREVIEW_URL from scripts/config.js, http://localhost:3134)
 * Checks, with redirects NOT followed automatically:
 *   - every old Saudi URL answers a real 301, in ONE hop, straight to the final URL, and that URL answers 200 (no chain, no loop)
 *   - trailing-slash variants of old and new URLs go straight to the final no-slash URL
 *   - query strings survive the redirect
 *   - unknown /sa/... URLs are a proper 404 (no catch-all), Arabic routes are not redirected by the Saudi rules
 *   - the NZ-to-home redirects and the global trailing-slash rule behave as expected (301 to the home page, one hop; the slash rule stays 308)
 */
const BASE = (process.argv[2] || require('./config').PREVIEW_URL).replace(/\/$/, '');
const strip = (loc) => (loc ? loc.replace(/^https?:\/\/[^/]+/, '') : null);

async function get(path) {
  let last;
  for (let i = 0; i < 4; i++) {
    try { return await fetch(BASE + path, { redirect: 'manual' }); } catch (e) { last = e; await new Promise((r) => setTimeout(r, 1500 * (i + 1))); }
  }
  throw last;
}

const MAP = [
  ['/sa', '/sa/en'],
  ['/sa/web-development', '/sa/en/web-development'],
  ['/sa/graphic-design', '/sa/en/graphic-design'],
  ['/sa/restaurant-digital-menu', '/sa/en/restaurant-digital-menu'],
  ['/sa/en/restaurant-menu-design', '/sa/en/restaurant-digital-menu'], // one slug in both languages (owner, 2026-12)
  ['/sa/business-automation', '/sa/en/business-automation'],
  ['/sa/about', '/sa/en/about'],
  ['/sa/blog', '/sa/en/blog'],
  ['/sa/sfda-menu-labelling', '/sa/en/sfda-menu-labelling'],
  ['/sa/ai-visibility', '/sa/en/ai-visibility'],
  ['/sa/contact', '/sa/en/contact'],
  ['/sa/free-audit', '/sa/en/free-audit'],
];

const results = [];
const record = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`); };

async function expectRedirect(name, from, to, status) {
  const r = await get(from);
  const loc = strip(r.headers.get('location'));
  record(name, r.status === status && loc === to, `${from} -> ${r.status} ${loc}${r.status === status && loc === to ? '' : `  (expected ${status} ${to})`}`);
  return r;
}
async function expectStatus(name, path, status) {
  const r = await get(path);
  record(name, r.status === status, `${path} -> ${r.status}${r.status === status ? '' : ` (expected ${status})`}`);
}

(async () => {
  console.log(`Base: ${BASE}\n`);
  // 1) old -> new: 301, one hop, final is 200
  for (const [from, to] of MAP) {
    await expectRedirect(`301 ${from}`, from, to, 301);
    await expectStatus(`final 200 ${to}`, to, 200);
  }
  // 2) trailing-slash variants (old and new) go straight to the final URL with a 301
  for (const [from, to] of MAP) await expectRedirect(`301 slash ${from}/`, `${from}/`, to, 301);
  await expectRedirect('301 slash /sa/en/', '/sa/en/', '/sa/en', 301);
  await expectRedirect('301 slash /sa/en/about/', '/sa/en/about/', '/sa/en/about', 301);
  // 3) query strings preserved
  await expectRedirect('query kept /sa?utm_source=x&a=1', '/sa?utm_source=x&a=1', '/sa/en?utm_source=x&a=1', 301);
  await expectRedirect('query kept /sa/restaurant-digital-menu?ref=g', '/sa/restaurant-digital-menu?ref=g', '/sa/en/restaurant-digital-menu?ref=g', 301);
  // 4) unknown Saudi URLs stay proper 404s (no catch-all); Arabic is not touched by the Saudi rules
  for (const p of ['/sa/this-does-not-exist', '/sa/en/this-does-not-exist', '/sa/ar/this-does-not-exist', '/sa/services/seo']) await expectStatus(`404 ${p}`, p, 404);
  for (const p of ['/sa/ar', '/sa/ar/web-development']) {
    const r = await get(p);
    record(`Arabic not redirected ${p}`, r.status < 300 || r.status >= 400 ? true : false, `${p} -> ${r.status}${r.status >= 300 && r.status < 400 ? ' ' + strip(r.headers.get('location')) : ''}`);
  }
  // 5) the New Zealand pages are gone: /nz URLs and the old top-level slugs go to the home page with one 301; the global trailing-slash rule is still 308
  for (const p of ['/nz', '/nz/', '/nz/seo-auckland', '/nz/web-design-auckland/', '/nz/anything/else']) await expectRedirect(`NZ gone ${p}`, p, '/', 301);
  for (const p of ['/seo-auckland', '/seo-auckland/', '/ecommerce-auckland']) await expectRedirect(`old NZ slug ${p}`, p, '/', 301);
  await expectRedirect('old article /blog/website-cost', '/blog/website-cost', '/blog/website-cost-small-business-india', 301);
  await expectRedirect('old article /blog/website-cost/', '/blog/website-cost/', '/blog/website-cost-small-business-india', 301);
  // India services moved into hubs (2026-12-07): real 301s, one hop, with and without a trailing slash; the new URLs answer 200; the generic slash rule stays 308
  const IN_MOVED = { '/services/website-development': '/services/web-development', '/services/business-automation': '/services/web-development/business-automation', '/services/seo': '/services/marketing/seo', '/services/google-ads': '/services/marketing/google-ads', '/services/meta-ads': '/services/marketing/meta-ads' };
  for (const [from, to] of Object.entries(IN_MOVED)) {
    await expectRedirect(`India moved ${from}`, from, to, 301);
    await expectRedirect(`India moved ${from}/`, `${from}/`, to, 301);
    await expectStatus(`India new URL ${to}`, to, 200);
  }
  await expectRedirect('global slash /services/marketing/seo/', '/services/marketing/seo/', '/services/marketing/seo', 308);
  await expectStatus('India hub /services/marketing', '/services/marketing', 200);
  await expectStatus('India sub-page that does not exist is a 404', '/services/branding/visiting-cards', 404);
  await expectStatus('unknown hub is a 404', '/services/nope', 404);

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed${failed.length ? `, ${failed.length} FAILED` : ''}`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error('test run error:', e.message); process.exit(2); });
