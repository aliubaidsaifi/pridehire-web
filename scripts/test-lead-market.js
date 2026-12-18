#!/usr/bin/env node
/**
 * LEAD MARKET in the notification email ("Market: ..." row, subject tag, Brevo tag). It must come ONLY from the page route:
 *   /sa/en (and /sa) -> Saudi Arabia (English) [SA-EN]   /sa/ar -> Saudi Arabia (Arabic) [SA-AR]   everything else -> India [IN]
 * never from a form field, a phone country code, a remembered "last market seen" or a value the browser claims.
 *
 *   node scripts/test-lead-market.js            (needs a production build: npm run build)
 *
 * 1. unit: lib/lead-market.js
 * 2. source: every form component posts the page path (no market), both API routes use the route-based market and the tagged subject
 * 3. server: starts `next start` on a free port with BREVO_API_URL pointing at a local fake mail server, then posts to /api/contact and /api/audit with
 *    forged markets, +966 / +91 phones, with and without a Referer, and checks the email the server actually sends
 * 4. browser: real Edge fills and submits EVERY form kind (contact, free audit, home / pricing / service-page CTA form, landing page) on India, /sa/en and /sa/ar pages,
 *    with the tab's remembered market poisoned to 'sa' on purpose (the old bug), and checks the email that arrives
 */
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0; const ok = (n, c, d = '') => { if (c) pass++; else { fail++; console.log('FAIL ', n, d); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

(async () => {
  // ---- 1. unit
  const L = await import('file:///' + path.join(root, 'lib/lead-market.js').replace(/\\/g, '/'));
  const T = (p) => L.leadMarketFromPath(p).tag;
  for (const [p, t] of [['/contact', 'IN'], ['/', 'IN'], ['/free-audit', 'IN'], ['/services/web-development', 'IN'], ['/lp/seo', 'IN'], ['/website-design-meerut', 'IN'], ['/in/contact', 'IN'], ['', 'IN'],
    ['/sa', 'SA-EN'], ['/sa/en', 'SA-EN'], ['/sa/en/contact', 'SA-EN'], ['/sa/en/free-audit?x=1', 'SA-EN'], ['/sa/ar', 'SA-AR'], ['/sa/ar/contact', 'SA-AR'], ['/sa/ar/web-development#a', 'SA-AR'],
    ['/sale', 'IN'], ['/saudi', 'IN'], ['/sa-en', 'IN'], ['/blog/sa/ar', 'IN']]) ok(`unit: ${p || '(empty)'} -> ${t}`, T(p) === t, T(p));
  ok('unit: labels', L.leadMarketFromPath('/contact').label === 'India' && L.leadMarketFromPath('/sa/en').label === 'Saudi Arabia (English)' && L.leadMarketFromPath('/sa/ar').label === 'Saudi Arabia (Arabic)');
  const req = (referer) => ({ headers: { get: (k) => (k === 'referer' ? referer : null) } });
  ok('unit: Referer wins over the body path', L.leadMarketFromRequest(req('https://www.pridehire.com/contact'), '/sa/ar/contact').tag === 'IN');
  ok('unit: body path is used only without a Referer', L.leadMarketFromRequest(req(null), '/sa/ar/contact').tag === 'SA-AR');
  ok('unit: nothing usable -> India', L.leadMarketFromRequest(req(null), undefined).tag === 'IN' && L.leadMarketFromRequest(req('not a url'), 42).tag === 'IN');
  ok('unit: subject starts with the tag', L.leadSubject(L.LEAD_MARKET.in, 'New enquiry — A') === '[IN] New enquiry — A' && L.leadSubject(L.LEAD_MARKET['sa-ar'], 'x').startsWith('[SA-AR] '));

  // ---- 2. source
  for (const f of ['components/ContactClient.js', 'components/FreeAuditClient.js', 'components/LeadForm.js']) {
    const s = read(f);
    ok(`source: ${f} posts the page path and no market`, /path: window\.location\.pathname/.test(s) && !/currentMarket/.test(s) && !/\bmarket:\s*(sa|currentMarket)/.test(s));
  }
  const apiForms = []; for (const d of ['components', 'app']) (function walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) walk(p); else if (/\.js$/.test(e.name) && /fetch\(\s*['"]\/api\/(contact|audit)['"]/.test(fs.readFileSync(p, 'utf8'))) apiForms.push(path.relative(root, p).replace(/\\/g, '/')); } })(path.join(root, d));
  ok('source: the forms that post to /api/contact or /api/audit are exactly the three known components', apiForms.sort().join(',') === 'components/ContactClient.js,components/FreeAuditClient.js,components/LeadForm.js', apiForms.join(','));
  for (const f of ['app/api/contact/route.js', 'app/api/audit/route.js']) {
    const s = read(f);
    ok(`source: ${f} derives the market from the route, ignores a body market, tags the subject`, /leadMarketFromRequest\(request, (data|d)\.path\)/.test(s) && /leadSubject\(lead,/.test(s) && !/\b(data|d)\.market\b/.test(s) && !/marketFromRequest\(/.test(s));
  }

  // ---- 3. server (fake mail server + real next start)
  const mails = []; const fake = http.createServer((rq, rs) => { let b = ''; rq.on('data', (c) => (b += c)); rq.on('end', () => { try { mails.push(JSON.parse(b)); } catch { /* ignore */ } rs.writeHead(201, { 'Content-Type': 'application/json' }); rs.end('{"messageId":"x"}'); }); });
  await new Promise((r) => fake.listen(0, '127.0.0.1', r)); const fakePort = fake.address().port;
  const PORT = 3140 + Math.floor(Math.random() * 50);
  const srv = spawn(process.execPath, [path.join(root, 'node_modules/next/dist/bin/next'), 'start', '-p', String(PORT)], { cwd: root, stdio: 'ignore', env: { ...process.env, BREVO_API_KEY: 'test-key', BREVO_API_URL: `http://127.0.0.1:${fakePort}/v3/smtp/email`, CONTACT_TO_EMAIL: 'team@example.test', NODE_ENV: 'production' } });
  const BASE = `http://127.0.0.1:${PORT}`;
  let edge = null;
  try {
    for (let i = 0; i < 60; i++) { try { if ((await fetch(BASE + '/')).ok) break; } catch { /* wait */ } await sleep(1000); }
    const notify = () => mails.filter((m) => (m.to || []).some((t) => t.email === 'team@example.test'));
    const post = async (api, body, referer) => { const before = notify().length; const r = await fetch(BASE + api, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(referer ? { Referer: BASE + referer } : {}) }, body: JSON.stringify(body) }); await sleep(150); const n = notify(); return { status: r.status, mail: n.length > before ? n[n.length - 1] : null }; };
    const contact = (over = {}) => ({ name: 'Lead Test', email: 'lead@example.com', phone: '+919876543210', message: 'Hello, I need a website.', projectType: 'Website', ...over });
    const audit = (over = {}) => ({ name: 'Lead Test', email: 'lead@example.com', phone: '+919876543210', businessName: 'Biz', ...over });
    const cases = [
      // [label, api, referer path, body overrides, expected tag, expected label]
      ['India /contact, body claims sa', '/api/contact', '/contact', { market: 'sa' }, 'IN', 'India'],
      ['India /contact, +966 phone', '/api/contact', '/contact', { phone: '+966501234567' }, 'IN', 'India'],
      ['India /contact, body path claims /sa/ar (Referer wins)', '/api/contact', '/contact', { path: '/sa/ar/contact', market: 'sa' }, 'IN', 'India'],
      ['India service page', '/api/contact', '/services/web-development', { market: 'sa' }, 'IN', 'India'],
      ['India home', '/api/contact', '/', { market: 'sa' }, 'IN', 'India'],
      ['/sa/en/contact, body claims in', '/api/contact', '/sa/en/contact', { market: 'in', phone: '+919876543210' }, 'SA-EN', 'Saudi Arabia (English)'],
      ['/sa/en service page', '/api/contact', '/sa/en/web-development', { market: 'global' }, 'SA-EN', 'Saudi Arabia (English)'],
      ['/sa/ar/contact, body claims in', '/api/contact', '/sa/ar/contact', { market: 'in' }, 'SA-AR', 'Saudi Arabia (Arabic)'],
      ['/sa/ar home', '/api/contact', '/sa/ar', {}, 'SA-AR', 'Saudi Arabia (Arabic)'],
      ['no Referer, body path /sa/ar', '/api/contact', null, { path: '/sa/ar/contact' }, 'SA-AR', 'Saudi Arabia (Arabic)'],
      ['no Referer, body path /sa/en', '/api/contact', null, { path: '/sa/en/contact' }, 'SA-EN', 'Saudi Arabia (English)'],
      ['no Referer, no path, body market sa -> India', '/api/contact', null, { market: 'sa' }, 'IN', 'India'],
      ['no Referer, nothing -> India', '/api/contact', null, {}, 'IN', 'India'],
    ];
    for (const [label, api, ref, over, tag, lab] of cases) for (const kind of ['contact', 'audit']) {
      const a = kind === 'contact' ? '/api/contact' : '/api/audit';
      const r = await post(a, (kind === 'contact' ? contact : audit)(over), ref);
      const subj = r.mail && r.mail.subject || '';
      const html = r.mail && r.mail.htmlContent || '';
      ok(`server ${kind}: ${label}: sent (200)`, r.status === 200 && !!r.mail, `${r.status}`);
      ok(`server ${kind}: ${label}: subject starts with [${tag}]`, subj.startsWith(`[${tag}] `), subj);
      ok(`server ${kind}: ${label}: Market row is "${lab}"`, kind === 'contact' ? html.includes(`<b>${lab}</b>`) : html.includes(`<b>Market:</b> ${lab}`), html.slice(0, 200));
      ok(`server ${kind}: ${label}: Brevo tag market-${tag.toLowerCase()}`, (r.mail && r.mail.tags || []).includes(`market-${tag.toLowerCase()}`), JSON.stringify(r.mail && r.mail.tags));
    }

    // ---- 4. browser: fill and submit every form kind, with the old bug's precondition (remembered market = sa)
    const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'; const DP = 9900 + Math.floor(Math.random() * 90);
    edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + DP, '--user-data-dir=' + process.env.TEMP + '/edge-leadmarket-' + DP, 'about:blank'], { stdio: 'ignore' });
    let t; for (let i = 0; i < 40; i++) { try { t = await (await fetch(`http://127.0.0.1:${DP}/json/list`)).json(); if (t.length) break; } catch { /* retry */ } await sleep(500); }
    const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
    let id = 0; const pend = {}; ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async (expression) => (await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression })).result.result.value;
    const FILL = `(async () => {
      const forms = [...document.querySelectorAll('form')].filter((f) => f.querySelector('button[type=submit]') && !f.closest('[aria-hidden=true]') && !/search/i.test(f.getAttribute('aria-label') || ''));
      const f = forms[0]; if (!f) return 'no form';
      f.scrollIntoView(); const set = (el, v) => { const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
      for (const el of f.querySelectorAll('input,textarea,select')) {
        if (el.tabIndex === -1 && el.type === 'text') continue; // honeypot
        const hint = ((el.name || '') + ' ' + (el.id || '') + ' ' + (el.placeholder || '') + ' ' + (el.autocomplete || '')).toLowerCase();
        if (el.type === 'email') set(el, 'lead@example.com');
        else if (el.type === 'tel') set(el, '+966501234567');
        else if (el.tagName === 'TEXTAREA') set(el, 'I need a website for my shop.');
        else if (el.tagName === 'SELECT') { const o = [...el.options].find((x) => x.value) ; if (o) set(el, o.value); }
        else if (el.type === 'radio') { if (!f.querySelector('input[type=radio]:checked')) el.click(); }
        else if (el.type === 'checkbox') { if (!el.checked) el.click(); }
        else if (el.type === 'url') set(el, 'https://example.com');
        else if (el.type === 'text') set(el, /business|company|brand|shop/.test(hint) ? 'Test Business' : 'Lead Test');
      }
      await new Promise((r) => setTimeout(r, 300));
      f.querySelector('button[type=submit]').click(); return 'submitted';
    })()`;
    const pages = ['/contact', '/free-audit', '/', '/pricing', '/services/web-development', '/lp/website-development', '/sa/en', '/sa/en/contact', '/sa/en/free-audit', '/sa/en/web-development', '/sa/en/pricing', '/sa/ar', '/sa/ar/contact', '/sa/ar/free-audit', '/sa/ar/web-development'];
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    for (const p of pages) {
      const want = L.leadMarketFromPath(p);
      for (const poison of ['sa', 'none']) {
        await send('Page.navigate', { url: BASE + '/robots.txt' }); await sleep(300);
        await ev(poison === 'sa' ? `sessionStorage.setItem('ph-market','sa')` : `sessionStorage.clear()`); // the old bug: the tab "remembers" a Saudi page
        await send('Page.navigate', { url: BASE + p }); await sleep(2500);
        await ev(poison === 'sa' ? `sessionStorage.setItem('ph-market','sa')` : `true`);
        const before = notify().length;
        const r = await ev(FILL);
        for (let i = 0; i < 20 && notify().length === before; i++) await sleep(300);
        const n = notify(); const m = n.length > before ? n[n.length - 1] : null;
        const tag = `browser ${p} (remembered market: ${poison})`;
        ok(`${tag}: form found and submitted`, r === 'submitted', r);
        ok(`${tag}: an email was sent`, !!m, 'no email');
        if (m) {
          ok(`${tag}: subject starts with [${want.tag}]`, m.subject.startsWith(`[${want.tag}] `), m.subject);
          ok(`${tag}: Market row is ${want.label} (phone was +966, still ${want.label})`, m.htmlContent.includes(want.label) && !(want.tag === 'IN' && /Saudi Arabia/.test(m.htmlContent.replace(/\+966[0-9]*/g, ''))), m.htmlContent.slice(0, 160));
        }
      }
    }
  } finally {
    try { if (edge) edge.kill(); } catch { /* ignore */ }
    try { srv.kill(); } catch { /* ignore */ }
    fake.close();
  }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
