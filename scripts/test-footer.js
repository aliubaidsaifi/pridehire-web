#!/usr/bin/env node
/**
 * Footer wordmark + copyright, in a real browser at 1440 and 390 px, on /sa/ar, /sa/en and /.
 *   node scripts/test-footer.js --url=http://localhost:3135
 * /sa/ar: the big outlined wordmark reads "برايد هاير" (Plex AR 700, direction rtl, text-anchor middle), the copyright reads "© <year> برايد هاير. جميع الحقوق محفوظة."
 * /sa/en and /: the wordmark reads "PRIDE HIRE" and the copyright "© <year> Pride Hire." Everywhere: the wordmark SVG is the same height as the English one, fully on screen
 * (the Arabic text is narrower: natural letter proportions, centred), no sideways scroll, same outline (stroke-ink-700, no fill), and the footer links are present.
 */
const { spawn } = require('child_process');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9800 + Math.floor(Math.random() * 100);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0; const ok = (n, c, d = '') => { if (c) pass++; else { fail++; console.log('FAIL ', n, d); } };
(async () => {
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + PORT, '--user-data-dir=' + process.env.TEMP + '/edge-footer-' + PORT, 'about:blank'], { stdio: 'ignore' });
  try {
    let t; for (let i = 0; i < 40; i++) { try { t = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (t.length) break; } catch { /* retry */ } await sleep(500); }
    const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
    let id = 0; const pend = {}; ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
    const year = new Date().getFullYear();
    for (const w of [1440, 390]) for (const p of ['/sa/ar', '/sa/en', '/']) {
      const AR = p === '/sa/ar', tag = `${w}px ${p}`;
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 500 });
      await send('Page.navigate', { url: BASE + p }); await sleep(3000);
      const r = await send('Runtime.evaluate', { returnByValue: true, expression: `(async () => { await document.fonts.ready; const f = document.querySelector('footer'); const s = f && f.querySelector('svg.ph-wordmark'); const sh = s && Math.round(s.getBoundingClientRect().height); const tx = s && s.querySelector('text'); if (!f || !tx) return { err: 'no footer or wordmark' }; const b = tx.getBoundingClientRect(); const cs = getComputedStyle(tx); const copy = [...f.querySelectorAll('p')].map((x) => x.textContent.replace(/\\s+/g, ' ').trim()).find((x) => x.includes('©')) || ''; return { text: tx.textContent.trim(), kind: s.getAttribute('data-wordmark'), sh, cx: Math.round(b.left + b.width / 2), left: Math.round(b.left), width: Math.round(b.width), vw: innerWidth, overflow: document.documentElement.scrollWidth > innerWidth, links: f.querySelectorAll('a').length, fill: tx.getAttribute('fill'), stroke: tx.getAttribute('class'), weight: cs.fontWeight, family: cs.fontFamily, dir: tx.getAttribute('direction'), anchor: tx.getAttribute('text-anchor'), x: tx.getAttribute('x'), copy }; })()`, awaitPromise: true });
      const v = r.result.result.value || {};
      if (v.err) { ok(`${tag}: footer and wordmark exist`, false, v.err); continue; }
      ok(`${tag}: wordmark text`, v.text === (AR ? 'برايد هاير' : 'PRIDE HIRE'), v.text);
      ok(`${tag}: wordmark kind`, v.kind === (AR ? 'ar' : 'en'), v.kind);
      if (AR) { ok(`${tag}: Arabic wordmark is centred`, Math.abs(v.cx - w / 2) <= 16, `${v.cx} vs ${w / 2}`); ok(`${tag}: Arabic wordmark at least a quarter of the viewport wide`, v.width >= w * 0.25, `${v.width}`); }
      else ok(`${tag}: English wordmark at least 80% of the viewport width (container-limited at 390)`, w === 1440 ? v.width >= w * 0.8 : v.width >= v.vw - 60, `${v.width}/${v.vw}`);
      ok(`${tag}: wordmark SVG height is the English one (${w === 1440 ? 170 : 70}px + padding)`, Math.abs(v.sh - (w === 1440 ? 202 : 82)) <= 4, `${v.sh}`);
      ok(`${tag}: wordmark fully on screen`, v.left >= -2 && v.left + v.width <= w + 2, `${v.left}..${v.left + v.width}`);
      ok(`${tag}: no sideways scroll`, !v.overflow);
      ok(`${tag}: same outline (no fill, stroke-ink-700), weight 700`, v.fill === 'none' && /stroke-ink-700/.test(v.stroke || '') && String(v.weight) === '700', `${v.fill} ${v.stroke} ${v.weight}`);
      if (AR) ok(`${tag}: Arabic wordmark: Plex AR, direction rtl, text-anchor middle, x 50%`, /Plex AR/.test(v.family) && v.dir === 'rtl' && v.anchor === 'middle' && v.x === '50%', `${v.family} ${v.dir} ${v.anchor} ${v.x}`);
      ok(`${tag}: copyright line`, AR ? v.copy.startsWith(`© ${year} برايد هاير.`) && v.copy.includes('جميع الحقوق محفوظة.') : p === '/sa/en' ? v.copy.includes(`© ${year} Pride Hire.`) && v.copy.includes('All rights reserved.') : v.copy.includes(`© ${year} Pride Hire`), v.copy);
      ok(`${tag}: footer links present`, v.links > 10, v.links);
    }
    console.log(`\n${pass} passed, ${fail} failed`); process.exitCode = fail ? 1 : 0;
  } finally { proc.kill(); }
})();
