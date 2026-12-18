#!/usr/bin/env node
/**
 * Browser test of the lead forms, lead attribution and the GA4 / GTM wiring, in headless Edge against a running build. It NEVER sends a lead: the page's fetch to
 * /api/contact and /api/audit is replaced inside the page by a recorder that returns {ok:true}, so no email and no CRM entry is created. (Analytics requests are
 * real: the page loads GTM and GA like any visitor, so a small number of page-view hits from localhost reach the property; filter by hostname.)
 *   node scripts/test-lead-analytics.js --url=http://localhost:3134
 */
const { spawn } = require('child_process');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { if (c) { pass++; console.log('PASS  ' + n); } else { fail++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 900) + ']' : '')); } };
(async () => {
  // Fresh browser profile AND debugging port every run: a headless Edge left over from an earlier run (Windows does not always end its child processes) can keep the old profile
  // locked and the old port bound, and the test then talked to that stale browser with consent already stored (seen 2026-12-05: GTM requested before any interaction).
  const RUN = process.pid, PORT = 9800 + (RUN % 150), PROFILE = process.env.TEMP + '/edge-lead-' + RUN;
  try { require('fs').rmSync(PROFILE, { recursive: true, force: true }); } catch (e) { /* ignore */ }
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + PORT, '--user-data-dir=' + PROFILE, 'about:blank'], { stdio: 'ignore' });
  let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch('http://127.0.0.1:' + PORT + '/json/list')).json(); if (targets.length) break; } catch (e) {} await sleep(500); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {}; let reqs = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Network.requestWillBeSent') reqs.push(d.params.request.url); else if (d.method === 'Network.responseReceived') { const u = d.params.response.url; if (/googletagmanager\.com\/(gtm|gtag)|google-analytics\.com\/g\/collect/.test(u)) reqs.push('RESP ' + d.params.response.status + ' ' + u); } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result.result.value;
  await send('Network.enable'); await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  const FAKE = `window.__leads = []; const _f = window.fetch; window.fetch = function(u, o){ if (/\\/api\\/(contact|audit|capi)/.test(String(u))) { window.__leads.push({ url: String(u), body: o && o.body ? JSON.parse(o.body) : null }); return Promise.resolve(new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } })); } return _f.apply(this, arguments); }; 1`;
  const setVal = (sel, v) => `(()=>{const e=document.querySelector(${JSON.stringify(sel)}); if(!e) return false; const p=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:e.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(e, ${JSON.stringify(v)}); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); return true})()`;

  // ---- GA4 / GTM wiring on a Saudi page
  await send('Page.navigate', { url: BASE + '/sa/en' }); await sleep(2500);
  // wait (up to 20 s) until the page is hydrated and the cookie banner is showing, so a slow or busy machine cannot make the test click too early
  for (let i = 0; i < 40 && !(await ev("[...document.querySelectorAll('button')].some(b=>/^Accept$/.test(b.textContent.trim()))")); i++) await sleep(500);
  const pre = reqs.filter((u) => /googletagmanager\.com\/(gtm|gtag)/.test(u)).length;
  ok('before any interaction no GTM / gtag script has been requested', pre === 0, pre);
  // Saudi pages are opt-in (lib/consent.js): the visitor accepts the cookie banner, and only then do GTM and GA load
  await ev("[...document.querySelectorAll('button')].find(b=>/^Accept$/.test(b.textContent.trim())).click(); 1"); await sleep(6000);
  const seen = (re) => reqs.some((u) => re.test(u));
  ok('after Accept gtm.js is requested and answered', seen(/^RESP 200 .*googletagmanager\.com\/gtm\.js/) || seen(/googletagmanager\.com\/gtm\.js\?id=GTM-/), reqs.filter((u) => /gtm\.js/.test(u)).join(' | '));
  ok('no direct GA4 tag: gtag/js is never requested (GA4 is configured inside GTM only)', !reqs.some((u) => /gtag\/js/.test(u)), reqs.filter((u) => /gtag/.test(u)).join(' | '));
  ok('the GTM loader exists and there is no ga4-loader', (await ev("!!document.getElementById('gtm-loader') && !document.getElementById('ga4-loader')")) === true);
  // Google's own side can be slow: in 1 of 8 measured runs the GA4 library answered after 14 s instead of about 1 s (the hit still follows it). Poll up to 20 s.
  for (let i = 0; i < 28 && !reqs.some((u) => /google-analytics\.com\/g\/collect/.test(u) && !/^RESP/.test(u)); i++) await sleep(500);
  const collect = reqs.filter((u) => /google-analytics\.com\/g\/collect/.test(u) && !/^RESP/.test(u)).map((u) => ({ tid: (u.match(/[?&]tid=([^&]+)/) || [])[1], en: decodeURIComponent((u.match(/[?&]en=([^&]+)/) || [])[1] || '') }));
  ok('GA4 hits are sent to google-analytics.com/g/collect', collect.length > 0 && collect.every((c) => /^G-/.test(c.tid || '')), JSON.stringify(collect));
  console.log('INFO  GA4 hits seen: ' + collect.map((c) => `${c.tid} event "${c.en}"`).join(' ; '));
  console.log('INFO  measurement IDs seen: ' + [...new Set(collect.map((c) => c.tid))].join(', ') + ' (sent by the GTM container; the site itself loads no GA4 tag)');
  const dl = JSON.parse(await ev('JSON.stringify((window.dataLayer||[]).map(e=>e.event||Object.keys(e)[0]))'));
  ok('dataLayer holds the page-tracking and GTM start events', dl.includes('gtm.js') && dl.length >= 3, dl.join(','));
  await ev(`(()=>{const a=document.querySelector('a[href*="wa.me"]'); a.addEventListener('click',e=>e.preventDefault(),true); a.click(); return 1})()`); await sleep(500);
  const wa = JSON.parse(await ev(`JSON.stringify((window.dataLayer||[]).filter(e=>e.event==='WhatsAppClick'))`));
  ok('a WhatsApp click pushes WhatsAppClick with market "sa" and a location', wa.length === 1 && wa[0].market === 'sa' && !!wa[0].location, JSON.stringify(wa));
  const cta = JSON.parse(await ev(`(()=>{const a=document.querySelector('main a.btn-dark'); const href=a.getAttribute('href'); a.addEventListener('click',e=>e.preventDefault(),true); a.click(); return JSON.stringify({href, ev:(window.dataLayer||[]).filter(e=>e.event==='QuoteClick')})})()`));
  ok('the quote button pushes QuoteClick with market "sa" and links to the Saudi contact page', cta.ev.length === 1 && cta.ev[0].market === 'sa' && /^\/sa\/en\/contact$/.test(cta.href), JSON.stringify(cta));

  // ---- contact form (no real send)
  await send('Page.navigate', { url: BASE + '/sa/en/contact' }); await sleep(3500); await ev(FAKE);
  ok('contact form: fields exist', (await ev(setVal('input[type=text]:not([aria-hidden])', 'Test Person'))) && (await ev(setVal('input[type=email]', 'test@example.com'))) && (await ev(setVal('textarea', 'This is only a test message'))));
  const opts = JSON.parse(await ev("JSON.stringify([...document.querySelectorAll('select option')].map(o=>o.value))"));
  ok('contact form: the four approved categories are the service options', opts.length === 4 && opts[0] === 'Website & Software Development' && opts[3] === 'Creative & Branding Solutions', opts.join(' | '));
  await ev(setVal('select', 'SEO & Digital Growth')); await ev("document.querySelector('form button[type=submit]').click(); 1"); await sleep(1500);
  const lead = JSON.parse(await ev('JSON.stringify(window.__leads.filter(l=>/api\\/contact/.test(l.url)))'));
  ok('contact form: exactly one POST to /api/contact', lead.length === 1, JSON.stringify(lead).slice(0, 200));
  const b = lead[0] && lead[0].body || {};
  ok('contact form payload carries the page path "/sa/en/contact" (no market), the chosen category, name, email, message, and an empty honeypot', b.path === '/sa/en/contact' && !('market' in b) && b.projectType === 'SEO & Digital Growth' && b.name === 'Test Person' && b.email === 'test@example.com' && /only a test/.test(b.message || '') && (b.website || '') === '', JSON.stringify(b).slice(0, 220));
  const evs = JSON.parse(await ev(`JSON.stringify((window.dataLayer||[]).filter(e=>e.event==='Contact'||e.event==='SubmitForm').map(e=>({event:e.event,market:e.market,hasId:!!e.event_id})))`));
  ok('contact form: Contact and SubmitForm events are pushed with market "sa" and an event id', evs.length === 2 && evs.every((e) => e.market === 'sa' && e.hasId), JSON.stringify(evs));
  ok('contact form: the success message replaces the form', (await ev("!document.querySelector('form')")) === true);
  const capi = JSON.parse(await ev('JSON.stringify(window.__leads.filter(l=>/api\\/capi/.test(l.url)).map(l=>l.body&&l.body.event||null))'));
  ok('server-side conversion route (/api/capi) is called for the lead events', capi.length >= 1, JSON.stringify(capi));

  // ---- free audit form (no real send)
  await send('Page.navigate', { url: BASE + '/sa/en/free-audit' }); await sleep(3500); await ev(FAKE);
  const aopts = JSON.parse(await ev("JSON.stringify([...document.querySelectorAll('select option, [role=option], button[data-service], label input[type=radio]')].map(o=>o.value||o.textContent.trim()))"));
  ok('free-audit form: the four approved categories are offered as service options', ['Website & Software Development', 'SEO & Digital Growth', 'Performance Marketing & Lead Generation', 'Creative & Branding Solutions'].every((c) => aopts.some((v) => v === c || String(v).includes(c))), aopts.join(' | '));
  await ev(setVal('input[type=email]', 'audit@example.com')); await ev(setVal('input[placeholder*="."], input[type=text]:not([aria-hidden])', 'https://example.com'));
  await ev("document.querySelector('form button[type=submit]').click(); 1"); await sleep(1500);
  const al = JSON.parse(await ev('JSON.stringify(window.__leads.filter(l=>/api\\/audit/.test(l.url)))'));
  ok('free-audit form: exactly one POST to /api/audit with the page path "/sa/en/free-audit" (no market)', al.length === 1 && al[0].body && /^\/sa\/en\/free-audit$/.test(al[0].body.path || '') && !('market' in al[0].body), JSON.stringify(al).slice(0, 220));
  const adl = JSON.parse(await ev(`JSON.stringify((window.dataLayer||[]).filter(e=>e.event==='AuditRequest'||e.event==='SubmitForm').map(e=>({event:e.event,market:e.market,label:e.label,service:e.service,hasEmail:'email' in e})))`));
  ok('free-audit form: pushes AuditRequest and SubmitForm to the dataLayer (market sa, label, service, no email or phone)', adl.length === 2 && adl.some((e) => e.event === 'AuditRequest') && adl.every((e) => e.market === 'sa' && e.label === 'Free audit' && !!e.service && !e.hasEmail), JSON.stringify(adl));  ws.close(); proc.kill();
  console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
