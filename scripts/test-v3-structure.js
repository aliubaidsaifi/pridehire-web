#!/usr/bin/env node
const PROJECT_URLS = require('../lib/portfolio').PROJECTS.map((p) => (p.liveUrl || '').replace(/\/$/, '')).filter(Boolean); // Saudi home reuses the India project cards (owner, 2026-12)
const okLink = (h) => /^(#|\/sa\/|https:\/\/wa\.me\/966|https:\/\/www\.sfda|tel:)/.test(h) || PROJECT_URLS.includes(h.replace(/\/$/, ''));
// V3 replacements for the retired homepage-V2 assertion groups (T-LIST, T-GATE, T-HARDCODE, T-STRUCT, T-RTL, T-BRAND, T-IMG, T-RENDER) plus service-page checks.
//   node scripts/test-v3-structure.js                          static, parser, gate and source checks (read-only)
//   node scripts/test-v3-structure.js --url=http://localhost:3110   additionally checks the RENDERED homepage and all 32 service routes of a running dev server
const fs = require('fs');
const path = require('path');
const C = require('../lib/content-review.js');
const H = require('../lib/home-fields.js');
const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const clone = (o) => JSON.parse(JSON.stringify(o));
const page = C.loadPage('hub', 'sa');
let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => { if (cond) { pass++; console.log('PASS  ' + name); } else { fail++; console.log('FAIL  ' + name + (extra ? '  [' + String(extra).slice(0, 160) + ']' : '')); } };
const setT = (key, text, lang = 'en') => { const q = clone(page); q.fields[key][lang].text = text; return q; };
const failsB = (q, l = 'en') => !H.buildHome(q, l).ok;
const five = ['A | a', 'B | b', 'C | c', 'D | d', 'E | e'];

ok('T-LIST-1 a missing / empty required list fails', failsB(setT('cat.1.items', null)) && failsB(setT('why.items', '   ')) && failsB(setT('usecases.items', '')));
ok('T-LIST-2 a pair line without " | " or with an extra " | " fails', failsB(setT('cat.1.items', ['No separator', ...five.slice(1)].join('\n'))) && failsB(setT('cat.2.items', ['A | b | c', ...five.slice(1)].join('\n'))));
ok('T-LIST-3 name over 60, text over 140 fail; exactly 140 passes', failsB(setT('cat.1.items', ['x'.repeat(61) + ' | d', ...five.slice(1)].join('\n'))) && failsB(setT('cat.1.items', ['A | ' + 'y'.repeat(141), ...five.slice(1)].join('\n'))) && !failsB(setT('cat.1.items', ['A | ' + 'y'.repeat(140), ...five.slice(1)].join('\n'))));
ok('T-LIST-4 duplicate names fail', failsB(setT('cat.1.items', ['A | a', 'A | b', 'C | c', 'D | d', 'E | e'].join('\n'))));
ok('T-LIST-5 4 and 7 category items fail; 5 and 6 pass', failsB(setT('cat.1.items', five.slice(0, 4).join('\n'))) && failsB(setT('cat.1.items', [...five, 'F | f', 'G | g'].join('\n'))) && !failsB(setT('cat.1.items', five.join('\n'))) && !failsB(setT('cat.1.items', [...five, 'F | f'].join('\n'))));
ok('T-LIST-6 markup characters fail', failsB(setT('cat.1.items', ['A | <b>x</b>', ...five.slice(1)].join('\n'))) && failsB(setT('what.title', '<script>')));
ok('T-LIST-7 CRLF, BOM and trailing blank lines pass', !failsB(setT('hero.chips', '﻿One\r\nTwo\r\nThree\r\n\r\n')));
ok('T-LIST-8 links: other prefixes, hosts, queries, trailing slash and the other language fail; a valid /sa/en path passes', ['https://x.com', '/sa/en/x?y=1', '/sa/en/x/', '/sa/ar/x', 'sa/en/x', '/services/seo'].every((u) => failsB(setT('cat.1.links', 'Label | ' + u))) && !failsB(setT('cat.1.links', 'Label | /sa/en/google-ads')));
ok('T-LIST-9 use cases: wrong tag count, wrong line count and a missing part fail', failsB(setT('usecases.items', 'A | text | onlyone\nB | b | x; y\nC | c | x; y\nD | d | x; y')) && failsB(setT('usecases.items', 'A | text | x; y\nB | b | x; y\nC | c | x; y')) && failsB(setT('usecases.items', 'A | x; y\nB | b | x; y\nC | c | x; y\nD | d | x; y')));
ok('T-LIST-10 a missing FAQ answer, 2 chips, 2 tiles, a fifth category or a process field all fail', failsB(setT('sections.3.answer', null)) && failsB(setT('hero.chips', 'One\nTwo')) && failsB(setT('hero.tiles', 'One\nTwo')) && (() => { const q = clone(page); q.fields['cat.5.title'] = clone(page.fields['cat.1.title']); return failsB(q); })() && (() => { const q = clone(page); q.fields['process.title'] = clone(page.fields['cat.1.title']); return failsB(q); })());
ok('T-LIST-11 Arabic builds only from Arabic entries', failsB(setT('why.title', null, 'ar'), 'ar') && !failsB(setT('why.title', null, 'ar'), 'en'));
ok('T-GATE-1 hub: English approved by the owner (go-live 2026-12-12) and publishable; Arabic still draft and not publishable', C.isPublishable(page, 'en') && !C.isPublishable(page, 'ar'));
ok('T-GATE-2 validatePage reports no errors', C.validatePage(page).errors.length === 0, C.validatePage(page).errors.join('; '));
ok('T-GATE-3 approving every English field would still leave Arabic not publishable (arStale)', (() => { const q = clone(page); for (const f of Object.values(q.fields)) { if (f.en.text) { f.en.reviewStatus = 'approved'; f.en.approvedBy = 'x'; f.en.approvedAt = 'y'; } } return !C.isPublishable(q, 'ar'); })());

const jsxText = (file) => { const espree = require('espree'); const ast = espree.parse(read(file), { ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true } }); const out = []; (function walk(n) { if (!n || typeof n.type !== 'string') return; if (n.type === 'JSXText' && /[A-Za-z؀-ۿ]{2,}/.test(n.value)) out.push(n.value.trim()); for (const k of Object.keys(n)) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); } })(ast); return out; };
ok('T-HARDCODE-1 SaHomePage (the Saudi home composer) has no visible words written in JSX', jsxText('components/SaHomePage.js').length === 0, jsxText('components/SaHomePage.js').join(' | '));
ok('T-HARDCODE-2 the old Saudi page components (SaServicePage, MarketContentPage, lib/sa-ui.js) are gone; the new Saudi pages have no visible words written in JSX', ['components/SaServicePage.js', 'components/MarketContentPage.js', 'lib/sa-ui.js'].every((f) => !fs.existsSync(path.join(ROOT, f))) && ['SaAboutPage', 'SaArticlePage', 'SaBlogIndex', 'SaPricingPage', 'SaPortfolioPage'].every((n) => jsxText(`components/${n}.js`).length === 0), ['SaAboutPage', 'SaArticlePage', 'SaBlogIndex', 'SaPricingPage', 'SaPortfolioPage'].map((n) => jsxText(`components/${n}.js`).join(' | ')).join(' // '));
ok('T-HARDCODE-3 none of the homepage copy appears in the component source', ['Request a Custom Quote', 'Four ways we help', 'Coordinating a web developer', 'Frequently asked questions'].every((c) => !read('components/SaHomePage.js').includes(c)));
ok('T-STRUCT-1 ONE services list built by one .map over the four categories, no per-category branching', /categories\.items\.map\(\(cat, i\) =>/.test(read('components/SaHomePage.js')) && !/cat\.n\s*(===|==|<|>)/.test(read('components/SaHomePage.js')) && /<HomeServices /.test(read('components/SaHomePage.js')));
const css = read('app/sa-home.css');
ok('T-RTL-1 RTL block: no letter-spacing on Arabic, mirrored arrows, taller line height', /\[dir="rtl"\] \.ph3 \*\{letter-spacing:0 !important\}/.test(css) && /scaleX\(-1\)/.test(css) && /\[dir="rtl"\] \.ph3 \.h1\{line-height/.test(css));
ok('T-RTL-2 every top-level selector is scoped (.ph3, [dir=rtl] .ph3, main .ph3, @-rules)', css.split('\n').filter((l) => /^[.\[a-z]/.test(l) && !/^(\.ph3|\[dir="rtl"\] \.ph3|main \.ph3|@|from\{|to\{)/.test(l)).length === 0);
ok('T-RTL-3 the old Saudi-home rules are gone from sa-home.css and SaHomeV3.js is deleted; the service-page rules (.hero, .panel, .qa, .steps, .toc, .fin, .btn, .wa) remain', !/.ph3 .(tile|collage|facts|vp|probs?|items|pf|ind|ir|tags|why|rs|step|faq|fl|ans)|.ph3 (details|summary)/.test(css) && !fs.existsSync(path.join(ROOT, 'components/SaHomeV3.js')) && ['.ph3 .hero{', '.ph3 .panel{', '.ph3 .qa{', '.ph3 .steps li{', '.ph3 .toc{', '.ph3 .fin{', '.ph3 .btn{', '.ph3 .wa{'].every((k) => css.includes(k)));
ok('T-BRAND-1 Saudi brand variables are scoped to .sa-brand, used by the two Saudi layouts only; accent colours are variable-backed', /\.sa-brand/.test(read('app/tokens.css')) && /sa-brand/.test(read('app/sa/en/layout.js')) && /sa-brand/.test(read('app/sa/ar/layout.js')) && !/sa-brand/.test(read('app/(global)/layout.js')) && /cssVarColor/.test(read('tailwind.config.js')));
ok('T-IMG-1 the Saudi home uses no stock photos (the hero showcase is the shared CSS card); the old hero image files are still on disk for other pages', !/\.webp/.test(read('components/SaHomePage.js')) && ['website-development', 'seo', 'graphic-design'].every((n) => fs.existsSync(path.join(ROOT, `public/services/${n}.webp`))));
const schemaSrc = read('components/Schema.js');
ok('T-SCHEMA-1 Service schema carries no ratings, prices or results', /export function SaServiceSchema/.test(schemaSrc) && !/aggregateRating|reviewRating|priceRange|offers/.test(schemaSrc.split('export function SaServiceSchema')[1].split('export function WebPageSchema')[0]));
ok('T-NAV-1 header/footer CTA is the homepage "Request a Custom Quote"; footer and dropdown list the four categories', /hub\.s\['cta\.text'\]/.test(read('lib/sa-nav.js')) && /nav\.categories/.test(read('components/Footer.js')) && /saNav\.categories/.test(read('components/Navbar.js')));

const NEWIDS = require('./data/sa-new-pages.js').map((p) => p.id);
ok('T-PAGES-1 all 16 new pages have 9 question sections in both languages, English approved by the owner (go-live), Arabic never approved', NEWIDS.every((id) => { const p = C.loadPage(id, 'sa'); return [1, 2, 3, 4, 5, 6, 7, 8, 9].every((n) => p.fields[`sections.${n}.heading`] && p.fields[`sections.${n}.answer`]) && Object.values(p.fields).every((f) => (!f.en.text || f.en.reviewStatus === 'approved') && f.ar.reviewStatus === 'draft'); }));
ok('T-PAGES-2 every new page has both route files', NEWIDS.every((id) => fs.existsSync(path.join(ROOT, `app/sa/en/${id}/page.js`)) && fs.existsSync(path.join(ROOT, `app/sa/ar/${id}/page.js`))));

const U = (process.argv.find((a) => a.startsWith('--url=')) || '').slice(6);
const ldOf = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
(async () => {
  if (U) {
    for (const l of ['en', 'ar']) {
      const r = await fetch(`${U}/sa/${l}`, { signal: AbortSignal.timeout(600000) }); const h = await r.text(); const main = (h.match(/<main[\s\S]*<\/main>/) || [h])[0];
      ok(`T-RENDER-1 /sa/${l}: 200, lang ${l}-SA, dir ${l === 'ar' ? 'rtl' : 'ltr'}`, r.status === 200 && new RegExp(`<html[^>]*lang="${l}-SA"`).test(h) && new RegExp(`<html[^>]*dir="${l === 'ar' ? 'rtl' : 'ltr'}"`).test(h));
      ok(`T-RENDER-2 /sa/${l}: one H1, four service panels, five FAQ rows, six industry cards, three Saudi area chips`, (h.match(/<h1/g) || []).length === 1 && (main.match(/id="svc-panel-cat\d"/g) || []).length === 4 && (main.match(/id="hfaq-\d"/g) || []).length === 5 && (main.match(/aria-labelledby="industries-title"[\s\S]*?<\/section>/) || [''])[0].split('<h3').length - 1 === 6 && (main.match(/aria-labelledby="areas-title"[\s\S]*?<\/section>/) || [''])[0].split('<li').length - 1 === 3);
      ok(`T-RENDER-3 /sa/${l}: no in-person / representative / office wording (Khobar, Dammam and Dhahran are allowed since the owner's 2026-12-06 layout brief: eyebrow, meetings line, areas)`, !/in-person|representative|our office|مكتبنا|حضوري|ممثل/i.test(main));
      const ld = ldOf(h); ok(`T-RENDER-4 /sa/${l}: JSON-LD parses, WebPage and FAQPage present, no Review or AggregateRating`, ld.every(Boolean) && ld.some((x) => x['@type'] === 'WebPage') && ld.some((x) => x['@type'] === 'FAQPage') && !/AggregateRating|"Review"/.test(JSON.stringify(ld)));
      ok(`T-RENDER-5 /sa/${l}: no India number in the visible page (schema-only by design); links in main are internal /sa, wa.me, SFDA or a portfolio project "Visit site" link`, !/94566/.test(h.replace(/<script[\s\S]*?<\/script>/g, '')) && [...main.matchAll(/href="([^"]+)"/g)].every((m) => okLink(m[1])), [...main.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).filter((x) => !okLink(x)).join(' '));
      ok(`T-RENDER-6 /sa/${l}: canonical is the page itself`, new RegExp(`rel="canonical" href="https://www\\.pridehire\\.com/sa/${l}"`).test(h));
    }
    const known = new Set(NEWIDS.concat(C.listPageIds('sa')).flatMap((id) => { try { return Object.values(C.loadPage(id, 'sa').paths); } catch { return []; } }));
    let bad = [];
    for (const id of NEWIDS) for (const l of ['en', 'ar']) {
      const p = `/sa/${l}/${id}`; let r; try { r = await fetch(U + p, { signal: AbortSignal.timeout(600000) }); } catch (e) { bad.push(`${p} ERR`); continue; }
      const h = await r.text(); const main = (h.match(/<main[\s\S]*<\/main>/) || [h])[0]; const pg = C.loadPage(id, 'sa');
      const nSec = Object.keys(pg.fields).filter((k) => /^sections\.\d+\.heading$/.test(k)).length;
      const ld = ldOf(h); const types = ld.filter(Boolean).map((x) => x['@type']);
      const links = [...main.matchAll(/href="(\/sa\/[^"#?]*)"/g)].map((m) => m[1]);
      const problems = [];
      if (r.status !== 200) problems.push('status ' + r.status);
      if (!new RegExp(`<html[^>]*lang="${l}-SA"`).test(h) || !new RegExp(`<html[^>]*dir="${l === 'ar' ? 'rtl' : 'ltr'}"`).test(h)) problems.push('lang/dir');
      if ((h.match(/<h1/g) || []).length !== 1) problems.push('h1 count');
      if ((main.match(/id="hfaq-\d+"/g) || []).length < nSec) problems.push('faq rows');
      if (!new RegExp(`rel="canonical" href="https://www\\.pridehire\\.com${p}"`).test(h)) problems.push('canonical');
      if (ld.some((x) => !x)) problems.push('bad json-ld');
      for (const t of ['WebPage', 'FAQPage', 'BreadcrumbList']) if (!types.includes(t)) problems.push('missing ' + t);
      const hub = ['website-software-development', 'seo-digital-growth', 'performance-marketing-lead-generation', 'creative-branding'].includes(id);
      if (!hub && !types.includes('Service')) problems.push('missing Service'); if (hub && types.includes('Service')) problems.push('Service on a hub');
      if (/AggregateRating|"Review"/.test(JSON.stringify(ld))) problems.push('review markup');
      for (const x of new Set(links)) if (!known.has(x)) problems.push('unknown link ' + x);
      const other = l === 'en' ? 'ar' : 'en'; if (!h.includes(`href="/sa/${other}/${id}"`)) problems.push('no language-switch link');
      if (/in-person|representative|حضوري|ممثل/i.test(main)) problems.push('forbidden wording');
      if (/Request a Custom Quote|اطلب عرض سعر/.test(h) === false) problems.push('no quote CTA');
      if (problems.length) bad.push(`${p}: ${problems.join(', ')}`);
    }
    ok('T-RENDER-7 all 32 service routes: 200, lang/dir, one H1, an FAQ row per question, self-canonical, WebPage + FAQPage + BreadcrumbList (+ Service on non-hubs), internal links valid, language switch, quote CTA, no in-person wording (area names are allowed)', bad.length === 0, bad.join(' || '));
    if (bad.length) bad.forEach((b) => console.log('      ' + b));
  }
  console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
  process.exit(fail ? 1 : 0);
})();
