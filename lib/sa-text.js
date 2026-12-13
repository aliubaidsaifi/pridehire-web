// Small text helpers shared by the Saudi page components (layout only: they never change a word).

// Colours the last `n` words of a heading (the accent), like the India headings. The words themselves are unchanged.
export function splitAccent(text, n = 2) {
  const w = String(text || '').trim().split(/\s+/);
  const k = Math.min(n, w.length - 1); // always keep at least one black word in front
  if (k < 1) return [text, ''];
  return [w.slice(0, -k).join(' '), w.slice(-k).join(' ')];
}

// Arabic labels for the project cards (names stay English; DRAFT Arabic from lib/sa-home-copy.js, `c` = copyFor(lang)).
export function projectLabels(c) {
  return { categories: { Website: c.pcWebsite, 'E-commerce': c.pcEcommerce, Branding: c.pcBranding, Ads: c.pcAds }, services: { 'Meta Ads': c.psMeta, Website: c.psWebsite, 'Online shop': c.psShop, 'Click-to-WhatsApp campaigns': c.psWa }, visit: c.pVisit, visitAria: c.pVisitAria };
}

// Reading time from the page's own words (about 200 words a minute), at least 1.
export function readMinutes(view) {
  const text = [view.answer, ...(view.sections || []).flatMap((s) => [s.heading, s.answer])].join(' ');
  const n = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(n / 200));
}

// A FAQ answer written with one [label](/path) link -> { a: plain text, link: { text, href } } for HomeFaqList (the FAQ schema keeps the plain text). More than one link: the first becomes the link, the others stay plain.
export function faqLink(answer) {
  const m = /\[([^\]]+)\]\((\/[^)\s]*)\)/.exec(answer || '');
  if (!m) return { a: answer };
  const a = String(answer).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '$1');
  return { a, link: { text: m[1], href: m[2] } };
}
