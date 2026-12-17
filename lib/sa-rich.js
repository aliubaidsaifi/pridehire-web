// Gate for the "rich layer" of the Saudi pages (content/sa/services/*.js and content/sa/pages/index.js). The JSON page content has its own review state; the rich layer's English and Arabic
// status lives in content/sa/_rich-status.json and is changed ONLY by scripts/approve-sa-en.js (English) or the Arabic review. In production a page renders its rich layer only when that
// language is approved; local dev always renders (drafts visible). PH_PREVIEW_RICH=1 (set by scripts/rc-preview.sh only) opens the gate for the throw-away release-candidate preview.
// loadRenderablePage (lib/market-pages.js) applies this gate, so the routes, the navbar, the sitemap and the language switch all agree on which pages exist.
import STATUS from '../content/sa/_rich-status.json';
import LAUNCH from './launch.js';

// JSON page id -> rich-layer id, for pages that do not have a rich entry of their own name
export const RICH_OF = { blog: 'articles', 'ai-visibility': 'articles', 'sfda-menu-labelling': 'articles' };
export const richId = (pageId) => RICH_OF[pageId] || pageId;
export const hasRich = (pageId) => !!STATUS[richId(pageId)];

/** True when the page has no rich layer, or its rich layer may render here in `lang`. */
export function richReady(pageId, lang) {
  if (!hasRich(pageId)) return true; // JSON-only pages (contact, free audit, home, footer)
  const e = STATUS[richId(pageId)];
  if (lang === 'ar' && (LAUNCH.sa.ar === 'preview' || LAUNCH.sa.arDraftOk === true)) return true; // Arabic review state: the draft layout renders (noindex), see lib/launch.js
  return process.env.NODE_ENV !== 'production' || process.env.PH_PREVIEW_RICH === '1' || (e[lang] && e[lang].status === 'approved');
}
