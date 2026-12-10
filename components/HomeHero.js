import Link from 'next/link';
import Icon from '@/components/Icons';
import HomeArt from '@/components/HomeArt';
import BRAND from '@/lib/brand';

// India home hero, in the service-page design language (compare RichHero in components/service/Sections.js): eyebrow, three-line H1 with a coral last line, lead, two buttons,
// a hairline with three icon-facts, and a CSS collage of our four crafts on the end side. One h1. The Saudi homes keep components/Hero.js (their approved layout and copy).
const LINES = ['Websites and marketing', 'that bring you'];
const ACCENT = 'customers.';
const FACT_ICONS = ['clock', 'shield', 'chat'];

export default function HomeHero() {
  return (
    <section id="overview" className="svc-hero scroll-mt-32 pb-16 pt-32 lg:pb-24 lg:pt-44">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="eyebrow">{BRAND.heroEyebrow}</p>
          <h1 className="svc-h1 mt-5 text-ink">
            {LINES.map((t) => <span key={t} className="line">{t}{' '}</span>)}
            <span className="line accent">{ACCENT}</span>
          </h1>
          <p className="lead mt-6 max-w-xl">Websites, design, ads and automation, everything you need to get found, look premium and win more customers.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn-dark">{BRAND.cta.primary}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
            <Link href="/portfolio" className="btn-ghost">{BRAND.cta.secondary}</Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-4 border-t border-line-warm pt-6">
            {BRAND.facts.map((f, i) => (
              <li key={f} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="icon-chip !h-8 !w-8 !rounded-pill"><Icon name={FACT_ICONS[i]} className="h-4 w-4" /></span>{f}
              </li>
            ))}
          </ul>
        </div>
        <HomeArt chips={[{ icon: 'target', label: 'Built to convert' }, { icon: 'chat', label: 'WhatsApp ready' }]} />
      </div>
    </section>
  );
}
