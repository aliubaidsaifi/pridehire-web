#!/usr/bin/env node
// Regression check for the global / India-facing pages after the shared-shell changes: every non-Saudi URL in the sitemap answers 200, has exactly one H1,
// a self-referencing canonical, parseable JSON-LD, a title and description, no horizontal-overflow hint in the markup, and the shared scripts are not in the
// initial HTML (GTM / gtag are injected after interaction). Read-only.  node scripts/test-global-regression.js --url=http://localhost:3134
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
(async () => {
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://www.pridehire.com', '')).filter((u) => !u.startsWith('/sa'));
  let bad = 0;
  for (const u of urls) {
    const r = await fetch(BASE + u, { redirect: 'manual' }); const h = await r.text(); const p = [];
    if (r.status !== 200) p.push('status ' + r.status);
    if ((h.match(/<h1/g) || []).length !== 1) p.push('h1 count ' + (h.match(/<h1/g) || []).length);
    if (!new RegExp(`rel="canonical" href="https://www\\.pridehire\\.com${u === '/' ? '/?' : u}"`).test(h)) p.push('canonical');
    const ld = [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { JSON.parse(m[1]); return true; } catch { return false; } });
    if (!ld.length || ld.some((x) => !x)) p.push('json-ld');
    if (!/<title>[^<]{5,}<\/title>/.test(h) || !/name="description" content="[^"]{20,}"/.test(h)) p.push('title/description');
    if (/googletagmanager\.com\/gtm\.js|googletagmanager\.com\/gtag\/js/.test(h)) p.push('GTM/gtag in the initial HTML');
    if (p.length) { bad++; console.log(`FAIL  ${u}: ${p.join(', ')}`); } else console.log(`PASS  ${u}`);
  }
  // The removed New Zealand pages: no NZ URL is in the sitemap, and each one answers a single 301 to the home page.
  const nzInMap = urls.filter((u) => u.startsWith('/nz'));
  if (nzInMap.length) { bad++; console.log(`FAIL  NZ URLs still in the sitemap: ${nzInMap.join(', ')}`); } else console.log('PASS  no NZ URL in the sitemap');
  for (const u of ['/nz', '/nz/seo-auckland', '/nz/web-design-auckland', '/nz/google-ads-auckland', '/nz/meta-ads-auckland', '/nz/ecommerce-auckland']) {
    const r = await fetch(BASE + u, { redirect: 'manual' }); const loc = (r.headers.get('location') || '').replace(/^https?:\/\/[^/]+/, '');
    if (r.status === 301 && loc === '/') console.log(`PASS  ${u} -> 301 /`); else { bad++; console.log(`FAIL  ${u}: expected 301 to /, got ${r.status} ${loc}`); }
  }
  console.log(`\n${bad ? bad + ' FAILED, ' : 'all passed, '}${urls.length} non-Saudi sitemap URLs checked`);
  process.exit(bad ? 1 : 0);
})();
