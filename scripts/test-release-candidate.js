#!/usr/bin/env node
/**
 * Release-candidate checks against a running build (run it on a build made with the Arabic locale switched on, using the preview content copy). Read-only.
 *   node scripts/test-release-candidate.js --url=http://localhost:3134
 * Sitemap: every URL answers 200 with a self-referencing canonical and no noindex. Hreflang: on every Saudi page the en-SA and ar-SA alternates exist, point to
 * pages that answer 200, and the alternate page links back (reciprocal). WebSite schema language: en-SA / ar-SA on Saudi pages, en on the global site.
 * Social image: og:image and twitter:image are the 1200x630 PNG and it answers 200 as image/png. robots.txt names the sitemap and does not block /sa/.
 * llms.txt lists the Saudi pages.
 */
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const HOST = 'https://www.pridehire.com';
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { if (c) { pass++; console.log('PASS  ' + n); } else { fail++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 300) + ']' : '')); } };
const get = async (p) => { const r = await fetch(BASE + p, { redirect: 'manual', signal: AbortSignal.timeout(120000) }); return { status: r.status, type: r.headers.get('content-type') || '', text: r.headers.get('content-type') && /image/.test(r.headers.get('content-type')) ? '' : await r.text(), buf: /image/.test(r.headers.get('content-type') || '') ? Buffer.from(await r.arrayBuffer()) : null }; };
const attr = (h, re) => (h.match(re) || [])[1] || '';
const ld = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } }).filter(Boolean);
(async () => {
  const sm = (await get('/sitemap.xml')).text;
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(HOST, '') || '/');
  ok(`sitemap lists ${urls.length} URLs`, urls.length > 20);
  const sa = urls.filter((u) => u.startsWith('/sa/')); const saAr = sa.filter((u) => u.startsWith('/sa/ar')), saEn = sa.filter((u) => u.startsWith('/sa/en'));
  ok(`sitemap has Saudi English (${saEn.length}) and Arabic (${saAr.length}) pages`, saEn.length > 0 && saAr.length > 0);
  ok('sitemap has no duplicate URLs and no non-www host', new Set(urls).size === urls.length && !/<loc>https?:\/\/(?!www\.pridehire\.com)/.test(sm));
  const pages = {}; const bad = [];
  for (const u of urls) {
    const r = await get(u); pages[u] = r; const p = [];
    if (r.status !== 200) p.push('status ' + r.status);
    if (!new RegExp(`rel="canonical" href="${HOST}${u === '/' ? '/?' : u}"`).test(r.text)) p.push('canonical');
    if (/<meta[^>]*name="robots"[^>]*noindex/i.test(r.text)) p.push('noindex');
    if (p.length) bad.push(`${u}: ${p.join(', ')}`);
  }
  ok(`all ${urls.length} sitemap URLs answer 200 with a self-canonical and no noindex`, bad.length === 0, bad.join(' | '));
  const hlBad = [];
  for (const u of sa) {
    const h = pages[u].text; const en = attr(h, /<link rel="alternate" hrefLang="en-SA" href="([^"]+)"/) || attr(h, /<link rel="alternate" hreflang="en-SA" href="([^"]+)"/);
    const ar = attr(h, /<link rel="alternate" hrefLang="ar-SA" href="([^"]+)"/) || attr(h, /<link rel="alternate" hreflang="ar-SA" href="([^"]+)"/);
    if (!en || !ar) { hlBad.push(`${u}: missing en-SA/ar-SA`); continue; }
    const other = u.startsWith('/sa/en') ? ar : en; const op = other.replace(HOST, '');
    const o = pages[op] || await get(op);
    const back = attr(o.text, /<link rel="alternate" hrefLang="(?:en|ar)-SA" href="([^"]+)"/g) ;
    const mutual = o.status === 200 && o.text.includes(HOST + u);
    if (!mutual) hlBad.push(`${u}: alternate ${op} not reciprocal (${o.status})`);
    if (en.replace(HOST, '') !== (u.startsWith('/sa/en') ? u : op) || ar.replace(HOST, '') !== (u.startsWith('/sa/ar') ? u : op)) hlBad.push(`${u}: alternates point to the wrong URLs`);
  }
  ok(`hreflang: all ${sa.length} Saudi sitemap pages carry reciprocal en-SA and ar-SA alternates that answer 200`, hlBad.length === 0, hlBad.join(' | '));
  const sitemapAlt = (sm.match(/hreflang="ar-SA"|hreflang="en-SA"/g) || []).length;
  ok('sitemap carries xhtml:link alternates for Saudi pages', sitemapAlt >= sa.length, String(sitemapAlt));
  // WebSite schema language
  for (const [u, want] of [['/sa/en', 'en-SA'], ['/sa/ar', 'ar-SA'], ['/', 'en'], ['/sa/en/google-ads', 'en-SA'], ['/sa/ar/google-ads', 'ar-SA']]) {
    const w = ld(pages[u] ? pages[u].text : (await get(u)).text).find((x) => x['@type'] === 'WebSite');
    ok(`WebSite schema inLanguage on ${u} is ${want}`, !!w && w.inLanguage === want, w && w.inLanguage);
  }
  // OG image
  const home = pages['/sa/en'].text; const og = attr(home, /property="og:image" content="([^"]+)"/), tw = attr(home, /name="twitter:image" content="([^"]+)"/);
  ok('og:image and twitter:image are set to the same absolute URL', !!og && og === tw && og.startsWith(HOST), `${og} | ${tw}`);
  const img = await get(og.replace(HOST, ''));
  const isPng = img.buf && img.buf.slice(1, 4).toString() === 'PNG'; const w = isPng ? img.buf.readUInt32BE(16) : 0, h = isPng ? img.buf.readUInt32BE(20) : 0;
  ok('OG image answers 200 as a 1200x630 PNG', img.status === 200 && /png/.test(img.type) && w === 1200 && h === 630, `${img.status} ${img.type} ${w}x${h}`);
  ok('og:locale and og:url are right on the Saudi English and Arabic homepages', /property="og:locale" content="en_SA"/.test(home) && /property="og:locale" content="ar_SA"/.test(pages['/sa/ar'].text) && home.includes(`property="og:url" content="${HOST}/sa/en"`), attr(home, /property="og:locale" content="([^"]+)"/));
  // robots and llms
  const rb = (await get('/robots.txt')).text; ok('robots.txt names the sitemap and does not disallow /sa/ or the Saudi pages', /Sitemap: https:\/\/www\.pridehire\.com\/sitemap\.xml/.test(rb) && !/Disallow: \/sa/.test(rb));
  const ll = (await get('/llms.txt')).text; ok('llms.txt lists the Saudi pages', /\/sa\/en\/google-ads/.test(ll) && /\/sa\/en\b/.test(ll), (ll.match(/\/sa\//g) || []).length + ' mentions');
  console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
