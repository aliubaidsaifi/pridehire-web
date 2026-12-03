#!/usr/bin/env node
/**
 * TEST HARNESS ONLY. Copies content/ to a temporary folder with every field marked approved (English and Arabic) and the hub's Arabic-stale flag removed, so a
 * production build can render the Saudi pages exactly as they would look after approval and be measured (Lighthouse, link and schema checks).
 * It NEVER touches the real content/ folder and nothing it writes is an approval of anything: the result is a throw-away copy in the OS temp directory.
 *   node scripts/make-preview-content.js <targetDir>
 * Use: PH_CONTENT_ROOT=<targetDir> PH_SHOW_SA=1 npm run build   (then next start)
 */
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'content');
const dst = process.argv[2];
if (!dst || path.resolve(dst).startsWith(path.resolve(src))) { console.error('give a target directory OUTSIDE content/'); process.exit(2); }
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
const now = new Date().toISOString();
let n = 0;
for (const market of ['sa', 'in']) {
  const dir = path.join(dst, market);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.startsWith('_'))) {
    const file = path.join(dir, f);
    const j = JSON.parse(fs.readFileSync(file, 'utf8'));
    delete j.arStale; delete j.approvalLocked;
    for (const fld of Object.values(j.fields || {})) {
      for (const l of ['en', 'ar']) {
        const e = fld[l]; if (!e || e.text === null || e.text === undefined || e.text === '') continue;
        e.reviewStatus = 'approved'; e.approvedBy = 'PREVIEW COPY (not an approval)'; e.approvedAt = now;
        if (l === 'ar') { e.reviewedBy = 'PREVIEW COPY'; e.reviewedAt = now; }
        n++;
      }
    }
    fs.writeFileSync(file, JSON.stringify(j, null, 2) + '\n');
  }
}
console.log(`preview copy written to ${dst} (${n} texts marked approved in the COPY only)`);
