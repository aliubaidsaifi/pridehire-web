#!/usr/bin/env node
/**
 * Paid landing pages (/lp/<slug>): every page answers 200 with a noindex robots tag, one H1, the lead form (twice: hero and closing band), phone / email / WhatsApp
 * links, FAQ schema; carries no named reviewers, no rating, no headline statistic and no result figure; and the form still submits (browser test): one POST to
 * /api/contact with the page's service, page path, name and phone, then Lead and SubmitForm events with an event id. The lead API is replaced inside the page by a
 * recorder, so no email or CRM entry is ever created.
 *   node scripts/test-lp.js --url=http://localhost:3134
 */
const { spawn } = require('child_process');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const SLUGS = ['website-development', 'graphic-design', 'business-automation', 'meta-ads', 'google-ads', 'seo'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { if (c) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 240) + ']' : '')); } };
(async () => {

  const BAD_CLAIMS = ['5.0', '100+', '5+ Years', 'Rated ·', 'Testimonials', 'What clients say', 'Results we', '100% of spend', 'under 2 seconds', 'Unlimited revisions', 'nearly doubled'];
  for (const s of SLUGS) {
    const r = await fetch(`${BASE}/lp/${s}`); const html = await r.text();
    const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
    ok(`${s}: 200`, r.status === 200, r.status);
    ok(`${s}: noindex robots tag`, /<meta name="robots" content="noindex/.test(html));
    ok(`${s}: one H1`, (html.match(/<h1[\s>]/g) || []).length === 1);
    ok(`${s}: the lead form is on the page twice (hero and closing band)`, (html.match(/Get my free quote/g) || []).length === 2);
    ok(`${s}: phone, email and WhatsApp links`, /href="tel:/.test(html) && /href="mailto:/.test(html) && /href="https:\/\/wa\.me\//.test(html));
    ok(`${s}: FAQ schema`, /"@type":"FAQPage"/.test(html));
    ok(`${s}: no testimonial or review markup (quotes, reviewer cards, star ratings, review schema)`, !/<blockquote|Testimonials|What (our )?clients say|out of 5 stars|\u2605\u2605|"@type":"Review"|aggregateRating/.test(html.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, '')));
    ok(`${s}: no rating, statistic, result figure or unverified promise`, !BAD_CLAIMS.some((n) => text.includes(n)), BAD_CLAIMS.filter((n) => text.includes(n)).join(','));
  }
  // browser: submit the form on two pages
  try { require('fs').rmSync(process.env.TEMP + '/edge-lp', { recursive: true, force: true }); } catch (e) { /* ignore */ } // fresh profile, removed BEFORE the browser starts
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=9778', '--user-data-dir=' + process.env.TEMP + '/edge-lp', 'about:blank'], { stdio: 'ignore' });
  let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch('http://127.0.0.1:9778/json/list')).json(); if (targets.length) break; } catch (e) {} await sleep(500); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result.result.value;
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  const FAKE = `window.__leads = []; const _f = window.fetch; window.fetch = function(u, o){ if (/\\/api\\/(contact|audit|capi)/.test(String(u))) { window.__leads.push({ url: String(u), body: o && o.body ? JSON.parse(o.body) : null }); return Promise.resolve(new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } })); } return _f.apply(this, arguments); }; 1`;
  const setVal = (sel, v) => `(()=>{const e=document.querySelector(${JSON.stringify(sel)}); if(!e) return false; const p=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(e, ${JSON.stringify(v)}); e.dispatchEvent(new Event('input',{bubbles:true})); return true})()`;
  for (const [slug, badge] of [['google-ads', 'Google Ads'], ['graphic-design', 'Graphic Design'], ['seo', 'SEO']]) {
    await send('Page.navigate', { url: 'http://localhost:3134/robots.txt'.replace('http://localhost:3134', BASE) }); await sleep(400); await ev('localStorage.clear(); 1');
    await send('Page.navigate', { url: `${BASE}/lp/${slug}` }); await sleep(1500);
    // the submit button is disabled until the page has hydrated (before that the browser would submit natively): wait for it, up to 30 s
    for (let i = 0; i < 60 && (await ev("(()=>{const b=document.querySelector('form button[type=submit]');return !!b&&!b.disabled})()")) !== true; i++) await sleep(500);
    await ev(FAKE);
    ok(`${slug}: the submit button is enabled once the page is ready`, (await ev("!document.querySelector('form button[type=submit]').disabled")) === true);
    // empty submit is refused client-side, nothing is sent, and each problem is shown inline
    await ev("document.querySelector('form button[type=submit]').click(); 1"); await sleep(400);
    ok(`${slug}: an empty form is refused and nothing is sent`, (await ev('window.__leads.length')) === 0 && /name and phone/i.test(await ev('document.body.innerText')));
    ok(`${slug}: inline errors appear next to the name and phone fields`, (await ev("(()=>{const e=[...document.querySelectorAll('form [role=alert]')].map(x=>x.textContent);return e.some(t=>/enter your name/i.test(t))&&e.some(t=>/enter your phone/i.test(t))&&document.querySelector('form input[type=tel]').getAttribute('aria-invalid')==='true'})()")) === true);
    // whitespace-only name and an invalid phone are refused too
    await ev(setVal('input[type=text]:not([aria-hidden])', '    ')); await ev(setVal('input[type=tel]', 'abc')); await ev("document.querySelector('form button[type=submit]').click(); 1"); await sleep(400);
    ok(`${slug}: a whitespace-only name and the phone "abc" are refused, nothing sent`, (await ev('window.__leads.length')) === 0 && /doesn.t look right/i.test(await ev('document.body.innerText')) && /enter your name/i.test(await ev('document.body.innerText')));
    await ev(setVal('input[type=text]:not([aria-hidden])', '')); await ev(setVal('input[type=tel]', ''));
    ok(`${slug}: form fields are filled`, (await ev(setVal('input[type=text]:not([aria-hidden])', 'Test Person'))) && (await ev(setVal('input[type=tel]', '+91 90000 00000'))) && (await ev(setVal('textarea', 'Test only'))));
    await ev("document.querySelector('form button[type=submit]').click(); 1"); await sleep(1500);
    const leads = JSON.parse(await ev('JSON.stringify(window.__leads.filter(l=>/api\\/contact/.test(l.url)))'));
    ok(`${slug}: exactly one POST to /api/contact`, leads.length === 1, JSON.stringify(leads).slice(0, 160));
    const b = (leads[0] && leads[0].body) || {};
    ok(`${slug}: payload carries the page's service, the name, the phone and the page path (no market)`, b.projectType === badge && b.name === 'Test Person' && /Landing page: /.test(b.message || '') && /\+91 90000 00000/.test(b.message || '') && /^\/lp\//.test(b.path || '') && !('market' in b) && (b.website || '') === '', JSON.stringify(b).slice(0, 200));
    const evs = JSON.parse(await ev(`JSON.stringify((window.dataLayer||[]).filter(e=>e.event==='Lead'||e.event==='SubmitForm').map(e=>({event:e.event,label:e.label,hasId:!!e.event_id,market:e.market})))`));
    ok(`${slug}: Lead and SubmitForm events are pushed with the service label and an event id`, evs.length === 2 && evs.every((e) => e.label === badge && e.hasId), JSON.stringify(evs));
    ok(`${slug}: the thank-you message is shown`, /Thank you, Test/.test(await ev('document.body.innerText')));
  }
  ws.close(); proc.kill();
  console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
