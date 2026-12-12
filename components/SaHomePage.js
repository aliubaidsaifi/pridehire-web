import { cloneElement } from 'react';
import HomeHero from '@/components/HomeHero';
import ClientStrip from '@/components/ClientStrip';
import HomeServices from '@/components/HomeServices';
import HomeRestaurants from '@/components/HomeRestaurants';
import HomeIndustries from '@/components/HomeIndustries';
import HomeWorkTiles from '@/components/HomeWorkTiles';
import HomeWhy from '@/components/HomeWhy';
import HomePricing from '@/components/HomePricing';
import { Timeline } from '@/components/service/Sections';
import { ARTS } from '@/components/service/arts';
import HomeAreas from '@/components/HomeAreas';
import HomeFaq from '@/components/HomeFaq';
import HomeLeadCta from '@/components/HomeLeadCta';
import { WebPageSchema } from '@/components/Schema';
import { PHONES, waLink, pricingReady } from '@/lib/markets';
import { copyFor } from '@/lib/sa-home-copy';
import { splitAccent, projectLabels } from '@/lib/sa-text';
import { saNav } from '@/lib/sa-nav';
import { SA_PORTFOLIO_PROJECTS } from '@/lib/site';

// Saudi homepages (/sa/en and /sa/ar): the SAME components and layout as the India home (app/(global)/page.js: HomeHero, ClientStrip, HomeServices (warm card), HomeIndustries,
// HomeWorkTiles, HomeWhy, the service pages' Timeline, numbered HomeFaq, coral HomeLeadCta), with Saudi content and, in Arabic, right-to-left. This file only assembles them:
// every sentence comes from the content file via homeView() (title, meta, H1, answer, categories, FAQ, why, closing, button labels) or from lib/sa-home-copy.js (the short
// layout labels; its Arabic is marked "new" and goes to the native reviewer). Order (owner, 2026-12): hero, client strip, services, restaurants & cafés, industries, selected
// work, why Pride Hire, pricing (English only until the Arabic is approved), process, areas, FAQ, closing coral CTA with the lead form.
// The sections alternate white / warm (`tone`) so the rhythm holds when a section is hidden. No old Saudi-only CSS (.ph3 / sa-home.css) is used on this page.
const SERVICE_ARTS = ['web', 'seo', 'ads', 'brand']; // the four hubs: website & software, SEO & growth, performance marketing, creative & branding
const IND_ICONS = ['restaurant', 'build', 'bag', 'heart', 'building', 'grid'];
const WHY_ICONS = ['chat', 'pin', 'users'];
const SFDA_PATH = { en: '/sa/en/sfda-menu-labelling', ar: '/sa/ar/sfda-menu-labelling' }; // the SFDA menu-labelling guide
const REST_PATH = { en: '/sa/en/restaurant-digital-menu', ar: '/sa/ar/restaurant-digital-menu' }; // one slug in both languages
const H1_TAIL = { en: 'for businesses across Saudi Arabia.', ar: 'للشركات في المملكة العربية السعودية.' }; // layout only: the accent colour on the end of the (unchanged) H1

export default function SaHome({ view, lang = 'en' }) {
  const c = copyFor(lang);
  const base = `/sa/${lang}`;
  const wa = waLink('sa');
  const nav = saNav(lang);
  const tail = H1_TAIL[lang];
  const accentH1 = view.h1.endsWith(tail);
  const quote = view.cta.quote;

  const groups = view.categories.items.map((cat, i) => {
    const href = (cat.links[0] || {}).href || base;
    const navCat = (nav.categories || []).find((k) => k.href === href);
    const Art = ARTS[SERVICE_ARTS[i]];
    return {
      id: `cat${cat.n}`, title: cat.title, text: cat.positioning, href, learn: (cat.links[0] || {}).label,
      chips: cat.items.map((x) => ({ label: x.name })),
      links: navCat ? navCat.children.slice(0, 3).map((k) => ({ label: k.label, href: k.href })) : [],
      art: Art ? <Art /> : null,
    };
  });
  const industries = [1, 2, 3, 4, 5, 6].map((n) => ({ slug: `ind${n}`, icon: IND_ICONS[n - 1], name: c[`ind${n}`], text: c[`ind${n}t`] }));
  const why = [1, 2, 3].map((n) => ({ icon: WHY_ICONS[n - 1], title: c[`why${n}`], body: c[`why${n}t`] }));
  const steps = [1, 2, 3, 4, 5, 6].map((n) => ({ step: c[`step${n}`], body: c[`step${n}t`] }));
  const processPage = { steps, rich: { process: { eyebrow: c.procEyebrow, title: splitAccent(c.procTitle)[0], accent: splitAccent(c.procTitle)[1], lead: c.procLead } } };
  const faqs = view.faq.items.map((f) => ({ q: f.heading, a: f.answer }));
  const [svcTitle, svcAccent] = splitAccent(view.categories.title);
  const [indTitle, indAccent] = splitAccent(c.indTitle);
  const [whyTitle, whyAccent] = splitAccent(view.why.title);
  const [faqTitle, faqAccent] = splitAccent(view.faq.title, 1);
  const [ctaTitle, ctaAccent] = splitAccent(view.closing.title);
  const [workTitle, workAccent] = splitAccent(c.workTitle);

  const sections = [
    <ClientStrip key="clients" eyebrow={c.clientsEyebrow} projects={SA_PORTFOLIO_PROJECTS} />,
    <HomeServices key="services" warm groups={groups} eyebrow={view.servicesLabel || undefined} title={svcTitle} accent={svcAccent} lead={view.categories.intro} serviceLabel={c.serviceLabel} />,
    <HomeRestaurants key="restaurants" eyebrow={c.restEyebrow} title={c.restTitle} accent={c.restAccent} lead={c.restLead} checks={[{ label: c.restCheck1 }, { label: c.restCheck2 }, { label: c.restCheck3 }, { label: c.restCheck4, href: SFDA_PATH[lang] }]} button={c.restButton} href={REST_PATH[lang]} />,
    <HomeIndustries key="industries" eyebrow={c.indEyebrow} title={indTitle} accent={indAccent} lead={c.indLead} items={industries} />,
    <HomeWorkTiles key="work" market="sa" href={nav.portfolio ? nav.portfolio.href : null} linkLabel={c.workAll} t={lang === 'ar' ? projectLabels(c) : null} eyebrow={c.workEyebrow} title={workTitle} accent={workAccent} lead={c.workLead} />,
    <HomeWhy key="why" eyebrow={view.why.label} title={whyTitle} accent={whyAccent} lead={view.why.lead} items={why} />,
    pricingReady('sa') && lang === 'en' ? <HomePricing key="pricing" market="sa" lang={lang} quoteHref={quote.href} /> : null,
    <Timeline key="process" page={processPage} L={{ stepWord: c.stepWord }} />,
    <HomeAreas key="areas" market="sa" areas={[c.area1, c.area2, c.area3]} eyebrow={c.areasEyebrow} title={c.areasTitle} lead={c.areasLead} />,
    <HomeFaq key="faq" numbered faqs={faqs} whatsappHref={wa} labels={{ eyebrow: view.faq.label, title: faqTitle, accent: faqAccent, lead: view.faq.side, ask: c.askMore, wa: view.cta.whatsapp.text }} />,
    <HomeLeadCta
      key="cta"
      coral
      services={groups.map((g) => g.title)}
      cta={{
        title: ctaTitle, accent: ctaAccent, lead: view.closing.sub,
        whatsapp: { href: wa, label: view.cta.whatsapp.text },
        secondary: { href: view.cta.consult.href, label: view.cta.consult.text, tracked: true },
        note: null, phones: [{ label: c.ctaCall, ...PHONES.SA }], hours: c.ctaHours,
      }}
      form={{
        aria: c.formAria, name: c.formName, phone: c.formPhone, service: c.formService, submit: quote.text, sending: c.formSending,
        thanks: c.formThanks, thanksBody: c.formThanksBody, sendError: c.formSendError,
        errors: { name: c.errName, nameShort: c.errName, phoneRequired: c.errPhone, phoneInvalid: c.errPhoneBad, contact: c.errPhone },
      }}
    />,
  ].filter(Boolean);

  const [h1Head, h1Accent] = accentH1 ? [view.h1.slice(0, -tail.length).trimEnd(), tail] : [view.h1, ''];
  return (
    <>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={lang === 'ar' ? 'ar-SA' : 'en-SA'} />
      <HomeHero
        eyebrow={c.eyebrow}
        lines={[h1Head]}
        accent={h1Accent}
        lead={view.hero.lead}
        ctas={[{ label: quote.text, href: quote.href, kind: 'dark', tracked: true }, { label: view.cta.whatsapp.text, href: wa, kind: 'whatsapp' }]}
        facts={[c.trust1, c.trust2, c.trust3]}
        chips={[{ icon: 'target', label: c.artChip1 }, { icon: 'chat', label: c.artChip2 }]}
        artUrl="yourbusiness.sa"
        wrap
      />
      {sections.map((el, i) => cloneElement(el, { tone: i % 2 === 0 ? 'white' : 'warm' }))}
    </>
  );
}
