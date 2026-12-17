// LAUNCH SWITCHES: the one place that says which Saudi language is open. CommonJS, so next.config.js (redirects), lib/markets.js and lib/sa-rich.js read the same value.
//   sa.en  true  -> Saudi English is LIVE: /sa/en/* renders in production, is indexable, is in the sitemap and llms files, has en-SA hreflang only; the temporary /sa 302 redirects switch off
//                   by themselves (next.config.js) and /sa -> /sa/en is the 301 as before.
//          false -> /sa, /sa/en, /sa/ar and the old indexed Saudi URLs redirect (302, temporary) to / and /sa/* is not served in production.
//   sa.ar  'preview' -> Arabic is REVIEWABLE, NOT PUBLIC: /sa/ar/* is served in production with its DRAFT Arabic (no approval needed), every page has <meta name="robots" content="noindex, nofollow">
//                   (and an X-Robots-Tag header), is NOT in the sitemap or the llms files, has NO ar-SA hreflang, there is NO EN / ع toggle, and no /sa/en page links to /sa/ar.
//          true  -> Arabic is LIVE: the toggle, hreflang pairs, sitemap and indexing turn on by themselves, and ONLY approved Arabic renders (draft Arabic is a 404 again).
//          false -> /sa/ar/* is not served in production.
// Flip a value in the same commit that changes what is public. Everything else follows automatically.
// OWNER DECISION 2026-12-16: Arabic goes live without waiting for the native review. ar: true turns on indexing, sitemap, hreflang pairs and the toggle;
// arDraftOk: true lets the DRAFT (not yet approved) Arabic render in production. Set arDraftOk to false to go back to 'approved Arabic only'.
module.exports = { sa: { en: true, ar: true, arDraftOk: true } };
