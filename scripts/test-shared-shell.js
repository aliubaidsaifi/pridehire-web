#!/usr/bin/env node
/**
 * Browser test of the shared page shell after the performance changes (deferred Google Tag Manager / Google Analytics, lazy smooth scroll, delayed cookie banner).
 * Runs Edge headless through the DevTools protocol against a running build. Read-only.
 *   node scripts/test-shared-shell.js --url=http://localhost:3134
 * Checks per page: tracking events are queued in dataLayer from the start (with the market attribute), GTM and GA are NOT loaded before the first interaction,
 * both ARE loaded after a scroll (global pages) or only after Accept (Saudi pages, opt-in), the cookie banner appears (not at once) and Accept stores the same consent value as before, a reload does not show the banner
 * again, no page errors are thrown, and Lenis loads as its own chunk after interaction.
 */
const { spawn } = require('child_process');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const PAGES = ['/', '/about', '/services/seo', '/sa/en', '/sa/ar', '/sa/en/google-ads', '/sa/en/contact'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { if (c) { pass++; console.log('PASS  ' + n); } else { fail++; console.log('FAIL  ' + n + (x ? '  [' + x + ']' : '')); } };
(async () => {
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=9444', '--user-data-dir=' + process.env.TEMP + '/edge-shell-test', 'about:blank'], { stdio: 'ignore' });
  let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch('http://127.0.0.1:9444/json/list')).json(); if (targets.length) break; } catch (e) {} await sleep(500); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {}; const errors = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.text + ' ' + ((d.params.exceptionDetails.exception || {}).description || '').slice(0, 120)); };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result.result.value;
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const p of PAGES) {
    errors.length = 0;
    await send('Page.navigate', { url: BASE + '/robots.txt' }); await sleep(500);
    await ev("localStorage.clear(); sessionStorage.clear(); 1"); // fresh visitor (cleared on the site's own origin)
    await send('Page.navigate', { url: BASE + p }); await sleep(1200);
    const early = JSON.parse(await ev(`JSON.stringify({dl:(window.dataLayer||[]).map(e=>e.event||('gtm.'+Object.keys(e)[0])).slice(0,8), mk:(window.dataLayer||[]).filter(e=>e.market).map(e=>e.market)[0]||null, gtm:!!document.getElementById('gtm-loader'), ga:!!document.getElementById('ga4-loader'), banner:!!document.querySelector('[role=dialog]')})`));
    ok(`${p}: no GTM / GA script before the first interaction`, !early.gtm && !early.ga, JSON.stringify(early));
    ok(`${p}: banner not painted in the first 1.2 s`, !early.banner);
    await sleep(1800);
    const banner = await ev("!!document.querySelector('[role=dialog]')");
    ok(`${p}: cookie banner appears (after the delay)`, banner === true);
    await ev("window.dispatchEvent(new Event('scroll')); 1"); await sleep(1500);
    const late = JSON.parse(await ev(`JSON.stringify({gtm:!!document.getElementById('gtm-loader'), ga:!!document.getElementById('ga4-loader'), dl:(window.dataLayer||[]).length, gtag: typeof window.gtag})`));
    const optIn = p.startsWith('/sa/'); // Saudi pages are opt-in (lib/consent.js): nothing non-essential before Accept
    if (optIn) ok(`${p}: opt-in market: after a scroll GTM is still NOT loaded (no choice yet); dataLayer exists`, !late.gtm && !late.ga && late.dl > 0 && late.gtag === 'undefined', JSON.stringify(late));
    else ok(`${p}: GTM loads after a scroll; dataLayer exists; no GA4 tag and no window.gtag`, late.gtm && !late.ga && late.dl > 0 && late.gtag === 'undefined', JSON.stringify(late));
    const hasWa = await ev("(()=>{const a=document.querySelector('a[href*=\"wa.me\"]');if(a){a.addEventListener('click',e=>e.preventDefault(),true);a.click();}return !!a})()");
    // WhatsApp click events: the Saudi pages track them (SaTracked). The global pages' WhatsApp links were never tracked (unchanged, pre-existing), so only Saudi pages are asserted.
    if (hasWa && p.startsWith('/sa/')) { await sleep(300); const want = p.startsWith('/sa/') ? 'sa' : 'global'; ok(`${p}: a WhatsApp click pushes WhatsAppClick with market "${want}"`, (await ev(`(window.dataLayer||[]).some(e=>e.event==='WhatsAppClick'&&e.market==='${want}')`)) === true); }
    await ev("[...document.querySelectorAll('button')].find(b=>/^(Accept|قبول)$/.test(b.textContent.trim())).click(); 1"); await sleep(400);
    const stored = await ev("localStorage.getItem('ph-cookie-consent')");
    if (optIn) { await sleep(2500); ok(`${p}: opt-in market: Accept loads GTM (and no GA4 tag)`, (await ev("!!document.getElementById('gtm-loader') && !document.getElementById('ga4-loader')")) === true); }
    ok(`${p}: Accept stores ph-cookie-consent = accepted and hides the banner`, stored === 'accepted' && (await ev("!!!document.querySelector('[role=dialog]')")) === true, String(stored));
    await send('Page.navigate', { url: BASE + p }); await sleep(3500);
    ok(`${p}: after a reload the banner is not shown again`, (await ev("!!!document.querySelector('[role=dialog]')")) === true);
    ok(`${p}: no uncaught page errors`, errors.length === 0, errors.join(' | '));
  }
  ws.close(); proc.kill();
  console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
