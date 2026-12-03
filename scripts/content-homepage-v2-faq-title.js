/**
 * CP6 ADDENDUM: add ONE English content field, "faq.title" (the FAQ section heading), to content/sa/hub.json. DRY-RUN BY DEFAULT.
 *   node scripts/content-homepage-v2-faq-title.js            dry-run: builds + checks, writes nothing
 *   node scripts/content-homepage-v2-faq-title.js --apply    writes content/sa/hub.json (nothing else), then re-checks
 *
 * The approved CP4 baseline is NOT touched: scripts/manifests/hub-homepage-v2.json (37 fields) keeps its pinned overall hash.
 * This addendum is recorded in scripts/manifests/hub-homepage-v2.1.json (38 fields = the original 37 + faq.title, placed before closing.title).
 * Both overall hashes are pinned below. Preconditions: hub.json is EXACTLY the applied CP4 state and has no faq.title yet.
 * What it does: adds faq.title as a DRAFT field (required, English text, blank Arabic entry). What it NEVER does: approve anything, change any
 * other field, touch Arabic, clear arStale/approvalLocked, or touch another file.
 */
const fs = require('node:fs');
const path = require('node:path');
const H = require('./content-homepage-v2');
const C = require('../lib/content-review');

const KEY = 'faq.title';
const TEXT = 'Frequently asked questions';
const TEXT_SHA256 = 'e956a9404b467e6b372e082d28cb9d4710af764c2fa5e56a415211e12166be0e';
const ORIGINAL_OVERALL = H.EXPECTED_OVERALL; // fbecbca6...0370 (37 fields)
const REVISED_OVERALL = '3421f10f361f6f67e0ea87f93cfa99063f1167c6e04b3e8b823847adce7b40fe'; // 38 fields
const RECORD_FILE = path.join(__dirname, 'manifests', 'hub-homepage-v2.1.json');
const META = { context: 'FAQ section heading', kind: 'heading', required: true };
const { sha, eq } = H;

const loadRecord = () => JSON.parse(fs.readFileSync(RECORD_FILE, 'utf8'));

/** Problems with the revised-manifest record (empty = it is exactly the approved addendum). */
function checkRecord(rec, original) {
  const p = [];
  if (rec.baseManifest.overallSha256 !== ORIGINAL_OVERALL || rec.baseManifest.count !== 37) p.push('record does not point at the original 37-field baseline');
  if (rec.count !== 38 || rec.fields.length !== 38) p.push('record is not 38 fields');
  if (sha(TEXT) !== TEXT_SHA256) p.push('pinned text hash does not match the pinned text');
  const add = rec.fields.find((f) => f.key === KEY);
  if (!add || add.text !== TEXT || add.sha256 !== TEXT_SHA256 || add.action !== 'NEW') p.push('faq.title entry differs from the approved text/hash');
  const expectedKeys = original.fields.map((f) => f.key);
  expectedKeys.splice(expectedKeys.indexOf('closing.title'), 0, KEY);
  if (!eq(rec.fields.map((f) => f.key), expectedKeys)) p.push('revised field order is not original + faq.title before closing.title');
  for (const f of rec.fields) {
    if (sha(f.text) !== f.sha256) p.push(`field hash mismatch in record: ${f.key}`);
    const o = original.fields.find((x) => x.key === f.key);
    if (o && (o.sha256 !== f.sha256 || o.text !== f.text)) p.push(`record changes an original CP4 field: ${f.key}`);
  }
  const overall = H.overallOf(original, rec.fields.map((f) => [f.key, f.sha256]));
  if (overall !== REVISED_OVERALL || rec.overallSha256 !== REVISED_OVERALL) p.push('revised overall hash is not the pinned value');
  return p;
}

/** The CP4-applied page plus the draft faq.title field (inserted before closing.title; every other field untouched). */
function addFaqTitle(page) {
  const out = {};
  for (const k of Object.keys(page)) {
    if (k !== 'fields') { out[k] = page[k]; continue; }
    out.fields = {};
    for (const fk of Object.keys(page.fields)) {
      if (fk === 'closing.title') out.fields[KEY] = { context: META.context, required: META.required, kind: META.kind, en: Object.assign(C.blankEntry(), { text: TEXT }), ar: C.blankEntry() };
      out.fields[fk] = page.fields[fk];
    }
  }
  return out;
}

/** Post-conditions for a page that contains faq.title. Returns [[name, ok, detail]...]. */
function checks(page, cp4page, base, m, rec) {
  const out = [];
  const add = (n, ok, d = '') => out.push([n, !!ok, d]);
  const f = page.fields[KEY];
  add('faq.title exists with the approved English text and exact hash', !!f && f.en.text === TEXT && sha(f.en.text) === TEXT_SHA256, TEXT_SHA256);
  add('faq.title is DRAFT: no reviewer, no approver, no history', f.en.reviewStatus === 'draft' && f.en.approvedBy === null && f.en.approvedAt === null && f.en.reviewedBy === null && f.en.history.length === 0);
  add('faq.title Arabic entry blank and draft', f.ar.text === null && f.ar.reviewStatus === 'draft' && f.ar.history.length === 0 && !f.ar.reviewedBy && !f.ar.approvedBy);
  add('faq.title is required:true heading', f.required === true && f.kind === 'heading');
  add('faq.title sits directly before closing.title', Object.keys(page.fields).indexOf(KEY) === Object.keys(page.fields).indexOf('closing.title') - 1);
  const stripped = JSON.parse(JSON.stringify(page)); delete stripped.fields[KEY];
  add('everything else is exactly the applied CP4 state (all 50 CP4 keys, all attributes)', JSON.stringify(stripped) === JSON.stringify(cp4page));
  for (const [n, ok, d] of H.checks(stripped, base, m)) add(`CP4 invariant: ${n}`, ok, d);
  const v = C.validatePage(page);
  add('validatePage: 0 errors', v.errors.length === 0, `${v.errors.length} errors, ${v.warnings.length} warnings`);
  const pe = C.publishProblems(page, 'en');
  add('English still draft and NOT publishable (38 blockers)', !C.isPublishable(page, 'en') && pe.length === 38 && pe.every((x) => /is draft, not approved/.test(x)), `${pe.length} blockers`);
  add('Arabic still blocked', !C.isPublishable(page, 'ar') && !!page.arStale && !!page.approvalLocked);
  add('Arabic: all 24 original entries identical to the Phase 1 base', Object.keys(base.fields).every((k) => JSON.stringify(page.fields[k].ar) === JSON.stringify(base.fields[k].ar)));
  add('revised manifest record valid, original baseline hash preserved', checkRecord(rec, m).length === 0, `original ${ORIGINAL_OVERALL.slice(0, 12)}… revised ${REVISED_OVERALL.slice(0, 12)}…`);
  return out;
}

module.exports = { KEY, TEXT, TEXT_SHA256, ORIGINAL_OVERALL, REVISED_OVERALL, RECORD_FILE, loadRecord, checkRecord, addFaqTitle, checks };

if (require.main === module) {
  const args = process.argv.slice(2);
  const unknown = args.filter((x) => x !== '--apply');
  if (unknown.length) { console.error(`unknown argument(s): ${unknown.join(' ')}\nusage: node scripts/content-homepage-v2-faq-title.js [--apply]`); process.exit(1); }
  const apply = args.includes('--apply');
  const fail = (msg) => { console.error(`STOP: ${msg}\nNothing was written.`); process.exit(2); };
  console.log(apply ? 'MODE: --apply (writes content/sa/hub.json only)' : 'MODE: dry-run (default; writes nothing)');

  if (H.git('rev-parse', '--abbrev-ref', 'HEAD') !== H.BRANCH) fail('wrong branch');
  if (H.git('diff', '--cached', '--name-only')) fail('the Git index is not empty');
  const m = H.loadManifest();
  const mp = H.checkManifest(m);
  if (mp.length) fail('original manifest rejected:\n  ' + mp.join('\n  '));
  const rec = loadRecord();
  const rp = checkRecord(rec, m);
  if (rp.length) fail('revised manifest record rejected:\n  ' + rp.join('\n  '));
  console.log(`original manifest OK (37 fields, ${ORIGINAL_OVERALL})\nrevised record OK (38 fields, ${REVISED_OVERALL})`);

  const base = H.loadBase();
  const current = JSON.parse(fs.readFileSync(H.HUB_FILE, 'utf8'));
  if (KEY in current.fields) fail('faq.title already exists in hub.json');
  const stamps = new Set(Object.values(current.fields).flatMap((f) => f.en.history.filter((h) => h.by === m.historyBy).map((h) => h.replacedAt)));
  if (stamps.size !== 1) fail('hub.json is not the applied CP4 state (history timestamps)');
  const cp4page = H.buildProposal(base, m, [...stamps][0]);
  if (JSON.stringify(cp4page) !== JSON.stringify(current)) fail('hub.json is not exactly the applied CP4 state');

  const proposal = addFaqTitle(current);
  const results = checks(proposal, cp4page, base, m, rec);
  for (const [n, ok, d] of results) console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${d ? '  [' + d + ']' : ''}`);
  if (results.some((r) => !r[1])) fail('a check failed');
  if (!apply) { console.log('\nDRY-RUN complete: all checks pass. Re-run with --apply to add faq.title (draft) to content/sa/hub.json.'); process.exit(0); }

  fs.writeFileSync(H.HUB_FILE, JSON.stringify(proposal, null, 2) + '\n', 'utf8');
  const after = JSON.parse(fs.readFileSync(H.HUB_FILE, 'utf8'));
  const failed = checks(after, cp4page, base, m, rec).filter((r) => !r[1]);
  if (failed.length || JSON.stringify(after) !== JSON.stringify(proposal)) {
    fs.writeFileSync(H.HUB_FILE, JSON.stringify(cp4page, null, 2) + '\n', 'utf8');
    console.error('POST-WRITE CHECK FAILED; hub.json restored to the applied CP4 state:\n  ' + failed.map((r) => r[0]).join('\n  '));
    process.exit(3);
  }
  console.log('\nAPPLIED: faq.title added as a DRAFT field. Nothing was approved.');
}
