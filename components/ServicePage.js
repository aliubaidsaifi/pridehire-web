import { cloneElement } from 'react';
import HomePricing from '@/components/HomePricing';
import HomeFaq from '@/components/HomeFaq';
import HomeLeadCta from '@/components/HomeLeadCta';
import SubNav from '@/components/service/SubNav';
import MobileBar from '@/components/service/MobileBar';
import { proofShot, RichHero, OverviewHero, Marquee, Build, Perform, Timeline, Compare, Cost, Integrations, Proof, Questions, Areas, Guides, CardGrid, HubCards, Industries } from '@/components/service/Sections';
import { WebPageSchema, ServiceSchema, SaServiceSchema, CityAreaSchema, BreadcrumbSchema } from '@/components/Schema';
import CityExtras from '@/components/service/CityExtras';
import { SITE } from '@/lib/site';
import { waLink, pricingReady, contactFor } from '@/lib/markets';
import { getAllPosts } from '@/lib/blog';
import S from '@/content/in/services';
import BRAND from '@/lib/brand';
import FromOurWork from '@/components/FromOurWork';
import { experienceFor } from '@/lib/experience';
import BL from '@/lib/blog-links';

// The ONE service page template (India now; market, labels and links are props so the Saudi pages reuse it with content/sa later). Every service page renders the same
// sections in the same order (docs/design/SERVICE-PAGE-BRIEF.md): hero (split, CSS illustration), sticky sub-nav, tech marquee, what we deliver, why it works, process timeline,
// comparison table, cost drivers (+ pricing, hidden until real prices exist), tools / integrations, sub-service cards (hubs), proof (ONLY when a real project exists),
// questions to ask, areas, FAQ, guides (hidden with fewer than three posts), dark CTA with the lead form, mobile bar. Only the content (content/in/services/*.js) and the
// illustration change per page. The overview has a centred hero and four hub cards instead. Schema: WebPage + BreadcrumbList + FAQPage (+ Service). Exactly one h1.
const L_EN = {
  home: 'Home', services: 'Services', breadcrumb: 'Breadcrumb', primary: SITE.cta.primary, whatsapp: BRAND.cta.whatsapp, hubSubsLead: 'Choose a service to see what is included.', more: 'Learn more', stepWord: 'Step',
  who: 'Who it is for', whoLead: 'We work with local and growing businesses such as these.',
  faq: 'FAQ', faqLead: 'Short answers to the questions business owners ask first.', ask: 'Still have questions?',
  guides: 'Guides', guidesTitle: 'Read before', guidesAccent: 'you decide.', guidesLead: 'Plain-English articles from our blog.',
  subNav: 'On this page', tech: 'What we work with', navOverview: 'Overview', navBuild: 'What we deliver', navServices: 'Services', navProcess: 'Process', navPricing: 'Pricing', navFaq: 'FAQ',
  barWa: 'WhatsApp', barCall: 'Call',
};

// Saudi pages (lib/sa-services.js) pass: `lang` (en | ar), `crumbs` (Home > hub > page), `subs` (hub children), `services` (lead-form service names), `leadCta` ({cta, form}, the closing panel's own
// copy), and `pricing` (a ready element, English only until the Arabic copy is reviewed; null = none). India passes none of them and behaves exactly as before.
export default function ServicePage({ page, market = 'global', labels = {}, homeHref = '/', servicesHref = '/services', ctaHref = '/free-audit', whatsappHref, lang = 'en', crumbs: crumbsProp, subs: subsProp, services, leadCta, pricing, extras, guidePosts }) {
  const L = { ...L_EN, ...labels };
  const R = page.rich || {};
  const isOverview = page.kind === 'overview';
  const wa = whatsappHref || waLink(market);
  const contact = contactFor(market);
  const hub = !crumbsProp && page.kind === 'sub' ? S.BY_PATH[page.hub] : null;
  const subs = subsProp || S.subsOf(page);
  const crumbs = crumbsProp || [{ name: L.home, path: homeHref }, ...(isOverview ? [] : [{ name: L.services, path: servicesHref }]), ...(hub ? [{ name: hub.menuTitle, path: hub.path }] : []), { name: isOverview ? L.services : page.menuTitle, path: page.path }];
  // India service pages: the two "Related guides" come from lib/blog-links.js (a published-post check lives in scripts/test-internal-links.js)
  const guideSlugs = market === 'sa' ? (R.guides || []) : (BL.SERVICE_GUIDES[page.path] || R.guides || []);
  const posts = guidePosts || guideSlugs.map((slug) => getAllPosts().find((p) => p.slug === slug)).filter(Boolean);
  const faq = <HomeFaq key="faq" numbered faqs={page.faqs} whatsappHref={wa} labels={{ eyebrow: L.faq, title: L.faqTitle || (isOverview ? 'Straight' : 'Your questions,'), accent: L.faqAccent || (isOverview ? 'answers.' : 'answered.'), lead: L.faqLead, ask: L.ask, wa: L.whatsapp }} />;
  const cta = <HomeLeadCta coral key="cta" services={services || S.HUBS.map((h) => h.menuTitle)} defaultService={(R.cta && R.cta.service) || ''} cta={leadCta ? leadCta.cta : (R.cta ? { title: R.cta.title, accent: R.cta.accent } : undefined)} form={leadCta ? leadCta.form : undefined} />;

  const sections = isOverview ? [
    <HubCards key="hubs" hubs={subs} subsOf={S.subsOf} L={L} />,
    <Industries key="who" L={L} />,
    <Timeline key="process" page={page} L={L} />,
    faq,
    cta,
  ] : [
    <Build key="build" page={page} L={L} />,
    R.perform ? <Perform key="perform" page={page} market={market} /> : null,
    <Timeline key="process" page={page} L={L} />,
    R.compare ? <Compare key="compare" page={page} market={market} L={L} /> : null,
    R.cost ? <Cost key="cost" page={page} ready={pricingReady(market)} L={L} /> : null,
    pricing !== undefined ? pricing : (pricingReady(market) ? <HomePricing key="pricing" market={market} lang={lang} quoteHref={market === 'sa' ? ctaHref : '/contact'} seeAll={market === 'sa' ? null : '/pricing'} /> : null),
    R.integrations ? <Integrations key="int" page={page} market={market} /> : null,
    subs.length >= 3 ? <CardGrid key="subs" id="subs-title" eyebrow={page.menuTitle} title={page.menuTitle} accent={L.subsAccent || 'services.'} lead={L.hubSubsLead} items={subs} more={L.more} /> : null,
    R.proof && proofShot(page) ? <Proof key="proof" page={page} /> : null, // only when a real project exists for this service
    R.questions ? <Questions key="questions" page={page} /> : null,
    R.areas ? <Areas key="areas" page={page} market={market} lang={lang} /> : null,
    ...(experienceFor(page.path, market).length ? [<FromOurWork key="exp" items={experienceFor(page.path, market)} />] : []),
    extras ? <CityExtras key="city" extras={extras} /> : null, // city landing pages: local context + links to the parent service and the sibling city pages
    faq,
    posts.length >= 2 ? <Guides key="guides" posts={posts} L={L} /> : null,
    cta,
  ];
  const list = sections.filter(Boolean);

  const nav = isOverview
    ? [{ id: 'overview', label: L.navOverview }, { id: 'services', label: L.navServices }, { id: 'process', label: L.navProcess }, { id: 'faq', label: L.navFaq }]
    : [{ id: 'overview', label: L.navOverview }, { id: 'build', label: (R.build && R.build.nav) || L.navBuild }, { id: 'process', label: L.navProcess }, ...(R.cost || pricingReady(market) ? [{ id: 'pricing', label: pricingReady(market) ? L.navPricing : (L.costWord || 'Cost') }] : []), { id: 'faq', label: L.navFaq }];

  return (
    <>
      <WebPageSchema crumbs={false} path={page.path} name={page.title} description={page.description} locale={market === 'sa' ? (lang === 'ar' ? 'ar-SA' : 'en-SA') : 'en'} />
      {extras && <CityAreaSchema name={page.title} description={page.description} path={page.path} city={extras.cityName} market={market} parentPath={extras.parent.href} locale={market === 'sa' ? (lang === 'ar' ? 'ar-SA' : 'en-SA') : 'en-IN'} />}
      {!extras && !isOverview && !(market === 'sa' && page.kind === 'hub') && (market === 'sa'
        ? <SaServiceSchema name={page.title} description={page.description} path={page.path} locale={lang === 'ar' ? 'ar-SA' : 'en-SA'} />
        : <ServiceSchema name={page.title} description={page.description} path={page.path} />)}
      <BreadcrumbSchema items={crumbs} />
      {isOverview ? <OverviewHero page={page} L={L} crumbs={crumbs} ctaHref={ctaHref} whatsappHref={wa} /> : <RichHero page={page} L={L} crumbs={crumbs} ctaHref={ctaHref} whatsappHref={wa} />}
      <SubNav items={nav} label={L.subNav} />
      {!isOverview && R.stack && <Marquee words={Array.isArray(R.stack) ? R.stack : R.stack[market === 'sa' ? 'sa' : 'global']} label={L.tech} />}
      {list.map((el, i) => cloneElement(el, { tone: (i + (isOverview ? 0 : 1)) % 2 === 0 ? 'white' : 'warm' }))}
      <MobileBar waHref={wa} phone={contact.phone} display={contact.display} labels={{ wa: L.barWa, call: L.barCall }} />
    </>
  );
}
