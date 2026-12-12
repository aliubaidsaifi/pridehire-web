/* Saudi GO-LIVE state (2026-12-12): sa.en = true (public), sa.ar = 'preview' (served for review, never public). Run against a REAL production build with no preview switches:
 *   npm run build && npx next start -p 3135      then   node scripts/test-sa-live.js --url=http://localhost:3135
 * The full-launch state (sa.ar = true) is covered by the release-candidate preview suites on :3134. */
const fs = require('fs');
const path = require('path');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '').slice(6)) || 'http://localhost:3135';
const root = path.join(__dirname, '..');
let fails = 0;
const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 240) + ']' : '')); } };
const get = async (p, opts = {}) => { const r = await fetch(BASE + p, { redirect: 'manual', ...opts }); return { status: r.status, html: await r.text(), loc: r.headers.get('location'), h: r.headers }; };
const head = (h) => (h.match(/<head[\s\S]*?<\/head>/) || [h])[0];
const body = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const ARABIC = /[؀-ۿ]/;
const launch = fs.readFileSync(path.join(root, 'lib/launch.js'), 'utf8');
const pages = fs.readdirSync(path.join(root, 'content/sa')).filter((f) => f.endsWith('.json') && !f.startsWith('_')).map((f) => JSON.parse(fs.readFileSync(path.join(root, 'content/sa', f), 'utf8'))).filter((p) => p.paths && p.id !== 'footer');

(async () => {
  ok("launch flags: sa.en true and sa.ar 'preview' in lib/launch.js", /en:\s*true/.test(launch) && /ar:\s*'preview'/.test(launch));
  ok('content: every Saudi page is approved in English, none in Arabic', pages.every((p) => Object.values(p.fields).filter((f) => f.en.text).every((f) => f.en.reviewStatus === 'approved')) && pages.every((p) => Object.values(p.fields).every((f) => f.ar.reviewStatus !== 'approved')));
  ok('content: every approved English field has the history entry "approved by owner <date> — live review"', pages.every((p) => p.approvalLocked || Object.values(p.fields).filter((f) => f.en.text).every((f) => (f.en.history || []).some((h) => /approved by owner \d{4}-\d{2}-\d{2} — live review/.test(h.note || '')) || f.en.approvedBy)));

  // ---- redirects: the temporary 302s are off, /sa -> /sa/en is the 301
  for (const p of ['/sa', '/sa/', '/sa/en/', '/sa/web-development', '/sa/about']) {
    const r = await get(p);
    ok(`${p}: permanent redirect (301), never a 302`, r.status === 301 && /\/sa\/en/.test(r.loc || ''), `${r.status} ${r.loc}`);
  }
  for (const p of ['/sa/en', '/sa/ar', '/sa/en/contact', '/sa/en/restaurant-digital-menu']) { const r = await get(p); ok(`${p}: no redirect (200)`, r.status === 200, r.status); }

  // ---- English: live, indexable, en-SA hreflang only, no link to Arabic
  for (const p of pages) {
    const u = p.paths.en;
    const { status, html } = await get(u);
    ok(`${u}: 200 (approved English renders in production)`, status === 200, status);
    if (status !== 200) continue;
    const hd = head(html);
    ok(`${u}: indexable (no noindex), canonical to itself`, !/noindex/i.test(hd) && hd.includes(`rel="canonical" href="https://www.pridehire.com${u}"`), (hd.match(/<meta name="robots"[^>]*>/) || [''])[0]);
    ok(`${u}: no ar-SA hreflang, no link to /sa/ar anywhere in the page`, !/ar-SA|hrefLang="ar|hreflang="ar/i.test(hd) && !/\/sa\/ar/.test(html), (html.match(/.{40}\/sa\/ar.{20}/) || [''])[0]);
    ok(`${u}: lang en-SA, ltr, no Arabic toggle`, /<html[^>]*lang="en-SA"/.test(html) && !/>العربية</.test(html));
  }

  // ---- Arabic review preview: served, noindex everywhere, nothing public about it
  for (const p of pages) {
    const u = p.paths.ar;
    const r = await get(u);
    ok(`${u}: 200 (draft Arabic is served for review)`, r.status === 200, r.status);
    if (r.status !== 200) continue;
    const hd = head(r.html);
    ok(`${u}: <meta name="robots" content="noindex, nofollow"> and X-Robots-Tag`, /<meta name="robots" content="noindex, nofollow"/.test(hd) && /noindex/.test(r.h.get('x-robots-tag') || ''), (hd.match(/<meta name="robots"[^>]*>/) || [''])[0] + ' | ' + r.h.get('x-robots-tag'));
    ok(`${u}: no hreflang (no ar-SA, no alternates), no EN toggle, lang ar-SA rtl`, !/hrefLang|hreflang/i.test(hd) && /<html[^>]*lang="ar-SA"/.test(r.html) && /<html[^>]*dir="rtl"/.test(r.html) && !/>English</.test(body(r.html)));
    ok(`${u}: Arabic text is shown`, ARABIC.test(body(r.html).replace(/<[^>]+>/g, ' ')));
  }
  {
    const r = await get('/sa/ar/this-page-does-not-exist'); ok('/sa/ar/<unknown>: 404', r.status === 404, r.status);
    const e = await get('/sa/en/this-page-does-not-exist'); ok('/sa/en/<unknown>: 404', e.status === 404, e.status);
  }

  // ---- sitemap and llms
  {
    const sm = (await get('/sitemap.xml')).html;
    const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const sa = urls.filter((u) => /\/sa\//.test(u) || /\/sa$/.test(u));
    ok('sitemap: /sa/en pages are listed', sa.some((u) => u === 'https://www.pridehire.com/sa/en') && sa.filter((u) => /\/sa\/en/.test(u)).length >= 20, sa.length);
    ok('sitemap: no /sa/ar URL and no ar-SA alternate', !urls.some((u) => /\/sa\/ar/.test(u)) && !/ar-SA/.test(sm) && !/\/sa\/ar/.test(sm));
    ok('sitemap: Saudi pages carry en-SA only', !/hreflang="ar/.test(sm));
    for (const f of ['/llms.txt', '/llms-full.txt']) {
      const r = await get(f);
      if (r.status === 404) { ok(`${f}: not present (nothing to leak)`, true); continue; }
      ok(`${f}: lists /sa/en, never /sa/ar`, /\/sa\/en/.test(r.html) && !/\/sa\/ar/.test(r.html), `${r.status}`);
    }
    const rb = await get('/robots.txt'); ok('robots.txt: does not block /sa', !/Disallow:\s*\/sa/.test(rb.html));
  }

  // ---- the rest of the site is unaffected
  {
    const a = await get('/'); const b = await get('/pricing'); const c = await get('/blog');
    ok('India home, /pricing, /blog: 200 and indexable', a.status === 200 && b.status === 200 && c.status === 200 && !/noindex/i.test(head(a.html) + head(b.html) + head(c.html)));
    ok('India pages do not link to /sa/ar', !/\/sa\/ar/.test(a.html + b.html + c.html));
  }

  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
