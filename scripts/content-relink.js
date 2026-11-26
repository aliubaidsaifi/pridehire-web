/**
 * LINK-ONLY content migration for the Saudi English move /sa -> /sa/en (Phase 1).
 *   node scripts/content-relink.js --dry     report what would change, write nothing
 *   node scripts/content-relink.js           apply
 *
 * What it changes (English only; Arabic text links to /sa/ar/... and is left alone):
 *   - page.paths.en, page.ctaHref, page.ctaHrefs.en                       (paths, not copy)
 *   - markdown link targets inside English field text:  [label](/sa/x) -> [label](/sa/en/x)
 * What it NEVER changes: reviewStatus, reviewedBy/At, approvedBy/At, sources, or any wording outside the link target.
 * Every English field whose text changed gets a history entry holding the previous text (same shape the import script uses:
 * { text, replacedAt, by }), so the change is auditable and the approval status stays exactly as it was. Idempotent.
 */
const fs = require('node:fs');
const path = require('node:path');
const C = require('../lib/content-review');

const dry = process.argv.includes('--dry');
const RENAMED = { 'restaurant-digital-menu': 'restaurant-menu-design' };
const BY = 'content-relink (link-only: /sa -> /sa/en)';
const now = new Date().toISOString();

// '/sa' -> '/sa/en', '/sa/x' -> '/sa/en/x' (with the one renamed slug). /sa/ar/... and /sa/en/... are left as they are.
function mapPath(p) {
  if (p === '/sa') return '/sa/en';
  const m = /^\/sa\/([^/?#]+)(.*)$/.exec(p);
  if (!m || m[1] === 'ar' || m[1] === 'en') return p;
  return `/sa/en/${RENAMED[m[1]] || m[1]}${m[2]}`;
}
const LINK = /\]\((\/sa(?:\/[^)\s]*)?)\)/g;

let totalFields = 0;
let totalPaths = 0;
for (const id of C.listPageIds('sa')) {
  const file = path.join(C.dirFor('sa'), `${id}.json`);
  const raw = fs.readFileSync(file, 'utf8');
  const page = JSON.parse(raw);
  // the serializer used by savePage must reproduce the file byte for byte, otherwise the diff would contain noise
  const roundTrip = (JSON.stringify(page, null, 2) + '\n').replace(/\r\n/g, '\n') === raw.replace(/\r\n/g, '\n');
  let fieldsChanged = 0;
  let pathsChanged = 0;

  const setPath = (obj, key) => { if (typeof obj[key] === 'string') { const n = mapPath(obj[key]); if (n !== obj[key]) { obj[key] = n; pathsChanged++; } } };
  if (page.paths) setPath(page.paths, 'en');
  setPath(page, 'ctaHref');
  if (page.ctaHrefs) setPath(page.ctaHrefs, 'en');

  for (const f of Object.values(page.fields || {})) {
    const e = f.en;
    if (!e || typeof e.text !== 'string') continue;
    const next = e.text.replace(LINK, (all, p) => { const n = mapPath(p); return n === p ? all : `](${n})`; });
    if (next !== e.text) {
      (e.history ||= []).push({ text: e.text, replacedAt: now, by: BY });
      e.text = next;
      fieldsChanged++;
    }
  }
  totalFields += fieldsChanged;
  totalPaths += pathsChanged;
  console.log(`${id.padEnd(26)} paths:${pathsChanged}  linked fields:${fieldsChanged}  serializer round-trip: ${roundTrip ? 'exact' : 'DIFFERS (would add noise)'}`);
  if (!dry && (fieldsChanged || pathsChanged)) C.savePage(page);
}
console.log(`${dry ? 'DRY RUN (nothing written). ' : ''}total: ${totalPaths} path value(s), ${totalFields} field(s) with link-only edits`);
