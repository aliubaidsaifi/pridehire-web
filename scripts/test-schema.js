// Structured-data validation. Fetches every URL in /sitemap.xml (plus the Arabic Saudi twins of the /sa/en pages) from a RUNNING server and checks the JSON-LD of each page:
//   every page   : all ld+json blocks parse; one Organization (sameAs = LinkedIn + Instagram + Facebook, founder Person "Muhammad Suhail", areaServed, no empty values); one WebSite
//   non-home page: exactly ONE BreadcrumbList; >= 2 items; positions 1..n; first = Home; last item URL = the page URL; every item URL is in the sitemap (or is an Arabic twin)
//   blog post    : BlogPosting with author Person "Ubaid Saifi", publisher Organization, headline, datePublished
//   /pricing     : Service whose offers are Offer nodes with priceCurrency + priceSpecification (also /sa/en/pricing, /sa/ar/pricing)
//   city page    : Service with areaServed City, FAQPage with 5 questions, WebPage
//   no page      : a "review" / "aggregateRating" node (no fake ratings)
// Usage: node scripts/test-schema.js [--url=http://localhost:3135] [--verbose]
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '').slice(6) || 'http://localhost:3000').replace(/\/$/, '');
const VERBOSE = process.argv.includes('--verbose');
const HOST = 'https://www.pridehire.com';

let failed = 0; let passed = 0;
const fails = [];
const ok = (name, cond, detail) => { if (cond) passed++; else { failed++; fails.push(`FAIL  ${name}${detail ? '  ' + detail : ''}`); } };

async function get(path) {
  const r = await fetch(BASE + path, { redirect: 'manual' });
  return { status: r.status, text: await r.text() };
}
const blocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const flat = (j) => (Array.isArray(j) ? j : [j]);
const hasEmpty = (o, path = '') => {
  if (o === null || o === '' || o === undefined) return path || 'root';
  if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) { const r = hasEmpty(o[i], `${path}[${i}]`); if (r) return r; } return null; }
  if (typeof o === 'object') { for (const [k, v] of Object.entries(o)) { const r = hasEmpty(v, `${path}.${k}`); if (r) return r; } }
  return null;
};

(async () => {
  const sm = await get('/sitemap.xml');
  const locs = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(HOST, '') || '/');
  const set = new Set(locs);
  const routes = [...locs];
  for (const p of locs) if (p.startsWith('/sa/en')) routes.push(p.replace('/sa/en', '/sa/ar')); // Arabic twins (noindex preview) are checked too
  // pages that are public but not in the sitemap must still be well-formed; Arabic twins of the sitemap's Saudi pages are in `routes` above.
  const known = new Set(routes);
  const cityPaths = locs.filter((p) => /^\/(website-design|graphic-design|digital-marketing)-[a-z]+$/.test(p) || /^\/sa\/en\/(website-design|restaurant-digital-menu)\/[a-z-]+$/.test(p));

  for (const path of routes) {
    const res = await get(path);
    if (res.status === 404 && path.startsWith('/sa/ar')) continue; // an Arabic twin that does not exist (not served / not approved) is fine
    ok(`${path}: returns 200`, res.status === 200, String(res.status));
    if (res.status !== 200) continue;
    const raw = blocks(res.text);
    const nodes = [];
    let parseOk = true;
    for (const b of raw) { try { nodes.push(...flat(JSON.parse(b))); } catch { parseOk = false; } }
    ok(`${path}: every JSON-LD block is valid JSON`, parseOk);
    const of = (t) => nodes.filter((n) => n['@type'] === t);

    const org = of('Organization');
    ok(`${path}: exactly one Organization`, org.length === 1, String(org.length));
    if (org.length === 1) {
      const o = org[0];
      const sa = o.sameAs || [];
      ok(`${path}: Organization.sameAs has LinkedIn, Instagram and Facebook`, ['linkedin.com', 'instagram.com', 'facebook.com'].every((d) => sa.some((u) => u.includes(d))));
      ok(`${path}: Organization.founder is Person "Muhammad Suhail"`, o.founder && o.founder['@type'] === 'Person' && o.founder.name === 'Muhammad Suhail' && o.founder.jobTitle === 'Founder & Sr Graphic Designer');
      ok(`${path}: Organization.areaServed is present`, Array.isArray(o.areaServed) ? o.areaServed.length > 0 : !!o.areaServed);
      ok(`${path}: Organization has no empty values`, !hasEmpty(o), hasEmpty(o) || '');
    }
    ok(`${path}: one WebSite`, of('WebSite').length === 1);
    ok(`${path}: no review / aggregateRating nodes`, !/"aggregateRating"|"@type":"Review"/.test(raw.join('')));

    const isHome = path === '/' || path === '/sa/en' || path === '/sa/ar';
    const bc = of('BreadcrumbList');
    if (!isHome) {
      ok(`${path}: exactly one BreadcrumbList`, bc.length === 1, String(bc.length));
      if (bc.length === 1) {
        const items = bc[0].itemListElement || [];
        ok(`${path}: breadcrumb has at least 2 items`, items.length >= 2, String(items.length));
        ok(`${path}: breadcrumb positions run 1..n`, items.every((it, i) => it.position === i + 1));
        const first = items[0] && items[0].item;
        ok(`${path}: breadcrumb starts at Home`, !!first && (first === HOST || first === `${HOST}/` || first === `${HOST}/sa/en` || first === `${HOST}/sa/ar`), String(first));
        const last = items[items.length - 1] && items[items.length - 1].item;
        ok(`${path}: breadcrumb ends at this page`, last === HOST + path, String(last));
        for (const it of items) { const p = String(it.item || '').replace(HOST, '') || '/'; ok(`${path}: breadcrumb target ${p} exists`, known.has(p) || p === '/sa/ar' || p === '/sa/en', VERBOSE ? '' : ''); }
      }
    }

    if (/^\/blog\/[^/]+$/.test(path)) {
      const a = of('BlogPosting')[0];
      ok(`${path}: BlogPosting present`, !!a);
      if (a) {
        ok(`${path}: BlogPosting author is Person "Ubaid Saifi"`, a.author && a.author['@type'] === 'Person' && a.author.name === 'Ubaid Saifi');
        ok(`${path}: BlogPosting publisher is an Organization`, a.publisher && a.publisher['@type'] === 'Organization');
        ok(`${path}: BlogPosting has headline and datePublished`, !!a.headline && !!a.datePublished);
      }
    }
    if (/^\/sa\/(en|ar)\/(ai-visibility|sfda-menu-labelling)$/.test(path)) {
      const a = of('Article')[0];
      ok(`${path}: Article with a Person author`, !!a && a.author && a.author['@type'] === 'Person');
    }
    if (/\/pricing$/.test(path)) {
      const svc = of('Service').find((s) => Array.isArray(s.offers));
      ok(`${path}: pricing Service with Offer nodes`, !!svc && svc.offers.length >= 1 && svc.offers.every((o) => o['@type'] === 'Offer' && o.priceCurrency && o.priceSpecification && Number.isFinite(o.priceSpecification.minPrice)));
    }
    if (cityPaths.includes(path) || /^\/sa\/ar\/(website-design|restaurant-digital-menu)\/[a-z-]+$/.test(path)) {
      const svc = of('Service')[0];
      ok(`${path}: city Service with areaServed City`, !!svc && svc.areaServed && svc.areaServed['@type'] === 'City' && !!svc.areaServed.name);
      const faq = of('FAQPage')[0];
      ok(`${path}: FAQPage with 5 questions`, !!faq && (faq.mainEntity || []).length === 5);
      ok(`${path}: WebPage present`, of('WebPage').length === 1);
    }
  }
  ok('city pages found in the sitemap (4 India + 6 Saudi English)', cityPaths.length === 10, String(cityPaths.length));

  if (fails.length) console.log(fails.slice(0, VERBOSE ? 400 : 60).join('\n'));
  console.log(`\n${routes.length} routes checked; ${passed} passed, ${failed} failed`);
  console.log(failed ? `${failed} FAILED` : 'ALL PASSED');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
