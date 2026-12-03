/**
 * Tests for the Saudi homepage V2 (CP6). No dependencies beyond what the project already has (espree comes with eslint). Read-only.
 *   node scripts/test-homepage-v2.js                         static, parser, content and gate tests
 *   node scripts/test-homepage-v2.js --url http://localhost:3000   additionally checks the RENDERED page of a running dev server
 * Covers: strict list parsers (T-LIST), content matches the approved manifests (T-CONTENT), draft/publication gates (T-GATE),
 * no hard-coded English copy in the components (T-HARDCODE), four-category equality (T-STRUCT), logical CSS only (T-RTL),
 * motion rules (T-MOTION), Saudi-scoped brand variables + India unchanged (T-BRAND), colour contrast (T-CONTRAST), images (T-IMG).
 */
const fs = require('node:fs');
const path = require('node:path');
const espree = require('espree');
const H = require('../lib/home-fields');
const C = require('../lib/content-review');
const FAQ = require('./content-homepage-v2-faq-title');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n'); // tracked files are stored with CRLF on Windows
const clone = (o) => JSON.parse(JSON.stringify(o));
let bad = 0, total = 0;
const t = (name, ok, detail = '') => { total++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail ? '  [' + detail + ']' : ''}`); if (!ok) bad++; };

const hub = C.loadPage('hub', 'sa');
const withField = (key, text, lang = 'en') => { const p = clone(hub); if (!p.fields[key]) p.fields[key] = { en: { text: null }, ar: { text: null } }; p.fields[key][lang].text = text; return p; };
const fails = (p, lang = 'en') => !H.buildHome(p, lang).ok;
const passes = (p, lang = 'en') => H.buildHome(p, lang).ok;
const goodItems = (n) => Array.from({ length: n }, (_, i) => `Item ${i + 1} | Description number ${i + 1}.`).join('\n');

// ---- T-CONTENT -------------------------------------------------------------------------------------------------------------
const built = H.buildHome(hub, 'en');
t('T-CONTENT-1 the real hub content builds the homepage (strict parse)', built.ok, built.problems.join('; '));
const d = built.data;
t('T-CONTENT-2 4 categories (6/6/5/6 items), 3 chips, 3 trust points, 5 FAQ, FAQ heading present', !!d && d.categories.items.length === 4 && d.categories.items.map((c) => c.items.length).join('/') === '6/6/5/6' && d.hero.chips.length === 3 && d.trust.points.length === 3 && d.faq.items.length === 5 && !!d.faq.title);
const rec = FAQ.loadRecord();
t('T-CONTENT-3 every one of the 38 approved texts (revised manifest) is exactly what the content file holds', rec.fields.length === 38 && rec.fields.every((f) => hub.fields[f.key] && hub.fields[f.key].en.text === f.text), 'mismatch');
const linkTargets = [];
for (const [k, f] of Object.entries(hub.fields)) if (/links?$/.test(k) && f.en.text) f.en.text.split(/\r?\n/).forEach((l) => linkTargets.push(l.split(' | ')[1]));
t('T-CONTENT-4 the only internal homepage link is the SFDA guide', JSON.stringify(linkTargets) === JSON.stringify(['/sa/en/sfda-menu-labelling']), linkTargets.join(','));
t('T-CONTENT-5 faq.title is draft, no approver; Arabic entries of the new fields blank', hub.fields['faq.title'].en.reviewStatus === 'draft' && hub.fields['faq.title'].en.approvedBy === null && hub.fields['faq.title'].ar.text === null);

// ---- T-LIST ----------------------------------------------------------------------------------------------------------------
t('T-LIST-1 required list absent / empty / whitespace-only => fails', fails(withField('cat.1.items', null)) && fails(withField('cat.1.items', '')) && fails(withField('cat.1.items', '  \n \n')));
t('T-LIST-2 line without " | " => fails; extra " | " => fails', fails(withField('cat.1.items', goodItems(5) + '\nBroken line')) && fails(withField('cat.1.items', goodItems(5) + '\nA | B | C')));
t('T-LIST-3 name over 60 chars => fails; description over 140 => fails; exactly 140 => passes', fails(withField('cat.1.items', goodItems(4) + `\n${'N'.repeat(61)} | ok`)) && fails(withField('cat.1.items', goodItems(4) + `\nName | ${'d'.repeat(141)}`)) && passes(withField('cat.1.items', goodItems(4) + `\nName | ${'d'.repeat(140)}`)));
t('T-LIST-4 duplicate names => fails', fails(withField('cat.1.items', goodItems(5) + '\nItem 1 | again')));
t('T-LIST-5 4 items => fails; 7 items => fails; 5 and 6 => pass', fails(withField('cat.1.items', goodItems(4))) && fails(withField('cat.1.items', goodItems(7))) && passes(withField('cat.1.items', goodItems(5))) && passes(withField('cat.1.items', goodItems(6))));
t('T-LIST-6 HTML characters => fail', fails(withField('cat.1.items', goodItems(5) + '\n<b>Bold</b> | x')) && fails(withField('hero.support', 'Hello <script>')));
t('T-LIST-7 CRLF, BOM and trailing blank lines => pass (Windows editors)', passes(withField('cat.1.items', '﻿' + goodItems(6).replace(/\n/g, '\r\n') + '\r\n\r\n')));
t('T-LIST-8 links: valid /sa/en path passes', passes(withField('cat.1.links', 'Guide | /sa/en/sfda-menu-labelling')));
const badLinks = ['Guide | /services/seo', 'Guide | https://example.com/x', 'Guide | /sa/ar/about', 'Guide | /sa/en/about?x=1', 'Guide | /sa/en/about/', 'Guide | /sa/en/About', 'Guide | //evil.com', ' | /sa/en/about', 'Guide | about', 'Guide | /sa/about'];
t('T-LIST-9 links: other prefixes/hosts/queries/trailing slash/empty label/relative => fail', badLinks.every((l) => fails(withField('cat.1.links', l))), badLinks.filter((l) => !fails(withField('cat.1.links', l))).join(' ; '));
t('T-LIST-10 trust: 2 or 4 points => fails; text 161 => fails; text 160 => passes', fails(withField('trust.items', 'A | one\nB | two')) && fails(withField('trust.items', 'A | 1\nB | 2\nC | 3\nD | 4')) && fails(withField('trust.items', `A | ${'x'.repeat(161)}\nB | 2\nC | 3`)) && passes(withField('trust.items', `A | ${'x'.repeat(160)}\nB | 2\nC | 3`)));
t('T-LIST-11 chips: none or 7 => fail', fails(withField('hero.chips', '')) && fails(withField('hero.chips', 'a\nb\nc\nd\ne\nf\ng')));
t('T-LIST-12 missing FAQ answer / FAQ heading / category title / closing => fails', fails(withField('sections.5.answer', null)) && fails(withField('faq.title', null)) && fails(withField('cat.3.title', null)) && fails(withField('closing.title', null)));
t('T-LIST-13 an extra category (cat.5) or a missing one (cat.3 items) => fails', fails(withField('cat.5.title', 'Fifth')) && fails(withField('cat.3.items', null)));
t('T-LIST-14 Arabic: the new homepage does NOT build from the current Arabic entries (blank/stale) => Arabic stays unrenderable', fails(hub, 'ar'));

// ---- T-GATE ----------------------------------------------------------------------------------------------------------------
t('T-GATE-1 hub is draft: English NOT publishable, Arabic NOT publishable', !C.isPublishable(hub, 'en') && !C.isPublishable(hub, 'ar') && !!hub.arStale && !!hub.approvalLocked);
t('T-GATE-2 draft blockers: 38 English fields (37 CP4 + faq.title), none "required empty"', (() => { const p = C.publishProblems(hub, 'en'); return p.length === 38 && p.every((x) => /is draft, not approved/.test(x)); })());
t('T-GATE-3 a hypothetical approval of all 38 makes English publishable and Arabic still blocked', (() => { const q = clone(hub); for (const f of rec.fields) { const e = q.fields[f.key].en; e.reviewStatus = 'approved'; e.approvedBy = 'SIM'; e.approvedAt = 't'; } return C.isPublishable(q, 'en') && !C.isPublishable(q, 'ar'); })());
const validate = C.validatePage(hub);
t('T-GATE-4 validatePage: 0 errors', validate.errors.length === 0, validate.errors.join('; '));

// ---- T-HARDCODE ------------------------------------------------------------------------------------------------------------
function walk(node, fn, parent = null) {
  if (!node || typeof node.type !== 'string') return;
  fn(node, parent);
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach((c) => c && typeof c.type === 'string' && walk(c, fn, node));
    else if (v && typeof v.type === 'string') walk(v, fn, node);
  }
}
const parse = (src) => espree.parse(src, { ecmaVersion: 2023, sourceType: 'module', ecmaFeatures: { jsx: true }, range: true });
const homeSrc = read('components/SaHome.js');
const revealSrc = read('components/SaReveal.js');
const letters = (s) => /[A-Za-z]/.test(s);
const offenders = [];
for (const [name, src] of [['SaHome.js', homeSrc], ['SaReveal.js', revealSrc]]) {
  walk(parse(src), (n, parent) => {
    if (n.type === 'JSXText' && letters(n.value)) offenders.push(`${name}: JSX text "${n.value.trim().slice(0, 30)}"`);
    if (n.type === 'JSXAttribute' && n.name && ['alt', 'title', 'aria-label', 'placeholder', 'aria-description'].includes(n.name.name) && n.value && n.value.type === 'Literal' && letters(String(n.value.value))) offenders.push(`${name}: attribute ${n.name.name}="${n.value.value}"`);
    if (n.type === 'JSXExpressionContainer' && parent && parent.type !== 'JSXAttribute' && n.expression.type === 'Literal' && typeof n.expression.value === 'string' && letters(n.expression.value)) offenders.push(`${name}: child string {"${n.expression.value}"}`);
  });
}
t('T-HARDCODE-1 no visible English text in the components (JSX text, text attributes, string children): 0', offenders.length === 0, offenders.join(' | '));
const approved = rec.fields.flatMap((f) => f.text.split(/\r?\n/).flatMap((l) => l.split(' | '))).filter((s) => s.length >= 14);
const leaked = approved.filter((s) => (homeSrc + revealSrc).includes(s.slice(0, 18)));
t('T-HARDCODE-2 none of the approved copy (all 38 fields, line by line) appears in the component source', leaked.length === 0, leaked.slice(0, 3).join(' | '));

// ---- T-STRUCT --------------------------------------------------------------------------------------------------------------
const count = (re, s = homeSrc) => (s.match(re) || []).length;
t('T-STRUCT-1 ONE CategoryCard and ONE CategoryBlock definition, each rendered by a single .map over the same category list', count(/function CategoryCard\(/g) === 1 && count(/function CategoryBlock\(/g) === 1 && count(/<CategoryCard /g) === 1 && count(/<CategoryBlock /g) === 1 && count(/categories\.items\.map\(/g) === 2);
t('T-STRUCT-2 no category-specific branching in the card/block markup (no c.n comparisons, no per-category classes)', count(/\bc\.n\s*(===|==|!==|<|>)/g) === 0 && count(/\bc\.n\b[^\n]*\?[^\n]*:/g) === 0);
const tiles = /const TILES = \{([\s\S]*?)\n\};/.exec(homeSrc)[1];
const tileKeys = [...tiles.matchAll(/^\s*(\d): \{ bg: '([^']+)', ink: '([^']+)' \}/gm)];
t('T-STRUCT-3 the four tiles define exactly the same properties (bg + ink), differing only in hue', tileKeys.length === 4 && tileKeys.every((m) => /^from-brand-[a-z]+\/20 to-brand-[a-z]+\/5$/.test(m[2])) , tileKeys.map((m) => m[2]).join(' | '));
const cardBody = /function CategoryCard[\s\S]*?\n}\n/.exec(homeSrc)[0];
t('T-STRUCT-4 category cards contain no photograph (no <img>) and no per-card image', !/<img/.test(cardBody) && !/\.webp/.test(cardBody));
t('T-STRUCT-5 each card is a 4-row SUBGRID: tile, title, text and arrow rows are shared by the cards in a row (equal title block, no fixed minimum height)', /row-span-4 grid-rows-subgrid/.test(cardBody) && !/min-h-\[/.test(cardBody));
t('T-STRUCT-6 responsive columns: 1 / 2 (sm) / 4 (xl) for the category cards', /grid gap-x-6 sm:grid-cols-2 xl:grid-cols-4/.test(homeSrc));
t('T-STRUCT-9 tablet tile: proportionate 160px band with a smaller icon chip between sm and xl, 4:3 on phones and in the 4-column layout', /sm:aspect-auto sm:h-40 xl:aspect-\[4\/3\] xl:h-auto/.test(cardBody) && /sm:h-20 sm:w-20 xl:h-24 xl:w-24/.test(cardBody) && /sm:h-9 sm:w-9 xl:h-11 xl:w-11/.test(cardBody));
t('T-FAQ-1 mobile FAQ answer has no indent (full width) and keeps the 3rem indent from sm up', /<div className="pb-7 sm:ps-12 sm:pe-12">/.test(homeSrc) && !/"pb-7 ps-12/.test(homeSrc));

// ---- T-RTL / T-MOTION ------------------------------------------------------------------------------------------------------
const classStrings = [...homeSrc.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\})/g)].map((m) => m[1] || m[2]);
const physical = classStrings.flatMap((c) => c.split(/\s+/)).filter((c) => /^(?:[a-z-]+:)*(ml|mr|pl|pr|left|right|-left|-right|text-left|text-right|border-l|border-r|rounded-l|rounded-r)(-|$)/.test(c));
t('T-RTL-1 only logical CSS properties in the homepage (no ml/mr/pl/pr/left/right/text-left/text-right/border-l/border-r)', physical.length === 0, physical.join(' '));
const xTrans = classStrings.filter((c) => /translate-x-/.test(c) && !/rtl:/.test(c) && /hover:/.test(c));
t('T-RTL-2 every horizontal hover movement has an rtl: counterpart', xTrans.length === 0, xTrans.join(' | ').slice(0, 120));
t('T-RTL-3 arrows reuse the shared <Arrow> (it mirrors under rtl) and numbers use Intl (locale-aware)', /import \{ Arrow \} from '@\/components\/SaParts'/.test(homeSrc) && /Intl\.NumberFormat\(ar \? 'ar-SA' : 'en'/.test(homeSrc));
t('T-MOTION-1 reveal: IntersectionObserver + reduced-motion check + existing .reveal-up class, no animation library', /IntersectionObserver/.test(revealSrc) && /prefers-reduced-motion: reduce/.test(revealSrc) && /reveal-up/.test(revealSrc) && !/gsap|lenis|framer|motion\//i.test(homeSrc + revealSrc));
const css = read('app/globals.css');
t('T-MOTION-2 CSS: homepage entrance disabled under reduced motion; 24px rise; 0.8s; global reduced-motion rule intact', /\.sa-home \.sa-enter \{ animation: none; \}/.test(css) && /translateY\(24px\)/.test(css) && /animation: sa-rise 0\.8s/.test(css) && /@media \(prefers-reduced-motion: reduce\)[\s\S]*animation-duration: 0\.01ms/.test(css));
t('T-MOTION-3 content is visible without JavaScript: hidden state is only ever added by the client effect (no static opacity-0 in the component)', !/opacity-0/.test(homeSrc) && !/\breveal-up\b/.test(homeSrc));

// ---- T-BRAND / T-CONTRAST --------------------------------------------------------------------------------------------------
const tw = read('tailwind.config.js');
t('T-BRAND-1 accent colours are CSS-variable backed; default variables = the existing coral (India/global unchanged)', /accent: \{ DEFAULT: cssVarColor\('--accent'\)/.test(tw) && /--accent: 238 106 82;/.test(css) && /--accent-dark: 228 87 60;/.test(css) && /--accent-soft: 253 238 234;/.test(css));
t('T-BRAND-2 Saudi override: .sa-brand sets accessible coral #CE4639 / hover #B83A30', /\.sa-brand \{ --accent: 206 70 57; --accent-dark: 184 58 48;/.test(css));
const layouts = [];
(function find(dir) { for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) { const rel = `${dir}/${e.name}`; if (e.isDirectory()) find(rel); else if (e.name === 'layout.js') layouts.push(rel); } })('app');
const withBrand = layouts.filter((f) => /sa-brand/.test(read(f))).sort();
t('T-BRAND-3 .sa-brand is applied by the two Saudi root layouts and by NO other layout (India/NZ/global untouched)', JSON.stringify(withBrand) === JSON.stringify(['app/sa/ar/layout.js', 'app/sa/en/layout.js']), `${withBrand.join(',')} of ${layouts.length} layouts`);
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
const pairs = [['white on accent coral #CE4639', '#FFFFFF', '#CE4639'], ['white on hover coral #B83A30', '#FFFFFF', '#B83A30'], ['accent coral text on white', '#CE4639', '#FFFFFF'], ['hover/dark coral (links on the paper band) #B83A30 on paper #F6F6F6', '#B83A30', '#F6F6F6'], ['teal-ink #0B7F86 on white', '#0B7F86', '#FFFFFF'], ['blue-ink #3E6A9C on white', '#3E6A9C', '#FFFFFF'], ['purple-ink #6F5E94 on white', '#6F5E94', '#FFFFFF'], ['ink #0A0A0B on white', '#0A0A0B', '#FFFFFF'], ['muted #6F6F76 on white', '#6F6F76', '#FFFFFF'], ['muted #6F6F76 on paper #F6F6F6', '#6F6F76', '#F6F6F6'], ['white on charcoal #17171B', '#FFFFFF', '#17171B'], ['category icon teal-ink on its white/85 chip over the tint (about #FAFCFC)', '#0B7F86', '#FAFCFC'], ['category icon blue-ink on chip (about #FBFBFD)', '#3E6A9C', '#FBFBFD'], ['category icon purple-ink on chip (about #FCFBFD)', '#6F5E94', '#FCFBFD'], ['category icon accent coral on chip (about #FEFCFC)', '#CE4639', '#FEFCFC']];
const low = pairs.filter(([, a, b]) => ratio(a, b) < 4.5);
t(`T-CONTRAST-1 all ${pairs.length} text/icon pairs meet 4.5:1 (lowest ${Math.min(...pairs.map(([, a, b]) => ratio(a, b))).toFixed(2)}:1)`, low.length === 0, low.map(([n, a, b]) => `${n} ${ratio(a, b).toFixed(2)}`).join('; '));
console.log('      contrast table: ' + pairs.map(([n, a, b]) => `${ratio(a, b).toFixed(1)} ${n}`).join(' | '));

// ---- T-IMG -----------------------------------------------------------------------------------------------------------------
const imgs = [...homeSrc.matchAll(/'(\/[a-z/-]+\.(?:webp|png|jpg|svg))'/g)].map((m) => m[1]);
t('T-IMG-1 hero mosaic = website-development (tall) + seo + graphic-design, all existing files, nothing else', JSON.stringify(imgs) === JSON.stringify(['/services/website-development.webp', '/services/seo.webp', '/services/graphic-design.webp']) && imgs.every((i) => fs.existsSync(path.join(ROOT, 'public', i))), imgs.join(','));
t('T-IMG-2 excluded images are not referenced (AI chatbot, Google logo, WhatsApp cube, third-party cup)', !/business-automation\.webp|ai-automation\.webp|google-ads\.webp|meta-ads\.webp|ecommerce-development\.webp/.test(homeSrc));
t('T-IMG-3 no new image files: public/ contains only the pre-existing assets', (() => { const out = require('node:child_process').execFileSync('git', ['status', '--porcelain', '--untracked-files=all', '--', 'public'], { cwd: ROOT, encoding: 'utf8' }); return out.trim() === ''; })());

// ---- RENDERED PAGE (optional) ----------------------------------------------------------------------------------------------
const urlArg = process.argv.indexOf('--url');
const finish = () => { console.log(bad ? `\n${bad} of ${total} FAILED` : `\nall ${total} passed`); process.exit(bad ? 1 : 0); };
if (urlArg < 0) finish();
else {
  const base = process.argv[urlArg + 1].replace(/\/$/, '');
  (async () => {
    const res = await fetch(`${base}/sa/en`);
    const html = (await res.text()).replace(/<script[\s\S]*?<\/script>/g, ''); // drop the RSC payload so only the real DOM is counted
    t('T-RENDER-1 /sa/en answers 200 (dev server shows drafts)', res.status === 200, String(res.status));
    const c = (re) => (html.match(re) || []).length;
    t('T-RENDER-2 4 category cards, 4 category blocks, 3 trust cards, 5 FAQ rows (first open), 3 hero photos, 1 H1', c(/data-sa-card/g) === 4 && c(/data-sa-block/g) === 4 && c(/data-sa-trust/g) === 3 && c(/<details/g) === 5 && c(/<details[^>]*\bopen/g) === 1 && c(/data-sa-hero-image/g) === 3 && c(/<h1[ >]/g) === 1, `${c(/data-sa-card/g)}/${c(/data-sa-block/g)}/${c(/data-sa-trust/g)}/${c(/<details/g)}/${c(/data-sa-hero-image/g)}`);
    const sig = (chunk) => chunk.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>').replace(/>[^<]+</g, '><').replace(/ (?:data-sa-delay|href|id|style)="[^"]*"/g, '').replace(/(?:from|to)-brand-[a-z]+\/\d+|text-brand-[a-z-]+-ink|text-accent(?=[" ])/g, 'HUE').replace(/\s+/g, ' ');
    const cards = html.split('data-sa-card').slice(1).map((s) => sig(s.slice(0, s.indexOf('</a>') > 0 ? s.indexOf('</a>') : 2000)));
    t('T-STRUCT-7 (rendered) the 4 category cards have an identical element/class structure (hue classes ignored)', cards.length === 4 && cards.every((x) => x === cards[0]));
    const blocks = html.split('data-sa-block').slice(1).map((s) => s.slice(0, s.indexOf('</article>')));
    const tokens = (b) => new Set([...b.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>').matchAll(/<([a-z0-9]+)((?:\s+class="[^"]*")?)/g)].map((m) => m[1] + m[2]).filter((x) => !/group\/l|mt-5 flex flex-wrap|^li$|^svg$/.test(x))); // the optional links list (its <li>, link classes and arrow icon) is the only allowed difference
    const tk = blocks.map(tokens);
    const same = tk.every((s) => [...s].every((x) => tk[0].has(x)) && [...tk[0]].every((x) => s.has(x)));
    t('T-STRUCT-8 (rendered) the 4 category blocks use the same elements/classes (only the optional links list may differ)', blocks.length === 4 && same);
    const text = (re) => { const m = re.exec(html); return m ? m[1].replace(/<[^>]+>/g, '').trim() : null; };
    t('T-RENDER-3 H1 and FAQ heading text equal the content file', text(/<h1[^>]*>([\s\S]*?)<\/h1>/) === hub.fields.h1.en.text && text(/<h2 id="sa-faq-title"[^>]*>([\s\S]*?)<\/h2>/) === hub.fields['faq.title'].en.text);
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    const hrefs = [...new Set([...main.matchAll(/href="([^"]+)"/g)].map((m) => m[1]))];
    const allowed = (h) => h === '/sa/en/contact' || /^#category-[1-4]$/.test(h) || h === '/sa/en/sfda-menu-labelling' || /^https:\/\/wa\.me\/966\d+$/.test(h);
    const extra = hrefs.filter((h) => !allowed(h));
    t('T-RENDER-4 links inside <main>: only /sa/en/contact, in-page #category-N, the SFDA guide and the Saudi WhatsApp number', extra.length === 0, extra.join(', '));
    t('T-RENDER-5 no India number, no FAQPage schema, no external image hosts', !/9456615609|\+91/.test(main) && !/FAQPage/.test(html) && !/<img[^>]+src="https?:\/\//.test(main));
    t('T-RENDER-6 Saudi brand variables are active on <html> and every CTA uses one shared button size class', /<html[^>]*class="[^"]*sa-brand/.test(html) && c(/class="btn-primary[^"]*"/g) >= 6);
    const imgsR = [...main.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]);
    t('T-RENDER-7 the page renders exactly the three approved hero photos (and no category photos)', JSON.stringify(imgsR) === JSON.stringify(['/services/website-development.webp', '/services/seo.webp', '/services/graphic-design.webp']), imgsR.join(','));
    const resp = await Promise.all(imgsR.map((i) => fetch(base + i).then((r) => r.status)));
    t('T-RENDER-8 no broken images (all hero photos answer 200)', resp.every((s) => s === 200), resp.join(','));
    finish();
  })().catch((e) => { console.error('test run error:', e.message); process.exit(2); });
}

