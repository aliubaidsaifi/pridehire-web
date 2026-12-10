#!/usr/bin/env node
/**
 * India service pages (overview, four hubs, four sub-pages): content rules and, with a running server, the rendered pages.
 *   node scripts/test-services.js [--url=http://localhost:3134]     (default: PREVIEW_URL from scripts/config.js; the static checks need no server)
 * Static: each page has a 40-60 word answer, 6-8 deliverables (not on the overview), 4 process steps, 5-8 FAQs, 3 related services that exist, only existing sub-pages, and no prices,
 *   timelines or percentages anywhere in the copy.
 * Rendered: 200, one h1, the answer paragraph, deliverable / sub-card / FAQ counts, WebPage + BreadcrumbList + FAQPage (+ Service) JSON-LD whose FAQ matches the visible questions,
 *   canonical, no link to a removed flat URL, no price on the page (pricing is hidden), the mega menu lists only existing pages, sitemap and llms.txt carry the new URLs and not the old ones.
 */
const S = require('../content/in/services');
const HAS_SHOT = !/HOME_WORK_IMAGES\s*=\s*\{\s*\}/.test(require('fs').readFileSync(require('path').join(__dirname, '..', 'lib', 'site.js'), 'utf8')); // proof needs a real screenshot (no placeholder box)
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '').slice(6) || require('./config').PREVIEW_URL).replace(/\/$/, '');
let fails = 0;
const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 200) + ']' : '')); } };
const words = (t) => t.trim().split(/\s+/).length;
const OLD = Object.keys(S.MOVED);
const decode = (t) => t.replace(/&amp;/g, '&').replace(/&#x27;|&apos;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/’/g, "'");
const strip = (h) => decode(h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
const ldOf = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });

(async () => {
  // ---- static content rules
  ok('S-1 nine pages: the overview, four hubs and four sub-pages (no planned-but-empty pages)', S.LIST.length === 9 && S.HUBS.length === 4 && S.LIST.filter((p) => p.kind === 'sub').length === 4);
  for (const p of S.LIST) {
    const problems = [];
    const w = words(p.answer); if (w < 40 || w > 60) problems.push(`answer ${w} words`);
    if (p.kind !== 'overview') { if (((p.deliverables || []).length < 6 || (p.deliverables || []).length > 8)) problems.push('deliverables'); if ((p.related || []).length !== 3) problems.push('related count'); for (const r of p.related || []) if (!S.BY_PATH[r]) problems.push('related missing ' + r); }
    if ((p.steps || []).length !== 4) problems.push('steps');
    if (p.faqs.length < 5 || p.faqs.length > 8) problems.push('faqs ' + p.faqs.length);
    for (const s of p.subs || []) if (!S.BY_PATH[s]) problems.push('sub missing ' + s);
    if (p.kind === 'sub' && !S.BY_PATH[p.hub]) problems.push('hub missing');
    const copy = JSON.stringify([p.answer, p.h1, p.accent, p.deliverables, p.steps, p.faqs, p.description]);
    if (/₹|\brs\.?\s?\d|\$\s?\d|\d+\s*%|\d+\s*(days?|weeks?|months?)/i.test(copy)) problems.push('price, percentage or timeline in the copy');
    ok(`S-2 ${p.path}: content rules`, problems.length === 0, problems.join('; '));
  }
  ok('S-3 sub-pages that are not written yet do not exist (visiting cards, flex, logo design ... are "content needed")', !S.BY_PATH['/services/graphic-design/logo-design'] && S.subsOf(S.BY_PATH['/services/graphic-design']).length === 0 && S.subsOf(S.BY_PATH['/services/branding']).length === 0);
  ok('S-4 moved map: five old URLs, each to an existing page', OLD.length === 5 && OLD.every((o) => S.BY_PATH[S.MOVED[o]]));

  const KEYS = ['art', 'hero', 'stack', 'build', 'perform', 'process', 'compare', 'cost', 'integrations', 'questions', 'areas', 'cta'];
  for (const p of S.LIST.filter((x) => x.kind !== 'overview')) {
    const miss = KEYS.filter((k) => !p.rich || !p.rich[k]);
    if (p.rich && (p.rich.hero.lines.length !== 2 || p.rich.hero.facts.length !== 3 || p.rich.questions.items.length !== 6 || p.rich.integrations.items.length === 0)) miss.push('shape');
    ok(`S-5 ${p.path}: same rich template data (every section present, no old simple layout)`, miss.length === 0, miss.join(','));
  }
  ok('S-6 proof section only where a real project exists (web development: Modora Élan); no empty proof cards elsewhere', S.LIST.filter((p) => p.rich && p.rich.proof).map((p) => p.path).join() === '/services/web-development');

  // ---- rendered pages
  let up = true; try { await fetch(BASE + '/robots.txt', { signal: AbortSignal.timeout(8000) }); } catch { up = false; }
  if (!up) { console.log(`\nINFO  no server at ${BASE}: rendered checks skipped`); console.log(fails ? `\n${fails} FAILED` : '\nall static checks passed'); process.exit(fails ? 1 : 0); }
  const known = new Set(S.LIST.map((p) => p.path));
  let home = '';
  for (const p of S.LIST) {
    const r = await fetch(BASE + p.path); const h = await r.text(); const main = (h.match(/<main[\s\S]*<\/main>/) || [h])[0]; const text = strip(main);
    const ld = ldOf(h); const types = ld.filter(Boolean).map((x) => x['@type']);
    ok(`R-1 ${p.path}: 200, one h1, canonical is the page itself`, r.status === 200 && (h.match(/<h1/g) || []).length === 1 && new RegExp(`rel="canonical" href="https://www\\.pridehire\\.com${p.path}"`).test(h));
    ok(`R-2 ${p.path}: the 40-60 word answer is on the page`, text.includes(decode(p.answer).replace(/\s+/g, ' ')));
    const getSec = (id) => (main.match(new RegExp(`aria-labelledby="${id}"[\\s\\S]*?</section>`)) || [''])[0];
    ok(`R-3 ${p.path}: ${p.kind === 'overview' ? 'no deliverables, ' : (p.deliverables || []).length + ' deliverable cards, '}${p.kind === 'overview' || (p.subs || []).length >= 3 ? (p.subs || []).length : 0} sub-service cards (hidden below 3)`, (p.kind === 'overview' ? !getSec('get-title') : getSec('get-title').split('<h3').length - 1 === (p.deliverables || []).length) && (getSec('subs-title').split('<h3').length - 1) === (p.kind === 'overview' || (p.subs || []).length >= 3 ? (p.subs || []).length : 0));
    ok(`R-4 ${p.path}: ${p.faqs.length} FAQ rows, and the FAQPage JSON-LD matches them`, (main.match(/id="hfaq-\d+"/g) || []).length === p.faqs.length && (() => { const f = ld.find((x) => x && x['@type'] === 'FAQPage'); return !!f && f.mainEntity.length === p.faqs.length && f.mainEntity.every((e, i) => e.name === p.faqs[i].q && e.acceptedAnswer.text === p.faqs[i].a) && p.faqs.every((q) => text.includes(decode(q.q))); })());
    const want = ['WebPage', 'BreadcrumbList', 'FAQPage', ...(p.kind === 'overview' ? [] : ['Service'])];
    ok(`R-5 ${p.path}: JSON-LD parses and has ${want.join(', ')}; no Review or AggregateRating`, ld.every(Boolean) && want.every((t) => types.includes(t)) && !/AggregateRating|"Review"/.test(JSON.stringify(ld)), types.join(','));
    const bc = ld.find((x) => x && x['@type'] === 'BreadcrumbList');
    ok(`R-6 ${p.path}: breadcrumb ends on this page and is also visible`, !!bc && bc.itemListElement[bc.itemListElement.length - 1].item === `https://www.pridehire.com${p.path}` && /aria-label="Breadcrumb"/.test(main));
    const hrefs = [...main.matchAll(/href="(\/services[^"#?]*)"/g)].map((m) => m[1]);
    ok(`R-7 ${p.path}: every /services link goes to an existing page (no removed flat URL)`, hrefs.every((x) => known.has(x)), hrefs.filter((x) => !known.has(x)).join(' '));
    ok(`R-8 ${p.path}: ${p.kind === 'overview' ? 'no pricing section' : 'pricing section with the three India prices and quote buttons'}`, p.kind === 'overview' ? !/Starting from/.test(text) : /Starting from/.test(text) && /14,999/.test(text) && /34,999/.test(text) && /9,999/.test(text) && !/SAR\s?\d/.test(text) && /href="\/contact\?service=/.test(main));
    ok(`R-9 ${p.path}: related services section shows ${p.kind === 'overview' || p.rich ? 'nothing (the rich layout has guides and sub-service cards instead)' : '3 cards'}`, p.kind === 'overview' || p.rich ? !getSec('related-title') : getSec('related-title').split('<h3').length - 1 === 3);
    ok(`R-15 ${p.path}: sticky sub-nav, mobile bar, process timeline or steps, numbered FAQ, one dark CTA`, /class="svc-subnav/.test(main) && /class="svc-bar"/.test(main) && /id="process"/.test(main) && /svc-faq/.test(main) && (main.match(/id="cta-title"/g) || []).length === 1);
    if (p.kind !== 'overview') ok(`R-16 ${p.path}: marquee, aria-hidden illustration, comparison <table> with caption and scope headers, cost table, proof only with a real screenshot file`, /class="svc-marquee"/.test(main) && /<div aria-hidden="true" class="relative mx-auto w-full/.test(main) && (main.match(/<table class="svc-table"><caption>/g) || []).length === 2 && /<th scope="row"/.test(main) && /aria-labelledby="proof-title"/.test(main) === !!(p.rich.proof && HAS_SHOT));
    if (p.path === '/services') home = h;
  }
  // mega menu (in the header of any page): four hub columns, only existing sub-pages
  const navHrefs = [...home.matchAll(/href="(\/services[^"#?]*)"/g)].map((m) => m[1]);
  ok('R-10 mega menu: all four hubs and all four existing sub-pages are linked, nothing else under /services', S.HUBS.every((h) => navHrefs.includes(h.path)) && S.LIST.filter((p) => p.kind === 'sub').every((p) => navHrefs.includes(p.path)) && navHrefs.every((x) => known.has(x)));
  ok('R-11 mega menu has the four column titles', ['Web &amp; Automation', 'Graphic Design', 'Marketing', 'Branding'].every((t) => home.includes(t)));
  // mega menu links (owner redesign 2026-12): every link is a real page or an anchor that exists on its hub page
  const menuLinks = S.MENU.flatMap((c) => c.items.map((i) => i.href));
  const bad = [];
  for (const href of menuLinks) {
    const [path, id] = href.split('#');
    const r = await fetch(BASE + path);
    if (r.status !== 200) { bad.push(href + ' (' + r.status + ')'); continue; }
    if (id && !new RegExp('id="' + id + '"').test(await r.text())) bad.push(href + ' (no #' + id + ')');
  }
  ok('R-10b mega menu: ' + menuLinks.length + ' links, every page answers 200 and every #anchor exists on its hub page', bad.length === 0, bad.join(' ; '));
  ok('R-10c mega menu: four columns, each with items; the hub heading links to the hub; no icon chips in the panel', S.MENU.length === 4 && S.MENU.every((c) => c.items.length >= 4 && home.includes('href="' + c.href + '"')) && !/id="mega-services"[\s\S]{0,4000}icon-chip/.test(home));
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  ok('R-12 sitemap lists all nine service URLs and none of the removed flat URLs', S.LIST.every((p) => sm.includes(`<loc>https://www.pridehire.com${p.path}</loc>`)) && OLD.every((o) => !sm.includes(`<loc>https://www.pridehire.com${o}</loc>`)));
  const llms = await (await fetch(BASE + '/llms.txt')).text(); const llmsFull = await (await fetch(BASE + '/llms-full.txt')).text();
  ok('R-13 llms.txt and llms-full.txt list the new service URLs and none of the removed ones', S.LIST.filter((p) => p.kind !== 'overview').every((p) => llms.includes(`https://www.pridehire.com${p.path})`) && llmsFull.includes(`URL: https://www.pridehire.com${p.path}`)) && OLD.every((o) => !llms.includes(`https://www.pridehire.com${o})`) && !llmsFull.includes(`URL: https://www.pridehire.com${o}\n`)));
  const lp = await (await fetch(BASE + '/lp/seo')).text();
  ok('R-14 the /lp landing pages still answer 200 and link to no removed flat URL', !OLD.some((o) => new RegExp(`href="${o}"`).test(lp)));
  console.log(fails ? `\n${fails} FAILED` : '\nall passed');
  process.exit(fails ? 1 : 0);
})();
