import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import Icon from '@/components/Icons';
import Reveal from '@/components/Reveal';
import { toneBg } from '@/lib/tone';
import { pricingFor, pricingReady, formatPrice } from '@/lib/markets';

// "Starting from" pricing: three plans, shown on the /pricing page and on the service pages (not on the home page since 2026-12), prices from lib/markets.js (INR for India, SAR for Saudi Arabia).
// Renders NOTHING until every plan of the market has a real price (see pricingReady): no placeholder or invented figure can ever be shown.
// featured: id of the plan shown as "Most popular" (coral border + chip). bare: cards only, no section header (the /pricing hero already has the H1). seeAll: href of a "See all pricing" link under the cards.
export default function HomePricing({ tone, market = 'global', quoteHref = '/contact', lang = 'en', featured = null, bare = false, seeAll = null }) {
  if (!pricingReady(market) || lang !== 'en') return null; // English copy only: the Arabic Saudi pages show no pricing section until reviewed Arabic text exists
  const quote = (p) => `${quoteHref.split('?')[0]}?service=${encodeURIComponent(p.service || '')}`; // the contact form preselects the plan's service
  const { plans } = pricingFor(market);
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="pricing-title">
      <div className="container-site">
        {bare ? <h2 id="pricing-title" className="sr-only">Plans and starting prices</h2> : <SectionHeader id="pricing-title" eyebrow="Pricing" title="Clear prices," accent="no surprises." lead="Starting prices for our most common projects. Your exact quote depends on what you need." align="center" />}
        <ul className="grid gap-5 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 80} className={`card card-hover relative flex flex-col p-6${p.id === featured ? ' !border-2 !border-accent' : ''}`}>
              {p.id === featured && <span data-featured className="absolute -top-3 start-6 rounded-pill bg-accent px-3 py-1 text-xs font-semibold text-ink">Most popular</span>}
              <h3 className="h3 text-ink">{p.name}</h3>
              <p className="mt-4 text-sm text-muted">Starting from</p>
              <p className="h2 text-ink">{formatPrice(market, p.from)}{p.per && <span className="text-base font-semibold text-muted">/{p.per}</span>}</p>
              <ul className="mt-6 space-y-3 text-sm text-ink-700">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink"><Icon name="check" className="h-3 w-3" /></span>{b}</li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                {p.note && <p className="mb-4 text-xs text-muted">{p.note}</p>}
                <Link href={quote(p)} className="btn-ghost w-full">Get exact quote</Link>
              </div>
            </Reveal>
          ))}
        </ul>
        {seeAll && <p className="mt-8 text-center"><Link href={seeAll} className="link-underline text-sm font-semibold text-accent-ink-dark">See all pricing <span aria-hidden>→</span></Link></p>}
      </div>
    </section>
  );
}
