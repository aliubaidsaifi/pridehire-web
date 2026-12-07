#!/usr/bin/env node
/**
 * India/global homepage trust content (owner decision 2026-12-02). Read-only check of a running build: the home page and the pages around it must not contain the
 * removed placeholder client names, the named testimonials, the 5.0 rating or the headline statistics, and the factual replacement section must be present.
 *   node scripts/test-home-trust.js --url=http://localhost:3134
 */
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
let fails = 0; const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + x + ']' : '')); } };
(async () => {
  for (const p of ['/', '/about', '/services', '/services/website-development', '/services/seo', '/services/google-ads', '/contact', '/free-audit', '/portfolio']) {
    const html = await (await fetch(BASE + p)).text();
    const body = html.replace(/<script[\s\S]*?<\/script>/g, '');
    const text = body.replace(/<[^>]+>/g, ' ');
    if (p === '/') {
      // allowlist: the client strip lists exactly the three owner-confirmed names (Modora Elan marked as our own brand), nothing else
      const strip = (body.match(/Projects we(?:'|&#x27;|&apos;|\u2019)ve worked on[\s\S]*?<\/ul>/) || [''])[0];
      const items = [...strip.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).filter((t) => !/Free Consultation|No Long-Term Contracts/.test(t));
      const allowed = ['Modora Elan', 'Heatlands Construction Ltd.', 'The IT Guys LLC'];
      ok('/: the client strip lists exactly the three confirmed names and nothing else', items.length === 3 && allowed.every((n, i) => items[i].startsWith(n)), items.join(' | '));
    }
    ok(`${p}: no "Trusted by" strip`, !/Trusted by/i.test(text));
    ok(`${p}: no testimonial or review markup (quotes, reviewer cards, star ratings, review schema)`, !/<blockquote|Testimonials|What (our )?clients say|out of 5 stars|\u2605\u2605|"@type":"Review"|aggregateRating/.test(html.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, '')));
    const claims = ['Star Rated', 'Projects Completed', 'Countries Served', 'Years Experience', 'Satisfaction', 'Happy Clients', '5.0', '100+', '#1 result', '+42%', 'reviews', '40+', '98%', 'client retention', 'projects delivered', 'under two seconds', 'under 2 seconds'].filter((n) => text.includes(n));
    ok(`${p}: no rating, headline statistic or result figure`, claims.length === 0, claims.join(','));
    ok(`${p}: no aggregateRating / Review schema`, !/aggregateRating|"@type":"Review"|ratingValue/.test(html));
  }
  const home = await (await fetch(BASE + '/')).text();
  ok('home: factual replacement section is present with links to the services', /id="services-title"/.test(home) && ['seo', 'google-ads', 'website-development', 'meta-ads', 'business-automation', 'graphic-design'].every((s) => home.includes(`href="/services/${s}"`)));
  // redesign (2026-12-06): section content and gates
  const hv = home.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
  ok('home: industries section has the six cards and no links to /industries yet (no dead links)', ['Restaurants & caf', 'Clinics & healthcare', 'Retail shops', 'Construction & real estate', 'Salons & beauty', 'Education & coaching'].every((n) => hv.includes(n)) && !/href="\/industries/.test(home));
  ok('home: the pricing section is hidden while prices are placeholders (no "Starting from", no currency amounts)', !/Starting from/.test(hv) && !/\u20B9\s?\d|SAR\s?\d/.test(hv));
  ok('home: areas we serve lists Muzaffarnagar, Meerut, Shamli, Saharanpur as plain text (no links)', ['Muzaffarnagar', 'Meerut', 'Shamli', 'Saharanpur'].every((n) => hv.includes(n)) && !/<a [^>]*>\s*(Muzaffarnagar|Meerut|Shamli|Saharanpur)/.test(home));
  ok('home: the stats/proof panel and the blog carousel are not shown', !/Why it works/.test(hv) && !/Latest articles/.test(hv));
  ok('home: exactly one h1', (home.match(/<h1[\s>]/g) || []).length === 1);
  ok('home: the closing lead form asks for name, phone and service', /Your name \*/.test(home) && /Phone number \*/.test(home) && /Service \(optional\)/.test(home));
  console.log(fails ? `\n${fails} FAILED` : '\nall passed');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
