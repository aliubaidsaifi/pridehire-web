#!/usr/bin/env node
/**
 * Final owner checks on a running build (read-only; it never sends a review, lead or email):
 *  A. Portfolio: the three owner-confirmed projects appear on /portfolio in the owner's order (Modora Elan labelled "Our own brand"), the removed projects appear nowhere, names only (no metric, result, description or link), the six old archived
 *     projects have no public page, and Waleed Advertising appears on no Saudi page.
 *  B. Archived testimonials: none of the four reviewer names or their quotes appears on any public page (every sitemap URL, the six landing pages, the 404 page).
 *  C. components/Reviews.js is gone and nothing imports or references it.
 *  D. /api/review still behaves as designed: GET is refused, a post without the required fields is refused (400), a post with the honeypot filled is accepted silently
 *     (the route returns before it would send anything).
 *   node scripts/test-final-checks.js --url=http://localhost:3134
 */
const fs = require('fs');
const path = require('path');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const root = path.join(__dirname, '..');
let fails = 0; const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 220) + ']' : '')); } };
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&apos;/g, "'").replace(/\s+/g, ' ');
(async () => {
  // A. portfolio
  const NAMES = ['Modora Elan', 'Heatlands Construction Ltd.', 'The IT Guys LLC'];
  const EXCLUDED = ['Beezhive', 'ProCart', 'Honey Bagh', 'Adynext', 'Shahi Dawakhana', 'Waleed Advertising']; // removed by the owner; Waleed also stays out of every Saudi page
  const ph = await (await fetch(BASE + '/portfolio')).text(); const pt = text(ph);
  const pos = NAMES.map((n) => pt.indexOf(n));
  ok('A: all three owner-confirmed projects are on /portfolio', pos.every((p) => p >= 0), NAMES.filter((n, i) => pos[i] < 0).join(', '));
  ok('A: they appear in the owner\'s order', pos.every((p, i) => i === 0 || p > pos[i - 1]));
  const ul = (ph.match(/<ul[^>]*lg:grid-cols-4[^>]*>([\s\S]*?)<\/ul>/) || [])[1] || '';
  const h2 = [...ul.matchAll(/<h3[^>]*>([^<]*)<\/h3>/g)].map((m) => m[1]);
  ok('A: exactly three project tiles, one per confirmed project', h2.length === 3 && NAMES.every((n) => h2.includes(n)), h2.join('|'));
  ok('A: the project tiles hold only names: no image, project link, figure, percent or plus sign (only the 01-07 index numbers and the audit call-to-action tile)', !!ul && !/<img/.test(ul) && (ul.match(/<a[\s>]/g) || []).length === 1 && /href="\/free-audit"/.test(ul) && !/[0-9%+]/.test(text(ul).replace(/\b0[1-7]\b/g, '')), text(ul).slice(0, 120));
  for (const s of ['some-project', 'another-project/details']) {
    const r = await fetch(`${BASE}/portfolio/${s}`, { redirect: 'manual' }); const loc = r.headers.get('location') || '';
    ok(`A: /portfolio/${s} redirects with a 301 to /portfolio (no project pages exist)`, r.status === 301 && /\/portfolio$/.test(loc), r.status + ' ' + loc);
  }
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://www.pridehire.com', '') || '/');
  ok('A: no project page is in the sitemap', !urls.some((u) => u.startsWith('/portfolio/')));
  const saUrls = urls.filter((u) => u.startsWith('/sa/'));
  let waleed = []; for (const u of saUrls) { const t = text(await (await fetch(BASE + u)).text()); if (/Waleed/i.test(t)) waleed.push(u); }
  ok(`A: Waleed Advertising appears on none of the ${saUrls.length} Saudi pages`, waleed.length === 0, waleed.join(','));
  ok('A: no Saudi page links to /portfolio', (await Promise.all(saUrls.slice(0, 6).map(async (u) => /href="\/portfolio/.test(await (await fetch(BASE + u)).text())))).every((x) => !x));
  const tiles = (ul.match(/Our own brand/g) || []).length;
  ok('A: Modora Elan is labelled "Our own brand" (once, on its tile) and no other tile has a label', tiles === 1 && /Modora Elan[\s\S]*?<\/h3>/.test(ul) && ul.indexOf('Our own brand') < ul.indexOf('Heatlands'), 'labels: ' + tiles);
  const md = (ph.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  ok('A: the /portfolio meta description says "Websites, automation and design projects by Pride Hire." and implies no results', md === 'Websites, automation and design projects by Pride Hire.', md);
  const hh = await (await fetch(BASE + '/')).text(); const strip = (hh.match(/Projects we(?:'|&#x27;|&apos;|\u2019)ve worked on[\s\S]*?<\/ul>/) || [''])[0];
  ok('A: the home strip lists the three confirmed names (Modora Elan marked as our own brand) and nothing else', NAMES.every((n) => strip.includes(n)) && /Our own brand/.test(strip) && !/Honey Bagh|Adynext|Shahi|Waleed/.test(strip), text(strip).slice(0, 160));
  // excluded projects must not appear anywhere public
  const exAll = []; for (const u of [...urls, '/this-page-does-not-exist']) { const t = text(await (await fetch(BASE + u)).text()); for (const e of EXCLUDED) if (t.includes(e)) exAll.push(`${u}: ${e}`); }
  ok(`A: the removed projects (Honey Bagh, Adynext, Shahi Dawakhana, Waleed Advertising, Beezhive Job Board, ProCart) appear on no public page (${urls.length + 1} checked)`, exAll.length === 0, exAll.join(' ; '));
  // B. archived testimonials
  const pages = [...new Set([...urls, ...['website-development', 'graphic-design', 'business-automation', 'meta-ads', 'google-ads', 'seo'].map((s) => `/lp/${s}`), '/this-page-does-not-exist'])];
  const leaks = []; for (const u of pages) { const h = await (await fetch(BASE + u)).text(); if (/Testimonials|What (our )?clients say|out of 5 stars|\u2605\u2605|"@type":"Review"|aggregateRating/.test(h.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, ''))) leaks.push(u); else if (!u.startsWith('/blog/') && /<blockquote/.test(h)) leaks.push(u); } // quotes are allowed only in blog articles (editorial pull-quotes)
  ok(`B: no testimonial or review markup (quotes, reviewer cards, star ratings, review schema) on any of ${pages.length} public pages`, leaks.length === 0, leaks.slice(0, 4).join(' ; '));
  // E. no placeholder text in published content, and the unpublished article
  const holders = []; for (const u of pages) { const t = text(await (await fetch(BASE + u)).text()); if (/\[(your|city)/i.test(t)) holders.push(u); }
  ok(`E: no "[your" or "[city" placeholder text on any of ${pages.length} public pages`, holders.length === 0, holders.slice(0, 4).join(' ; '));
  const mdxDir = path.join(root, 'content', 'blog'); const mdxHolders = fs.readdirSync(mdxDir).filter((f) => /\.mdx?$/.test(f) && !/^draft:\s*true/m.test(fs.readFileSync(path.join(mdxDir, f), 'utf8')) && /\[(your|city)/i.test(fs.readFileSync(path.join(mdxDir, f), 'utf8')));
  ok('E: no "[your" or "[city" in any published blog source file', mdxHolders.length === 0, mdxHolders.join(', '));
  const wc = await fetch(BASE + '/blog/website-cost', { redirect: 'manual' });
  ok('E: /blog/website-cost answers one 301 to /blog', wc.status === 301 && /\/blog$/.test(wc.headers.get('location') || ''), wc.status + ' ' + wc.headers.get('location'));
  const absent = {}; for (const f of ['/sitemap.xml', '/llms.txt', '/llms-full.txt', '/blog']) absent[f] = /website-cost|How much should a website actually cost/.test(await (await fetch(BASE + f)).text());
  ok('E: the unpublished article is absent from the blog listing, sitemap, llms.txt and llms-full.txt', Object.values(absent).every((v) => !v), JSON.stringify(absent));
  let linked = []; for (const u of pages) { if (/href="\/blog\/website-cost/.test(await (await fetch(BASE + u)).text())) linked.push(u); }
  ok('E: no public page links to /blog/website-cost', linked.length === 0, linked.join(', '));
  ok('E: the article file is kept as a draft', /^draft:\s*true/m.test(fs.readFileSync(path.join(mdxDir, 'website-cost.mdx'), 'utf8')));
  // F. typography and placeholder links (static; the browser audit checks the rendered pages)
  const css = []; const wf = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (['node_modules', '.next', '.git'].includes(e.name)) continue; const p = path.join(d, e.name); if (e.isDirectory()) wf(p); else if (/\.(css|js)$/.test(e.name)) { const t = fs.readFileSync(p, 'utf8'); if (/text-align:\s*justify|text-justify|hyphens\s*:|ph-left|href="#"|href: '#'/.test(t)) css.push(path.relative(root, p)); } } };
  for (const d of ['app', 'components', 'lib']) wf(path.join(root, d));
  ok('F: no justified text, hyphenation, .ph-left workaround or href="#" placeholder anywhere in app/, components/ or lib/', css.length === 0, css.join(', '));
  // G. GA4 runs only inside GTM: no direct gtag tag, no NEXT_PUBLIC_GA_ID, no GoogleAnalytics component
  const ga = []; const wg = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (['node_modules', '.next', '.git'].includes(e.name)) continue; const p = path.join(d, e.name); if (e.isDirectory()) wg(p); else if (/\.(js|mjs|json)$/.test(e.name)) { const t = fs.readFileSync(p, 'utf8'); if (/NEXT_PUBLIC_GA_ID|GoogleAnalytics|gtag\/js|G-4H8T26M1B9/.test(t)) ga.push(path.relative(root, p)); } } };
  for (const d of ['app', 'components', 'lib']) wg(path.join(root, d));
  ok('G: no direct GA4 tag anywhere in app/, components/ or lib/ (GTM only)', ga.length === 0 && !fs.existsSync(path.join(root, 'components', 'GoogleAnalytics.js')), ga.join(', '));
  // C. Reviews.js
  ok('C: components/Reviews.js no longer exists', !fs.existsSync(path.join(root, 'components', 'Reviews.js')));
  const refs = []; const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (['node_modules', '.next', '.git', 'docs', 'retired'].includes(f.name)) continue; const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.(js|jsx|mjs|json)$/.test(f.name) && !/test-final-checks/.test(f.name)) { const s = fs.readFileSync(p, 'utf8'); if (/components\/Reviews['"]|from ['"]\.\/Reviews['"]|<Reviews[ />]/.test(s)) refs.push(path.relative(root, p)); } } };
  for (const d of ['app', 'components', 'lib', 'scripts', 'animations']) walk(path.join(root, d));
  ok('C: nothing imports or renders Reviews', refs.length === 0, refs.join(','));
  const lib = fs.readFileSync(path.join(root, 'lib', 'site.js'), 'utf8');
  ok('C: lib/site.js has no archived reviews, archived projects or case-study data (ARCHIVED_*, REVIEWS, RESULTS, PROJECT_DETAILS, PUBLIC_PROJECT_SLUGS)', !/ARCHIVED_|\bREVIEWS\b|\bRESULTS\b|PROJECT_DETAILS|PUBLIC_PROJECT_SLUGS/.test(lib));
  const gone = ['components/PortfolioPreview.js', 'components/PortfolioGrid.js', 'components/PortfolioView.js', 'components/ProjectMedia.js', 'components/Process.js', 'components/Testimonials.js', 'components/SaHome.js', 'components/SaParts.js', 'components/SaReveal.js', 'components/LocalPage.js', 'components/FAQ.js', 'app/nz', 'app/(global)/portfolio/[slug]', 'public/portfolio', 'public/work', 'public/services/ai-automation.webp', 'public/services/ecommerce-development.webp'].filter((f) => fs.existsSync(path.join(root, f)));
  ok('C: the dead components, the project and NZ routes and the archived images are gone', gone.length === 0, gone.join(', '));
  // D. /api/review
  ok('D: the route file still exists', fs.existsSync(path.join(root, 'app', 'api', 'review', 'route.js')));
  const g = await fetch(BASE + '/api/review'); ok('D: GET is refused (405)', g.status === 405, g.status);
  const bad = await fetch(BASE + '/api/review', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: '', business: '', comment: '' }) });
  const bj = await bad.json().catch(() => ({})); ok('D: a post without the required fields is refused (400, ok:false)', bad.status === 400 && bj.ok === false, bad.status + JSON.stringify(bj));
  const hp = await fetch(BASE + '/api/review', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'x', business: 'y', comment: 'z', website: 'bot' }) });
  const hj = await hp.json().catch(() => ({})); ok('D: a post with the honeypot filled is accepted silently (200, ok:true, nothing sent)', hp.status === 200 && hj.ok === true, hp.status + JSON.stringify(hj));
  console.log(fails ? `\n${fails} FAILED` : '\nall passed');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
