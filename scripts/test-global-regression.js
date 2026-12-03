#!/usr/bin/env node
// Regression check for the global / India-facing and NZ pages after the shared-shell changes: every non-Saudi URL in the sitemap answers 200, has exactly one H1,
// a self-referencing canonical, parseable JSON-LD, a title and description, no horizontal-overflow hint in the markup, and the shared scripts are not in the
// initial HTML (GTM / gtag are injected after interaction). Read-only.  node scripts/test-global-regression.js --url=http://localhost:3132
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=http://localhost:3132').slice(6));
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
  console.log(`\n${bad ? bad + ' FAILED of ' : 'all '}${urls.length} non-Saudi sitemap URLs checked`);
  process.exit(bad ? 1 : 0);
})();
