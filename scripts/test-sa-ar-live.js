#!/usr/bin/env node
/** Arabic LIVE state (lib/launch.js sa.ar true): /sa/ar is indexable (no noindex meta, no X-Robots-Tag), in the sitemap, paired with /sa/en by hreflang, and has the language toggle.
 *   node scripts/test-sa-ar-live.js --url=http://localhost:3135 */
const fs = require('fs'); const path = require('path');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
let pass = 0, fail = 0; const ok = (n, c, d = '') => { if (c) pass++; else { fail++; console.log('FAIL ', n, d); } };
const get = async (p) => { const r = await fetch(BASE + p); return { status: r.status, h: r.headers, html: await r.text() }; };
const head = (h) => (h.match(/<head[\s\S]*?<\/head>/) || [h])[0];
(async () => {
  if (require('../lib/launch').sa.ar !== true) { console.log('skipped: Arabic is not live'); return; }
  const sm = (await get('/sitemap.xml')).html;
  const pages = fs.readdirSync(path.join(__dirname, '..', 'content', 'sa')).filter((f) => f.endsWith('.json') && !f.startsWith('_')).map((f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content', 'sa', f), 'utf8'))).filter((p) => p.paths && p.paths.ar && p.paths.en && !p.utility && p.id !== 'footer');
  const paths = [...pages.map((p) => p.paths), ...['restaurant-digital-menu', 'website-design'].flatMap((s) => ['al-khobar', 'dammam', 'dhahran'].map((c) => ({ en: `/sa/en/${s}/${c}`, ar: `/sa/ar/${s}/${c}` }))), { en: '/sa/en/website-design', ar: '/sa/ar/website-design' }];
  for (const p of paths) {
    const r = await get(p.ar);
    ok(`${p.ar}: 200`, r.status === 200, r.status); if (r.status !== 200) continue;
    const hd = head(r.html);
    ok(`${p.ar}: no noindex meta and no X-Robots-Tag`, !/noindex/i.test(hd) && !/noindex/i.test(r.h.get('x-robots-tag') || ''));
    ok(`${p.ar}: hreflang pair en-SA + ar-SA + canonical to itself`, /hrefLang="ar-SA"/i.test(hd) && /hrefLang="en-SA"/i.test(hd) && hd.includes(`rel="canonical" href="https://www.pridehire.com${p.ar}"`));
    ok(`${p.ar}: language toggle to English present`, r.html.includes(`href="${p.en}"`));
    ok(`${p.ar}: in the sitemap`, sm.includes(`https://www.pridehire.com${p.ar}<`) || sm.includes(`https://www.pridehire.com${p.ar}</loc>`));
    const e = await get(p.en);
    ok(`${p.en}: hreflang pair back to Arabic`, /hrefLang="ar-SA"/i.test(head(e.html)));
  }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
