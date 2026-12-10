/**
 * Isolated tests for the Arabic-protection guards (arStale / approvalLocked). Read-only with respect to the repository.
 *   node scripts/test-content-guards.js              run the real scripts against throw-away fixtures
 *   node scripts/test-content-guards.js --original   negative control: run the ORIGINAL (pre-guard) scripts from git 1904526;
 *                                                    every test marked [guard] is then EXPECTED to fail, all others to pass
 * Isolation: the scripts run as child processes with PH_CONTENT_ROOT pointing at a temp directory outside the repository, so
 * content/ is never touched. The real content/ is hashed before and after as proof. The temp directory is removed at the end.
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

const REPO = path.resolve(__dirname, '..');
const ORIGINAL = process.argv.includes('--original');
const BASE_REF = '1904526';

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const repoHash = () => sha(walk(path.join(REPO, 'content')).sort().map((f) => f + sha(fs.readFileSync(f))).join('|'));

// ---- fixtures -------------------------------------------------------------------------------------------------------------
const H1_AR = 'أهلا بكم';
const ANS_AR = 'جواب قديم';
const E = (text, st = 'draft') => ({
  text, reviewStatus: st,
  reviewedBy: st === 'draft' ? null : 'Reviewer', reviewedAt: st === 'draft' ? null : '2026-01-01T00:00:00.000Z',
  approvedBy: st === 'approved' ? 'Owner' : null, approvedAt: st === 'approved' ? '2026-01-02T00:00:00.000Z' : null,
  reviewerNote: null, sources: [], history: [],
});
const mkPage = (id, attrs = {}, en = 'draft', ar = 'reviewed', extraFields = {}) => ({
  id, market: 'sa', paths: { en: `/sa/en/${id}`, ar: `/sa/ar/${id}` }, ...attrs,
  fields: {
    h1: { context: 'heading', required: true, kind: 'heading', en: E('English heading', en), ar: E(H1_AR, ar) },
    ans: { context: 'answer', required: true, kind: 'answer', en: E('English answer', en), ar: E(ANS_AR, ar) },
    ...extraFields,
  },
});

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ph-guards-'));
if (path.resolve(tmp).toLowerCase().startsWith(REPO.toLowerCase())) throw new Error('refusing to run: the temp directory is inside the repository');
const dir = path.join(tmp, 'sa');
fs.mkdirSync(dir);
for (const [f, v] of [['_gate', { licensingCleared: true }], ['_blocklist', { patterns: [] }], ['_glossary', { terms: [] }]]) fs.writeFileSync(path.join(dir, `${f}.json`), JSON.stringify(v));
const put = (pages) => {
  for (const f of fs.readdirSync(dir)) if (!f.startsWith('_')) fs.unlinkSync(path.join(dir, f));
  for (const [id, p] of Object.entries(pages)) fs.writeFileSync(path.join(dir, `${id}.json`), JSON.stringify(p, null, 2) + '\n', 'utf8');
};
const raw = (id) => fs.readFileSync(path.join(dir, `${id}.json`), 'utf8');
const read = (id) => JSON.parse(raw(id));
const snapshot = () => JSON.stringify(Object.fromEntries(fs.readdirSync(dir).filter((f) => !f.startsWith('_')).sort().map((f) => [f, raw(f.replace('.json', ''))])));

// ---- what to run ------------------------------------------------------------------------------------------------------------
let SCRIPTS = path.join(REPO, 'scripts');
let LIB = path.join(REPO, 'lib');
let PKG = fs.readFileSync(path.join(REPO, 'package.json'), 'utf8');
if (ORIGINAL) {
  const orig = path.join(tmp, 'orig');
  fs.mkdirSync(path.join(orig, 'scripts'), { recursive: true });
  fs.mkdirSync(path.join(orig, 'lib'));
  const show = (f) => { const r = spawnSync('git', ['show', `${BASE_REF}:${f}`], { cwd: REPO, encoding: 'utf8' }); if (r.status !== 0 || !r.stdout) throw new Error(`cannot read ${f} at ${BASE_REF}`); return r.stdout; };
  for (const f of ['scripts/content-approve.js', 'scripts/content-import.js', 'scripts/check-content.js', 'scripts/csv.js', 'lib/content-review.js']) fs.writeFileSync(path.join(orig, f), show(f));
  SCRIPTS = path.join(orig, 'scripts');
  LIB = path.join(orig, 'lib');
  PKG = show('package.json');
}
const ENV = { ...process.env, PH_CONTENT_ROOT: tmp };
const run = (script, args) => spawnSync(process.execPath, [path.join(SCRIPTS, script), ...args], { cwd: REPO, env: ENV, encoding: 'utf8' });
const engine = (id) => {
  const code = `const C=require(${JSON.stringify(path.join(LIB, 'content-review'))});const p=C.loadPage(${JSON.stringify(id)});console.log(JSON.stringify({ar:C.isPublishable(p,'ar'),en:C.isPublishable(p,'en'),root:C.ROOT}))`;
  const r = spawnSync(process.execPath, ['-e', code], { cwd: REPO, env: ENV, encoding: 'utf8' });
  try { return JSON.parse(r.stdout); } catch { return { ar: null, en: null, root: null, error: r.stderr }; }
};
const sheet = (rows) => { const f = path.join(tmp, 'sheet.csv'); fs.writeFileSync(f, 'key,verdict,corrected,comment\n' + rows, 'utf8'); return f; };
const approve = (id, lang, extra = []) => run('content-approve.js', [id, '--lang', lang, '--by', 'Owner', ...extra]);
const importSheet = (id, rows) => run('content-import.js', [id, sheet(rows), '--reviewer', 'Rev']);
const refused = (r) => r.status === 3 && /REFUSED/.test(r.stderr);

// ---- harness ----------------------------------------------------------------------------------------------------------------
let bad = 0;
const t = (name, ok, guard = false) => {
  const good = ORIGINAL && guard ? !ok : ok; // negative control: guard tests must FAIL against the original code
  console.log(`${good ? 'PASS' : 'FAIL'}  ${guard ? '[guard] ' : ''}${name}${ORIGINAL && guard ? (ok ? '  (guard test unexpectedly passed on ORIGINAL code)' : '  (failed on original, as expected)') : ''}`);
  if (!good) bad++;
};

const before = repoHash();
try {
  // The engine must honour PH_CONTENT_ROOT, otherwise nothing below may run (it could touch real content).
  put({ probe: mkPage('probe') });
  if (engine('probe').root !== tmp) throw new Error(`PH_CONTENT_ROOT override not honoured (${engine('probe').root}); aborting before anything can be written`);
  console.log(`isolated root: ${tmp}${ORIGINAL ? `   (ORIGINAL scripts from ${BASE_REF})` : ''}\n`);

  // 1-3, 14: refusals on the guarded fixtures
  put({ stale: mkPage('stale', { arStale: 'EN rewritten' }), locked: mkPage('locked', { approvalLocked: 'manifest only' }), normal: mkPage('normal') });
  let s0 = snapshot();
  t('T1  approve --lang ar on an arStale page is refused (exit 3)', refused(approve('stale', 'ar')), true);
  t('T2a approve (bulk) on an approvalLocked page is refused', refused(approve('locked', 'en')), true);
  t('T2b approve --field on an approvalLocked page is refused', refused(approve('locked', 'en', ['--field', 'h1'])), true);
  t('T2c approve --lang ar on an approvalLocked page is refused', refused(approve('locked', 'ar')), true);
  t('T3  import verdict OK on an arStale page is refused', refused(importSheet('stale', 'h1,OK,,\n')), true);
  t('T14a every refusal left all fixture bytes identical (Arabic text/history/status/approvedBy/approvedAt, other pages, attributes)', snapshot() === s0, true);

  // 4: identical Arabic is refused (exact, whitespace, NFD form)
  const nfd = H1_AR.normalize('NFD');
  t('T4a EDIT with identical Arabic is refused', refused(importSheet('stale', `h1,EDIT,${H1_AR},\n`)), true);
  t('T4b REWRITE with identical Arabic is refused', refused(importSheet('stale', `ans,REWRITE,${ANS_AR},\n`)), true);
  t('T4c EDIT identical except whitespace is refused', refused(importSheet('stale', `h1,EDIT,"  ${H1_AR.replace(' ', '   ')}  ",\n`)), true);
  t('T4d EDIT identical after NFC normalisation (decomposed form) is refused', nfd !== H1_AR && refused(importSheet('stale', `h1,EDIT,${nfd},\n`)), true);
  t('T4e one prohibited row refuses the WHOLE sheet (valid correction + OK row: nothing written)', refused(importSheet('stale', 'h1,EDIT,عنوان جديد,\nans,OK,,\n')), true);
  t('T14b refused sheets changed nothing', snapshot() === s0, true);

  // 5/6: genuinely corrected Arabic stays in the review workflow; attributes untouched
  const staleBefore = read('stale');
  let r = importSheet('stale', `h1,EDIT,${H1_AR}.,\nans,REWRITE,جواب جديد,\n`); // punctuation-only change counts as an edit
  let st = read('stale');
  t('T5a corrected EDIT/REWRITE (incl. a punctuation-only change) is accepted', r.status === 0 && st.fields.h1.ar.text === `${H1_AR}.` && st.fields.ans.ar.text === 'جواب جديد');
  t('T5b they stay "reviewed" (never approved), with reviewer recorded and old text in history', ['h1', 'ans'].every((k) => st.fields[k].ar.reviewStatus === 'reviewed' && st.fields[k].ar.reviewedBy === 'Rev' && st.fields[k].ar.approvedBy === null && st.fields[k].ar.approvedAt === null && st.fields[k].ar.history.length === 1 && st.fields[k].ar.history[0].text === staleBefore.fields[k].ar.text), true);
  t('T6a the import did not clear or change arStale', st.arStale === 'EN rewritten' && Object.keys(st).join() === Object.keys(staleBefore).join());
  t('T5c the corrected Arabic still cannot be approved while arStale is set', refused(approve('stale', 'ar')), true);
  put({ stale: mkPage('stale', { arStale: 'EN rewritten', approvalLocked: 'x' }), locked: mkPage('locked', { approvalLocked: 'manifest only' }) });
  s0 = snapshot();
  r = importSheet('stale', 'arStale,EDIT,x,\napprovalLocked,EDIT,x,\n__proto__,EDIT,x,\nconstructor,EDIT,x,\n');
  t('T6b a sheet naming arStale/approvalLocked/__proto__/constructor as keys cannot modify any page', r.status === 0 && snapshot() === s0);
  r = importSheet('locked', 'h1,EDIT,عنوان جديد,\n');
  t('T6c import on an approvalLocked page still cannot touch approvalLocked (and never approves)', r.status === 0 && read('locked').approvalLocked === 'manifest only' && read('locked').fields.h1.ar.reviewStatus === 'reviewed' && read('locked').fields.h1.ar.approvedBy === null);

  // 7/8: unrelated behaviour unchanged
  put({ stale: mkPage('stale', { arStale: 'EN rewritten' }), locked: mkPage('locked', { approvalLocked: 'm' }), normal: mkPage('normal') });
  s0 = snapshot();
  const staleArBefore = JSON.stringify(read('stale').fields.h1.ar) + JSON.stringify(read('stale').fields.ans.ar);
  r = approve('stale', 'en');
  t('T7a English approval on an arStale page still works', r.status === 0 && read('stale').fields.h1.en.approvedBy === 'Owner' && read('stale').fields.ans.en.reviewStatus === 'approved');
  t('T7b ...and did not touch the Arabic (text, history, status, approvedBy, approvedAt)', JSON.stringify(read('stale').fields.h1.ar) + JSON.stringify(read('stale').fields.ans.ar) === staleArBefore && read('stale').arStale === 'EN rewritten');
  put({ stale: mkPage('stale', { arStale: 'EN rewritten' }), locked: mkPage('locked', { approvalLocked: 'm' }), normal: mkPage('normal') });
  s0 = snapshot();
  r = approve('normal', 'en');
  t('T8a unrelated page: English approval works', r.status === 0 && read('normal').fields.h1.en.approvedBy === 'Owner');
  t('T8b unrelated page: Arabic approval (reviewed -> approved) works', approve('normal', 'ar').status === 0 && read('normal').fields.h1.ar.reviewStatus === 'approved');
  t('T8c no other page changed', ['stale', 'locked'].every((id) => raw(id) === JSON.parse(s0)[`${id}.json`]));
  put({ stale: mkPage('stale', { arStale: 'x' }), normal: mkPage('normal') });
  r = importSheet('normal', 'h1,OK,,\nans,EDIT,جواب جديد,\n');
  t('T8d unrelated page: OK and EDIT import work as before', r.status === 0 && read('normal').fields.h1.ar.reviewedBy === 'Rev' && read('normal').fields.ans.ar.text === 'جواب جديد');
  r = importSheet('normal', `h1,EDIT,${H1_AR},\n`);
  t('T8e unrelated page: identical-text EDIT is still allowed (the rule is arStale-only)', r.status === 0);

  // 11 + 12-ish engine behaviour (isPublishable) on fully approved fixtures
  const full = (id, attrs) => mkPage(id, attrs, 'approved', 'approved');
  put({
    pubN: full('pubN'), pubTrue: full('pubTrue', { arStale: true }), pubReason: full('pubReason', { arStale: 'EN rewritten' }), pubOne: full('pubOne', { arStale: 1 }),
    pubFalseStr: full('pubFalseStr', { arStale: 'false' }), pubFalse: full('pubFalse', { arStale: false }), pubNull: full('pubNull', { arStale: null }),
    pubZero: full('pubZero', { arStale: 0 }), pubEmpty: full('pubEmpty', { arStale: '' }), pubLocked: full('pubLocked', { approvalLocked: 'x' }),
  });
  const ar = (id) => engine(id).ar, en = (id) => engine(id).en;
  t('T9a isPublishable(ar) is true for a fully approved page with no flag (control)', ar('pubN') === true && en('pubN') === true);
  t('T9b isPublishable(ar) is false for arStale: true', ar('pubTrue') === false, true);
  t('T9c isPublishable(ar) is false for arStale: "<reason string>"', ar('pubReason') === false, true);
  t('T9d isPublishable(ar) is false for arStale: 1', ar('pubOne') === false, true);
  t('T9e isPublishable(ar) is false for arStale: "false" (a non-empty string is truthy: fails closed, documented)', ar('pubFalseStr') === false, true);
  t('T10 isPublishable(en) is unaffected by arStale (all truthy variants)', ['pubTrue', 'pubReason', 'pubOne', 'pubFalseStr'].every((id) => en(id) === true));
  t('T11 missing/false/null/0/"" flags keep normal behaviour (ar and en publishable)', ['pubN', 'pubFalse', 'pubNull', 'pubZero', 'pubEmpty'].every((id) => ar(id) === true && en(id) === true));
  t('T11b approvalLocked does not affect publishing', ar('pubLocked') === true && en('pubLocked') === true);

  // 11 (scripts): false/missing flags
  put({ off: mkPage('off', { arStale: false, approvalLocked: false }), sf: mkPage('sf', { arStale: 'false' }) });
  t('T11c arStale/approvalLocked = false: approvals work as before', approve('off', 'ar').status === 0 && approve('off', 'en').status === 0);
  t('T11d arStale = "false" (truthy string) is treated as ON', refused(approve('sf', 'ar')), true);
  s0 = snapshot();
  t('T11e wrong --lang spelling or --market cannot slip past (usage error / no such page, nothing written)', approve('sf', 'AR').status === 1 && approve('sf', 'ar', ['--market', 'in']).status !== 0 && snapshot() === s0);
  fs.writeFileSync(path.join(dir, 'broken.json'), JSON.stringify({ id: 'broken', market: 'sa', approvalLocked: 'x' }));
  s0 = snapshot();
  t('T11f malformed page (no fields) that is approvalLocked: refused cleanly, nothing written', refused(approve('broken', 'en')) && snapshot() === s0, true);

  // 12: check-content (full) ; 13: guards mode + prebuild
  const staleFull = mkPage('staleFull', { arStale: 'x' }, 'approved', 'approved');
  const staleDraftAr = mkPage('staleDraftAr', { arStale: 'x' }, 'approved', 'reviewed');
  const wordy = mkPage('wordy', {}, 'approved', 'reviewed', { long: { context: 'c', required: false, kind: 'answer', words: [40, 60], en: E('too short', 'approved'), ar: E('قصير', 'reviewed') } });
  put({ staleFull, normal: mkPage('normal') });
  r = run('check-content.js', []);
  t('T12a check-content: arStale page with fully approved Arabic => exit 1 and exactly one ERROR naming the cause', r.status === 1 && (r.stdout.match(/ERROR/g) || []).length === 1 && /arStale is set .* all Arabic fields are approved/.test(r.stdout), true);
  put({ staleDraftAr, normal: mkPage('normal') });
  t('T12b check-content: arStale page whose Arabic is not approved => no error', run('check-content.js', []).status === 0);
  put({ normal: mkPage('normal'), full: full('full') });
  t('T12c check-content: pages without flags behave as before', run('check-content.js', []).status === 0);
  put({ sf: mkPage('sf', { arStale: 'false' }), off: mkPage('off', { arStale: false }) });
  r = run('check-content.js', []);
  t('T12d check-content warns about a present-but-falsy flag and about the truthy string "false"', r.status === 0 && /arStale is false: the guard is OFF/.test(r.stdout) && /TRUTHY/.test(r.stdout), true);

  put({ staleFull, normal: mkPage('normal') });
  r = run('check-content.js', ['--guards']);
  t('T13a --guards: stale-but-fully-approved Arabic => exit 1 with the page named', r.status === 1 && /ERROR sa\/staleFull/.test(r.stderr), true);
  put({ staleDraftAr, normal: mkPage('normal'), full: full('full') });
  r = run('check-content.js', ['--guards']);
  t('T13b --guards: clean/non-offending pages => exit 0', r.status === 0);
  put({ wordy });
  t('T13c control: full mode DOES fail on a pre-existing-style content error (word count) on this fixture', run('check-content.js', []).status === 1);
  r = run('check-content.js', ['--guards']);
  t('T13d --guards ignores such content-quality errors, so existing pages cannot break the build', ORIGINAL ? true : r.status === 0 && /no stale-Arabic problems/.test(r.stdout));
  t('T13e package.json prebuild runs check-lastmod first, then check-content --guards, then the sample-team guard', /"prebuild":\s*"node scripts\/check-lastmod\.js && node scripts\/check-content\.js --guards && node scripts\/check-team-samples\.js"/.test(PKG), true);
  if (!ORIGINAL) {
    const npmRun = () => spawnSync('npm run prebuild', { cwd: REPO, env: ENV, encoding: 'utf8', shell: true });
    put({ staleFull, normal: mkPage('normal') });
    t('T13f npm run prebuild rejects stale-but-fully-approved Arabic (exit non-zero)', npmRun().status !== 0);
    put({ staleDraftAr, normal: mkPage('normal') });
    t('T13g npm run prebuild passes on clean fixtures', npmRun().status === 0);
  }
} finally {
  t('T15a real repository content/ is byte-identical before and after', before === repoHash());
  fs.rmSync(tmp, { recursive: true, force: true });
  t('T15b temp directory removed', !fs.existsSync(tmp));
  console.log(bad ? `\n${bad} unexpected result(s)` : `\nall as expected${ORIGINAL ? ' (negative control: every [guard] test failed on the original code)' : ''}`);
  process.exitCode = bad ? 1 : 0;
}
