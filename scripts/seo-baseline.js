#!/usr/bin/env node
/**
 * Writes a dated snapshot of everything about the Saudi site that can be MEASURED from the repository alone, so later snapshots can be compared with it.
 *   node scripts/seo-baseline.js            writes docs/saudi/baselines/baseline-<date>.json and prints a summary
 * It records facts (page counts, approval status, word counts, metadata audit, internal links, FAQ and schema coverage, AEO structure). It does NOT record any
 * ranking, traffic, impression, index, backlink or AI-assistant mention number: those need Search Console, GA4, a backlink tool or manual assistant checks,
 * and appear in the file as null with the source that would fill them.
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const C = require('../lib/content-review.js');
const TARGETS = require('./data/sa-keyword-targets.js');
const words = (s) => C.stripLinks(s || '').trim().split(/\s+/).filter(Boolean).length;
const T = (p, k, l) => (p.fields[k] && typeof p.fields[k][l].text === 'string' ? p.fields[k][l].text : '');
const ids = C.listPageIds('sa').filter((x) => x !== 'footer');
const pages = Object.fromEntries(ids.map((id) => [id, C.loadPage(id, 'sa')]));
const per = {}; const inbound = { en: {}, ar: {} };
let totalFaq = { en: 0, ar: 0 };
for (const id of ids) {
  const p = pages[id]; const row = { utility: !!p.utility };
  for (const l of ['en', 'ar']) {
    const keys = Object.keys(p.fields); const st = {}; let w = 0;
    for (const k of keys) { const e = p.fields[k][l]; if (e && e.text) { st[e.reviewStatus] = (st[e.reviewStatus] || 0) + 1; w += words(typeof e.text === 'string' ? e.text : ''); } }
    const q = keys.filter((k) => /^sections\.\d+\.heading$/.test(k) && T(p, k, l)).length;
    totalFaq[l] += q;
    const links = [...keys.map((k) => T(p, k, l)).join(' ').matchAll(/\]\((\/sa\/[^)\s]+)\)/g)].map((m) => m[1]);
    for (const u of new Set(links)) inbound[l][u] = (inbound[l][u] || 0) + 1;
    row[l] = { path: p.paths[l], status: st, words: w, questionSections: q, titleChars: T(p, 'meta.title', l).length, descriptionChars: T(p, 'meta.description', l).length, internalLinks: new Set(links).size };
  }
  per[id] = row;
}
for (const id of ids) for (const l of ['en', 'ar']) per[id][l].inboundFromContent = inbound[l][pages[id].paths[l]] || 0;
const sum = (f) => Object.values(per).reduce((n, r) => n + f(r), 0);
const status = (l) => { const o = {}; for (const r of Object.values(per)) for (const [k, v] of Object.entries(r[l].status)) o[k] = (o[k] || 0) + v; return o; };
let head = ''; try { head = execSync('git rev-parse --short HEAD', { cwd: path.join(__dirname, '..') }).toString().trim(); } catch { /* ignore */ }
const date = new Date().toISOString().slice(0, 10);
const snap = {
  date, gitHead: head, note: 'On-site facts only. Null fields need external access (source named).',
  pages: { saudiContentPages: ids.length, routes: ids.length * 2, nonUtility: ids.filter((i) => !pages[i].utility).length, keywordTargetedPages: Object.keys(TARGETS).length },
  contentStatus: { english: status('en'), arabic: status('ar'), arabicNativeReviewed: 0 },
  wordCounts: { englishTotal: sum((r) => r.en.words), arabicTotal: sum((r) => r.ar.words) },
  answerEngine: { visibleQuestionSectionsEnglish: totalFaq.en, visibleQuestionSectionsArabic: totalFaq.ar, answerLengthRule: '40-60 words per English answer (enforced by check-content)' },
  structuredDataByDesign: ['Organization', 'WebSite (language follows locale)', 'WebPage', 'Service (service pages)', 'BreadcrumbList', 'FAQPage (visible Q&A)'],
  perPage: per,
  external: {
    searchConsole: { property: null, indexedPages: null, impressions28d: null, clicks28d: null, topQueriesEnglish: null, topQueriesArabic: null, source: 'Search Console (property not yet confirmed)' },
    analytics: { measurementIdWorking: 'G-R6RK57HL12 (via GTM)', brokenMeasurementId: 'G-4H8T26M1B9 (Google returns 404 for it)', organicSessionsSaudi: null, enquiriesByMarket: null, source: 'GA4 (needs the GTM and ID corrections in the tracker, section 20)' },
    aiVisibility: { promptSet: 'docs/saudi/ai-visibility-prompts.json', runs: 0, mentionsOfPrideHire: null, citationsOfPridehireCom: null, aiReferralSessions: null, source: 'manual prompt runs or an AI-visibility tool; AI referral event exists in code, no baseline date set' },
    backlinksAndMentions: { referringDomains: null, brandMentions: null, source: 'a backlink tool' },
    keywordVolumes: { english: null, arabic: null, source: 'Google Keyword Planner or a paid tool' },
    fieldWebVitals: { lcp: null, inp: null, cls: null, source: 'CrUX or real-user monitoring after launch' },
  },
};
const dir = path.join(__dirname, '..', 'docs', 'saudi', 'baselines'); fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `baseline-${date}.json`); fs.writeFileSync(file, JSON.stringify(snap, null, 2) + '\n');
console.log(`wrote ${path.relative(process.cwd(), file)}`);
console.log(`pages ${snap.pages.saudiContentPages} (${snap.pages.routes} routes) | EN status ${JSON.stringify(snap.contentStatus.english)} | AR status ${JSON.stringify(snap.contentStatus.arabic)}`);
console.log(`words EN ${snap.wordCounts.englishTotal} AR ${snap.wordCounts.arabicTotal} | question sections EN ${totalFaq.en} AR ${totalFaq.ar}`);
const orphans = ids.filter((i) => !pages[i].utility && per[i].en.inboundFromContent === 0); console.log(`pages with no inbound link from other pages' content (EN): ${orphans.join(', ') || 'none'} (navigation also links them)`);
