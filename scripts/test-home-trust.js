#!/usr/bin/env node
/**
 * India/global homepage trust content (owner decision 2026-12-02). Read-only check of a running build: the home page and the pages around it must not contain the
 * removed placeholder client names, the named testimonials, the 5.0 rating or the headline statistics, and the factual replacement section must be present.
 *   node scripts/test-home-trust.js --url=http://localhost:3134
 */
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=http://localhost:3134').slice(6));
let fails = 0; const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + x + ']' : '')); } };
(async () => {
  for (const p of ['/', '/about', '/services', '/services/website-development', '/services/seo', '/services/google-ads', '/contact', '/free-audit', '/portfolio']) {
    const html = await (await fetch(BASE + p)).text();
    const body = html.replace(/<script[\s\S]*?<\/script>/g, '');
    const text = body.replace(/<[^>]+>/g, ' ');
    const names = ['Kindred', 'Fathom', 'Lumen', 'Havenwear', 'Orbital', 'Northfield', 'Verdan'].filter((n) => new RegExp('\b' + n + '\b').test(text));
    ok(`${p}: none of the removed placeholder client names appears`, names.length === 0, names.join(','));
    ok(`${p}: no "Trusted by" strip`, !/Trusted by/i.test(text));
    const rev = ['Sarah Mitchell', 'James Patel', 'Emma Thompson', 'David Chen', 'Mitchell Dental', 'Patel Plumbing', 'Coastal Roofing', 'Chen Electrical'].filter((n) => text.includes(n));
    ok(`${p}: no named testimonials`, rev.length === 0, rev.join(','));
    const claims = ['Star Rated', 'Projects Completed', 'Countries Served', 'Years Experience', 'Satisfaction', 'Happy Clients', '5.0', '100+', '#1 result', '+42%', 'reviews', '40+', '98%', 'client retention', 'projects delivered', 'under two seconds', 'under 2 seconds'].filter((n) => text.includes(n));
    ok(`${p}: no rating, headline statistic or result figure`, claims.length === 0, claims.join(','));
    ok(`${p}: no aggregateRating / Review schema`, !/aggregateRating|"@type":"Review"|ratingValue/.test(html));
  }
  const home = await (await fetch(BASE + '/')).text();
  ok('home: factual replacement section is present with links to the services', /id="approach-title"/.test(home) && ['seo', 'google-ads', 'website-development', 'meta-ads', 'business-automation', 'graphic-design'].every((s) => home.includes(`href="/services/${s}"`)));
  console.log(fails ? `\n${fails} FAILED` : '\nall passed');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
