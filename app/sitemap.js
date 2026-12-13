import S from '@/content/in/services';
import { getAllPosts } from '@/lib/blog';
import { absoluteUrl } from '@/lib/markets';
import { hreflangFor } from '@/lib/seo';
import { getLastModifiedInfo } from '@/lib/content-dates';
import { STATIC_PAGES } from '@/lib/public-pages';
import { liveMarketPages } from '@/lib/llms';
import C from '@/lib/content-review';
import { MARKETS } from '@/lib/markets';
import { publicCityPaths } from '@/lib/city-pages';
import { saPosts } from '@/lib/sa-posts';

// Emits ONLY final, canonical-host (www) URLs — nothing here redirects. lastmod is a real content date or omitted
// (never the build time). Every entry carries the hreflang alternates (self + any live locale equivalents) from lib/locale-pages.js.

const lastmodSources = {}; // build-log summary of where each <lastmod> came from

function entry({ path, priority, freq, market = 'global', locale = 'en', images }) {
  const info = getLastModifiedInfo(path);
  const lastModified = info?.date;
  const key = info ? info.source : 'omitted (no recorded date)';
  lastmodSources[key] = (lastmodSources[key] || 0) + 1;
  return {
    url: absoluteUrl(path),
    ...(lastModified ? { lastModified } : {}),
    changeFrequency: freq,
    priority,
    alternates: { languages: hreflangFor({ market, locale, path }) },
    ...(images ? { images } : {}),
  };
}

export default function sitemap() {
  const staticPages = STATIC_PAGES.map((r) => entry(r));
  // every India service page except the overview (that one is in STATIC_PAGES): hubs and sub-pages from content/in/services
  const servicePages = S.LIST.filter((p) => p.kind !== 'overview').map((p) => entry({ path: p.path, priority: p.kind === 'hub' ? 0.8 : 0.7, freq: 'monthly' }));
  const blogPosts = getAllPosts().map((p) => entry({ path: `/blog/${p.slug}`, priority: 0.6, freq: 'monthly' }));
  // Gated market pages (content/sa, content/in): only those whose locale is switched live AND whose text is approved. Empty until then.
  const marketPages = liveMarketPages().map((p) => entry({ path: p.path, priority: 0.8, freq: 'monthly', market: p.market, locale: 'en' }));
  // Arabic Saudi pages: listed only when the Arabic locale is switched live AND the page is fully approved in Arabic (empty until the Arabic release).
  const arPages = [];
  for (const m of C.MARKETS) {
    if (!MARKETS[m] || !MARKETS[m].locales.ar || MARKETS[m].locales.ar.live !== true) continue;
    for (const id of C.listPageIds(m)) {
      const page = C.loadPage(id, m);
      if (page.utility || !page.paths || !page.paths.ar) continue;
      if (!C.langsOf(page).includes('ar') || !C.isPublishable(page, 'ar') || C.danglingLinks(page, 'ar').length) continue;
      arPages.push(entry({ path: page.paths.ar, priority: 0.8, freq: 'monthly', market: m, locale: 'ar' }));
    }
  }
  // City landing pages (content/cities): India and Saudi English. Arabic city pages are drafts (noindex) and are never listed.
  const cityPages = publicCityPaths().map((p) => entry({ path: p.path, priority: 0.7, freq: 'monthly', market: p.market, locale: p.locale }));
  // Saudi English blog posts (content/blog, `market: sa`): English only, so no Arabic twin
  const saBlogPosts = MARKETS.sa.locales.en.live === true ? saPosts().map((p) => entry({ path: p.href, priority: 0.6, freq: 'monthly', market: 'sa', locale: 'en' })) : [];
  const all = [...staticPages, ...servicePages, ...blogPosts, ...marketPages, ...cityPages, ...saBlogPosts, ...arPages];
  // stdout (not console.*, which production builds strip) so a silent gap is visible in the build log
  process.stdout.write(`[sitemap] ${all.length} URLs; lastmod sources: ${JSON.stringify(lastmodSources)}
`);
  return all;
}
