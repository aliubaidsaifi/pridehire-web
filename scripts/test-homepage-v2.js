/**
 * RETIRED 2026-12-01. This file tested the homepage V2 (CP6) layout and field schema, which the owner-approved V3 redesign replaced. The original is kept unchanged in scripts/retired/test-homepage-v2.original.js (it no longer runs against the V3 content) and this file now only prints where each assertion group went. Replacements: T-CONTENT / T-GATE-4  -> scripts/test-homepage-v3.js (record, locked wording, no Al Khobar,
 * no process section, nothing approved); T-LIST-1..13, T-GATE-1..3, T-HARDCODE, T-STRUCT, T-RTL, T-BRAND, T-IMG, T-RENDER -> scripts/test-v3-structure.js
 * (same intent against the V3 parsers, components, CSS and, with --url, the rendered pages); T-MOTION (reveal animation) and T-FAQ-1 (indent) are dropped
 * on purpose because V3 has no scroll-reveal script and a different FAQ layout; the entrance animation respects reduced motion in app/sa-home.css.
 */
console.log('test-homepage-v2.js is RETIRED. Run: node scripts/test-homepage-v3.js && node scripts/test-v3-structure.js [--url=http://localhost:3110]');
process.exit(0);
