#!/usr/bin/env node
/**
 * Creates the NEW Saudi pages (scripts/data/sa-new-pages.js) as content/sa/<id>.json plus their two route files.
 *   node scripts/content-new-pages.js            dry run: validates counts, writes nothing
 *   node scripts/content-new-pages.js --apply    writes ONLY files that do not exist yet (never overwrites a content page or a route)
 * Every field is written as `draft` in BOTH languages. Arabic is not native-reviewed. Nothing is approved here.
 * The field definitions (context, required, kind, words) are cloned from content/sa/web-development.json so the new pages follow the same schema.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const C = require('../lib/content-review.js');
const PAGES = require('./data/sa-new-pages.js');
const EXTRA = require('./data/sa-new-pages-extra.js');
// 'How do I start?' answers (section 5): closing sentences, added only while the answer is still under the 40-word minimum.
const TAIL1 = [' We reply with the next step and agree the scope with you in writing before any work begins.', ' سنرد عليك بالخطوة التالية ونتفق معك كتابةً على النطاق قبل بدء أي عمل.'];
const TAIL2 = [' Tell us a little about your business, your customers and what you want to achieve.', ' أخبرنا قليلًا عن نشاطك وعملائك وما تريد تحقيقه.'];
const wc = (t) => String(t).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim().split(/\s+/).length;
function extend(p) {
  p.en.qa.forEach((qa, i) => {
    const n = i + 1, ar = p.ar.qa[i];
    const x = EXTRA[`${p.id}|${n}`];
    if (x && !qa._x) { qa[1] += x[0]; ar[1] += x[1]; qa._x = 1; }
    if (n === 5 && !qa._t) {
      qa._t = 1;
      if (wc(qa[1]) < 40 && !/agree/i.test(qa[1])) { qa[1] += TAIL1[0]; ar[1] += TAIL1[1]; }
      if (wc(qa[1]) < 40) { qa[1] += TAIL2[0]; ar[1] += TAIL2[1]; }
    }
  });
}
PAGES.forEach(extend);
const APPLY = process.argv.includes('--apply');

const tpl = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/sa/web-development.json'), 'utf8')).fields;
const words = (s) => String(s).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim().split(/\s+/).length;
const problems = [];

function field(key, enText, arText) {
  const base = tpl[key] || tpl[key.replace(/sections\.\d+/, 'sections.1')];
  if (!base) throw new Error(`no template for ${key}`);
  const f = { context: base.context.replace(/Section \d+/, `Section ${(key.match(/sections\.(\d+)/) || [])[1] || ''}`.trim()), required: base.required, kind: base.kind };
  if (base.words) f.words = base.words;
  if (base.needs) f.needs = base.needs;
  const e = C.blankEntry(); e.text = enText;
  const a = C.blankEntry(); a.text = arText;
  f.en = e; f.ar = a;
  return f;
}

function build(p) {
  const f = {};
  f['meta.title'] = field('meta.title', p.en.title, p.ar.title);
  f['meta.description'] = field('meta.description', p.en.desc, p.ar.desc);
  f['h1'] = field('h1', p.en.h1, p.ar.h1);
  f['answer'] = field('answer', p.en.answer, p.ar.answer);
  p.en.qa.forEach((qa, i) => {
    const n = i + 1;
    f[`sections.${n}.heading`] = field(`sections.${n}.heading`, qa[0], p.ar.qa[i][0]);
    f[`sections.${n}.answer`] = field(`sections.${n}.answer`, qa[1], p.ar.qa[i][1]);
  });
  f['cta.text'] = field('cta.text', p.en.cta, p.ar.cta);
  f['related'] = field('related', p.en.related, p.ar.related);
  f['nav.label'] = field('nav.label', p.nav[0], p.nav[1]);
  const notes = `NEW 2026-11-30 (owner scope: four categories). Drafted from confirmed facts only: remote delivery from India, Arabic/RTL websites, scope agreed in writing, free audit, enquiries by form and WhatsApp. No prices, timelines, results, tool names, clients or Saudi presence. Arabic is an unreviewed draft, not native-reviewed.`
    + (p.flags && p.flags.length ? ` TO CONFIRM BEFORE APPROVAL: ${p.flags.join(' | ')}` : '');
  return {
    id: p.id, market: 'sa',
    paths: { en: `/sa/en/${p.id}`, ar: `/sa/ar/${p.id}` },
    cluster: p.cluster, notes,
    ctaHref: '/sa/en/free-audit', ctaHrefs: { en: '/sa/en/free-audit', ar: '/sa/ar/free-audit' },
    fields: f,
  };
}

// RETIRED GENERATOR (2026-12): the 16 service pages now use the shared ServicePage template (lib/sa-services.js); SaServicePage no longer exists, so do not re-run the route part.
const route = (lang) => `import { notFound } from 'next/navigation';
import SaServicePage from '@/components/SaServicePage';
import { loadRenderablePage, pageView, isDraftPreview } from '@/lib/market-pages';
import { saNav } from '@/lib/sa-nav';
import { buildMetadata } from '@/lib/seo';

const ID = '__ID__'; // content/sa/__ID__.json (${lang})

export async function generateMetadata() {
  const page = loadRenderablePage('sa', ID, '${lang}');
  if (!page) return {};
  const v = pageView(page, '${lang}');
  return buildMetadata({ title: v.title, description: v.description, path: v.path, market: 'sa', locale: '${lang}', absoluteTitle: true });
}

export default function Page() {
  const page = loadRenderablePage('sa', ID, '${lang}');
  if (!page) notFound(); // not approved, or not allowed to render here
  return <SaServicePage view={pageView(page, '${lang}')} locale="${lang}-SA" draft={isDraftPreview(page, '${lang}')} nav={saNav('${lang}')} />;
}
`;

let made = 0, skipped = 0;
for (const p of PAGES) {
  const page = build(p);
  // distinctness + length checks (English words are errors in the validator; Arabic is reported as a warning)
  for (const [k, f] of Object.entries(page.fields)) {
    if (f.words) {
      const ne = words(f.en.text), na = words(f.ar.text);
      if (ne < f.words[0] || ne > f.words[1]) problems.push(`${p.id} ${k} EN ${ne} words (need ${f.words[0]}-${f.words[1]})`);
      if (na < f.words[0] - 5 || na > f.words[1] + 8) problems.push(`${p.id} ${k} AR ${na} words (warn; target ${f.words[0]}-${f.words[1]})`);
    }
  }
  const jsonPath = path.join(ROOT, 'content/sa', `${p.id}.json`);
  if (fs.existsSync(jsonPath)) { skipped++; console.log(`SKIP (exists) content/sa/${p.id}.json`); continue; }
  if (APPLY) {
    fs.writeFileSync(jsonPath, JSON.stringify(page, null, 2) + '\n');
    for (const lang of ['en', 'ar']) {
      const dir = path.join(ROOT, 'app/sa', lang, p.id);
      const file = path.join(dir, 'page.js');
      if (fs.existsSync(file)) continue;
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(file, route(lang).replace(/__ID__/g, p.id));
    }
  }
  made++;
}
console.log(`${APPLY ? 'WROTE' : 'WOULD WRITE'} ${made} page(s); skipped ${skipped}.`);
if (problems.length) { console.log('\nLENGTH PROBLEMS:'); problems.forEach((x) => console.log(' - ' + x)); }
else console.log('All answer lengths OK.');
process.exit(problems.some((x) => !/warn/.test(x)) ? 1 : 0);
