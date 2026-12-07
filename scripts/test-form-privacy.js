#!/usr/bin/env node
/**
 * Privacy test for the form events, in headless Edge against a running build. It NEVER sends a lead: the page's fetch to /api/contact, /api/audit and /api/capi is
 * replaced inside the page by a recorder that returns {ok:true}.
 * Every form is filled with unique, recognisable values and submitted: the Saudi contact and free-audit forms (English and Arabic), the global contact and
 * free-audit forms, and the paid landing-page form. The test then FAILS if
 *   - any dataLayer entry (not only the form events) contains the submitted name, email, phone (any formatting), business name, URL or message text, or
 *   - a form event (Lead, Contact, SubmitForm, AuditRequest) carries any key other than event, event_id, market, language, page_path, label, service, location, or
 *   - the expected form events were not pushed at all (so the test cannot pass by doing nothing), or
 *   - the body sent to /api/capi (server-side conversions) contains any submitted value.
 *
 * HOW TO RUN (Git Bash, from the project folder). The test needs a running preview with the Arabic pages on, so start that first:
 *   1. bash scripts/rc-preview.sh                          (builds a throw-away copy with Arabic on and serves it on http://localhost:3134; takes a few minutes;
 *                                                           lib/markets.js is restored afterwards)
 *   2. node scripts/test-form-privacy.js                   (or: node scripts/test-form-privacy.js --url=http://localhost:3134)
 * If no server answers at the URL, or the Arabic pages are not on, the test stops at once and says which command to run.
 */
const { spawn } = require('child_process');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { if (c) { pass++; console.log('PASS  ' + n); } else { fail++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 600) + ']' : '')); } };

const V = { name: 'Zedrick Privatetest', email: 'zedrick.privatetest@example.org', phone: '+91 98123 45670', business: 'Quokka Privacy Traders', url: 'https://quokka-privacy.example.net', message: 'Confidential brief about quokka widgets 7731' };
const SECRETS = [V.name, 'Zedrick', 'Privatetest', V.email, 'zedrick.privatetest', V.business, 'Quokka', 'quokka-privacy', 'quokka widgets', '7731', '9812345670', V.phone, '98123 45670'];
const ALLOWED = new Set(['event', 'event_id', 'market', 'language', 'page_path', 'label', 'service', 'location']);
const FORM_EVENTS = ['Lead', 'Contact', 'SubmitForm', 'AuditRequest'];
const PAGES = [
  { path: '/sa/en/contact', events: ['Contact', 'SubmitForm'] },
  { path: '/sa/ar/contact', events: ['Contact', 'SubmitForm'] },
  { path: '/sa/en/free-audit', events: ['AuditRequest', 'SubmitForm'] },
  { path: '/sa/ar/free-audit', events: ['AuditRequest', 'SubmitForm'] },
  { path: '/contact', events: ['Contact', 'SubmitForm'] },
  { path: '/free-audit', events: ['AuditRequest', 'SubmitForm'] },
  { path: '/lp/website-development', events: ['Lead', 'SubmitForm'] },
  { path: '/', events: ['Lead', 'SubmitForm'] }, // home page: the inline lead form in the closing panel
];

const START = 'bash scripts/rc-preview.sh   (then re-run this test)';
const stop = (msg) => { console.log('FAIL  ' + msg); console.log('\n0 tests run'); process.exit(2); };
(async () => {
  // preflight: refuse to run against a missing server or a build without the Arabic pages, instead of reporting "no form" on every page
  for (const p of ['/sa/en/contact', '/sa/ar/contact']) {
    let r; try { r = await fetch(BASE + p, { signal: AbortSignal.timeout(20000) }); } catch (e) { stop(`Server not reachable at ${BASE} \u2014 start it with: ${START}`); }
    if (r.status !== 200) stop(`${BASE}${p} answered ${r.status}, not 200: the server is not the preview with the Arabic pages on \u2014 start it with: ${START}`);
  }
  try { require('fs').rmSync(process.env.TEMP + '/edge-privacy', { recursive: true, force: true }); } catch (e) { /* ignore */ }
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=9778', '--user-data-dir=' + process.env.TEMP + '/edge-privacy', 'about:blank'], { stdio: 'ignore' });
  let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch('http://127.0.0.1:9778/json/list')).json(); if (targets.length) break; } catch (e) { /* retry */ } await sleep(500); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result.result.value;
  await send('Network.enable'); await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

  const FAKE = `window.__leads = []; const _f = window.fetch; window.fetch = function(u, o){ if (/\\/api\\/(contact|audit|capi)/.test(String(u))) { window.__leads.push({ url: String(u), raw: o && o.body ? String(o.body) : '' }); return Promise.resolve(new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } })); } return _f.apply(this, arguments); }; 1`;
  // fills every visible field of the first form with the unique values (set through the native setter so React sees it)
  const FILL = `(()=>{ const V=${JSON.stringify(V)}; const form=document.querySelector('form'); if(!form) return 'no form'; const set=(e,v)=>{ const p=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:e.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(e,v); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); };
    let n=0; for (const e of form.querySelectorAll('input,textarea')) { if (e.type==='hidden'||e.type==='checkbox'||e.type==='radio'||e.getAttribute('aria-hidden')==='true'||e.tabIndex===-1) continue; const ph=(e.placeholder||''); let v;
      if (e.type==='email') v=V.email; else if (e.type==='tel') v=V.phone; else if (e.tagName==='TEXTAREA') v=V.message; else if (e.type==='url'||/https?:|www\\.|\\.com/i.test(ph)) v=V.url; else v = n===0 ? V.name : V.business; if (e.type==='text'||e.type==='email'||e.type==='tel'||e.type==='url'||e.tagName==='TEXTAREA') { set(e,v); n++; } }
    return 'filled '+n; })()`;

  for (const pg of PAGES) {
    await send('Page.navigate', { url: BASE + pg.path }); await sleep(3000); await ev(FAKE);
    // the submit button stays disabled until the page is hydrated: wait up to 30 s
    for (let i = 0; i < 60 && (await ev("(()=>{const b=document.querySelector('form button[type=submit]');return !!b&&!b.disabled})()")) !== true; i++) await sleep(500);
    const filled = await ev(FILL);
    await ev("document.querySelector('form button[type=submit]').click(); 1"); await sleep(2000);
    const dl = JSON.parse(await ev('JSON.stringify(window.dataLayer||[])'));
    const text = JSON.stringify(dl).toLowerCase();
    const leaked = SECRETS.filter((s) => text.includes(s.toLowerCase()));
    ok(`${pg.path}: form filled and submitted (${filled})`, /^filled [1-9]/.test(String(filled)), filled);
    const formEvents = dl.filter((e) => FORM_EVENTS.includes(e.event));
    ok(`${pg.path}: the expected form events were pushed (${pg.events.join(', ')})`, pg.events.every((n) => formEvents.some((e) => e.event === n)), formEvents.map((e) => e.event).join(','));
    ok(`${pg.path}: no dataLayer entry contains the submitted name, email, phone, business name, URL or message`, leaked.length === 0, 'found: ' + leaked.join(', '));
    const extra = [...new Set(formEvents.flatMap((e) => Object.keys(e)).filter((k) => !ALLOWED.has(k)))];
    ok(`${pg.path}: form events carry only event, event_id, market, language, page_path, label, service, location`, extra.length === 0, 'extra keys: ' + extra.join(', '));
    const capi = (await ev('JSON.stringify(window.__leads.filter(l=>/api\\/capi/.test(l.url)).map(l=>l.raw))')) || '[]';
    const capiLeak = SECRETS.filter((s) => capi.toLowerCase().includes(s.toLowerCase()));
    ok(`${pg.path}: nothing submitted is sent to /api/capi (server-side conversions)`, capiLeak.length === 0, 'found: ' + capiLeak.join(', '));
  }
  ws.close(); proc.kill();
  console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
