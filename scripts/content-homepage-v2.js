/**
 * CP4: apply the APPROVED Saudi homepage V2 English content to content/sa/hub.json. DRY-RUN BY DEFAULT.
 *   node scripts/content-homepage-v2.js            dry-run: loads the manifest, builds the proposal, runs every check, writes NOTHING
 *   node scripts/content-homepage-v2.js --apply    writes content/sa/hub.json (and nothing else), then re-checks the written file
 *
 * Source of truth: scripts/manifests/hub-homepage-v2.json (37 English fields, per-field SHA-256, overall SHA-256).
 * The overall hash is also pinned in this file (EXPECTED_OVERALL): a manifest that differs in ANY text or hash is rejected.
 *
 * What it does (English side only): 15 fields rewritten, 7 retired (required:false, text null), 2 retained, 26 new keys (22 with text,
 * 4 null link fields). Every rewritten/retired field keeps its previous text AND its previous approval metadata in history
 * ({ text, replacedAt, by, previous: { reviewStatus, reviewedBy, reviewedAt, approvedBy, approvedAt } }); earlier history entries stay.
 * What it NEVER does: approve anything, touch any Arabic entry, clear arStale/approvalLocked, touch any other file, bulk-approve.
 * New fields start as draft with a blank Arabic entry. Approval is a separate, later step (CP7).
 */
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const C = require('../lib/content-review');

const ROOT = path.join(__dirname, '..');
const MANIFEST_FILE = path.join(__dirname, 'manifests', 'hub-homepage-v2.json');
const HUB_FILE = path.join(ROOT, 'content', 'sa', 'hub.json');
const BASE = '1904526f721b90bee37d9d2ed234cabb962f9ffc';
const EXPECTED_OVERALL = 'fbecbca668193f780961ae1557e96209a5477d27bafaf10f66ac7651fc120370';
const BRANCH = 'seo/sa-homepage-v2';
const NL = '\n';
const TAB = '\t';

const sha = (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const git = (...args) => cp.execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8 }).trim();
const prevOf = (e) => ({ reviewStatus: e.reviewStatus, reviewedBy: e.reviewedBy, reviewedAt: e.reviewedAt, approvedBy: e.approvedBy, approvedAt: e.approvedAt });

const loadManifest = () => JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
const loadBase = () => JSON.parse(cp.execFileSync('git', ['show', `${BASE}:content/sa/hub.json`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8 }));
const overallOf = (m, pairs) => sha(['page=hub', 'market=sa', 'lang=en', `base=${BASE}`, `count=${pairs.length}`].join(NL) + NL + pairs.map(([k, h]) => k + TAB + h).join(NL) + NL);

/** Manifest self-check: returns a list of problems (empty = the manifest is exactly the approved baseline). */
function checkManifest(m) {
  const p = [];
  if (m.base !== BASE) p.push('manifest base differs');
  if (m.page !== 'hub' || m.market !== 'sa' || m.lang !== 'en') p.push('manifest page/market/lang differs');
  if (!Array.isArray(m.fields) || m.fields.length !== 37) p.push(`manifest has ${m.fields && m.fields.length} fields, expected 37`);
  const keys = (m.fields || []).map((f) => f.key);
  if (new Set(keys).size !== keys.length) p.push('duplicate field keys in manifest');
  for (const f of m.fields || []) if (sha(f.text) !== f.sha256) p.push(`field hash mismatch: ${f.key}`);
  const overall = overallOf(m, (m.fields || []).map((f) => [f.key, f.sha256]));
  if (overall !== m.overallSha256) p.push('manifest overall hash does not match its own field hashes');
  if (m.overallSha256 !== EXPECTED_OVERALL) p.push('manifest overall hash is not the approved baseline');
  if (overall !== EXPECTED_OVERALL) p.push('recomputed overall hash is not the approved baseline');
  const rewrite = m.fields.filter((f) => f.action === 'REWRITE').map((f) => f.key);
  const newFilled = m.fields.filter((f) => f.action === 'NEW').map((f) => f.key);
  if (rewrite.length !== 15 || newFilled.length !== 22) p.push(`expected 15 REWRITE + 22 NEW, got ${rewrite.length} + ${newFilled.length}`);
  if (m.retire.length !== 7 || m.retain.length !== 2) p.push('expected 7 retire and 2 retain');
  if (m.newKeysInOrder.length !== 26 || new Set(m.newKeysInOrder).size !== 26) p.push('expected 26 distinct new keys');
  if (!newFilled.every((k) => m.newKeysInOrder.includes(k))) p.push('a NEW field is missing from newKeysInOrder');
  if (!eq(m.allowedInternalLinks, ['/sa/en/sfda-menu-labelling'])) p.push('allowed internal links differ');
  return p;
}

/** The exact page that results from applying the manifest to the base page. `stamp` is the history timestamp. Throws on any precondition failure. */
function buildProposal(base, m, stamp) {
  const rewrite = m.fields.filter((f) => f.action === 'REWRITE').map((f) => f.key);
  const text = Object.fromEntries(m.fields.map((f) => [f.key, f.text]));
  const baseKeys = Object.keys(base.fields);
  if (!eq(baseKeys.slice().sort(), rewrite.concat(m.retire, m.retain).sort())) throw new Error('base fields are not exactly rewrite + retire + retain');
  for (const k of rewrite.concat(m.retire)) {
    const e = base.fields[k].en;
    if (e.reviewStatus !== 'approved') throw new Error(`${k}: base English is not approved`);
    if (sha(e.text) !== m.oldTextSha256[k]) throw new Error(`${k}: base text hash differs from the manifest`);
  }
  const clear = (e) => { e.reviewStatus = 'draft'; e.reviewedBy = null; e.reviewedAt = null; e.approvedBy = null; e.approvedAt = null; };
  const pushHist = (e) => e.history.push({ text: e.text, replacedAt: stamp, by: m.historyBy, previous: prevOf(e) });
  const fields = {};
  for (const k of baseKeys) {
    const f = JSON.parse(JSON.stringify(base.fields[k]));
    if (rewrite.includes(k)) { pushHist(f.en); f.en.text = text[k]; clear(f.en); }
    else if (m.retire.includes(k)) { f.required = false; pushHist(f.en); f.en.text = null; clear(f.en); }
    fields[k] = f;
  }
  for (const k of m.newKeysInOrder) {
    const meta = m.newFieldMeta[k];
    const t = k in text ? text[k] : null;
    if ((t !== null) !== meta.filled) throw new Error(`${k}: filled/null mismatch with manifest meta`);
    fields[k] = { context: meta.context, required: meta.required, kind: meta.kind, en: Object.assign(C.blankEntry(), { text: t }), ar: C.blankEntry() };
  }
  const a = m.pageAttributes;
  const page = {};
  for (const k of Object.keys(base)) {
    if (k === 'cluster') page[k] = a.cluster;
    else if (k === 'notes') { page[k] = a.notes; page.arStale = a.arStale; page.approvalLocked = a.approvalLocked; }
    else if (k === 'ctaHrefs') page[k] = Object.assign({}, base[k], { en: a.ctaHrefsEn });
    else if (k === 'fields') page[k] = fields;
    else page[k] = JSON.parse(JSON.stringify(base[k]));
  }
  return page;
}

/** All post-condition checks. Returns [[name, ok, detail]...]. Works on the proposal (before writing) and on the written file (after). */
function checks(page, base, m) {
  const out = [];
  const add = (name, ok, detail = '') => out.push([name, !!ok, detail]);
  const wl = m.fields.map((f) => f.key);
  const T = (k) => page.fields[k] && page.fields[k].en.text;
  const rewrite = m.fields.filter((f) => f.action === 'REWRITE').map((f) => f.key);
  const newKeys = Object.keys(page.fields).filter((k) => !base.fields[k]);

  const actual = wl.map((k) => [k, T(k) ? sha(T(k)) : 'MISSING']);
  add('1 overall manifest hash recomputed from the REAL page texts equals the approved hash', overallOf(m, actual) === EXPECTED_OVERALL, overallOf(m, actual));
  const bad = m.fields.filter((f, i) => actual[i][1] !== f.sha256).map((f) => f.key);
  add(`2 all ${wl.length} field hashes match`, bad.length === 0 && wl.length === 37, bad.join(','));
  add('3 exactly 50 page keys', Object.keys(page.fields).length === 50, String(Object.keys(page.fields).length));
  add('4 breakdown 15 rewritten / 7 retired / 2 retained / 26 new (22 with text + 4 null links)', rewrite.length === 15 && m.retire.length === 7 && m.retain.length === 2 && newKeys.length === 26 && newKeys.filter((k) => T(k)).length === 22 && newKeys.filter((k) => T(k) === null).length === 4 && eq(Object.keys(base.fields).slice().sort(), rewrite.concat(m.retire, m.retain).sort()));
  add('5 rewritten text equals the manifest text and starts as draft with no approver', rewrite.every((k) => page.fields[k].en.text === m.fields.find((f) => f.key === k).text && page.fields[k].en.reviewStatus === 'draft' && page.fields[k].en.approvedBy === null && page.fields[k].en.approvedAt === null));
  const histOk = (k) => { const h = page.fields[k].en.history; const b = base.fields[k].en; const last = h[h.length - 1]; return h.length === b.history.length + 1 && eq(h.slice(0, -1), b.history) && last.text === b.text && last.by === m.historyBy && eq(last.previous, prevOf(b)) && !Number.isNaN(Date.parse(last.replacedAt)); };
  add('6 history preserved for all 22 rewritten/retired fields (old text, previous approval identity and timestamp, earlier entries)', rewrite.concat(m.retire).every(histOk), rewrite.concat(m.retire).filter((k) => !histOk(k)).join(','));
  add('7 retired: required=false, English text null, draft, no approver (7)', m.retire.every((k) => page.fields[k].required === false && page.fields[k].en.text === null && page.fields[k].en.reviewStatus === 'draft' && page.fields[k].en.approvedBy === null));
  add('8 retained fields byte-identical (English and Arabic)', m.retain.every((k) => JSON.stringify(page.fields[k]) === JSON.stringify(base.fields[k])));
  const bk = Object.keys(base.fields);
  add('9 Arabic: all 24 existing entries identical to base (text, status, approvedBy/At, history, structure)', bk.every((k) => JSON.stringify(page.fields[k].ar) === JSON.stringify(base.fields[k].ar)));
  add('10 Arabic statuses unchanged (24 draft) and approval metadata unchanged', bk.every((k) => page.fields[k].ar.reviewStatus === base.fields[k].ar.reviewStatus && page.fields[k].ar.approvedBy === base.fields[k].ar.approvedBy && page.fields[k].ar.approvedAt === base.fields[k].ar.approvedAt));
  add('11 new fields: Arabic entry blank and draft (no text, history, reviewer, approver)', newKeys.every((k) => { const a = page.fields[k].ar; return a.text === null && a.reviewStatus === 'draft' && a.history.length === 0 && !a.reviewedBy && !a.approvedBy && !a.approvedAt; }));
  add('12 new fields: English draft, no approver', newKeys.every((k) => page.fields[k].en.reviewStatus === 'draft' && page.fields[k].en.approvedBy === null && page.fields[k].en.history.length === 0));
  add('13 the 4 null link fields are required:false with null English text', ['cat.1.links', 'cat.2.links', 'cat.3.links', 'trust.link'].every((k) => page.fields[k] && page.fields[k].required === false && page.fields[k].en.text === null));
  const v = C.validatePage(page);
  add('14 validatePage: 0 errors', v.errors.length === 0, `${v.errors.length} errors, ${v.warnings.length} warnings (existing Arabic word-count warnings)`);
  const pe = C.publishProblems(page, 'en');
  add('15 English is draft and NOT publishable (37 draft blockers, none required-empty)', !C.isPublishable(page, 'en') && pe.length === 37 && pe.every((x) => /is draft, not approved/.test(x)), `${pe.length} blockers`);
  add('16 no English field of the proposal is approved except the 2 retained fields', Object.entries(page.fields).filter(([, f]) => f.en.reviewStatus === 'approved').map(([k]) => k).sort().join() === m.retain.slice().sort().join());
  add('17 Arabic remains blocked (isPublishable ar false, arStale set)', !C.isPublishable(page, 'ar') && !!page.arStale);
  const links = [];
  for (const [k, f] of Object.entries(page.fields)) { const t = f.en.text; if (!t) continue; for (const l of C.extractLinks(t)) links.push(l.href); if (/links?$/.test(k)) t.split(NL).forEach((ln) => links.push(ln.split(' | ')[1])); }
  add('18 only the SFDA guide is linked (no other internal link, no new URL)', eq([...new Set(links)], ['/sa/en/sfda-menu-labelling']), [...new Set(links)].join(','));
  const a = m.pageAttributes;
  add('19 page attributes: arStale, approvalLocked, cluster, notes, ctaHrefs.en as approved', page.arStale === a.arStale && page.approvalLocked === a.approvalLocked && page.cluster === a.cluster && page.notes === a.notes && page.ctaHrefs.en === '/sa/en/contact' && a.ctaHrefsEn === '/sa/en/contact');
  add('20 unchanged: ctaHrefs.ar, legacy ctaHref, paths, id, market', page.ctaHrefs.ar === base.ctaHrefs.ar && page.ctaHref === base.ctaHref && eq(page.paths, base.paths) && page.id === base.id && page.market === base.market);
  add('21 digital-only statement verbatim', T('sections.2.answer').startsWith('Pride Hire provides digital services only in Saudi Arabia. We do not provide printing, physical products, hardware, installation or physical delivery.') && T('trust.items').includes('Pride Hire provides digital services only in Saudi Arabia. We do not provide printing, physical products, hardware, installation or physical delivery.'));
  return out;
}

const api = { BASE, EXPECTED_OVERALL, BRANCH, HUB_FILE, MANIFEST_FILE, sha, eq, git, loadManifest, loadBase, checkManifest, buildProposal, checks, overallOf };
module.exports = api;

if (require.main === module) {
  const args = process.argv.slice(2);
  const unknown = args.filter((x) => x !== '--apply');
  if (unknown.length) { console.error(`unknown argument(s): ${unknown.join(' ')}\nusage: node scripts/content-homepage-v2.js [--apply]`); process.exit(1); }
  const apply = args.includes('--apply');
  const fail = (msg) => { console.error(`STOP: ${msg}\nNothing was written.`); process.exit(2); };
  console.log(apply ? 'MODE: --apply (writes content/sa/hub.json only)' : 'MODE: dry-run (default; writes nothing)');

  const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
  if (branch !== BRANCH) fail(`branch is "${branch}", expected "${BRANCH}"`);
  try { git('merge-base', '--is-ancestor', BASE, 'HEAD'); } catch { fail('HEAD does not descend from the Phase 1 base commit'); }
  if (git('diff', '--cached', '--name-only')) fail('the Git index is not empty');

  const m = loadManifest();
  const mp = checkManifest(m);
  if (mp.length) fail('manifest rejected:\n  ' + mp.join('\n  '));
  console.log(`manifest OK: 37 fields, overall ${m.overallSha256}`);

  const base = loadBase();
  const current = JSON.parse(fs.readFileSync(HUB_FILE, 'utf8'));
  if (!eq(current, base)) fail('content/sa/hub.json is not identical to the Phase 1 base (already applied or modified?)');

  const stamp = new Date().toISOString();
  const proposal = buildProposal(base, m, stamp);
  const results = checks(proposal, base, m);
  for (const [name, ok, detail] of results) console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  [' + detail + ']' : ''}`);
  if (results.some((r) => !r[1])) fail('a check on the proposal failed');
  if (!apply) { console.log('\nDRY-RUN complete: all checks pass. Re-run with --apply to write content/sa/hub.json.'); process.exit(0); }

  fs.writeFileSync(HUB_FILE, JSON.stringify(proposal, null, 2) + NL, 'utf8');
  const after = JSON.parse(fs.readFileSync(HUB_FILE, 'utf8'));
  const post = checks(after, base, m);
  const failed = post.filter((r) => !r[1]);
  if (failed.length || !eq(after, proposal)) {
    fs.writeFileSync(HUB_FILE, JSON.stringify(base, null, 2) + NL, 'utf8');
    console.error('POST-WRITE CHECK FAILED; hub.json was restored from the base commit:\n  ' + failed.map((r) => r[0]).join('\n  '));
    process.exit(3);
  }
  console.log(`\nAPPLIED to content/sa/hub.json at ${stamp}. Nothing was approved. Run: node scripts/verify-homepage-v2.js --backup <pre-apply copy>`);
}
