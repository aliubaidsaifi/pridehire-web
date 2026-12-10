#!/usr/bin/env node
/**
 * India/global homepage trust content (owner decision 2026-12-02). Read-only check of a running build: the home page and the pages around it must not contain the
 * removed placeholder client names, the named testimonials, the 5.0 rating or the headline statistics, and the factual replacement section must be present.
 *   node scripts/test-home-trust.js --url=http://localhost:3134
 */
const TESTI = require('../lib/testimonials');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
let fails = 0; const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + x + ']' : '')); } };
(async () => {
  for (const p of ['/', '/about', '/services', '/services/web-development', '/services/marketing/seo', '/services/marketing/google-ads', '/contact', '/free-audit', '/portfolio']) {
    const html = await (await fetch(BASE + p)).text();
    const body = html.replace(/<script[\s\S]*?<\/script>/g, '');
    const text = body.replace(/<[^>]+>/g, ' ');
    if (p === '/') {
      // allowlist: the client strip lists exactly the owner's eight names (lib/portfolio.js) (no 'Our own brand' label since 2026-12), nothing else
      const strip = (body.match(/Trusted by ambitious brands across the world[\s\S]*?<\/ul>/) || [''])[0];
      const items = [...strip.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).filter((t) => !/Free Consultation|No Long-Term Contracts/.test(t));
      const allowed = require('../lib/portfolio').PROJECTS.map((x) => x.name);
      ok('/: the client strip lists exactly the portfolio names and nothing else', items.length === allowed.length && allowed.every((n, i) => items[i].startsWith(n)), items.join(' | '));
    }
    ok(`${p}: no "Trusted by" strip`, !/Trusted by/i.test(text.replace(/Trusted by ambitious brands across the world/g, '')));  // the one allowed phrase: the client-strip heading chosen by the owner (2026-12)
    // Testimonials: only real entries from lib/testimonials.js with consent: true may appear (and only when there are two or more). Anything else (a quote that is not in that list,
    // star ratings, review schema) fails. With the list empty, no quote markup may exist at all.
    const decode = (x) => x.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
    const quotes = [...html.matchAll(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/g)].map((m) => decode(m[1]));
    const real = TESTI.shown().map((t) => decode(t.quote));
    ok(`${p}: only real, consented testimonials from lib/testimonials.js (no sample or invented reviewers)`, quotes.every((q) => real.includes(q)) && (real.length === 0 ? quotes.length === 0 : true), quotes.filter((q) => !real.includes(q)).join(' | '));
    ok(`${p}: no star ratings, review headings (unless real entries exist) or review schema`, !/out of 5 stars|\u2605\u2605|"@type":"Review"|aggregateRating/.test(html.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, '')) && (real.length > 0 || !/Testimonials|What (our )?clients say/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))));
    const claims = ['Star Rated', 'Projects Completed', 'Countries Served', 'Years Experience', 'Satisfaction', 'Happy Clients', '5.0', '100+', '#1 result', '+42%', 'reviews', '40+', '98%', 'client retention', 'projects delivered', 'under two seconds', 'under 2 seconds'].filter((n) => text.includes(n));
    ok(`${p}: no rating, headline statistic or result figure`, claims.length === 0, claims.join(','));
    ok(`${p}: no aggregateRating / Review schema`, !/aggregateRating|"@type":"Review"|ratingValue/.test(html));
  }
  const home = await (await fetch(BASE + '/')).text();
  ok('home: factual replacement section is present with links to the services', /id="services-title"/.test(home) && ['/services/marketing/seo', '/services/marketing/google-ads', '/services/web-development', '/services/marketing/meta-ads', '/services/web-development/business-automation', '/services/graphic-design'].every((p) => home.includes(`href="${p}"`)));
  // redesign (2026-12-06): section content and gates
  const hv = home.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
  ok('home: industries section has the six cards and no links to /industries yet (no dead links)', ['Restaurants & caf', 'Clinics & healthcare', 'Retail shops', 'Construction & real estate', 'Salons & beauty', 'Education & coaching'].every((n) => hv.includes(n)) && !/href="\/industries/.test(home));
  ok('home: no pricing section on the home page since 2026-12 (it lives on /pricing); the FAQ answer shows both starting prices and links to /pricing', !/id="pricing-title"/.test(home) && !/Starting from/.test(hv) && /start from ₹14,999/.test(hv) && /e-commerce stores from ₹34,999/.test(hv) && /href="\/pricing"/.test(home));
  ok('home: no "Areas we serve" section and no city names in the visible text (owner, 2026-12; the cities stay in schema only)', !/id="areas"/.test(home) && !['Muzaffarnagar', 'Meerut', 'Shamli', 'Saharanpur'].some((n) => hv.includes(n)));
  ok('home: the stats/proof panel and the blog carousel are not shown', !/Why it works/.test(hv) && !/Latest articles/.test(hv));
  ok('home: exactly one h1', (home.match(/<h1[\s>]/g) || []).length === 1);
  ok('home: the closing lead form asks for name, phone and service', /Your name \*/.test(home) && /Phone number \*/.test(home) && /Service \(optional\)/.test(home));
  console.log(fails ? `\n${fails} FAILED` : '\nall passed');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
