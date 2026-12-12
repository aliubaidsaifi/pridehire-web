// All Saudi rich service content, keyed by JSON page id (plus `shared`: labels, areas, per-category process/cost/questions). Server-side only.
const shared = require('./_shared.js');
const all = { ...require('./web.js'), ...require('./seo.js'), ...require('./perf.js'), ...require('./creative.js') };

// Rows for the Arabic review package: every Arabic string here is DRAFT. [English, Arabic, where] pairs, walked in parallel (the en and ar trees have the same shape).
function pairs(en, ar, where, out) {
  if (typeof en === 'string' && typeof ar === 'string') { if (/[؀-ۿ]/.test(ar) && en !== ar) out.push([en, ar, where]); return; }
  if (Array.isArray(en) && Array.isArray(ar)) { en.forEach((v, i) => pairs(v, ar[i], where, out)); return; }
  if (en && ar && typeof en === 'object' && typeof ar === 'object') for (const k of Object.keys(en)) pairs(en[k], ar[k], where, out);
}
function reviewRows() {
  const out = [];
  for (const [id, e] of Object.entries(all)) pairs(e.en, e.ar, `Saudi service page layout (new, in code): ${id}`, out);
  pairs(shared.L.en, shared.L.ar, 'Saudi service pages: shared labels (new, in code)', out);
  pairs(shared.AREAS.en, shared.AREAS.ar, 'Saudi service pages: areas (new, in code)', out);
  for (const [c, v] of Object.entries(shared.CAT)) pairs(v.en, v.ar, `Saudi service pages: ${c} shared sections (new, in code)`, out);
  const seen = new Set();
  return out.filter((r) => { const k = r[0] + '|' + r[1]; if (seen.has(k)) return false; seen.add(k); return true; });
}
module.exports = { ...all, shared, reviewRows };
