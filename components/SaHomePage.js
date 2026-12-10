import { cloneElement } from 'react';
import Hero from '@/components/Hero';
import ClientStrip from '@/components/ClientStrip';
import HomeServices from '@/components/HomeServices';
import HomeRestaurants from '@/components/HomeRestaurants';
import HomeIndustries from '@/components/HomeIndustries';
import HomeWork from '@/components/HomeWork';
import HomeWhy from '@/components/HomeWhy';
import HomePricing from '@/components/HomePricing';
import ProcessSteps from '@/components/ProcessSteps';
import HomeAreas from '@/components/HomeAreas';
import HomeFaq from '@/components/HomeFaq';
import HomeLeadCta from '@/components/HomeLeadCta';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { WebPageSchema } from '@/components/Schema';
import { PHONES, waLink, pricingReady } from '@/lib/markets';
import { copyFor } from '@/lib/sa-home-copy';
import { SA_PORTFOLIO_PROJECTS } from '@/lib/site';

// Saudi homepages (/sa/en and /sa/ar): the SAME layout and components as the India home (components/Hero, HomeServices, ...), with Saudi content and, in Arabic, right-to-left.
// This file only assembles them: every sentence comes from the content file via homeView() (title, meta, H1, answer, categories, FAQ, why, closing, button labels) or from
// lib/sa-home-copy.js (the short layout labels; its Arabic is marked "new" and goes to the native reviewer). Section order (owner, 2026-12-06): hero, client strip, services,
// restaurants & cafés, industries, selected work, why Pride Hire, pricing (hidden until prices are set), process, areas, FAQ, closing CTA with the lead form.
// The sections alternate white / warm (`tone`) so the rhythm holds when pricing is hidden.
const GROUP_ICONS = ['code', 'search', 'megaphone', 'palette'];
const IND_ICONS = ['restaurant', 'build', 'bag', 'heart', 'building', 'grid'];
const STEP_ICONS = ['listen', 'plan', 'design', 'build', 'launch', 'grow'];
const WHY_ICONS = ['chat', 'pin', 'users'];
const SFDA_PATH = { en: '/sa/en/sfda-menu-labelling', ar: '/sa/ar/sfda-menu-labelling' }; // the SFDA menu-labelling guide
const REST_PATH = { en: '/sa/en/restaurant-menu-design', ar: '/sa/ar/restaurant-digital-menu' }; // the restaurant menu page (content/sa/restaurant-digital-menu.json paths)
const H1_TAIL = { en: 'for businesses across Saudi Arabia.', ar: 'للشركات في المملكة العربية السعودية.' }; // layout only: the accent colour on the end of the (unchanged) H1

export default function SaHome({ view, lang = 'en' }) {
  const c = copyFor(lang);
  const base = `/sa/${lang}`;
  const wa = waLink('sa');
  const tail = H1_TAIL[lang];
  const accentH1 = view.h1.endsWith(tail);
  const quote = view.cta.quote;

  const groups = view.categories.items.map((cat, i) => ({
    id: `cat${cat.n}`, icon: GROUP_ICONS[i], title: cat.title, text: cat.positioning,
    href: (cat.links[0] || {}).href || base, learn: (cat.links[0] || {}).label,
    chips: cat.items.map((x) => ({ label: x.name })),
  }));
  const industries = [1, 2, 3, 4, 5, 6].map((n) => ({ slug: `ind${n}`, icon: IND_ICONS[n - 1], name: c[`ind${n}`], text: c[`ind${n}t`] }));
  const why = [1, 2, 3].map((n) => ({ icon: WHY_ICONS[n - 1], title: c[`why${n}`], body: c[`why${n}t`] }));
  const steps = [1, 2, 3, 4, 5, 6].map((n) => ({ icon: STEP_ICONS[n - 1], step: c[`step${n}`], body: c[`step${n}t`] }));
  const faqs = view.faq.items.map((f) => ({ q: f.heading, a: f.answer }));

  const sections = [
    <ClientStrip key="clients" eyebrow={c.clientsEyebrow} ownBrand={c.ownBrand} projects={SA_PORTFOLIO_PROJECTS} />,
    <HomeServices key="services" groups={groups} eyebrow={view.servicesLabel || undefined} title={view.categories.title} lead={view.categories.intro} serviceLabel={c.serviceLabel} />,
    <HomeRestaurants key="restaurants" eyebrow={c.restEyebrow} title={c.restTitle} accent={c.restAccent} lead={c.restLead} checks={[{ label: c.restCheck1 }, { label: c.restCheck2 }, { label: c.restCheck3 }, { label: c.restCheck4, href: SFDA_PATH[lang] }]} button={c.restButton} href={REST_PATH[lang]} />,
    <HomeIndustries key="industries" eyebrow={c.indEyebrow} title={c.indTitle} lead={c.indLead} items={industries} />,
    <HomeWork key="work" href={null} eyebrow={c.workEyebrow} title={c.workTitle} lead={c.workLead} ownBrand={c.ownBrand} projects={SA_PORTFOLIO_PROJECTS} />,
    <HomeWhy key="why" eyebrow={view.why.label} title={view.why.title} lead={view.why.lead} items={why} />,
    pricingReady('sa') && lang === 'en' ? <HomePricing key="pricing" market="sa" lang={lang} quoteHref={quote.href} /> : null,
    <ProcessSteps key="process" eyebrow={c.procEyebrow} title={c.procTitle} lead={c.procLead} steps={steps} stepWord={c.stepWord} />,
    <HomeAreas key="areas" market="sa" areas={[c.area1, c.area2, c.area3]} eyebrow={c.areasEyebrow} title={c.areasTitle} lead={c.areasLead} />,
    <HomeFaq key="faq" faqs={faqs} whatsappHref={wa} labels={{ eyebrow: view.faq.label, title: view.faq.title, lead: view.faq.side, ask: c.askMore, wa: view.cta.whatsapp.text }} />,
    <HomeLeadCta
      key="cta"
      services={groups.map((g) => g.title)}
      cta={{
        title: view.closing.title, accent: '', lead: view.closing.sub,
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

  return (
    <>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={lang === 'ar' ? 'ar-SA' : 'en-SA'} />
      <Hero
        eyebrow={c.eyebrow}
        title={accentH1 ? view.h1.slice(0, -tail.length).trimEnd() : view.h1}
        accent={accentH1 ? tail : ''}
        lead={view.hero.lead}
        ctas={[{ label: quote.text, href: quote.href, kind: 'dark', tracked: true }, { label: view.cta.whatsapp.text, href: wa, kind: 'whatsapp' }]}
        trust={[{ icon: 'badge', label: c.trust1 }, { icon: 'chat', label: c.trust2 }, { icon: 'clock', label: c.trust3 }]}
      />
      {sections.map((el, i) => cloneElement(el, { tone: i % 2 === 0 ? 'white' : 'warm' }))}
      <WhatsAppFloat href={wa} label={view.cta.whatsapp.text} />
    </>
  );
}
