import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionHeader from '@/components/SectionHeader';
import HomePricing from '@/components/HomePricing';
import HomeFaq from '@/components/HomeFaq';
import HomeLeadCta from '@/components/HomeLeadCta';
import WhatsAppLink from '@/components/WhatsAppLink';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { Sec } from '@/components/service/Sections';
import { WebPageSchema, PricingSchema } from '@/components/Schema';
import { loadSa } from '@/lib/sa-pages';
import { saLeadCta } from '@/lib/sa-services';
import { splitAccent } from '@/lib/sa-text';
import { waLink, pricingFor, pricingReady } from '@/lib/markets';
import PAGES from '@/content/sa/pages/index.js';
import SV from '@/content/sa/services/index.js';

// Saudi /sa/en/pricing and /sa/ar/pricing: the same design as the India /pricing page (hero, plan cards, comparison table, add-ons, what affects the price, numbered FAQ, coral CTA),
// with the SAR plans from lib/markets.js PRICING.sa. Every price is read from there; no figure is written in the content. Arabic is a DRAFT for the native review.
const Tick = ({ label }) => <span className="inline-grid h-6 w-6 place-items-center rounded-pill bg-accent-soft text-accent-ink" role="img" aria-label={label}><Icon name="check" className="h-3.5 w-3.5" /></span>;
const Dash = ({ label }) => <span className="text-ink-300" role="img" aria-label={label}>—</span>;

export default function SaPricingPage({ lang = 'en' }) {
  const ctx = loadSa('pricing', lang);
  if (!ctx || !pricingReady('sa')) notFound();
  const { view, nav } = ctx;
  const T = PAGES.pricing[lang];
  const { plans: basePlans, currency } = pricingFor('sa');
  const ar = lang === 'ar';
  const plans = basePlans.map((p) => (ar && T.plans[p.id] ? { ...p, ...T.plans[p.id] } : p)); // Arabic wording of name, bullets and note; the price is never replaced
  const featured = plans[1].id;
  const wa = waLink('sa');
  const quoteHref = view.cta.href;
  const [h1a, h1b] = splitAccent(view.h1, 2);
  const faqs = view.sections.map((s) => ({ q: s.heading, a: s.answer }));
  const services = (nav.categories || []).map((c) => c.label);
  const lc = saLeadCta(lang, nav, view);
  const waLabel = SV.shared.L[lang].whatsapp;

  return (
    <>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={ar ? 'ar-SA' : 'en-SA'} />
      <PricingSchema plans={plans} currency={currency} path={view.path} areaServed="SA" name={view.h1} />

      <section className="svc-hero pb-12 pt-32 text-center lg:pb-16 lg:pt-44">
        <div className="container-site">
          <p className="eyebrow justify-center">{T.eyebrow}</p>
          <h1 className="svc-h1 mt-5 text-ink">
            <span className="line">{h1a}{' '}</span>
            <span className="line accent">{h1b}</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-xl">{view.answer}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href={quoteHref} className="btn-dark">{view.cta.text}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
            <WhatsAppLink href={wa} location="pricing_hero" className="btn-ghost">{waLabel}</WhatsAppLink>
          </div>
        </div>
      </section>

      <HomePricing tone="white" market="sa" lang={lang} featured={featured} bare quoteHref={quoteHref} plans={plans} t={ar ? { from: T.from, month: T.month, mostPopular: T.mostPopular, quote: T.quote, plansAria: T.plansAria } : null} />

      <Sec tone="warm" id="compare" labelledby="compare-title">
        <SectionHeader id="compare-title" align="split" eyebrow={T.compare.eyebrow} title={T.compare.title} accent={T.compare.accent} lead={T.compare.lead} />
        <div className="overflow-x-auto rounded-lg border border-line-warm bg-white" data-compare role="region" aria-label={T.compare.aria} tabIndex={0}>
          <table className="w-full min-w-[40rem] border-collapse text-start text-sm">
            <caption className="sr-only">{T.compare.caption}</caption>
            <thead>
              <tr className="border-b border-line-warm">
                <th scope="col" className="sticky start-0 z-10 bg-white px-4 py-4 text-start font-semibold text-ink">{T.compare.feature}</th>
                {plans.map((p) => <th key={p.id} scope="col" className={`px-4 py-4 text-start font-semibold text-ink${p.id === featured ? ' bg-accent-soft' : ''}`}>{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {T.rows.map((r) => (
                <tr key={r[0]} className="border-b border-line-warm last:border-0">
                  <th scope="row" className="sticky start-0 z-10 bg-white px-4 py-4 text-start font-medium text-ink">{r[0]}</th>
                  {r.slice(1).map((c, i) => <td key={i} className={`px-4 py-4 text-ink-700${plans[i].id === featured ? ' bg-accent-soft/40' : ''}`}>{c === true ? <Tick label={T.compare.included} /> : c === null ? <Dash label={T.compare.notIncluded} /> : c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>

      <Sec tone="white" id="addons" labelledby="addons-title">
        <SectionHeader id="addons-title" align="split" eyebrow={T.addons.eyebrow} title={T.addons.title} accent={T.addons.accent} lead={T.addons.lead} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {T.addons.items.map((a, i) => (
            <Reveal as="li" key={a} delay={(i % 3) * 80} className="svc-card svc-card-hover p-6">
              <h3 className="text-lg font-semibold text-ink">{a}</h3>
              <p className="mt-2 text-sm text-muted">{T.addons.onRequest}</p>
            </Reveal>
          ))}
        </ul>
      </Sec>

      <Sec tone="warm" id="factors" labelledby="factors-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader id="factors-title" eyebrow={T.factors.eyebrow} title={T.factors.title} accent={T.factors.accent} lead={T.factors.lead} className="!mb-0" />
          <ul className="divide-y divide-line-warm border-y border-line-warm">
            {T.factors.items.map(([title, body]) => (
              <li key={title} className="flex items-start gap-4 py-5">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink"><Icon name="check" className="h-3.5 w-3.5" /></span>
                <span><span className="block text-base font-semibold text-ink">{title}</span><span className="block text-sm text-muted">{body}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </Sec>

      <HomeFaq tone="white" numbered faqs={faqs} whatsappHref={wa} labels={{ eyebrow: T.faq.eyebrow, title: T.faq.title, accent: T.faq.accent, lead: T.faq.lead, ask: T.faq.ask, wa: waLabel }} />
      <HomeLeadCta coral tone="warm" services={services} cta={lc.cta} form={lc.form} />
    </>
  );
}
