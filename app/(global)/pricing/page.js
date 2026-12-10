import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import HomePricing from '@/components/HomePricing';
import HomeFaq from '@/components/HomeFaq';
import HomeLeadCta from '@/components/HomeLeadCta';
import WhatsAppLink from '@/components/WhatsAppLink';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { Sec } from '@/components/service/Sections';
import { WebPageSchema, PricingSchema } from '@/components/Schema';
import { buildMetadata } from '@/lib/seo';
import { SERVICES } from '@/lib/site';
import { waLink, pricingFor, formatPrice } from '@/lib/markets';
import PAGE from '@/lib/pricing-page';
import BRAND from '@/lib/brand';

const { plans, currency } = pricingFor('global');
const price = (i) => formatPrice('global', plans[i].from);
// Prices come from lib/markets.js, so the meta description cannot drift from the cards (the test checks 140-160 characters).
const DESCRIPTION = `Starting prices for business websites (from ${price(0)}), e-commerce stores (from ${price(1)}) and monthly marketing (from ${price(2)}/month). Exact quote after a free call.`;

export const metadata = buildMetadata({ title: 'Pricing | Website, E-commerce & Marketing Plans', description: DESCRIPTION, path: '/pricing' }); // full title: 60 characters with " | Pride Hire"

const Tick = () => <span className="inline-grid h-6 w-6 place-items-center rounded-pill bg-accent-soft text-accent-ink" role="img" aria-label="Included"><Icon name="check" className="h-3.5 w-3.5" /></span>;
const Dash = () => <span className="text-ink-300" role="img" aria-label="Not in the starting price">—</span>;

export default function PricingPage() {
  const featured = plans[1].id; // E-commerce store: "Most popular"
  return (
    <>
      <WebPageSchema path="/pricing" name="Pricing" description={DESCRIPTION} />
      <PricingSchema plans={plans} currency={currency} />

      <section className="svc-hero pb-12 pt-32 text-center lg:pb-16 lg:pt-44">
        <div className="container-site">
          <p className="eyebrow justify-center">Pricing</p>
          <h1 className="svc-h1 mt-5 text-ink">
            <span className="line">Clear prices,{' '}</span>
            <span className="line accent">no surprises.</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-xl">Starting prices for our most requested work. Every project gets an exact quote after a free call.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="btn-dark">Get exact quote<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
            <WhatsAppLink href={waLink('global')} location="pricing_hero" className="btn-ghost">{BRAND.cta.whatsapp}</WhatsAppLink>
          </div>
        </div>
      </section>

      <HomePricing tone="white" market="global" featured={featured} bare />

      <Sec tone="warm" id="compare" labelledby="compare-title">
        <SectionHeader id="compare-title" align="split" eyebrow="Compare" title="What’s" accent="included." lead="The same plans side by side. A dash means it is not part of the starting price; ask us and we will quote it." />
        <div className="overflow-x-auto rounded-lg border border-line-warm bg-white" data-compare role="region" aria-label="Plan comparison table, scrolls sideways on small screens" tabIndex={0}>
          <table className="w-full min-w-[40rem] border-collapse text-start text-sm">
            <caption className="sr-only">What is included in each plan</caption>
            <thead>
              <tr className="border-b border-line-warm">
                <th scope="col" className="sticky start-0 z-10 bg-white px-4 py-4 text-start font-semibold text-ink">Feature</th>
                {plans.map((p) => <th key={p.id} scope="col" className={`px-4 py-4 text-start font-semibold text-ink${p.id === featured ? ' bg-accent-soft' : ''}`}>{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {PAGE.COMPARE.map((r) => (
                <tr key={r.feature} className="border-b border-line-warm last:border-0">
                  <th scope="row" className="sticky start-0 z-10 bg-white px-4 py-4 text-start font-medium text-ink">{r.feature}</th>
                  {r.cells.map((c, i) => <td key={i} className={`px-4 py-4 text-ink-700${plans[i].id === featured ? ' bg-accent-soft/40' : ''}`}>{c === true ? <Tick /> : c === null ? <Dash /> : c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>

      <Sec tone="white" id="addons" labelledby="addons-title">
        <SectionHeader id="addons-title" align="split" eyebrow="Add-ons" title="Extras you can" accent="add." lead="Not part of the plans above. Each one is quoted for your project." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PAGE.ADDONS.map((a, i) => (
            <Reveal as="li" key={a} delay={(i % 3) * 80} className="svc-card svc-card-hover p-6">
              <h3 className="text-lg font-semibold text-ink">{a}</h3>
              <p className="mt-2 text-sm text-muted">Priced on request</p>
            </Reveal>
          ))}
        </ul>
      </Sec>

      <Sec tone="warm" id="factors" labelledby="factors-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader id="factors-title" eyebrow="The final price" title="What affects" accent="the price." lead="These are the things that move a quote up or down." className="!mb-0" />
          <ul className="divide-y divide-line-warm border-y border-line-warm">
            {PAGE.FACTORS.map((f) => (
              <li key={f.title} className="flex items-start gap-4 py-5">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink"><Icon name="check" className="h-3.5 w-3.5" /></span>
                <span><span className="block text-base font-semibold text-ink">{f.title}</span><span className="block text-sm text-muted">{f.body}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </Sec>

      <HomeFaq tone="white" numbered faqs={PAGE.FAQS} />
      <HomeLeadCta coral tone="warm" services={SERVICES.map((s) => s.title)} />
    </>
  );
}
