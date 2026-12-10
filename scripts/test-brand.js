/**
 * Brand consistency (India / global pages only; the Saudi pages keep their own approved copy).
 *   1. lib/brand.js is the single source: the facts and phrases it holds are what the pages show.
 *   2. The OLD variants must not come back, neither in the source files nor in the rendered pages:
 *      "Get Free Website Audit", "Start a project", "24h", "Modora Elan" (no accent), "Get My Free Quote", "No long contracts", the old hero eyebrow,
 *      "Remote Delivery Worldwide", "Remote across India", a typed-out "within one business day".
 *
 *   node scripts/test-brand.js --url=http://localhost:3134
 */
const fs = require('fs');
const path = require('path');
const BRAND = require('../lib/brand');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '--url=' + require('./config').PREVIEW_URL).slice(6));
const ROOT = path.join(__dirname, '..');

let fails = 0;
const ok = (name, cond, extra) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && extra ? '  [' + extra + ']' : ''}`); if (!cond) fails++; };

// old variant -> why
const OLD = [
  [/Get Free Website Audit/, 'nav / audit button is "Get Free Audit"'],
  [/Start a project/, 'primary action is "Start your project"'],
  [/\b24h\b/, 'write "24 hours" (BRAND.auditTime)'],
  [/Modora Elan/, 'the project is "Modora Élan"'],
  [/Get My Free Quote/, 'form submit is "Get my free quote"'],
  [/No long[- ]?(term )?contracts/i, 'the fact is "No lock-in contracts"'],
  [/Digital agency · India & Saudi Arabia/, 'home eyebrow is "Digital agency · India & worldwide"'],
  [/Remote Delivery Worldwide/, 'regions are "India · Remote, worldwide"'],
  [/Remote across India/, 'regions are "India · Remote, worldwide"'],
  [/within one business day/, 'use BRAND.replyTime'],
];

// ---- 1. source files (India side)
const SKIP_DIRS = new Set(['node_modules', '.next', 'sa']);
const DIRS = ['app', 'components', 'lib', 'content/in/services', 'content/blog'];
const SKIP_FILES = [/^lib[\\/]brand\.js$/, /^lib[\\/]sa-/, /^components[\\/]Sa/, /^app[\\/]sa[\\/]/, /^lib[\\/]home-fields/, /^lib[\\/]market-pages/, /^lib[\\/]content-review/, /^lib[\\/]approval/, /^lib[\\/]lead-validation/, /^components[\\/]HomeProof\.js$/, /^components[\\/]Hero\.js$/, /^components[\\/]SaHomePage\.js$/, /^lib[\\/]sa-home-copy\.js$/, /^lib[\\/]sa-/];
const walk = (d, out = []) => {
  for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const rel = path.join(d, e.name);
    if (e.isDirectory()) walk(rel, out); else if (/\.(js|mdx|md|json)$/.test(e.name)) out.push(rel);
  }
  return out;
};
const hits = [];
for (const f of DIRS.flatMap((d) => walk(d))) {
  if (SKIP_FILES.some((r) => r.test(f))) continue;
  const lines = fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n');
  lines.forEach((l, i) => {
    const t = l.trim();
    if (/^(\/\/|\*|\/\*)/.test(t)) return; // comments may name the old wording
    if (/SA_PORTFOLIO_PROJECTS/.test(l)) return; // the Saudi homes keep their approved spelling for now
    for (const [re, why] of OLD) if (re.test(l)) hits.push(`${f}:${i + 1} ${re} (${why})`);
  });
}
ok('source: no old variant in the India components, content, metadata or lib files', hits.length === 0, hits.slice(0, 6).join(' ; '));

// ---- brand.js is what the pages use
ok('brand.js: name, founded year, computed copyright year', BRAND.name === 'Pride Hire' && BRAND.founded === 2025 && BRAND.copyrightYear() === new Date().getFullYear());
ok('brand.js: the five button labels', BRAND.cta.nav === 'Get Free Audit' && BRAND.cta.primary === 'Start your project' && BRAND.cta.secondary === 'See our work' && BRAND.cta.submit === 'Get my free quote' && BRAND.cta.whatsapp === 'WhatsApp us');
ok('brand.js: regions, reply time, audit time, projects', BRAND.regions === 'India · Remote, worldwide' && BRAND.replyTime === 'within one business day' && BRAND.auditTime === 'Free audit in 24 hours' && BRAND.projects[0] === 'Modora Élan');
ok('brand.js: hero eyebrow matches the footer regions', BRAND.heroEyebrow === 'Digital agency · India & worldwide');

// ---- 2. rendered pages
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&apos;/g, "'").replace(/&quot;/g, '"');
const text = (h) => dec(h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
(async () => {
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  const urls = [...new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://www.pridehire.com', '') || '/').filter((u) => !u.startsWith('/sa/')).concat(['/this-page-does-not-exist']))];
  const bad = [];
  let home = '';
  for (const u of urls) {
    const h = await (await fetch(BASE + u)).text();
    if (u === '/') home = h;
    const t = text(h) + ' ' + dec((h.match(/<title>([^<]*)<\/title>/) || [])[1] || '') + ' ' + dec((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    for (const [re] of OLD) { if (String(re) === String(/within one business day/)) continue; if (re.test(t)) bad.push(`${u}: ${re}`); } // the reply time is shown on purpose (BRAND.replyTime)
  }
  ok(`rendered: none of the old variants on ${urls.length} India pages (visible text, title, description)`, bad.length === 0, bad.slice(0, 6).join(' ; '));
  const ht = text(home);
  ok('home: hero eyebrow, both buttons and the three facts come from brand.js', ht.includes(BRAND.heroEyebrow) && ht.includes(BRAND.cta.primary) && ht.includes(BRAND.cta.secondary) && BRAND.facts.every((f) => ht.includes(f)));
  ok('header: the nav button reads "Get Free Audit"', ht.includes(BRAND.cta.nav));
  ok('footer: regions "India" and "Remote, worldwide"; copyright shows the current year', /India[\s\S]{0,40}Remote, worldwide/.test(ht) && ht.includes(`© ${BRAND.copyrightYear()}`));
  const contact = text(await (await fetch(BASE + '/contact')).text());
  ok('contact: submit button reads "Get my free quote"', contact.includes(BRAND.cta.submit));
  const portfolio = text(await (await fetch(BASE + '/portfolio')).text());
  ok('portfolio: "Modora Élan" with the accent', portfolio.includes(BRAND.projects[0]));
  console.log(fails ? `\n${fails} FAILED` : '\nall passed');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(2); });
