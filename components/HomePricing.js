import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import Icon from '@/components/Icons';
import Reveal from '@/components/Reveal';
import { toneBg } from '@/lib/tone';
import { pricingFor, pricingReady, formatPrice } from '@/lib/markets';

// "Starting from" pricing: three plans, prices from lib/markets.js (INR for India, SAR for Saudi Arabia).
// Renders NOTHING until every plan of the market has a real price (see pricingReady): no placeholder or invented figure can ever be shown.
export default function HomePricing({ tone, market = 'global', quoteHref = '/contact' }) {
  if (!pricingReady(market)) return null;
  const { plans } = pricingFor(market);
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="pricing-title">
      <div className="container-site">
        <SectionHeader id="pricing-title" eyebrow="Pricing" title="Clear prices, no surprises" lead="Starting prices for our most common projects. Your exact quote depends on what you need." align="center" />
        <ul className="grid gap-5 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 80} className="card card-hover flex flex-col p-6">
              <h3 className="h3 text-ink">{p.name}</h3>
              <p className="mt-4 text-sm text-muted">Starting from</p>
              <p className="h2 text-ink">{formatPrice(market, p.from)}</p>
              <ul className="mt-6 space-y-3 text-sm text-ink-700">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink"><Icon name="check" className="h-3 w-3" /></span>{b}</li>
                ))}
              </ul>
              <Link href={quoteHref} className="btn-ghost mt-8 w-full">Get exact quote</Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
