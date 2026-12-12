#!/usr/bin/env node
/**
 * Browser audit of EVERY public page route in a running build, at 1440 and 390 px (headless Edge, DevTools protocol). Read-only.
 *   node scripts/test-browser-audit.js --url=http://localhost:3134 [--only=/lp,/portfolio]
 * Routes: every URL in /sitemap.xml, plus the six paid landing pages /lp/<slug> (not in the sitemap, noindex) and the four Saudi contact / free-audit pages (not in the sitemap) and a deliberately missing URL (the 404 page).
 * Per route and width: the page loads (200; 404 for the missing URL), no console error or uncaught exception, no failed network request, no horizontal overflow,
 * exactly one <h1> (not on the 404 page), and axe-core with the WCAG 2.0/2.1 A and AA rules reports no violation (page scrolled first so reveal animations settle;
 * the cookie banner is left as a visitor sees it). Needs axe-core (present in node_modules as a transitive dependency).
 * Typography and link checks on every page: no paragraph, list item or table cell is justified (text-align: justify); no <a href="#">; no heading whose words are
 * glued together around a <br> or a block-level line (the heading's textContent has fewer words than what is shown); no text element computes to a serif font; every
 * button, input, select and textarea computes to the same font family as the page body.
 * Not covered by this script: the API routes (/api/*), /robots.txt, /sitemap.xml, /llms.txt, /llms-full.txt (checked by test-release-candidate.js and test-seo-audit.js).
 */
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const VERBOSE = process.argv.includes('--verbose'); // --verbose: axe violations list the failing elements
const ONLY = ((process.argv.find((a) => a.startsWith('--only=')) || '').slice(7) || '').split(',').filter(Boolean);
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const UTILITY = ['/sa/en/contact', '/sa/ar/contact', '/sa/en/free-audit', '/sa/ar/free-audit']; // Saudi forms: real pages that are not in the sitemap
const LP = ['website-development', 'graphic-design', 'business-automation', 'meta-ads', 'google-ads', 'seo'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  let routes = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://www.pridehire.com', '') || '/');
  // Saudi Arabic pages: when Arabic is only in review preview they are served but not in the sitemap, so every /sa/ar page from content/sa is added (a page that is not served simply fails here)
  const SA_AR = fs.readdirSync(path.join(__dirname, '..', 'content', 'sa')).filter((x) => x.endsWith('.json') && !x.startsWith('_')).map((x) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content', 'sa', x), 'utf8'))).filter((p) => p.paths && p.paths.ar && p.id !== 'footer').map((p) => p.paths.ar);
  routes = [...new Set([...routes, ...LP.map((s) => `/lp/${s}`), ...UTILITY, ...SA_AR, '/this-page-does-not-exist'])];
  if (ONLY.length) routes = routes.filter((r) => ONLY.some((o) => (o.endsWith('$') ? r === o.slice(0, -1) : r.startsWith(o)))); // a trailing $ means this route only, so "/$" is the home page
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=9779', '--user-data-dir=' + process.env.TEMP + '/edge-browser-audit', 'about:blank'], { stdio: 'ignore' });
  let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch('http://127.0.0.1:9779/json/list')).json(); if (targets.length) break; } catch (e) {} await sleep(500); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {}; let msgs = []; let mainStatus = 0; let mainUrl = ''; const reqUrl = {};
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; return; }
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') msgs.push('console.error: ' + d.params.args.map((a) => a.value || a.description || '').join(' ').slice(0, 140));
    else if (d.method === 'Runtime.exceptionThrown') msgs.push('exception: ' + ((d.params.exceptionDetails.exception && d.params.exceptionDetails.exception.description) || d.params.exceptionDetails.text).slice(0, 140));
    else if (d.method === 'Network.responseReceived') { const r = d.params.response; if (d.params.type === 'Document' && r.url === mainUrl) mainStatus = r.status; else if (r.status >= 400) msgs.push(`HTTP ${r.status} ${r.url.slice(0, 100)}`); }
    else if (d.method === 'Network.requestWillBeSent') reqUrl[d.params.requestId] = d.params.request.url;
    else if (d.method === 'Network.loadingFailed' && !d.params.canceled) { const u = reqUrl[d.params.requestId] || ''; msgs.push('request failed: ' + (d.params.errorText || '') + ' ' + u.slice(0, 100)); }
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result.result.value;
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  let problems = 0, loads = 0; const perRoute = {};
  for (const w of [1440, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 700 });
    for (const u of routes) {
      msgs = []; mainStatus = 0; mainUrl = BASE + u;
      await send('Page.navigate', { url: BASE + u }); await sleep(2200);
      await ev("(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}window.scrollTo(0,0);await new Promise(r=>setTimeout(r,1200));return 1})()");
      const is404 = u === '/this-page-does-not-exist';
      let infoRaw; for (let t = 0; t < 4 && !infoRaw; t++) { infoRaw = await ev('JSON.stringify({sw:document.documentElement.scrollWidth,iw:window.innerWidth,h1:document.querySelectorAll("h1").length})'); if (!infoRaw) await sleep(1500); } // retry if the page context was replaced by a late navigation
      const info = JSON.parse(infoRaw || '{"sw":0,"iw":0,"h1":0}');
      await ev(AXE);
      const ax = JSON.parse(await ev("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']}).then(r=>JSON.stringify(r.violations.map(v=>v.id+' x'+v.nodes.length+("+VERBOSE+"?' '+v.nodes.map(n=>n.target.join(' ')+' '+((n.any[0]||{}).message||'').slice(0,90)).join(' ; '):''))))"));
      const typo = JSON.parse(await ev(`(() => {
        const justified = [...document.querySelectorAll('p,li,td,dd,blockquote')].filter((e) => e.innerText && e.innerText.trim() && getComputedStyle(e).textAlign === 'justify').length;
        const hashLinks = [...document.querySelectorAll('a')].filter((a) => a.getAttribute('href') === '#').length;
        const words = (t) => (t || '').split(/[ \\n\\t\\r\\u00a0]+/).filter(Boolean).length;
        const joined = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => words(h.innerText) > words(h.textContent)).map((h) => (h.textContent || '').trim().slice(0, 60));
        const sans = /(sans-serif|system-ui|ui-sans|Inter|Plex|Arial|Helvetica|Segoe|monospace|ui-monospace)/i;
        const serif = new Set(); for (const e of document.body.querySelectorAll('*')) { if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue; const ff = getComputedStyle(e).fontFamily; if (!sans.test(ff)) serif.add(e.tagName.toLowerCase() + ': ' + ff.slice(0, 40)); }
        const bodyFont = getComputedStyle(document.body).fontFamily;
        const controls = [...document.querySelectorAll('button,input,select,textarea')].filter((e) => getComputedStyle(e).fontFamily !== bodyFont).map((e) => e.tagName.toLowerCase() + ': ' + getComputedStyle(e).fontFamily.slice(0, 30));
        return JSON.stringify({ justified, hashLinks, joined, serif: [...serif].slice(0, 3), controls: controls.slice(0, 3) });
      })()`));
      const bad = [];
      if (typo.justified) bad.push(`${typo.justified} justified text block(s)`);
      if (typo.hashLinks) bad.push(`${typo.hashLinks} <a href="#"> link(s)`);
      if (typo.joined.length) bad.push('heading words joined: ' + typo.joined.join(' | '));
      if (typo.serif.length) bad.push('serif font: ' + typo.serif.join(' | '));
      if (typo.controls.length) bad.push('form control not using the page font: ' + typo.controls.join(' | '));
      if (is404 ? mainStatus !== 404 : mainStatus !== 200) bad.push(`status ${mainStatus}`);
      if (info.sw > info.iw + 1) bad.push(`horizontal overflow ${info.sw}>${info.iw}`);
      if (!is404 && info.h1 !== 1) bad.push(`${info.h1} h1`);
      if (ax.length) bad.push('axe: ' + ax.join(', '));
      const cons = [...new Set(msgs.filter((x) => !(is404 && /HTTP 404/.test(x))))];
      bad.push(...cons);
      loads++; perRoute[u] = (perRoute[u] || 0) + 1;
      if (bad.length) { problems++; console.log(`FAIL  ${w}px ${u}: ${bad.join(' | ')}`); }
    }
  }
  ws.close(); proc.kill();
  console.log(`\n${routes.length} routes x 2 widths = ${loads} page loads (${routes.filter((r) => r.startsWith('/sa/')).length} Saudi, ${routes.filter((r) => r.startsWith('/lp/')).length} landing, ${routes.filter((r) => !/^\/(sa|lp)\//.test(r)).length} India/global/other incl. 404); ${problems ? problems + ' load(s) with problems' : 'no problems'}`);
  process.exit(problems ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
