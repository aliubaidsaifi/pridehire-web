/**
 * LOCALE PAGE GROUPS — the same page in different locales. This is the ONLY place hreflang equivalents are declared,
 * so hreflang (page <head>) and xhtml:link alternates (sitemap) are generated from the same data and are always reciprocal.
 *
 * Rules:
 *  - list only LIVE pages (a URL that returns 200). Never list a planned page.
 *  - a page that appears in no group simply self-references (valid; no orphan, no one-way link).
 *  - paths are site paths without the host, e.g. '/services/seo'.
 *
 * Example once Saudi English exists:
 *   [
 *     { market: 'global', locale: 'en', path: '/services/seo' },
 *     { market: 'sa',     locale: 'en', path: '/sa/services/seo' },
 *     { market: 'sa',     locale: 'ar', path: '/sa/ar/services/seo' },
 *   ],
 *
 * Today there are no cross-locale equivalents: the NZ pages are frozen Auckland pages with no global/Saudi counterpart.
 */
import C from './content-review.js';
import { MARKETS } from './markets.js';

// Saudi English <-> Arabic pairs are DERIVED from content/sa (the page's own `paths`), never typed by hand, so they cannot drift. A pair is declared only when
// BOTH Saudi locales are switched live in lib/markets.js AND the page is publishable (approved, gate open, no dead links) in BOTH languages. Until then
// this returns [] and every page simply references itself: hreflang never points at a 404.
function saGroups() {
  try {
    if (!(MARKETS.sa.locales.en.live === true && MARKETS.sa.locales.ar.live === true)) return [];
    const out = [];
    for (const id of C.listPageIds('sa')) {
      if (id === 'footer') continue; // label sheet, not a routed page
      const page = C.loadPage(id, 'sa');
      if (!page.paths || !page.paths.en || !page.paths.ar) continue;
      if (!C.isPublishable(page, 'en') || !C.isPublishable(page, 'ar')) continue;
      if (C.danglingLinks(page, 'en').length || C.danglingLinks(page, 'ar').length) continue;
      out.push([{ market: 'sa', locale: 'en', path: page.paths.en }, { market: 'sa', locale: 'ar', path: page.paths.ar }]);
    }
    return out;
  } catch {
    return []; // fail closed: no cross-language claims
  }
}
export const PAGE_GROUPS = [...saGroups()];
