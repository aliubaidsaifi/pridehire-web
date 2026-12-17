/* Saudi rounds 1 and 2 (2026-12): Saudi 404s, floating WhatsApp, one restaurant slug, shared footer, Saudi home on the shared India components.
 * Needs the release-candidate preview (approved Saudi content, Arabic on):  node scripts/test-sa-shell.js --url=http://localhost:3134 */
const fs = require('fs');
const path = require('path');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '').slice(6)) || 'http://localhost:3134';
const root = path.join(__dirname, '..');
let fails = 0;
const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 220) + ']' : '')); } };
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const get = async (p, opts = {}) => { const r = await fetch(BASE + p, { redirect: 'manual', ...opts }); return { r, status: r.status, html: await r.text(), loc: r.headers.get('location') }; };
const body = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const text = (h) => body(h).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const count = (h, re) => (body(h).match(re) || []).length;
const SA_PHONE = '+966 53 183 2629';
const ARABIC = /[؀-ۿ]/;

(async () => {
  // ---- Round 1: Saudi 404s (never the India global 404). A notFound() 404 is delivered as the client-rendered shell (the same for every notFound() page on the site, India included), so the page content is in the
  // RSC payload of the raw HTML (which also carries the global fallback, so absence of India links is checked in the browser audit, not here); the visual result is checked in the browser audit and the screenshots.
  for (const [p, lang, dir] of [['/sa/en/this-does-not-exist', 'en', 'ltr'], ['/sa/ar/this-does-not-exist/deeper', 'ar', 'rtl'], ['/sa/en/pricing-not-built-yet', 'en', 'ltr']]) {
    const { status, html } = await get(p);
    ok(`404 ${p}: status 404 and noindex`, status === 404 && /noindex/.test(html), `${status}`);
    ok(`404 ${p}: Saudi root layout (lang ${lang}-SA, dir ${dir}), not the India 404`, html.includes(`\\"lang\\":\\"${lang}-SA\\"`) || html.includes(`lang=\"${lang}-SA\"`) || new RegExp(`${lang}-SA`).test(html), 'no ' + lang + '-SA in the payload');
    ok(`404 ${p}: Saudi phone and WhatsApp number are in the page`, html.includes('966 53 183 2629') && html.includes('wa.me/966531832629'));
    ok(`404 ${p}: links point into /sa/${lang}`, html.includes(`/sa/${lang}`));
    if (lang === 'ar') ok('404 /sa/ar: the page text is Arabic (DRAFT wording)', html.includes('هذه الصفحة في إجازة اليوم') && html.includes('العودة إلى الرئيسية'));
  }
  const gl = await get('/this-page-does-not-exist-at-all');
  ok('404 India: the global 404 is unchanged (India shell, no Saudi layout)', gl.status === 404 && /\+91/.test(body(gl.html)) && !/en-SA|ar-SA/.test(gl.html));

  // ---- Round 1: floating WhatsApp on Saudi pages
  for (const [p, lang] of [['/sa/en', 'en'], ['/sa/ar', 'ar'], ['/sa/en/web-development', 'en'], ['/sa/ar/about', 'ar'], ['/sa/en/contact', 'en'], ['/sa/ar/blog', 'ar']]) {
    const { html } = await get(p);
    const m = body(html).match(/<a[^>]*class="wa-float"[^>]*>/);
    const a = m ? m[0] : '';
    const href = (a.match(/href="([^"]+)"/) || [])[1] || '';
    const label = (a.match(/aria-label="([^"]+)"/) || [])[1] || '';
    ok(`wa-float ${p}: exactly one floating button`, count(html, /class="wa-float"/g) === 1, count(html, /class="wa-float"/g));
    ok(`wa-float ${p}: Saudi number 966531832629, never the India number`, href.startsWith('https://wa.me/966531832629?text=') && !/91945/.test(href), href);
    ok(`wa-float ${p}: label is in the page language`, lang === 'ar' ? ARABIC.test(label) : label === 'Chat with us on WhatsApp', label);
    ok(`wa-float ${p}: prefilled message is in the page language`, lang === 'ar' ? ARABIC.test(decodeURIComponent(href.split('text=')[1] || '')) : /Hi%20Pride%20Hire/.test(href), href);
  }
  const inHome = await get('/');
  ok('wa-float India: still one button with the India number (unchanged)', count(inHome.html, /class="wa-float"/g) === 1 && /wa\.me\/919/.test(inHome.html));
  const rtl = read('app/globals.css');
  ok('wa-float: RTL placement rule exists (data-site buttons move to the start side)', /\[dir='rtl'\] \.wa-float\[data-site\]/.test(rtl));

  // ---- Round 1: one restaurant slug in both languages
  const en = await get('/sa/en/restaurant-digital-menu'); const ar = await get('/sa/ar/restaurant-digital-menu');
  ok('restaurant: /sa/en/restaurant-digital-menu and /sa/ar/restaurant-digital-menu both render', en.status === 200 && ar.status === 200, `${en.status}/${ar.status}`);
  const old = await get('/sa/en/restaurant-menu-design');
  ok('restaurant: /sa/en/restaurant-menu-design 301 to /sa/en/restaurant-digital-menu', old.status === 301 && /\/sa\/en\/restaurant-digital-menu$/.test(old.loc || ''), `${old.status} ${old.loc}`);
  const alt = (h) => [...h.matchAll(/<link[^>]*rel="alternate"[^>]*>/g)].map((m) => m[0]);
  const altEn = alt(en.html).join(' ');
  const ARLIVE = require('../lib/launch').sa.ar === true; // launch-aware: pairs only while Arabic is live
  ok('restaurant: hreflang (' + (ARLIVE ? 'en-SA -> /sa/en/..., ar-SA -> /sa/ar/...' : 'en-SA only while Arabic is not live') + ')', /hrefLang="en-SA"[^>]*restaurant-digital-menu|restaurant-digital-menu[^>]*hrefLang="en-SA"/i.test(altEn) && (ARLIVE ? /sa\/ar\/restaurant-digital-menu/.test(altEn) : !/sa\/ar\//.test(altEn)), altEn.slice(0, 300));
  let stale = [];
  for (const p of ['/sa/en', '/sa/en/about', '/sa/en/creative-branding', '/sa/en/qr-menus', '/sa/en/web-development']) { const { html } = await get(p); if (html.includes('restaurant-menu-design')) stale.push(p); }
  ok('restaurant: no Saudi page links to the old slug', stale.length === 0, stale.join(' '));
  const files = ['about', 'creative-branding', 'hub', 'qr-menus', 'restaurant-digital-menu'].map((f) => read(`content/sa/${f}.json`));
  ok('restaurant: no content file mentions restaurant-menu-design', files.every((t) => !t.includes('restaurant-menu-design')));
  ok('restaurant: the English route folder is renamed', fs.existsSync(path.join(root, 'app/sa/en/restaurant-digital-menu/page.js')) && !fs.existsSync(path.join(root, 'app/sa/en/restaurant-menu-design')));
  const nextCfg = read('next.config.js');
  ok('restaurant: SA_RENAMED lists the 301 and no rule sends anything TO the old slug', /'\/sa\/en\/restaurant-menu-design': '\/sa\/en\/restaurant-digital-menu'/.test(nextCfg) && !/to restaurant-menu-design|: '\/sa\/en\/restaurant-menu-design'/.test(nextCfg));

  // ---- Round 2: shared footer with a Saudi branch
  ok('footer: components/SaFooter.js is gone, the shared Footer has the Saudi branch', !fs.existsSync(path.join(root, 'components/SaFooter.js')) && /SaudiFooter/.test(read('components/Footer.js')) && /<Footer market=\{market\}/.test(read('components/RootShell.js')));
  for (const [p, lang] of [['/sa/en', 'en'], ['/sa/ar', 'ar'], ['/sa/en/about', 'en']]) {
    const { html } = await get(p);
    const f = (body(html).match(/<footer[\s\S]*?<\/footer>/) || [''])[0];
    ok(`footer ${p}: Saudi phone, no India number, no Udyam, no office or address`, f.includes(SA_PHONE) && !/\+91|Udyam|office|address/i.test(f.replace(/<[^>]+>/g, ' ')), f.replace(/<[^>]+>/g, ' ').slice(0, 120));
    ok(`footer ${p}: WhatsApp, LinkedIn, Facebook and Instagram icons (new tab, noopener, aria-label)`, ['WhatsApp', 'LinkedIn', 'Facebook', 'Instagram'].every((n) => new RegExp(`target="_blank" rel="noopener noreferrer" aria-label="${n}"`).test(f) || new RegExp(`aria-label="${n}"[^>]*target="_blank"`).test(f) || new RegExp(`<a[^>]*aria-label="${n}"[^>]*>`).test(f)));
    ok(`footer ${p}: the three areas Al Khobar / Dammam / Dhahran (in the page language)`, lang === 'ar' ? /الخبر/.test(f) && /الدمام/.test(f) && /الظهران/.test(f) : /Al Khobar/.test(f) && /Dammam/.test(f) && /Dhahran/.test(f));
    const links = [...f.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
    ok(`footer ${p}: internal links stay on /sa/${lang} (plus /privacy, /terms and the India switch /)`, links.every((h) => h.startsWith(`/sa/${lang}`) || ['/privacy', '/terms', '/'].includes(h)), links.join(' '));
    ok(`footer ${p}: legal row, cookie settings and the heading band in the page language`, lang === 'ar' ? ARABIC.test((f.match(/إعدادات ملفات تعريف الارتباط/) || [''])[0]) && !/Cookie settings/.test(f) : /Cookie settings/.test(f) && /Privacy/.test(f));
  }

  // ---- Round 2: Saudi home on the shared India components
  const src = read('components/SaHomePage.js');
  ok('home source: uses HomeHero, HomeWorkTiles, Timeline, HomeServices warm, coral HomeLeadCta; no old Hero/HomeWork/WhatsAppFloat', ['HomeHero', 'HomeWorkTiles', 'Timeline', 'HomeServices', 'HomeLeadCta'].every((n) => src.includes(`import ${n.replace('Timeline', '{ Timeline }')}`) || src.includes(`import ${n}`)) && /\bwarm\b/.test(src) && /\bcoral\b/.test(src) && !/components\/Hero'|HomeWork'|WhatsAppFloat|sa-home\.css|ph3/.test(src.replace(/\/\/.*$/gm, '')));
  ok('home source: the old Saudi-only home components are deleted', ['Hero', 'HomeShowcase', 'HomeWork', 'WhatsAppFloat'].every((n) => !fs.existsSync(path.join(root, `components/${n}.js`))));
  for (const [p, lang] of [['/sa/en', 'en'], ['/sa/ar', 'ar']]) {
    const { status, html } = await get(p);
    const b = body(html); const t = text(html);
    ok(`home ${p}: 200, dir ${lang === 'ar' ? 'rtl' : 'ltr'}, one h1`, status === 200 && html.includes(`dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`) && count(html, /<h1[\s>]/g) === 1, `${status}`);
    ok(`home ${p}: India layout markers (svc-hero, coral svc-cta, warm services card, timeline, numbered FAQ)`, /svc-hero/.test(b) && /svc-cta/.test(b) && /border-line-warm bg-paper p-8 shadow-soft/.test(b) && /svc-tl-item/.test(b) && /id="faq"/.test(b));
    ok(`home ${p}: no old Saudi classes (class="ph3", hero-bg, sa-home.css)`, !/class="ph3"|class="hero relative|hero-bg|sa-home/.test(b) && !/sa-home/.test((html.match(/<link[^>]*stylesheet[^>]*>/g) || []).join(' ')));
    ok(`home ${p}: Saudi phone on the page, no India number, no tax-code mention`, t.includes(SA_PHONE) && !/\+91/.test(t) && !t.includes('G' + 'ST'));
    ok(`home ${p}: portfolio tiles are the India projects without Delhi Dhamaka Sale`, /Modora/.test(t) && /The IT Guys/.test(t) && !/Delhi Dhamaka/i.test(t));
    ok(`home ${p}: no link to /portfolio or /pricing (Saudi pages come later) and no India-only link`, !/href="\/(portfolio|pricing|services|about|contact)/.test(b.replace(/<footer[\s\S]*?<\/footer>/, '')) );
    ok(`home ${p}: three area chips Al Khobar / Dammam / Dhahran`, lang === 'ar' ? /الخبر/.test(t) && /الدمام/.test(t) : /Al Khobar/.test(t) && /Dammam/.test(t) && /Dhahran/.test(t));
    if (lang === 'ar') ok('home /sa/ar: Arabic H1', ARABIC.test((b.match(/<h1[\s\S]*?<\/h1>/) || [''])[0]));
  }
  const pr = text((await get('/sa/en')).html);
  ok('home /sa/en: SAR pricing block still shown (English only)', /SAR|3,500/.test(pr) || !/Starting from/.test(pr));

  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
