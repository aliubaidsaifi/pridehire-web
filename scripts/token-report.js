#!/usr/bin/env node
/**
 * Design-token drift report (read-only; never fails, exit code is always 0 so it can be run any time).
 *   node scripts/token-report.js            readable report
 *   node scripts/token-report.js --json     the same numbers as JSON
 *
 * Counts, in app/, components/ and lib/ (JS and CSS; app/api and app/tokens.css are excluded), what still bypasses the design tokens of app/tokens.css:
 *   1. hex colours outside tokens.css                     (tailwind.config.js is counted on its own line)
 *   2. arbitrary Tailwind classes: text-[..], rounded-[..], and padding / margin / gap / space ones (p-[..], mt-[..], gap-[..] ...)
 *   3. font-size declarations in CSS files (and inline fontSize in JS, on its own line)
 *   4. breakpoints that are not 640 / 768 / 1024 / 1280: @media widths, arbitrary min-[..]: / max-[..]: variants, and the retired 2xl: variant
 * The goal of the port steps is to drive every number to 0. A later step can turn this into a failing test.
 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const asJson = process.argv.includes('--json');

const files = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!['node_modules', '.next', 'api'].includes(e.name)) walk(p); }
    else if (/\.(js|jsx|css)$/.test(e.name) && e.name !== 'tokens.css') files.push(p);
  }
};
['app', 'components', 'lib'].forEach((d) => walk(path.join(root, d)));

const TOKEN_BREAKPOINTS = new Set([640, 768, 1024, 1280]);
const m = {
  hex: { label: 'hex colours outside tokens.css', n: 0, files: {} },
  arbText: { label: 'arbitrary text-[..] classes', n: 0, files: {} },
  arbRounded: { label: 'arbitrary rounded-[..] classes', n: 0, files: {} },
  arbSpace: { label: 'arbitrary padding / margin / gap / space classes (p-[..], mt-[..], gap-[..] ...)', n: 0, files: {} },
  cssFontSize: { label: 'font-size declarations in CSS files', n: 0, files: {} },
  inlineFontSize: { label: 'inline fontSize in JS (style objects)', n: 0, files: {} },
  mediaOff: { label: 'non-token @media widths (not 640 / 768 / 1024 / 1280)', n: 0, files: {} },
  variantOff: { label: 'non-token Tailwind breakpoint variants (min-[..]: max-[..]: 2xl:)', n: 0, files: {} },
};
const hit = (k, f, count = 1) => { m[k].n += count; const rel = path.relative(root, f).split(path.sep).join('/'); m[k].files[rel] = (m[k].files[rel] || 0) + count; };

const RX = {
  hex: /#[0-9a-fA-F]{3,8}\b/g,
  arbText: /(?:^|[\s"'`{(:])(?:[a-z0-9-]+:)*text-\[[^\]\s]+\]/g,
  arbRounded: /(?:^|[\s"'`{(:])(?:[a-z0-9-]+:)*rounded(?:-[a-z]{1,2})?-\[[^\]\s]+\]/g,
  arbSpace: /(?:^|[\s"'`{(:])(?:[a-z0-9-]+:)*-?(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y)-\[[^\]\s]+\]/g,
  cssFontSize: /font-size\s*:/g,
  inlineFontSize: /fontSize\s*:/g,
  variantOff: /(?:^|[\s"'`{(:])(?:(?:min|max)-\[[^\]\s]+\]|2xl):/g,
};

for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  const isCss = f.endsWith('.css');
  for (const line of text.split(/\r?\n/)) {
    for (const hm of line.matchAll(RX.hex)) {
      const before = line.slice(Math.max(0, hm.index - 8), hm.index);
      if (/href=["'{`]?$|to=["'{`]?$|url\(?["']?$/.test(before) || /(?:href|to)=\{?["'`]$/.test(before)) continue; // anchors like href="#top", not colours
      hit('hex', f);
    }
    for (const k of ['arbText', 'arbRounded', 'arbSpace', 'variantOff']) { if (!isCss || k === 'arbSpace') for (const _ of line.matchAll(RX[k])) hit(k, f); }
    if (isCss) for (const _ of line.matchAll(RX.cssFontSize)) hit('cssFontSize', f);
    else for (const _ of line.matchAll(RX.inlineFontSize)) hit('inlineFontSize', f);
    for (const mm of line.matchAll(/@media[^{]*/g)) {
      for (const w of mm[0].matchAll(/(?:min|max)-width\s*:\s*([0-9.]+)px/g)) if (!TOKEN_BREAKPOINTS.has(Number(w[1]))) hit('mediaOff', f);
    }
  }
}
const cfg = fs.readFileSync(path.join(root, 'tailwind.config.js'), 'utf8');
const cfgHex = [...cfg.matchAll(RX.hex)].filter((x) => !/^\s*\/\//.test(cfg.slice(cfg.lastIndexOf('\n', x.index) + 1, x.index))).length;

const out = { scannedFiles: files.length, tailwindConfigHex: cfgHex, metrics: Object.fromEntries(Object.entries(m).map(([k, v]) => [k, { label: v.label, count: v.n, files: Object.keys(v.files).length, top: Object.entries(v.files).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([f, n]) => `${f} (${n})`) }])) };
if (asJson) { console.log(JSON.stringify(out, null, 2)); process.exit(0); }
console.log(`Design-token drift report: ${files.length} files scanned (app/, components/, lib/; app/api and app/tokens.css excluded)\n`);
for (const v of Object.values(out.metrics)) {
  console.log(`${String(v.count).padStart(5)}  ${v.label}  (${v.files} files)`);
  if (v.top.length) console.log('         top: ' + v.top.join(', '));
}
console.log(`\n${String(cfgHex).padStart(5)}  hex colours in tailwind.config.js (deprecated brand.* and the two background gradients)`);
const total = Object.values(out.metrics).reduce((s, v) => s + v.count, 0);
console.log(`\nTotal off-token items: ${total} (+ ${cfgHex} in tailwind.config.js)`);
process.exit(0);
