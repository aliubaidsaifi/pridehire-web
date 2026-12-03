/** Validate every content/<market>/*.json page. Exit 1 on errors. Also reports publish readiness (informational).  npm run content:check
 *  --guards (used by prebuild): ONLY the stale-Arabic guard, never the content-quality errors/warnings. */
const C = require('../lib/content-review');
/** A page flagged arStale must not have Arabic that is fully approved. isPublishable already refuses it; this makes the mistake loud. */
const staleArabicProblem = (page) => (page.arStale && C.langsOf(page).includes('ar') && C.filledFields(page, 'ar').length > 0 && C.publishProblems(page, 'ar').length === 0)
  ? `arStale is set (${typeof page.arStale === 'string' ? page.arStale : 'true'}) but all Arabic fields are approved: stale Arabic must not be approved` : null;
if (process.argv.includes('--guards')) {
  let pages = 0, n = 0;
  for (const market of C.MARKETS) for (const id of C.listPageIds(market)) {
    pages++; const p = staleArabicProblem(C.loadPage(id, market));
    if (p) { console.error(`[content-guards] ERROR ${market}/${id}: ${p}`); n++; }
  }
  console.log(`[content-guards] ${pages} page(s) checked, ${n ? n + ' stale-Arabic ERROR(s)' : 'no stale-Arabic problems'}`);
  process.exit(n ? 1 : 0);
}
let bad = 0;
for (const market of C.MARKETS) {
  const ids = C.listPageIds(market);
  if (!ids.length) continue;
  const gate = C.loadGate(market);
  console.log(`\n=== market: ${market} ===`);
  if (gate.error) console.log(`WARNING gate problem: ${gate.error} — treated as CLOSED`);
  console.log(`gate: ${gate.licensingCleared ? 'OPEN' : 'CLOSED — nothing for this market may be served'}`);
  for (const id of ids) {
    const page = C.loadPage(id, market);
    const langs = C.langsOf(page);
    const { errors, warnings } = C.validatePage(page);
    const stale = staleArabicProblem(page); if (stale) errors.push(stale);
    for (const a of ['arStale', 'approvalLocked']) if (a in page && (!page[a] || /^(false|0|no|off)$/i.test(String(page[a])))) warnings.push(`${a} is ${JSON.stringify(page[a])}: ${page[a] ? 'a non-empty string is TRUTHY, so the guard is ON' : 'the guard is OFF'}`);
    const counts = Object.fromEntries(langs.map((l) => [l, {}]));
    for (const lang of langs) for (const f of Object.values(page.fields)) { const e = f[lang]; const k = e && e.text ? e.reviewStatus : 'empty'; counts[lang][k] = (counts[lang][k] || 0) + 1; }
    console.log(`\n${id}  (${langs.map((l) => page.paths[l]).join(' / ')})  ${langs.map((l) => `${l} ${JSON.stringify(counts[l])}`).join('  ')}`);
    for (const l of langs) {
      const pub = C.isPublishable(page, l);
      const probs = C.publishProblems(page, l);
      console.log(`  ${l}: publishable=${pub}${pub ? '' : `  (${probs.length} blocker(s)${gate.licensingCleared ? '' : ' + gate closed'})`}${l === 'ar' && page.arStale ? '  [arStale: blocked by guard]' : ''}`);
      probs.filter((p) => p.includes('needs:')).forEach((p) => console.log(`      owner input: ${p}`));
    }
    warnings.forEach((w) => console.log(`  warn  ${w}`));
    errors.forEach((e) => { console.log(`  ERROR ${e}`); bad++; });
  }
}
process.exit(bad ? 1 : 0);
