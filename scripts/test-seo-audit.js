#!/usr/bin/env node
/**
 * Site-wide technical SEO audit of a running build (every market). Read-only.  node scripts/test-seo-audit.js --url=http://localhost:3134
 * For every sitemap URL: status 200, unique <title> and meta description, exactly one <h1>, heading order without skips, self-referencing canonical, no noindex,
 * og:title / og:description / og:image, images with alt, valid JSON-LD, and no Service schema on About / Blog / Contact pages. Across the site: every internal link
 * resolves (200, or a single 301 hop), no sitemap page is an orphan (linked from at least one other page), no duplicate titles or descriptions.
 */
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const HOST = 'https://www.pridehire.com';
let fails = 0; const bad = (m) => { fails++; console.log('FAIL  ' + m); };
const get = async (p, manual = false) => { const r = await fetch(BASE + p, { redirect: manual ? 'manual' : 'follow', signal: AbortSignal.timeout(120000) }); return { status: r.status, loc: r.headers.get('location'), text: await r.text() }; };
(async () => {
  const sm = (await get('/sitemap.xml')).text;
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(HOST, '') || '/');
  const titles = {}, descs = {}, linkedFrom = {}; const internal = new Set();
  for (const u of urls) {
    const { status, text: h } = await get(u);
    if (status !== 200) { bad(`${u}: status ${status}`); continue; }
    const body = h.replace(/<script[\s\S]*?<\/script>/g, '');
    const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
    const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
    if (!title) bad(`${u}: no title`); else (titles[title] = titles[title] || []).push(u);
    if (!desc) bad(`${u}: no meta description`); else (descs[desc] = descs[desc] || []).push(u);
    const h1s = (body.match(/<h1[\s>]/g) || []).length; if (h1s !== 1) bad(`${u}: ${h1s} h1 elements`);
    const lv = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]); for (let i = 1; i < lv.length; i++) if (lv[i] > lv[i - 1] + 1) { bad(`${u}: heading level skips h${lv[i - 1]} to h${lv[i]}`); break; }
    const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1]; if (canon !== HOST + (u === '/' ? '' : u) && canon !== HOST + u) bad(`${u}: canonical ${canon}`);
    if (/<meta name="robots" content="[^"]*noindex/.test(h)) bad(`${u}: noindex`);
    for (const p of ['og:title', 'og:description', 'og:image']) if (!new RegExp(`property="${p}"`).test(h)) bad(`${u}: missing ${p}`);
    const imgs = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]); const noalt = imgs.filter((i) => !/ alt=/.test(i)).length; if (noalt) bad(`${u}: ${noalt} image(s) without alt`);
    const types = [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => { try { const j = JSON.parse(m[1]); return j['@graph'] ? j['@graph'].map((x) => x['@type']) : [j['@type']]; } catch { bad(`${u}: invalid JSON-LD`); return []; } });
    if (/\/(about|blog|contact|free-audit)$/.test(u) && types.includes('Service')) bad(`${u}: Service schema on a non-service page`);
    for (const m of body.matchAll(/<a\b[^>]*href="(\/[^"#?]*)[^"]*"/g)) { const t = m[1].replace(/\/$/, '') || '/'; internal.add(t); (linkedFrom[t] = linkedFrom[t] || new Set()).add(u); }
  }
  for (const [t, us] of Object.entries(titles)) if (us.length > 1) bad(`duplicate title "${t.slice(0, 60)}": ${us.join(', ')}`);
  for (const [d, us] of Object.entries(descs)) if (us.length > 1) bad(`duplicate description "${d.slice(0, 60)}": ${us.join(', ')}`);
  let checked = 0;
  for (const t of internal) { if (/^\/(_next|api)\b|\.(png|jpg|webp|svg|ico|xml|txt|woff2?)$/.test(t)) continue; checked++; const r = await get(t, true); if (![200, 301, 308].includes(r.status)) bad(`broken internal link ${t}: ${r.status}`); else if (r.status !== 200) { const r2 = await get(r.loc.replace(HOST, '').replace(BASE, ''), true); if (r2.status !== 200) bad(`link ${t} redirects to ${r.loc} which is ${r2.status}`); } }
  for (const u of urls) { const k = u.replace(/\/$/, '') || '/'; if (k === '/') continue; const from = [...(linkedFrom[k] || [])].filter((x) => x !== u); if (!from.length) bad(`orphan page (no other page links to it): ${u}`); }
  console.log(`\n${urls.length} sitemap URLs, ${checked} distinct internal links checked, ${fails ? fails + ' problem(s)' : 'no problems'}`);
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
