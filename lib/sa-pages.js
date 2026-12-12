// Shared loader for the Saudi pages that are built from a content/sa/<id>.json page plus the rich layer in content/sa/pages/index.js
// (pricing, portfolio, about, blog index, article pages). Returns null when the page may not render here (the route then 404s): not approved, gate closed,
// or its rich layer not approved (lib/sa-rich.js, applied inside loadRenderablePage). Server-only.
import { loadRenderablePage, pageView, pageStrings } from './market-pages.js';
import { saNav } from './sa-nav.js';
import { buildMetadata } from './seo.js';

export function loadSa(id, lang) {
  const jp = loadRenderablePage('sa', id, lang);
  if (!jp) return null;
  return { jp, view: pageView(jp, lang), str: pageStrings(jp, lang), nav: saNav(lang) };
}

export function saPageMetadata(id, lang) {
  const jp = loadRenderablePage('sa', id, lang);
  if (!jp) return {};
  const v = pageView(jp, lang);
  return buildMetadata({ title: v.title, description: v.description, path: v.path, market: 'sa', locale: lang, absoluteTitle: true });
}
