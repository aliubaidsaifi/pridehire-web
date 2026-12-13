#!/usr/bin/env node
/**
 * Visits EVERY Saudi route (all content pages, English and Arabic) at 390 px and 1440 px in headless Edge and reports facts. Read-only.
 *   node scripts/test-route-sweep.js --url=http://localhost:3134 [--shots=<dir>]   (--shots also saves a full-page PNG per route and width)
 * Per route and width: HTTP result via the page itself, lang/dir, exactly one H1, no horizontal overflow, no uncaught error or console error, no broken image,
 * canonical = the page, og:image present, internal links known, WhatsApp link (wa.me/966...), quote CTA present, hreflang pair (only when the Arabic locale is live).
 */
const { spawn } = require('child_process');
const fs = require('fs');
const C = require('../lib/content-review.js');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(n + '=')); return a ? a.slice(n.length + 1) : d; };
const BASE = arg('--url', require('./config').PREVIEW_URL), SHOTS = arg('--shots', '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ids = C.listPageIds('sa').filter((x) => x !== 'footer');
const known = new Set(); const routes = [];
for (const id of ids) { const p = C.loadPage(id, 'sa'); for (const l of ['en', 'ar']) { known.add(p.paths[l]); routes.push({ id, l, path: p.paths[l] }); } }
// City landing pages (content/cities): 6 pages + the website-design index in English and Arabic, and the Saudi English blog posts (content/blog, `market: sa`, published only).
const CITIES = require('../content/cities/index.js');
for (const x of CITIES.SA_PAGES) for (const l of ['en', 'ar']) { known.add(x.paths[l]); routes.push({ id: x.key, l, path: x.paths[l] }); }
for (const x of Object.values(CITIES.SA_INDEX)) for (const l of ['en', 'ar']) { known.add(x.paths[l]); routes.push({ id: x.slug, l, path: x.paths[l] }); }
{ const matter = require('gray-matter'); const dir = require('path').join(__dirname, '../content/blog');
  for (const f of fs.readdirSync(dir).filter((n) => /\.mdx?$/.test(n))) { const { data } = matter(fs.readFileSync(require('path').join(dir, f), 'utf8')); if (data.market === 'sa' && data.draft === false) { const p = '/sa/en/blog/' + f.replace(/\.mdx?$/, ''); known.add(p); routes.push({ id: f, l: 'en', path: p }); } } }
const SKIP = Number(arg('--skip', 0)); if (SKIP) routes.splice(0, SKIP);
const LIMIT = Number(arg('--limit', 0)); if (LIMIT) routes.splice(LIMIT);
// A random debugging port per run: an Edge left over from an interrupted run (still holding the old port) can no longer make this run hang silently.
const PORT = 9555 + Math.floor(Math.random() * 400);
(async () => {
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + PORT, '--user-data-dir=' + process.env.TEMP + '/edge-sweep-' + PORT, 'about:blank'], { stdio: 'ignore' });
  const stop = () => { try { proc.kill(); } catch (e) {} }; process.on('exit', stop); process.on('SIGINT', () => { stop(); process.exit(130); }); process.on('SIGTERM', () => { stop(); process.exit(143); });
  let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch('http://127.0.0.1:' + PORT + '/json/list')).json(); if (targets.length) break; } catch (e) {} await sleep(500); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let n = 0; const pend = {}; let errs = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') errs.push('exception: ' + (d.params.exceptionDetails.exception || {}).description?.slice(0, 100)); else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/favicon|googletagmanager|google-analytics|facebook|net::ERR|Failed to load resource/i.test(d.params.entry.text + (d.params.entry.url || ''))) errs.push('console: ' + d.params.entry.text.slice(0, 100)); };
  const send = (method, params = {}) => new Promise((r) => { const i = ++n; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true })).result.result.value;
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  const bad = []; let total = 0;
  for (const w of [390, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: w < 700 ? 844 : 900, deviceScaleFactor: 1, mobile: w < 700 });
    for (const r of routes) {
      errs = []; total++;
      process.stdout.write(`[${w}px ${total}/${routes.length * 2}] ${r.path}\n`); // progress, so a long run is never silent
      await send('Page.navigate', { url: BASE + r.path }); await sleep(2600);
      await ev('window.scrollTo(0, document.body.scrollHeight); 1'); await sleep(500); await ev('window.scrollTo(0,0); 1');
      const info = JSON.parse(await ev(`JSON.stringify((() => { const h = document.documentElement; const imgs=[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.src); const links=[...document.querySelectorAll('main a[href^="/sa/"]')].map(a=>a.getAttribute('href').split('#')[0].split('?')[0]); return {
        title: document.title, lang: h.lang, dir: h.dir, h1: document.querySelectorAll('h1').length, sw: h.scrollWidth, iw: window.innerWidth,
        broken: imgs.map(i=>i.src.slice(-40)), canon: (document.querySelector('link[rel=canonical]')||{}).href||'', og: (document.querySelector('meta[property="og:image"]')||{}).content||'',
        links: [...new Set(links)], wa: !!document.querySelector('a[href*="wa.me/966"]'), quote: /Request a Custom Quote|اطلب عرض سعر|Get your free website audit|احصل على تدقيق|Send message|إرسال/.test(document.body.innerText),
        hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l=>l.hreflang+'='+l.href.replace(location.origin,'')), notfound: /This page could not be found|404/.test(document.body.innerText.slice(0,400)) }; })())`));
      const p = [];
      if (info.notfound) p.push('404 page');
      if (info.lang !== `${r.l}-SA` || info.dir !== (r.l === 'ar' ? 'rtl' : 'ltr')) p.push(`lang/dir ${info.lang}/${info.dir}`);
      if (info.h1 !== 1) p.push(`h1 x${info.h1}`);
      if (info.sw > w + 1 || info.iw > w + 1) p.push(`horizontal overflow: scrollWidth ${info.sw}, viewport ${info.iw}, expected ${w}`); // a mobile viewport silently widens when content overflows, so compare with the TARGET width, not innerWidth
      if (errs.length) p.push(errs.slice(0, 2).join('; '));
      if (info.broken.length) p.push('broken image ' + info.broken.join(','));
      if (!info.canon.endsWith(r.path)) p.push('canonical ' + info.canon);
      if (!/og-image\.png$/.test(info.og)) p.push('og:image ' + info.og);
      for (const l of info.links) if (!known.has(l)) p.push('unknown link ' + l);
      if (!info.wa) p.push('no WhatsApp link'); if (!info.quote) p.push('no quote/audit/submit CTA');
      if (SHOTS && w) { const m = JSON.parse(await ev('JSON.stringify({h:document.documentElement.scrollHeight})')); const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 70, captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: Math.min(m.h, 12000), scale: 1 } }); fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(`${SHOTS}/${r.id}-${r.l}-${w}.jpg`, Buffer.from(s.result.data, 'base64')); }
      if (p.length) bad.push(`${w}px ${r.path}: ${p.join(' | ')}`);
      if (w === 1440 && info.hreflang.length) r.hreflang = info.hreflang;
    }
  }
  const withHl = routes.filter((r) => r.hreflang);
  console.log(`routes: ${routes.length} (${ids.length} pages x 2 languages) x 2 widths = ${total} page loads`);
  console.log(`hreflang present on ${withHl.length} routes${withHl[0] ? ' e.g. ' + withHl[0].path + ' -> ' + withHl[0].hreflang.join(', ') : ''}`);
  console.log(bad.length ? `PROBLEMS (${bad.length}):\n  ` + bad.join('\n  ') : 'no problems found');
  ws.close(); proc.kill(); process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
