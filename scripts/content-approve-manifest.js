#!/usr/bin/env node
/**
 * Section-wise approval of English content (the only sanctioned route for the approval-locked homepage; also usable per page for the new pages).
 * It NEVER runs unless the owner's go-ahead is typed on the command line: three things are required together, so nothing is approved by accident.
 *
 *   node scripts/content-approve-manifest.js --page hub --section hero                         DRY RUN: lists the fields and prints the section hash
 *   node scripts/content-approve-manifest.js --page hub --section hero --confirm <hash> --by "<owner's words>" --apply
 *   node scripts/content-approve-manifest.js --page google-ads --section all                   (new pages: whole page as one section)
 *   node scripts/content-approve-manifest.js --list                                            sections and their status
 *
 * Rules enforced: English only (Arabic is refused: it needs a native reviewer, then content-approve.js); only draft/reviewed fields with text; the hash
 * you confirm must equal the hash of the CURRENT text, so any edit after your review invalidates the confirmation; arStale / approvalLocked are NOT
 * changed (clearing them is a separate reviewed change). Exit codes: 0 ok, 2 refused (bad input / hash mismatch), 3 refused (Arabic).
 */
const crypto = require('crypto');
const C = require('../lib/content-review.js');
const arg = (n) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : null; };
const has = (n) => process.argv.includes(n);
const { sha } = require('../lib/approval-sections.js');

const { HUB_SECTIONS, sectionsOf, hashOf } = require('../lib/approval-sections.js');

if (has('--list')) {
  for (const id of C.listPageIds('sa').filter((x) => x !== 'footer')) {
    const page = C.loadPage(id, 'sa');
    for (const [name, keys] of Object.entries(sectionsOf(page))) {
      const st = {}; for (const k of keys) { const s = (page.fields[k] && page.fields[k].en.reviewStatus) || 'missing'; st[s] = (st[s] || 0) + 1; }
      console.log(`${id.padEnd(40)} ${name.padEnd(11)} ${keys.length} fields  ${JSON.stringify(st)}`);
    }
  }
  process.exit(0);
}

const pageId = arg('--page') || 'hub', section = arg('--section'), lang = arg('--lang') || 'en';
if (lang !== 'en') { console.log('REFUSED: Arabic is not approved here. It needs a native reviewer first (recorded as reviewed), then content-approve.js.'); process.exit(3); }
const page = C.loadPage(pageId, 'sa');
const sections = sectionsOf(page);
if (!section || !sections[section]) { console.log(`Choose --section from: ${Object.keys(sections).join(', ')}`); process.exit(2); }
const keys = sections[section];
const problems = [];
for (const k of keys) {
  const f = page.fields[k];
  if (!f) { problems.push(`${k}: field does not exist`); continue; }
  const e = f.en;
  if (e.text === null || e.text === undefined || e.text === '') { if (f.required) problems.push(`${k}: required field is empty`); continue; }
  if (e.reviewStatus === 'approved') problems.push(`${k}: already approved`);
}
const live = keys.filter((k) => page.fields[k] && page.fields[k].en.text);
const hash = hashOf(page, keys);
console.log(`page ${pageId} / section ${section}: ${live.length} field(s)`);
live.forEach((k) => console.log(`  ${k.padEnd(26)} ${page.fields[k].en.reviewStatus.padEnd(9)} ${sha(page.fields[k].en.text).slice(0, 10)}  ${String(page.fields[k].en.text).replace(/\n/g, ' / ').slice(0, 70)}`));
console.log(`section hash: ${hash}`);
if (problems.length) { console.log('\nNot approvable:'); problems.forEach((x) => console.log('  - ' + x)); }
if (!has('--apply')) { console.log('\nDRY RUN: nothing written. To approve, review the text above, then re-run with --confirm <hash> --by "<your words>" --apply'); process.exit(0); }
const confirm = arg('--confirm'), by = arg('--by');
if (!confirm || confirm !== hash) { console.log('REFUSED: --confirm must equal the section hash above (the text may have changed since you reviewed it).'); process.exit(2); }
if (!by || by.trim().length < 8) { console.log('REFUSED: --by "<the owner\'s approval, in their words>" is required.'); process.exit(2); }
if (problems.length) { console.log('REFUSED: fix the items above first.'); process.exit(2); }
const now = new Date().toISOString();
const note = arg('--note'); // optional: also records a history entry "approved by owner <date> — <note>"
for (const k of live) { const e = page.fields[k].en; if (note) { e.history = e.history || []; e.history.push({ event: 'approved', at: now, by: 'owner', note: `approved by owner ${now.slice(0, 10)} — ${note}`, from: e.reviewStatus }); } e.reviewStatus = 'approved'; e.approvedBy = `Owner: ${by.trim()}`; e.approvedAt = now; }
const v = C.validatePage(page);
if (v.errors.length) { console.log('REFUSED: validation errors:'); v.errors.slice(0, 10).forEach((x) => console.log('  ' + x)); process.exit(2); }
C.savePage(page);
console.log(`APPROVED ${live.length} English field(s) in ${pageId}/${section}. arStale and approvalLocked unchanged; Arabic untouched.`);
