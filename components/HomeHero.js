import Link from 'next/link';
import Icon from '@/components/Icons';
import HomeArt from '@/components/HomeArt';
import WhatsAppLink from '@/components/WhatsAppLink';
import { CtaLink } from '@/components/SaTracked';
import BRAND from '@/lib/brand';

// Home hero, in the service-page design language (compare RichHero in components/service/Sections.js): eyebrow, three-line H1 with a coral last line, lead, two buttons,
// a hairline with three icon-facts, and a CSS collage of our four crafts on the end side. One h1. Used by the India home with the defaults below and by the Saudi homes
// (/sa/en, /sa/ar) with their own text; the layout mirrors in right-to-left (logical classes only).
// `ctas` = [{ label, href, kind: 'dark' | 'ghost' | 'whatsapp', tracked }]; `lines` = the black lines of the H1, `accent` = the coral last line.
const LINES = ['Websites and marketing', 'that bring you'];
const ACCENT = 'customers.';
const FACT_ICONS = ['clock', 'shield', 'chat'];
const LEAD = 'Websites, design, ads and automation, everything you need to get found, look premium and win more customers.';
const CTAS = [{ label: BRAND.cta.primary, href: '/contact', kind: 'dark' }, { label: BRAND.cta.secondary, href: '/portfolio', kind: 'ghost' }];
const CHIPS = [{ icon: 'target', label: 'Built to convert' }, { icon: 'chat', label: 'WhatsApp ready' }];

function Cta({ c }) {
  const dark = c.kind === 'dark';
  const cls = dark ? 'btn-dark' : 'btn-ghost';
  if (c.kind === 'whatsapp') return <WhatsAppLink href={c.href} location="home_hero" className="btn-ghost">{c.label}</WhatsAppLink>;
  const inner = <>{c.label}{dark && <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" />}</>;
  if (c.tracked) return <CtaLink href={c.href} location="home_hero" className={cls}>{inner}</CtaLink>;
  return <Link href={c.href} className={cls}>{inner}</Link>;
}

export default function HomeHero({ eyebrow = BRAND.heroEyebrow, lines = LINES, accent = ACCENT, lead = LEAD, ctas = CTAS, facts = BRAND.facts, chips = CHIPS, artUrl, wrap = false }) {
  return (
    <section id="overview" className="svc-hero scroll-mt-32 pb-16 pt-32 lg:pb-24 lg:pt-44">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className={`svc-h1 mt-5 text-ink${wrap ? ' wrap' : ''}`}>
            {lines.map((t) => <span key={t} className="line">{t}{' '}</span>)}
            {accent && <span className="line accent">{accent}</span>}
          </h1>
          <p className="lead mt-6 max-w-xl">{lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {ctas.map((c) => <Cta key={c.label} c={c} />)}
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-4 border-t border-line-warm pt-6">
            {facts.map((f, i) => (
              <li key={f} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="icon-chip !h-8 !w-8 !rounded-pill"><Icon name={FACT_ICONS[i]} className="h-4 w-4" /></span>{f}
              </li>
            ))}
          </ul>
        </div>
        <HomeArt url={artUrl} chips={chips} />
      </div>
    </section>
  );
}
