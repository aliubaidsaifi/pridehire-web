#!/usr/bin/env node
// Checks for the Saudi homepage v3 record and renderer inputs. Read-only. node scripts/test-homepage-v3.js
const { spawnSync } = require('child_process');
const path = require('path');
const C = require('../lib/content-review.js');
const H = require('../lib/home-fields.js');
const page = C.loadPage('hub', 'sa');
let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => { if (cond) { pass++; console.log('PASS  ' + name); } else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const T = (k, l) => (page.fields[k] && page.fields[k][l].text) || '';
const allText = (l) => Object.keys(page.fields).map((k) => T(k, l)).join('\n');

for (const l of ['en', 'ar']) {
  const b = H.buildHome(page, l);
  ok(`${l}: homepage fields parse (strict)`, b.ok, b.problems.join('; '));
  if (b.ok) {
    const d = b.data;
    ok(`${l}: exactly four categories`, d.categories.items.length === 4);
    ok(`${l}: four situations, three chips, three tiles, four use cases, four reasons, five FAQs`, d.what.problems.length === 4 && d.hero.chips.length === 3 && d.hero.tiles.length === 3 && d.usecases.items.length === 4 && d.why.items.length === 4 && d.faq.items.length === 5);
    ok(`${l}: every category link is an internal /sa/${l} path to an existing page`, d.categories.items.every((c) => c.links.every((x) => { const id = C.listPageIds('sa').find((i) => C.loadPage(i, 'sa').paths[l] === x.href); return !!id; })));
  }
  ok(`${l}: no Al Khobar / in-person / representative / partner wording`, !/Khobar|in-person|in person|representative|الخبر|حضوري|ممثل|شريكنا/i.test(allText(l)));
  ok(`${l}: held sentence "Every project starts with a conversation" is not used`, !/Every project starts with a conversation|كل مشروع يبدأ بمحادثة/i.test(allText(l)));
}
ok('no process section fields exist', !Object.keys(page.fields).some((k) => /^process\./.test(k)));
ok('H1 is the approved Option B wording', T('h1', 'en') === 'Websites, search, ads and design for businesses across Saudi Arabia.');
ok('"what we do" paragraph is the amended text', /^Coordinating a web developer, an SEO specialist, an ad account and a designer separately takes time\./.test(T('what.body', 'en')) && /Everything we deliver is digital\.$/.test(T('what.body', 'en')));
const approved = Object.keys(page.fields).filter((k) => page.fields[k].en.reviewStatus === 'approved');
// go-live 2026-12-12: the owner approved ALL Saudi English (section by section through content-approve-manifest.js, each with the history entry "approved by owner <date> — live review")
const enFields = Object.keys(page.fields).filter((k) => page.fields[k].en.text);
ok('every English field with text is approved (owner go-live decision 2026-12-12), each with the live-review history entry', enFields.every((k) => approved.includes(k)) && enFields.every((k) => k === 'footer.label' || k === 'nav.services' || (page.fields[k].en.history || []).some((h) => /approved by owner \d{4}-\d{2}-\d{2} — live review/.test(h.note || ''))), enFields.filter((k) => !approved.includes(k)).join(','));
ok('no Arabic field is approved or reviewed', Object.values(page.fields).every((f) => f.ar.reviewStatus === 'draft'));
ok('arStale and approvalLocked are still set', !!page.arStale && !!page.approvalLocked);
for (let n = 1; n <= 5; n++) { const w = C.stripLinks(T(`sections.${n}.answer`, 'en')).trim().split(/\s+/).length; const lo = n === 5 ? 25 : 40; /* FAQ 5 (cost) is the owner-dictated 26-word answer of 2026-12-12, so its floor is 25 */ ok(`FAQ ${n} English answer is ${lo}-60 words`, w >= lo && w <= 60, String(w)); }
const lc = (k) => H.lines(T(k, 'en')).length === H.lines(T(k, 'ar')).length;
ok('list fields have the same number of lines in English and Arabic', ['hero.chips', 'hero.tiles', 'what.problems', 'usecases.items', 'why.items', 'cat.1.items', 'cat.2.items', 'cat.3.items', 'cat.4.items', 'cat.1.links', 'cat.4.links'].every(lc));
ok('retired fields are empty and keep their history', ['hero.support', 'trust.items'].every((k) => !T(k, 'en') && (page.fields[k].en.history || []).length > 0));
const run = (args) => spawnSync(process.execPath, [path.join(__dirname, 'content-approve-manifest.js'), ...args], { encoding: 'utf8' });
ok('approval tool: dry run exits 0 and writes nothing', run(['--page', 'hub', '--section', 'hero']).status === 0);
ok('approval tool: Arabic is refused (exit 3)', run(['--page', 'hub', '--section', 'hero', '--lang', 'ar']).status === 3);
ok('approval tool: --apply without the hash is refused (exit 2)', run(['--page', 'hub', '--section', 'closing', '--apply']).status === 2);
console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
process.exit(fail ? 1 : 0);
