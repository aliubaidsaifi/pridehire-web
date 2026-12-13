/* Services mega menu in a REAL browser (headless Edge over the DevTools protocol): on /, /sa/en and /sa/ar at 1440 and 1024 px (and the mobile accordions at 390 px).
 *   node scripts/test-mega-menu.js --url=http://localhost:3134        (any server that serves /, /sa/en and /sa/ar)
 * Per route and width it checks, with real mouse and keyboard events: hover opens the panel; click opens and closes it; Tab from the Services link moves focus into the panel; Escape closes it
 * and returns focus to the toggle; the open panel is FULLY inside the viewport and not covered or clipped by anything else (elementFromPoint at its corners and centre); the page has no
 * horizontal overflow (document width = viewport width) closed and open; in RTL (/sa/ar) the columns flow right to left. At 390 px the mobile menu accordions open and close. */
const { spawn } = require('child_process');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '').slice(6)) || 'http://localhost:3134';
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const ROUTES = ['/', '/sa/en', '/sa/ar'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 260) + ']' : '')); } };

(async () => {
  const port = 9860 + (process.pid % 90);
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=' + port, '--user-data-dir=' + process.env.TEMP + '/edge-mega-' + process.pid, 'about:blank'], { stdio: 'ignore' });
  let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); if (targets.length) break; } catch (e) { /* retry */ } await sleep(500); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => { const r = (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result; return r.result ? r.result.value : undefined; };
  const move = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  const click = async (x, y) => { await move(x, y); await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 }); };
  const key = async (k, code, vk) => { await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: k, code, windowsVirtualKeyCode: vk }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk }); };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.navigate', { url: BASE + '/robots.txt' }); await sleep(800);
  await ev("localStorage.setItem('ph-cookie-consent','declined'); 1"); // no cookie banner in the way

  // state of the panel and of the page, read in the browser
  const STATE = `(() => {
    const p = document.getElementById('mega-services'), t = document.getElementById('mega-toggle');
    const cs = p ? getComputedStyle(p) : null, r = p ? p.getBoundingClientRect() : null, iw = window.innerWidth, ih = window.innerHeight;
    const pts = r ? [[r.left + 8, r.top + 8], [r.right - 8, r.top + 8], [r.left + 8, r.bottom - 8], [r.right - 8, r.bottom - 8], [(r.left + r.right) / 2, (r.top + r.bottom) / 2]] : [];
    const covered = pts.filter(([x, y]) => { const el = document.elementFromPoint(x, y); return !(el && p.contains(el)); }).length;
    const cols = p ? [...p.querySelectorAll('.grid > div > a')].map((a) => a.getBoundingClientRect()) : [];
    return JSON.stringify({ open: !!t && t.getAttribute('aria-expanded') === 'true', vis: cs && cs.visibility, op: cs && Number(cs.opacity), left: r && Math.round(r.left), right: r && Math.round(r.right), top: r && Math.round(r.top), bottom: r && Math.round(r.bottom), iw, ih,
      cw: document.documentElement.clientWidth, dw: document.documentElement.scrollWidth, bw: document.body.scrollWidth, covered, nCols: cols.length, firstLeft: cols[0] && Math.round(cols[0].left), lastLeft: cols.length && Math.round(cols[cols.length - 1].left),
      active: document.activeElement && (document.activeElement.id || document.activeElement.tagName), inPanel: !!p && p.contains(document.activeElement), onToggle: document.activeElement === t, dir: document.documentElement.dir });
  })()`;
  const st = async () => JSON.parse(await ev(STATE));
  const centre = async (sel) => JSON.parse(await ev(`(() => { const e = document.querySelector('${sel}'); if (!e) return 'null'; const r = e.getBoundingClientRect(); return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); })()`));

  for (const w of [1440, 1024]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: false });
    for (const route of ROUTES) {
      const tag = `${route} @${w}`;
      await send('Page.navigate', { url: BASE + route }); await sleep(3500);
      await ev('document.fonts.ready.then(() => 1)');
      let s = await st();
      ok(`${tag}: closed: no horizontal overflow (document width = viewport width ${s.cw})`, s.dw <= s.cw && s.bw <= s.cw, `scrollWidth ${s.dw}, body ${s.bw}, client ${s.cw}`);
      ok(`${tag}: closed: panel is hidden and not focusable by accident`, s.vis === 'hidden' || s.op === 0, JSON.stringify([s.vis, s.op]));
      const tc = await centre('#mega-toggle');
      ok(`${tag}: the Services toggle exists`, !!tc, '');
      if (!tc) continue;

      // ---- hover
      for (let k = 0; k < 4; k++) { await move(5, 600); await sleep(300); await move(tc.x, tc.y); await sleep(700); s = await st(); if (s.open) break; await sleep(1500); } // (a cold production page may still be hydrating: retry the hover)
      s = await st();
      ok(`${tag}: hover opens the panel (visible, opaque)`, s.open && s.vis === 'visible' && s.op >= 0.99, JSON.stringify(s));
      ok(`${tag}: open panel is fully inside the viewport (left ${s.left}, right ${s.right}, top ${s.top}, bottom ${s.bottom} of ${s.iw}x${s.ih})`, s.left >= 0 && s.right <= s.cw && s.top >= 0 && s.bottom <= s.ih);
      ok(`${tag}: open panel is not covered or clipped (corners and centre hit the panel)`, s.covered === 0, `${s.covered} of 5 points are not the panel`);
      ok(`${tag}: open: no horizontal overflow`, s.dw <= s.cw && s.bw <= s.cw, `scrollWidth ${s.dw}, client ${s.cw}`);
      ok(`${tag}: four columns shown, ${s.dir === 'rtl' ? 'flowing right to left' : 'flowing left to right'}`, s.nCols === 4 && (s.dir === 'rtl' ? s.firstLeft > s.lastLeft : s.firstLeft < s.lastLeft), JSON.stringify([s.nCols, s.firstLeft, s.lastLeft]));
      ok(`${tag}: the panel is centred under the header (mirror-safe)`, Math.abs((s.left + s.right) / 2 - s.cw / 2) <= 3, `centre ${(s.left + s.right) / 2} vs ${s.cw / 2}`);
      await move(5, 700); await sleep(700);
      s = await st(); ok(`${tag}: leaving the menu closes it`, !s.open && (s.vis === 'hidden' || s.op === 0), JSON.stringify([s.open, s.vis, s.op]));

      // ---- click: the pointer is already over the item (hover opened it), so the first click closes the panel and the next click opens it again, fully visible
      await move(5, 700); await sleep(500);
      await click(tc.x, tc.y); await sleep(600);
      s = await st(); ok(`${tag}: click on the toggle (pointer over it) closes the open panel`, !s.open, JSON.stringify([s.open]));
      await click(tc.x, tc.y); await sleep(700);
      s = await st(); ok(`${tag}: the next click opens it again, fully visible and not covered`, s.open && s.vis === 'visible' && s.covered === 0 && s.left >= 0 && s.right <= s.cw, JSON.stringify([s.open, s.vis, s.covered, s.left, s.right]));
      await move(5, 700); await sleep(700);
      s = await st(); ok(`${tag}: moving away closes it again`, !s.open, JSON.stringify([s.open]));

      // ---- keyboard: Tab into the panel, Escape out
      await move(5, 700); await sleep(300);
      await ev("(() => { const t = document.getElementById('mega-toggle'); const a = t.parentElement.querySelector('a'); a.focus(); return 1; })()");
      await key('Tab', 'Tab', 9); await sleep(600);
      s = await st(); ok(`${tag}: Tab from the Services link reaches the toggle and opens the panel`, s.onToggle && s.open, JSON.stringify([s.active, s.open]));
      await key('Tab', 'Tab', 9); await sleep(400);
      s = await st(); ok(`${tag}: Tab again moves focus INTO the panel`, s.inPanel && s.open, JSON.stringify([s.active, s.inPanel, s.open]));
      await key('Escape', 'Escape', 27); await sleep(500);
      s = await st(); ok(`${tag}: Escape closes the panel and returns focus to the toggle`, !s.open && s.onToggle, JSON.stringify([s.open, s.active]));
    }
  }

  // ---- mobile menu accordions (390 px), same three routes
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  for (const route of ROUTES) {
    const tag = `${route} @390 mobile`;
    await send('Page.navigate', { url: BASE + route }); await sleep(3500);
    const hb = await centre('header nav > button[aria-expanded]');
    ok(`${tag}: the menu button exists`, !!hb);
    if (!hb) continue;
    await click(hb.x, hb.y); await sleep(700);
    const M = `JSON.stringify((() => { const hdr = document.querySelector('header'); const acc = [...hdr.querySelectorAll('button[aria-expanded]')].filter((b) => !/menu/i.test(b.getAttribute('aria-label') || '') && b.closest('li') && b.textContent.trim()); const a = acc[0];
      return { iw: innerWidth, cw: document.documentElement.clientWidth, dw: document.documentElement.scrollWidth, n: acc.length, exp: a && a.getAttribute('aria-expanded'), x: a && a.getBoundingClientRect().left + a.getBoundingClientRect().width / 2, y: a && a.getBoundingClientRect().top + a.getBoundingClientRect().height / 2 }; })())`;
    let m = JSON.parse(await ev(M));
    ok(`${tag}: menu opens with a Services accordion, no horizontal overflow`, m.n >= 1 && m.exp === 'false' && m.dw <= m.cw, JSON.stringify(m));
    if (m.n < 1) continue;
    await click(m.x, m.y); await sleep(600);
    const AFTER = `JSON.stringify((() => { const hdr = document.querySelector('header'); const a = [...hdr.querySelectorAll('button[aria-expanded]')].filter((b) => !/menu/i.test(b.getAttribute('aria-label') || '') && b.closest('li') && b.textContent.trim())[0]; const grp = [...hdr.querySelectorAll('li button[aria-expanded][aria-label]')].filter((b) => !/menu/i.test(b.getAttribute('aria-label')))[0]; const r = grp ? grp.getBoundingClientRect() : null;
      return { exp: a.getAttribute('aria-expanded'), dw: document.documentElement.scrollWidth, iw: innerWidth, cw: document.documentElement.clientWidth, links: [...hdr.querySelectorAll('li ul li a')].filter((l) => l.tabIndex === 0 && l.getBoundingClientRect().height > 0).length, gx: r && r.left + r.width / 2, gy: r && r.top + r.height / 2, gExp: grp && grp.getAttribute('aria-expanded'), outside: [...hdr.querySelectorAll('li ul li a')].filter((l) => { const b = l.getBoundingClientRect(); return b.height > 0 && (b.left < 0 || b.right > innerWidth); }).length }; })())`;
    m = JSON.parse(await ev(AFTER));
    ok(`${tag}: tapping Services opens the accordion (category links visible, inside the screen, no overflow)`, m.exp === 'true' && m.links >= 1 && m.outside === 0 && m.dw <= m.cw, JSON.stringify(m));
    if (m.gx != null) {
      await click(m.gx, m.gy); await sleep(600);
      const g = JSON.parse(await ev(AFTER));
      ok(`${tag}: tapping a category opens its services (aria-expanded true) and nothing leaves the screen`, g.gExp === 'true' && g.outside === 0 && g.dw <= g.cw, JSON.stringify(g));
    }
  }

  try { ws.close(); proc.kill(); } catch (e) { /* ignore */ }
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
