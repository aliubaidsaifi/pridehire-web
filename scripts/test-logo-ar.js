#!/usr/bin/env node
/**
 * Per-locale logo: /sa/ar pages use public/brand/logo-ar.png (header, footer, Organization schema "logo"); every other page keeps /logo.png.
 *   node scripts/test-logo-ar.js --url=http://localhost:3135
 */
const fs = require('fs');
const path = require('path');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
let pass = 0, fail = 0;
const ok = (n, c, d = '') => { if (c) pass++; else { fail++; console.log('FAIL ', n, d); } };
const get = async (p) => (await fetch(BASE + p)).text();
const orgLogo = (html) => { for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { try { const j = JSON.parse(m[1]); if (j['@type'] === 'Organization') return j.logo; } catch { /* next */ } } return ''; };
(async () => {
  const file = path.join(__dirname, '..', 'public', 'brand', 'logo-ar.png');
  ok('public/brand/logo-ar.png exists', fs.existsSync(file));
  const buf = fs.readFileSync(file); const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  for (const p of ['/sa/ar', '/sa/ar/about', '/sa/ar/portfolio']) {
    const html = await get(p);
    const header = (html.match(/<header[\s\S]*?<\/header>/) || [''])[0];
    const footer = (html.match(/<footer[\s\S]*?<\/footer>/) || [''])[0];
    ok(`${p}: header uses the Arabic logo`, /logo-ar\.png/.test(header) || /logo-ar\.png/.test(decodeURIComponent(header)), header.slice(0, 120));
    ok(`${p}: footer uses the Arabic logo`, /logo-ar/.test(decodeURIComponent(footer)));
    ok(`${p}: Arabic alt text, width and height attributes`, /alt="برايد هاير"/.test(header) && /width="\d+"/.test(header) && /height="40"/.test(header));
    ok(`${p}: header does not also show the English logo`, !/\/logo\.png|logo\.png/.test(decodeURIComponent(header)));
    ok(`${p}: Organization schema logo is the Arabic logo`, /\/brand\/logo-ar\.png$/.test(orgLogo(html)), orgLogo(html));
  }
  for (const p of ['/', '/sa/en', '/sa/en/about', '/about']) {
    const html = await get(p);
    ok(`${p}: keeps the current logo (no Arabic logo)`, !/logo-ar/.test(html) && /\/logo\.png$/.test(orgLogo(html)), orgLogo(html));
  }
  ok('logo aspect ratio is sensible', w / h > 2 && w / h < 5, `${w}x${h}`);
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
