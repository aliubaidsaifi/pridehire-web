#!/usr/bin/env node
/**
 * Final owner checks on a running build (read-only; it never sends a review, lead or email):
 *  A. Portfolio: the three owner-confirmed projects appear on /portfolio in the owner's order (Modora Élan, no own-brand label), the removed projects appear nowhere, names only (no metric, result, description or link), the six old archived
 *     projects have no public page, and Waleed Advertising is shown on the India and Saudi portfolios.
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
  const NAMES = ['Modora Élan', 'Heatlands Construction Ltd.', 'The IT Guys LLC', 'Honey Bagh', 'Shahi Dawakhana', 'QVerseway', 'Adynext', 'Waleed Advertising', 'Delhi Dhamaka Sale']; // lib/portfolio.js: all nine, in this order (owner, 2026-12)
  const EXCLUDED = ['Beezhive', 'ProCart']; // removed by the owner for good (Waleed Advertising was added back on India and Saudi, owner 2026-12)
  const ph = await (await fetch(BASE + '/portfolio')).text(); const pt = text(ph);
  const pos = NAMES.map((n) => pt.indexOf(n));
  ok('A: all nine projects are on /portfolio', pos.every((p) => p >= 0), NAMES.filter((n, i) => pos[i] < 0).join(', '));
  const ORDER = require('../lib/portfolio').featured(99).map((x) => x.name); const pos2 = ORDER.map((n) => pt.indexOf(n));
  ok('A: they appear in the lib/portfolio order (projects with a screenshot first)', pos2.every((p, i) => i === 0 || p > pos2[i - 1]));
  const ul = (((ph.match(/<main[\s\S]*/) || [''])[0]).match(/<ul[^>]*data-projects[^>]*>([\s\S]*?)<\/ul>/) || [])[1] || ''; // inside <main>: the project grid
  const h2 = [...ul.matchAll(/<h3[^>]*>([^<]*)<\/h3>/g)].map((m) => m[1]);
  ok('A: exactly nine project tiles, one per project', h2.length === 9 && NAMES.every((n) => h2.includes(n)), h2.join('|'));
  ok('A: Waleed Advertising is on the India /portfolio, links to waleedadv.com, and its screenshot exists', /Waleed Advertising/.test(pt) && ph.includes('https://waleedadv.com') && fs.existsSync(path.join(root, 'public/work/waleed-advertising.webp')));
  const dd = (ul.split('<li').find((x) => x.includes('Delhi Dhamaka Sale')) || '');
  ok('A: Delhi Dhamaka Sale is an Ads card: services, one-liner, no link, no website screenshot', /Ads/.test(dd) && dd.includes('Meta Ads · Click-to-WhatsApp campaigns') && dd.includes('Ran Meta click-to-WhatsApp ad campaigns for a gift and crockery store.') && !/<a /.test(dd) && !/<img/.test(dd) && !/delhidhamakasale/.test(ul), dd.slice(0, 200));
  ok('A: Modora Élan lists Meta Ads; the Ads filter chip appears on /portfolio', ((ul.split('<li').find((x) => x.includes('Modora')) || '').includes('Meta Ads')) && />Ads</.test(ph));
  const hrefs = [...ul.matchAll(/<a[^>]*href="([^"]*)"/g)].map((m) => m[1]); const imgs = [...ul.matchAll(/<img[^>]*src="([^"]*)"/g)].map((m) => m[1]);
  ok('A: project cards link only to external live sites (https, new tab, noopener); no internal project page', hrefs.every((h) => /^https:\/\//.test(h)) && (ul.match(/<a [^>]*target="_blank"[^>]*rel="noopener noreferrer"/g) || []).length === hrefs.length, hrefs.join(' '));
  // every shown link must be a working public page: HTTP 200 and not a login wall (owner rule, 2026-12). Heatlands (Vercel login) must show no link.
  const LOGIN_URL = /vercel\.com\/login|netlify\.com\/login|accounts\.shopify\.com|\/password\/?$/i; // where the link ended up after redirects
  const LOGIN = /<title>[^<]*(Login|Log in)[^<]*Vercel|Log in to Vercel|Enter store password|Opening soon/i; // page text of a login / password wall
  for (const h of hrefs) {
    let st = 0, fin = h, body = ''; try { const r = await fetch(h, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link check)' }, signal: AbortSignal.timeout(25000) }); st = r.status; fin = r.url; body = (await r.text()).slice(0, 200000); } catch (e) { fin = String(e); }
    ok('A: shown link ' + h + ' returns 200 and is not a login page', st === 200 && !LOGIN_URL.test(fin) && !LOGIN.test(body), st + ' ' + fin);
  }
  const PJ = require('../lib/portfolio').PROJECTS;
  ok('A: every project with a liveUrl shows its link; Heatlands (Vercel login) shows none and keeps the typographic tile', PJ.filter((p) => p.liveUrl).every((p) => hrefs.includes(p.liveUrl)) && hrefs.length === PJ.filter((p) => p.liveUrl).length && !PJ.find((p) => p.slug === 'heatlands-construction').liveUrl && !PJ.find((p) => p.slug === 'heatlands-construction').image, hrefs.join(' '));
  ok('A: project images are only the public/work screenshots; each file exists and is under 150 KB', imgs.every((s) => /^\/work\/[a-z0-9-]+\.webp$/.test(s) && fs.existsSync(path.join(root, 'public', s)) && fs.statSync(path.join(root, 'public', s)).size < 150 * 1024), imgs.join(' '));
  ok('A: no figure, percent or plus sign in the project cards (no metrics)', !!ul && !/[0-9%+]/.test(text(ul)), text(ul).slice(0, 160));
  for (const s of ['some-project', 'another-project/details']) {
    const r = await fetch(`${BASE}/portfolio/${s}`, { redirect: 'manual' }); const loc = r.headers.get('location') || '';
    ok(`A: /portfolio/${s} redirects with a 301 to /portfolio (no project pages exist)`, r.status === 301 && /\/portfolio$/.test(loc), r.status + ' ' + loc);
  }
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://www.pridehire.com', '') || '/');
  ok('A: no project page is in the sitemap', !urls.some((u) => u.startsWith('/portfolio/')));
  const saUrls = urls.filter((u) => u.startsWith('/sa/'));
  const saPf = ['/sa/en/portfolio', '/sa/ar/portfolio']; let waleed = []; for (const u of saPf) { const t = text(await (await fetch(BASE + u)).text()); if (!/Waleed/i.test(t)) waleed.push(u); }
  ok('A: Waleed Advertising is on the Saudi portfolio in English and Arabic', waleed.length === 0, waleed.join(','));
  ok('A: no Saudi page links to /portfolio', (await Promise.all(saUrls.slice(0, 6).map(async (u) => /href="\/portfolio/.test(await (await fetch(BASE + u)).text())))).every((x) => !x));
  ok('A: no tile carries an "Our own brand" label (removed by the owner, 2026-12)', !/Our own brand/.test(ul) && /Modora Élan[\s\S]*?<\/h3>/.test(ul));
  const md = (ph.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  ok('A: the /portfolio meta description names the three leading projects and implies no results (140-160 chars)', md.length >= 140 && md.length <= 160 && /Modora Élan/.test(md) && /Heatlands/.test(md) && /The IT Guys/.test(md) && !/[0-9%]/.test(md) && !EXCLUDED.some((n) => md.includes(n)), md);
  const hh = await (await fetch(BASE + '/')).text(); const strip = (hh.match(/Trusted by ambitious brands across the world[\s\S]*?<\/ul>/) || [''])[0];
  ok('A: the home strip lists all eight names (no "Our own brand" label)', NAMES.every((n) => strip.includes(n)) && !/Our own brand/.test(strip) && NAMES.every((n) => text(strip).includes(n)), text(strip).slice(0, 160));
  // excluded projects must not appear anywhere public
  const exAll = []; for (const u of [...urls, '/this-page-does-not-exist']) { const t = text(await (await fetch(BASE + u)).text()); for (const e of EXCLUDED) if (t.includes(e)) exAll.push(`${u}: ${e}`); }
  ok(`A: the removed projects (Beezhive Job Board, ProCart) appear on no public page (${urls.length + 1} checked)`, exAll.length === 0, exAll.join(' ; '));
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
  ok('E: /blog/website-cost answers one 301 to /blog/website-cost-small-business-india', wc.status === 301 && /\/blog\/website-cost-small-business-india$/.test(wc.headers.get('location') || ''), wc.status + ' ' + wc.headers.get('location'));
  const absent = {}; for (const f of ['/sitemap.xml', '/llms.txt', '/llms-full.txt', '/blog']) absent[f] = /\/blog\/website-cost(?![-a-z])|How much should a website actually cost/.test(await (await fetch(BASE + f)).text());
  ok('E: the old draft article URL and title are absent from the blog listing, sitemap, llms.txt and llms-full.txt', Object.values(absent).every((v) => !v), JSON.stringify(absent));
  let linked = []; for (const u of pages) { if (/href="\/blog\/website-cost["/]/.test(await (await fetch(BASE + u)).text())) linked.push(u); }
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
  const gone = ['components/PortfolioPreview.js', 'components/PortfolioGrid.js', 'components/PortfolioView.js', 'components/ProjectMedia.js', 'components/Process.js', 'components/Testimonials.js', 'components/SaHome.js', 'components/SaParts.js', 'components/SaReveal.js', 'components/LocalPage.js', 'components/FAQ.js', 'app/nz', 'app/(global)/portfolio/[slug]', 'public/portfolio', 'public/services/ai-automation.webp', 'public/services/ecommerce-development.webp'].filter((f) => fs.existsSync(path.join(root, f)));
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
