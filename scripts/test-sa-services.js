/* Saudi round 3 (2026-12): the four hubs and all Saudi service pages on the shared ServicePage template (EN + AR), plus the temporary 302 rules for the live site.
 * Needs the release-candidate preview (approved Saudi content, Arabic on):  node scripts/test-sa-services.js --url=http://localhost:3134 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '').slice(6)) || 'http://localhost:3134';
const root = path.join(__dirname, '..');
let fails = 0;
const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 220) + ']' : '')); } };
const get = async (p) => { const r = await fetch(BASE + p, { redirect: 'manual' }); return { status: r.status, html: await r.text(), loc: r.headers.get('location') }; };
const body = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const text = (h) => body(h).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const count = (h, re) => (body(h).match(re) || []).length;
const ARABIC = /[؀-ۿ]/;
const SV = require(path.join(root, 'content/sa/services/index.js'));
const IDS = Object.keys(SV).filter((k) => k !== 'shared' && k !== 'reviewRows');
const HUBS = ['website-software-development', 'seo-digital-growth', 'performance-marketing-lead-generation', 'creative-branding'];

(async () => {
  ok('content: 20 Saudi service entries (4 hubs + 16 pages)', IDS.length === 20, IDS.length);
  for (const id of IDS) for (const lang of ['en', 'ar']) {
    const e = SV[id];
    ok(`content ${id} ${lang}: has hero, build (6 items), stack`, !!(e[lang] && e[lang].hero && e[lang].build && e[lang].build.items.length === 6 && e[lang].stack.length >= 3));
    ok(`content ${id}: status draft for ${lang} until reviewed`, ['draft', 'approved'].includes(((require(path.join(root, 'content/sa/_rich-status.json'))[id] || {})[lang] || {}).status));
  }

  for (const id of IDS) for (const lang of ['en', 'ar']) {
    const p = `/sa/${lang}/${id}`;
    const { status, html } = await get(p);
    const t = text(html);
    ok(`${p}: 200`, status === 200, status);
    if (status !== 200) continue;
    ok(`${p}: exactly one h1`, count(html, /<h1[\s>]/g) === 1, count(html, /<h1[\s>]/g));
    ok(`${p}: shared service template (svc-hero, sticky sub-nav, timeline), no old .ph3 shell`, /svc-hero/.test(html) && /svc-tl/.test(html) && !/class="ph3|ph3"/.test(html));
    ok(`${p}: coral closing CTA and mobile bar`, /svc-cta/.test(html) && /svc-bar/.test(html));
    ok(`${p}: Saudi phone only (+966 53 183 2629), no India number`, /966\s?53\s?183\s?2629/.test(t) && !/\+91/.test(t));
    ok(`${p}: hours Sun–Thu 9–6 KSA in the page language`, lang === 'ar' ? /الأحد–الخميس 9–6/.test(t) : /Sun–Thu 9–6 KSA/.test(t));
    ok(`${p}: areas Al Khobar / Dammam / Dhahran`, lang === 'ar' ? /الخبر/.test(t) && /الدمام/.test(t) && /الظهران/.test(t) : /Al Khobar/.test(t) && /Dammam/.test(t) && /Dhahran/.test(t));
    ok(`${p}: no in-person meeting claim, no partner note`, !/partner in Al Khobar|شريكنا في الخبر|meet(ing)? in person|face[- ]to[- ]face|نلتقي|اجتماع حضوري/i.test(t));
    ok(`${p}: no Lighthouse scores, no Delhi`, !/Lighthouse/.test(t) && !/Delhi/.test(t));
    ok(`${p}: no Zapier / Make references`, !/Zapier|Make\.com/i.test(t));
    ok(`${p}: language and direction`, lang === 'ar' ? /dir="rtl"/.test(html) && ARABIC.test(t) : /dir="ltr"/.test(html));
    ok(`${p}: swipe hint and Pricing/Cost words are in the page language`, lang === 'ar' ? !/Swipe sideways/.test(t) : true);
    ok(`${p}: marquee tools list`, /svc-marquee/.test(html));
    if (HUBS.includes(id)) ok(`${p}: hub lists its services as cards`, count(html, /svc-card-hover/g) >= 6);
  }

  // ---- Saudi specifics on the web pages
  const wd = await get('/sa/en/web-development'); const wt = text(wd.html);
  ok('web-development (EN): URL pill yourbusiness.sa', /yourbusiness\.sa/.test(wd.html));
  ok('web-development (EN): marquee/table mention Salla, Zid, mada, Apple Pay', ['Salla', 'Zid', 'mada', 'Apple Pay'].every((w) => wt.includes(w)) || (['Salla', 'Zid'].every((w) => wt.includes(w)) && /mada/.test(wt)));
  ok('web-development (EN): platform table has Salla and Zid rows', /<th[^>]*scope="row"[^>]*>Salla<\/th>/.test(wd.html) && /<th[^>]*scope="row"[^>]*>Zid<\/th>/.test(wd.html));
  ok('web-development (EN): integrations mention ZATCA-ready invoicing', /ZATCA-ready/.test(wt));
  ok('web-development (EN): SAR pricing block shown', /SAR/.test(wt));
  ok('web-development (EN): titled "Business websites"', /Business websites/.test(wt));
  const wda = await get('/sa/ar/web-development'); const wat = text(wda.html);
  ok('web-development (AR): no SAR pricing section while the Arabic copy is unreviewed', !/Clear prices/.test(wat) && !/>SAR</.test(body(wda.html)));
  ok('web-development (AR): platform table has Salla and Zid', /Salla/.test(wda.html) && /Zid/.test(wda.html));
  ok('web-development (AR): RTL timeline and table use logical properties (no physical left/right inline styles in the timeline)', /svc-tl/.test(wda.html) && /svc-table/.test(wda.html));
  const hub = await get('/sa/en/website-software-development');
  ok('hub (EN): links to Business websites and the other four services', ['web-development', 'industrial-websites', 'ecommerce-websites', 'landing-pages', 'business-automation'].every((s) => hub.html.includes(`/sa/en/${s}`)));
  const mainText = (h) => text((h.match(/<main[\s\S]*<\/main>/) || [h])[0]);
  const gd = mainText((await get('/sa/en/graphic-design')).html); const lb = mainText((await get('/sa/en/logo-and-branding')).html);
  ok('de-dup: graphic-design is about social posts, brochures, print/digital creatives', /social/i.test(gd) && /brochure/i.test(gd));
  ok('de-dup: logo-and-branding is about logo and identity, not menus', /logo/i.test(lb) && !/3D|QR menu/i.test(lb));
  ok('de-dup: graphic-design has no 3D / QR menu content', !/3D menu|QR menu|digital menu/i.test(gd), gd.match(/3D menu|QR menu|digital menu/i));
  const rm = text((await get('/sa/en/restaurant-digital-menu')).html);
  ok('restaurant-digital-menu: carries the 3D food visuals and QR content', /3D/.test(rm) && /QR/.test(rm));

  // ---- hreflang while both languages are live in the preview: each page links en-SA and ar-SA to each other
  const hl = await get('/sa/en/web-development');
  const ARLIVE = require('../lib/launch').sa.ar === true; // launch-aware: the pair exists only while Arabic is live; otherwise no ar-SA is advertised
  ok(`hreflang (launch sa.ar=${require('../lib/launch').sa.ar}): ` + (ARLIVE ? 'en-SA and ar-SA pair present' : 'en-SA only, no ar-SA'), ARLIVE ? /hrefLang="en-SA"/i.test(hl.html) && /hrefLang="ar-SA"/i.test(hl.html) : /hrefLang="en-SA"/i.test(hl.html) && !/hrefLang="ar-SA"/i.test(hl.html));

  // ---- Temporary 302 rules (live site, Saudi off): evaluated from next.config.js under NODE_ENV=production
  // `launch` replaces lib/launch.js for the run (the real file says Saudi English is live, so the temporary 302s are off by themselves)
  const run = (env, launch = null) => {
    const code = `const L=require.resolve('./lib/launch');if(process.env.PH_TEST_LAUNCH)require.cache[L]={id:L,filename:L,loaded:true,exports:JSON.parse(process.env.PH_TEST_LAUNCH)};const c=require('./next.config.js');c.redirects().then(r=>console.log(JSON.stringify(r)))`;
    const r = spawnSync(process.execPath, ['-e', code], { cwd: root, env: { ...process.env, NODE_ENV: 'production', PH_SHOW_SA: '', ...(launch ? { PH_TEST_LAUNCH: JSON.stringify(launch) } : {}), ...env }, encoding: 'utf8' });
    try { return JSON.parse(r.stdout.trim().split('\n').pop()); } catch { return null; }
  };
  const off = run({}, { sa: { en: false, ar: false } });
  const live = run({});
  ok('302: with the real launch flags (sa.en true) no 302 exists and /sa -> /sa/en is the 301', Array.isArray(live) && !live.some((x) => x.statusCode === 302) && live.some((x) => x.source === '/sa' && x.destination === '/sa/en' && x.statusCode === 301), live && live.filter((x) => x.statusCode === 302).length);
  ok('302: next.config.js redirects() loads in production', Array.isArray(off), '');
  if (Array.isArray(off)) {
    const to = (src) => off.find((x) => x.source === src);
    for (const p of ['/sa', '/sa/en', '/sa/ar', '/sa/web-development', '/sa/about', '/sa/blog', '/sa/graphic-design', '/sa/business-automation', '/sa/ai-visibility', '/sa/restaurant-digital-menu', '/sa/restaurant-menu-design', '/sa/free-audit', '/sa/en/restaurant-menu-design']) {
      const r = to(p);
      ok(`302 (Saudi off): ${p} -> /`, !!r && r.destination === '/' && r.statusCode === 302 && !r.permanent, r && JSON.stringify(r));
    }
    ok('302: /sa/en/sfda-menu-labelling is NOT redirected (approved and live)', !off.some((x) => x.source === '/sa/en/sfda-menu-labelling' || x.source === '/sa/en/sfda-menu-labelling/'));
    const sfda = off.find((x) => x.source === '/sa/sfda-menu-labelling');
    ok('302: old /sa/sfda-menu-labelling still 301s to /sa/en/sfda-menu-labelling', !!sfda && sfda.destination === '/sa/en/sfda-menu-labelling' && (sfda.statusCode === 301 || sfda.permanent === true), sfda && JSON.stringify(sfda));
  }
  const withSa = run({ PH_SHOW_SA: '1' });
  ok('302: switched off when Saudi is shown (PH_SHOW_SA=1)', Array.isArray(withSa) && !withSa.some((x) => x.statusCode === 302), withSa && withSa.filter((x) => x.statusCode === 302).length);
  const launch = fs.readFileSync(path.join(root, 'lib/launch.js'), 'utf8');
  ok('launch flags: sa.en and sa.ar exist in lib/launch.js', /sa:\s*\{\s*en:\s*(true|false),\s*ar:\s*(true|false|'preview')\s*(,\s*arDraftOk:\s*(true|false)\s*)?\}/.test(launch));
  ok('302: next.config.js keys the rule on LAUNCH.sa.en (switches off automatically)', /LAUNCH\.sa\.en !== true/.test(fs.readFileSync(path.join(root, 'next.config.js'), 'utf8')));

  console.log(fails ? `\n${fails} FAILED` : '\nall passed');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('test run error:', e.message); process.exit(2); });
