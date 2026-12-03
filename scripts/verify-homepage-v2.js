/**
 * READ-ONLY verification of the applied CP4 homepage V2 content. Writes nothing.
 *   node scripts/verify-homepage-v2.js [--backup <pre-apply hub.json copy>] [--cp3-hashes <file with "sha256  path" lines>]
 * Re-derives the expected page from the manifest + the Phase 1 base commit and compares it with the real file, then reports
 * every post-apply condition. Exit 0 only if everything passes.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const H = require('./content-homepage-v2');
const C = require('../lib/content-review');

const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const gitRaw = (...a) => cp.execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8 }); // NOT trimmed: porcelain lines start with a space
const backupFile = opt('--backup');
const cp3File = opt('--cp3-hashes');

let bad = 0;
const say = (name, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  [' + detail + ']' : ''}`); if (!ok) bad++; };

const m = H.loadManifest();
const mp = H.checkManifest(m);
say('manifest is exactly the approved baseline (37 fields, overall hash pinned)', mp.length === 0, mp.join('; ') || m.overallSha256);

const base = H.loadBase();
const page = JSON.parse(fs.readFileSync(H.HUB_FILE, 'utf8'));
// CP6 addendum: hub.json may also carry the draft faq.title field (recorded in manifests/hub-homepage-v2.1.json). The CP4 baseline is verified on the
// page WITHOUT that one field (so every original CP4 check, hash and count stays exactly as approved), and the addendum is verified separately.
const F = require('./content-homepage-v2-faq-title');
const hasFaq = F.KEY in page.fields;
const core = JSON.parse(JSON.stringify(page));
if (hasFaq) delete core.fields[F.KEY];
const results = hasFaq ? F.checks(page, core, base, m, F.loadRecord()) : H.checks(page, base, m);
for (const [name, ok, detail] of results) say(name, ok, detail);
say(hasFaq ? 'CP6 addendum present: faq.title (draft); original 37-field baseline + revised 38-field record both verified' : 'no CP6 addendum present (CP4 state only)', true);

// the file must equal the rebuilt proposal exactly (only the history timestamp is taken from the file itself)
const stamps = new Set(Object.values(core.fields).flatMap((f) => f.en.history.filter((h) => h.by === m.historyBy).map((h) => h.replacedAt)));
say('all 22 CP4 history entries share one valid timestamp', stamps.size === 1 && !Number.isNaN(Date.parse([...stamps][0])), [...stamps].join(','));
const rebuilt = stamps.size === 1 ? H.buildProposal(base, m, [...stamps][0]) : null;
say('the real file equals the proposal rebuilt from manifest + base (exact, including key order)', !!rebuilt && JSON.stringify(rebuilt) === JSON.stringify(core));
say('file serialisation is the standard savePage format (round trip exact)', fs.readFileSync(H.HUB_FILE, 'utf8') === JSON.stringify(page, null, 2) + '\n');

if (backupFile) {
  const backup = JSON.parse(fs.readFileSync(backupFile, 'utf8'));
  const raw = fs.readFileSync(backupFile, 'utf8');
  say('backup is a known pre-state (the Phase 1 base, or the applied CP4 state without the CP6 addendum)', JSON.stringify(backup) === JSON.stringify(base) || JSON.stringify(backup) === JSON.stringify(core));
  const ks = Object.keys(backup.fields);
  say('Arabic: all 24 existing entries byte-identical to the pre-apply backup (serialised form)', ks.every((k) => JSON.stringify(page.fields[k].ar, null, 2) === JSON.stringify(backup.fields[k].ar, null, 2)));
  say('Arabic: every existing entry still present in the backup text verbatim', ks.every((k) => raw.includes(JSON.stringify(backup.fields[k].ar, null, 2).split('\n').map((l, i) => (i ? '      ' : '') + l).join('\n'))));
}

// Git-level checks
const porcelain = gitRaw('status', '--porcelain', '--untracked-files=all').split('\n').filter(Boolean).map((l) => l.slice(3));
const cp3 = ['lib/content-review.js', 'package.json', 'scripts/check-content.js', 'scripts/content-approve.js', 'scripts/content-import.js', 'scripts/test-content-guards.js'];
const cp4 = ['content/sa/hub.json', 'scripts/content-homepage-v2.js', 'scripts/verify-homepage-v2.js', 'scripts/manifests/hub-homepage-v2.json'];
const cp6 = ['scripts/content-homepage-v2-faq-title.js', 'scripts/manifests/hub-homepage-v2.1.json', 'scripts/test-homepage-v2.js', 'components/SaHome.js', 'components/SaReveal.js', 'lib/home-fields.js', 'lib/market-pages.js', 'app/sa/en/page.js', 'app/sa/en/layout.js', 'app/sa/ar/layout.js', 'tailwind.config.js', 'app/globals.css'];
const unexpected = porcelain.filter((p) => !cp3.includes(p) && !cp4.includes(p) && !cp6.includes(p));
say('Git: branch seo/sa-homepage-v2, HEAD is the Phase 1 base, index empty', H.git('rev-parse', '--abbrev-ref', 'HEAD') === H.BRANCH && H.git('rev-parse', 'HEAD') === H.BASE && H.git('diff', '--cached', '--name-only') === '');
say('Git: only the CP3 files, hub.json, the CP4 helpers and the approved CP6 files differ from HEAD (nothing unexpected)', unexpected.length === 0 && cp3.every((f) => porcelain.includes(f)), unexpected.join(',') || porcelain.join(', '));
const contentChanged = gitRaw('status', '--porcelain', '--untracked-files=all', '--', 'content').split('\n').filter(Boolean).map((l) => l.slice(3));
say('content/ changes are limited to content/sa/hub.json', contentChanged.length === 1 && contentChanged[0] === 'content/sa/hub.json', contentChanged.join(','));
if (cp3File) {
  const want = fs.readFileSync(cp3File, 'utf8').split('\n').filter(Boolean).map((l) => { const mm = /^\\?([0-9a-f]{64})\s+(.+)$/.exec(l.trim()); return [mm[2], mm[1]]; });
  const diff = want.filter(([f, h]) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex') !== h).map(([f]) => f);
  say('the 6 CP3 files are byte-identical to their pre-apply hashes', want.length === 6 && diff.length === 0, diff.join(',') || '6/6');
}
// every other content page is untouched
const others = [];
for (const mk of C.MARKETS) for (const id of C.listPageIds(mk)) { const rel = `content/${mk}/${id}.json`; if (rel === 'content/sa/hub.json') continue; if (H.git('diff', '--name-only', '--', rel)) others.push(rel); }
say('no other content page differs from HEAD', others.length === 0, others.join(','));

console.log(bad ? `\n${bad} CHECK(S) FAILED` : '\nALL CHECKS PASSED (read-only verification; nothing was written)');
process.exit(bad ? 1 : 0);
