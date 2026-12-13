// Builds the props of the shared ServicePage (components/ServicePage.js) for a Saudi service page or hub, in English or Arabic.
// Identity, meta, h1, answer and FAQ come from content/sa/<id>.json (so the navbar, approval and the language switch keep working); the rich layer
// (hero, build cards, process, cost, integrations, questions, areas) comes from content/sa/services/*.js. Server-only.
import SV from '../content/sa/services/index.js';
import { loadRenderablePage, pageView, pageStrings } from './market-pages.js';
import { saNav } from './sa-nav.js';
import { PHONES, waLink } from './markets.js';
import { saGuidesFor } from './sa-guides.js';

const CAT_OF = {
  'website-software-development': 'web', 'web-development': 'web', 'industrial-websites': 'web', 'ecommerce-websites': 'web', 'landing-pages': 'web', 'business-automation': 'web',
  'seo-digital-growth': 'seo', 'technical-seo': 'seo', 'arabic-seo': 'seo', 'local-seo': 'seo',
  'performance-marketing-lead-generation': 'perf', 'google-ads': 'perf', 'meta-ads': 'perf', 'b2b-lead-generation': 'perf', 'whatsapp-crm-lead-tracking': 'perf',
  'creative-branding': 'creative', 'graphic-design': 'creative', 'logo-and-branding': 'creative', 'restaurant-digital-menu': 'creative', 'qr-menus': 'creative',
};
const HUBS = new Set(['website-software-development', 'seo-digital-growth', 'performance-marketing-lead-generation', 'creative-branding']);
const NO_WEB_EXTRAS = new Set(['business-automation']);
const LINK = /\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g;
const plain = (t) => String(t || '').replace(LINK, '$1');
const firstLink = (t) => { LINK.lastIndex = 0; const m = LINK.exec(String(t || '')); LINK.lastIndex = 0; return m ? { text: m[1], href: m[2] } : null; };

export const SA_SERVICE_IDS = Object.keys(CAT_OF);

export function buildSaService(id, lang = 'en') {
  const rich = SV[id];
  if (!rich || !CAT_OF[id]) return null;
  const jp = loadRenderablePage('sa', id, lang);
  if (!jp) return null;
  const view = pageView(jp, lang);
  const str = pageStrings(jp, lang);
  const nav = saNav(lang);
  const shared = SV.shared;
  const L = shared.L[lang];
  const cat = shared.CAT[CAT_OF[id]][lang];
  const own = rich[lang];
  const isHub = HUBS.has(id);
  const navCat = (nav.categories || []).find((c) => c.id === id || c.children.some((k) => k.id === id)) || null;
  const quote = nav.cta || { label: view.cta.text, href: view.cta.href };
  const wa = waLink('sa');

  const richOut = {
    art: rich.art,
    hero: { ...own.hero, cta: quote.label, ghost: L.ghost, url: 'yourbusiness.sa' },
    stack: own.stack,
    build: own.build,
    process: cat.process,
    questions: cat.questions,
    areas: shared.AREAS[lang],
  };
  if (!isHub) {
    if (cat.cost) richOut.cost = cat.cost;
    if (cat.integrations && !NO_WEB_EXTRAS.has(id)) richOut.integrations = cat.integrations;
    if (cat.perform && !NO_WEB_EXTRAS.has(id)) richOut.perform = cat.perform;
    if (own.compare) richOut.compare = own.compare;
  }

  const kids = navCat && isHub ? navCat.children : [];
  const subs = kids.map((k) => { const r = SV[k.id]; return { path: k.href, menuTitle: k.label, outcome: r ? r[lang].outcome : (k.desc || ''), icon: r ? r.icon : 'chat' }; });
  const crumbs = [{ name: L.home, path: nav.homeHref }, ...(navCat && !isHub ? [{ name: navCat.label, path: navCat.href }] : []), { name: str['nav.label'] || view.h1, path: view.path }];
  const hubLabels = (nav.categories || []).map((c) => c.label);
  const { form: _form, ctaTitle: _t, ctaAccent: _a, ctaLead: _l, callUs: _c, hours: _h, ...labels } = L;

  const page = {
    path: view.path, kind: isHub ? 'hub' : 'sub', menuTitle: str['nav.label'] || view.h1, title: view.h1, description: view.description, answer: plain(view.answer),
    faqs: view.sections.map((s) => ({ q: s.heading, a: plain(s.answer), ...(firstLink(s.answer) ? { link: firstLink(s.answer) } : {}) })),
    steps: cat.steps, outcome: own.outcome, icon: rich.icon, rich: richOut,
  };
  return {
    page, market: 'sa', lang, labels: { ...labels, primary: quote.label }, homeHref: nav.homeHref, servicesHref: nav.services ? nav.services.href : nav.homeHref,
    ctaHref: quote.href, whatsappHref: wa, crumbs, subs, services: hubLabels,
    leadCta: saLeadCta(lang, nav, view),
    guidePosts: saGuidesFor(id, lang, nav), // "Related guides": two Saudi articles per page (lib/blog-links.js SA_SERVICE_GUIDES)
  };
}

/** Props for the coral closing CTA (HomeLeadCta): its own copy, the lead-form labels, the Saudi phone and hours. Shared by every Saudi page on the India components. */
export function saLeadCta(lang, nav, view) {
  const L = SV.shared.L[lang];
  const { form: formL, ctaTitle, ctaAccent, ctaLead, callUs, hours } = L;
  const wa = waLink('sa');
  const quote = nav.cta || { label: view.cta.text, href: view.cta.href };
  return {
    cta: { title: ctaTitle, accent: ctaAccent, lead: ctaLead, whatsapp: { href: wa, label: L.whatsapp }, secondary: { href: view.cta.href, label: view.cta.text, tracked: true }, note: null, phones: [{ label: callUs, ...PHONES.SA }], hours },
    form: { aria: formL.aria, name: formL.name, phone: formL.phone, service: formL.service, submit: quote.label, sending: formL.sending, thanks: formL.thanks, thanksBody: formL.thanksBody, sendError: formL.sendError, errors: { name: formL.errName, nameShort: formL.errName, phoneRequired: formL.errPhone, phoneInvalid: formL.errPhoneBad, contact: formL.errPhone } },
  };
}
