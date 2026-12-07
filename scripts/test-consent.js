#!/usr/bin/env node
/**
 * Browser test of the consent wiring (lib/consent.js) in headless Edge against a running build. It never sends a lead: calls to /api/contact, /api/audit and
 * /api/capi are replaced inside the page by a recorder that returns {ok:true}. Analytics requests are real network requests, observed through the DevTools protocol.
 *   node scripts/test-consent.js --url=http://localhost:3134
 * Policy under test: Decline = no non-essential tag, no server-side Meta conversion, ever; Saudi pages are opt-in (nothing until Accept); other markets keep
 * loading analytics after the first interaction until a choice is made; form delivery and market attribution never depend on consent.
 */
const { spawn } = require('child_process');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { if (c) { pass++; console.log('PASS  ' + n); } else { fail++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 400) + ']' : '')); } };
(async () => {
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=9555', '--user-data-dir=' + process.env.TEMP + '/edge-consent', 'about:blank'], { stdio: 'ignore' });
  let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch('http://127.0.0.1:9555/json/list')).json(); if (targets.length) break; } catch (e) {} await sleep(500); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {}; let reqs = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Network.requestWillBeSent') reqs.push(d.params.request.url); };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true })).result.result.value;
  await send('Network.enable'); await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__leads = []; const _f = window.fetch; window.fetch = function(u, o){ if (/\\/api\\/(contact|audit|capi)/.test(String(u))) { window.__leads.push({ url: String(u), body: o && o.body ? JSON.parse(o.body) : null }); return Promise.resolve(new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } })); } return _f.apply(this, arguments); };` });
  const tags = () => reqs.filter((u) => /googletagmanager\.com\/(gtm\.js|gtag\/js)|google-analytics\.com\/g\/collect|connect\.facebook\.net/.test(u)).length;
  const fresh = async (path) => { await send('Page.navigate', { url: BASE + '/robots.txt' }); await sleep(500); await ev('localStorage.clear(); sessionStorage.clear(); 1'); reqs = []; await send('Page.navigate', { url: BASE + path }); await sleep(2500); };
  const click = (label) => ev(`[...document.querySelectorAll('button')].find(b=>/^(${label})$/.test(b.textContent.trim())).click(); 1`);
  const dl = async (pred) => (await ev(`JSON.stringify((window.dataLayer||[]).filter(e=>${pred}).length)`)) | 0;
  const consentEntries = async () => JSON.parse(await ev(`JSON.stringify((window.dataLayer||[]).filter(e=>e&&e[0]==='consent').map(e=>e[1]+':'+JSON.stringify(e[2]).replace(/"/g,'')))`));
  const sendLead = async () => { await ev("(()=>{const set=(s,v)=>{const e=document.querySelector(s);const p=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}))};set('input[type=text]:not([aria-hidden])','Test Person');set('input[type=email]','test@example.com');set('textarea','This is only a test message');return 1})()"); await ev("document.querySelector('form button[type=submit]').click(); 1"); await sleep(1500); };
  const leads = async () => JSON.parse(await ev('JSON.stringify(window.__leads.map(l=>l.url.replace(/^.*\\/api\\//,"")))'));

  // 1. Saudi, undecided: opt-in, nothing loads
  await fresh('/sa/en'); await ev("window.dispatchEvent(new Event('scroll')); 1"); await sleep(6500);
  ok('Saudi, no choice yet: after a scroll and 6 s no GTM / GA / Meta request is made', tags() === 0, tags());
  const c1 = await consentEntries(); ok('Saudi, no choice yet: Consent Mode default is "denied"', c1.some((x) => /^default:.*analytics_storage:denied/.test(x) && /ad_storage:denied/.test(x)), c1.join(' | '));
  ok('Saudi, no choice yet: the cookie banner is showing', (await ev("/essential cookies/.test(document.body.innerText)")) === true);
  // 2. Saudi, Accept
  await click('Accept'); await sleep(4500);
  ok('Saudi, Accept: GTM loads straight away (and no direct gtag/js tag)', reqs.some((u) => /googletagmanager\.com\/gtm\.js/.test(u)) && !reqs.some((u) => /googletagmanager\.com\/gtag\/js/.test(u)), reqs.filter((u) => /googletagmanager/.test(u)).join(' | '));
  const c2 = await consentEntries(); ok('Saudi, Accept: Consent Mode update to "granted" is sent', c2.some((x) => /^update:.*analytics_storage:granted/.test(x) && /ad_storage:granted/.test(x)), c2.join(' | '));
  ok('Saudi, Accept: consent is stored as "accepted"', (await ev("localStorage.getItem('ph-cookie-consent')")) === 'accepted');
  await send('Page.navigate', { url: BASE + '/sa/en/contact' }); await sleep(3500); await ev("window.dispatchEvent(new Event('scroll')); 1"); await sleep(1500); await sendLead();
  const l2 = await leads(); ok('Saudi, accepted: form is delivered (/api/contact) and the server-side conversion route (/api/capi) is called', l2.includes('contact') && l2.includes('capi'), l2.join(','));
  // 3. Saudi, Decline
  await fresh('/sa/en/contact'); await sleep(1500); await click('Decline'); await ev("window.dispatchEvent(new Event('scroll')); 1"); await sleep(6500);
  ok('Saudi, Decline: no GTM / GA / Meta request, even after a scroll and 6 s', tags() === 0, tags());
  const c3 = await consentEntries(); ok('Saudi, Decline: Consent Mode update to "denied" is sent', c3.some((x) => /^update:.*analytics_storage:denied/.test(x)), c3.join(' | '));
  ok('Saudi, Decline: consent is stored as "declined"', (await ev("localStorage.getItem('ph-cookie-consent')")) === 'declined');
  await sendLead(); const l3 = await leads();
  ok('Saudi, declined: the enquiry is still delivered (/api/contact called)', l3.includes('contact'), l3.join(','));
  ok('Saudi, declined: the server-side Meta conversion (/api/capi) is NOT called', !l3.includes('capi'), l3.join(','));
  const lead3 = JSON.parse(await ev("JSON.stringify(window.__leads.find(l=>/contact/.test(l.url)).body)"));
  ok('Saudi, declined: the delivered enquiry still carries the lead market "sa"', lead3 && lead3.market === 'sa', JSON.stringify(lead3).slice(0, 200));
  ok('Saudi, declined: events are still kept in the page dataLayer (Contact, SubmitForm) with market, language and page', (await dl("e.event==='SubmitForm'&&e.market==='sa'&&e.language==='en-SA'&&e.page_path==='/sa/en/contact'&&!!e.event_id")) === 1);
  reqs = []; await send('Page.navigate', { url: BASE + '/sa/en' }); await sleep(2500); await ev("window.dispatchEvent(new Event('scroll')); 1"); await sleep(5500);
  ok('Saudi, declined earlier: a new page view still loads no tag', tags() === 0, tags());
  // 4. Global, undecided: current behaviour
  await fresh('/about'); await ev("window.dispatchEvent(new Event('scroll')); 1"); await sleep(5000);
  ok('Global page, no choice yet: analytics still load after the first interaction (unchanged behaviour)', reqs.some((u) => /googletagmanager\.com\/gtm\.js/.test(u)), reqs.filter((u) => /googletagmanager/.test(u)).join(' | '));
  // 5. Global, Decline
  await fresh('/about'); await sleep(1500); await click('Decline'); await ev("window.dispatchEvent(new Event('scroll')); 1"); await sleep(6000);
  ok('Global page, Decline: no GTM / GA / Meta request', tags() === 0, tags());
  // 6. Withdrawal: Accept, then Cookie settings -> Decline (page reloads, tags gone, cookies cleared); then Cookie settings -> Accept loads them again
  await fresh('/sa/en'); await sleep(1500); await click('Accept'); await sleep(3500);
  ok('Withdrawal: tags loaded after Accept (precondition)', reqs.some((u) => /googletagmanager\.com\/gtm\.js/.test(u)));
  await ev("document.cookie='_ga=GA1.1.1.1; path=/'; document.cookie='_gcl_au=1.1.1.1; path=/'; 1");
  ok('Withdrawal: the footer has a "Cookie settings" control', (await ev("[...document.querySelectorAll('footer button')].some(b=>/^Cookie settings$/.test(b.textContent.trim()))")) === true);
  await ev("[...document.querySelectorAll('footer button')].find(b=>/^Cookie settings$/.test(b.textContent.trim())).click(); 1"); await sleep(600);
  ok('Withdrawal: the banner reopens after Accept was stored', (await ev("/essential cookies/.test(document.body.innerText)")) === true);
  reqs = []; await click('Decline'); await sleep(3500);
  ok('Withdrawal: choice is now "declined"', (await ev("localStorage.getItem('ph-cookie-consent')")) === 'declined');
  ok('Withdrawal: analytics cookies (_ga, _gcl_au) are removed', (await ev("!/(^|; )(_ga|_gcl_au)=/.test(document.cookie)")) === true, await ev('document.cookie'));
  await ev("window.dispatchEvent(new Event('scroll')); 1"); await sleep(5000);
  ok('Withdrawal: after the reload no GTM / GA / Meta request is made', tags() === 0, reqs.filter((u) => /googletagmanager|google-analytics|facebook/.test(u)).join(' '));
  await ev("[...document.querySelectorAll('footer button')].find(b=>/^Cookie settings$/.test(b.textContent.trim())).click(); 1"); await sleep(600); reqs = [];
  await click('Accept'); await sleep(4000);
  ok('Withdrawal reversed: Accept after Decline loads GTM again', reqs.some((u) => /googletagmanager\.com\/gtm\.js/.test(u)));
  // 7. Arabic footer control and Escape
  await fresh('/sa/ar'); await sleep(1500); await click('رفض|قبول'); await sleep(500);
  ok('Arabic: the footer control is labelled in Arabic', (await ev("[...document.querySelectorAll('footer button')].some(b=>b.textContent.trim()==='إعدادات ملفات تعريف الارتباط')")) === true);
  await ev("[...document.querySelectorAll('footer button')].find(b=>b.textContent.trim()==='إعدادات ملفات تعريف الارتباط').click(); 1"); await sleep(500);
  ok('Arabic: the control reopens the banner', (await ev("!!document.querySelector('[role=dialog]')")) === true);
  await ev("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); 1"); await sleep(400);
  ok('Escape closes the reopened banner without changing the choice', (await ev("!document.querySelector('[role=dialog]')")) === true);
  // 8. Skip link
  for (const [path, label] of [['/sa/en', 'Skip to main content'], ['/sa/ar', 'انتقل إلى المحتوى الرئيسي'], ['/about', 'Skip to main content']]) {
    await fresh(path); await sleep(800);
    const r = JSON.parse(await ev(`JSON.stringify((()=>{const a=document.querySelector('a.skip-link');if(!a)return null;const first=document.body.querySelector('a,button');a.focus();const b=a.getBoundingClientRect();return {first:first===a,text:a.textContent.trim(),href:a.getAttribute('href'),visibleOnFocus:b.top>=0&&b.width>0,target:!!document.getElementById('main'),mains:document.querySelectorAll('main').length,active:document.activeElement===a}})())`));
    ok(`Skip link ${path}: first focusable element, "${label}", targets #main, visible on focus, one <main>`, r && r.first && r.text === label && r.href === '#main' && r.visibleOnFocus && r.target && r.mains === 1 && r.active, JSON.stringify(r));
  }
  ws.close(); proc.kill();
  console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
