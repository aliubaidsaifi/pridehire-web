// Lead-source attribution: which market's pages did an enquiry come from? Shared by the browser (forms, track()) and the API routes.
// Values: 'sa' | 'in' | 'global'. Nothing here is visible to visitors.
export const LEAD_MARKETS = ['sa', 'in', 'global'];
const KEY = 'ph-market';

// '/sa/...' -> 'sa', '/in/...' -> 'in', anything else -> 'global'
export function marketFromPath(pathname = '') {
  const m = /^\/(sa|in)(\/|$)/.exec(String(pathname));
  return m ? m[1] : 'global';
}

export const cleanMarket = (v) => (LEAD_MARKETS.includes(v) ? v : null);

// Browser: the page's own market; on a shared page (/contact, /free-audit, /services/*) the market of the last /sa or /in page
// seen in this tab session, so a Saudi visitor who clicks through to /contact is still attributed to 'sa'.
export function currentMarket() {
  if (typeof window === 'undefined') return 'global';
  const here = marketFromPath(window.location.pathname);
  if (here !== 'global') return here;
  try { return cleanMarket(window.sessionStorage.getItem(KEY)) || 'global'; } catch { return 'global'; }
}

export function rememberMarket(market) {
  if (market !== 'sa' && market !== 'in') return;
  try { window.sessionStorage.setItem(KEY, market); } catch { /* ignore */ }
}

// LEAD MARKET (the market written in the notification email). It is decided ONLY by the route the form was sent from, never by a form field, a phone country code,
// a stored "last market seen" or any value the browser claims:  /sa/en (and /sa) -> Saudi Arabia (English), /sa/ar -> Saudi Arabia (Arabic), everything else -> India.
// (currentMarket() above is for analytics only and is NOT used for leads: it remembers the last /sa page seen in the tab, which wrongly tagged /contact leads as Saudi.)
export const LEAD_MARKET = {
  in: { market: 'in', lang: 'en', tag: 'IN', label: 'India' },
  'sa-en': { market: 'sa', lang: 'en', tag: 'SA-EN', label: 'Saudi Arabia (English)' },
  'sa-ar': { market: 'sa', lang: 'ar', tag: 'SA-AR', label: 'Saudi Arabia (Arabic)' },
};
export function leadMarketFromPath(pathname = '') {
  const p = String(pathname || '').split(/[?#]/)[0];
  if (/^\/sa\/ar(\/|$)/i.test(p)) return LEAD_MARKET['sa-ar'];
  if (/^\/sa(\/|$)/i.test(p)) return LEAD_MARKET['sa-en']; // /sa/en/..., and /sa (which redirects to /sa/en)
  return LEAD_MARKET.in;
}
// Server: the page the request was sent from. The Referer header (set by the browser, not by the form) decides; the page path the form sends in the body is used only
// when there is no Referer. A "market" value in the body is ignored. Nothing usable -> India.
export function leadMarketFromRequest(request, bodyPath) {
  let ref = '';
  try { ref = new URL(request.headers.get('referer') || '').pathname; } catch { ref = ''; }
  if (ref) return leadMarketFromPath(ref);
  return leadMarketFromPath(typeof bodyPath === 'string' ? bodyPath : '');
}
// Subject line: the tag comes first: "[IN] New enquiry - Name", "[SA-EN] ...", "[SA-AR] ..."
export const leadSubject = (lead, rest) => `[${lead.tag}] ${rest}`;
