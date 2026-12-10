import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import Icon from '@/components/Icons';
import HomeShowcase from '@/components/HomeShowcase';
import WhatsAppLink from '@/components/WhatsAppLink';
import { CtaLink } from '@/components/SaTracked';
import BRAND from '@/lib/brand';

// Home hero: CENTRED layout on a soft animated gradient (CSS only, see .hero-bg in globals.css). One h1. No stock photo. Showcase card directly under the buttons.
// Server component. The India home uses the defaults; the Saudi homes pass their own text, buttons and trust line (same layout, other content).
// `ctas` = [{ label, href, kind: 'dark' | 'ghost' | 'whatsapp', tracked }]; `trust` = [{ icon, label }].
const INDIA = {
  eyebrow: BRAND.heroEyebrow,
  title: <>Websites and marketing that<br className="hidden md:block" /></>,
  accent: 'bring you customers.',
  lead: 'Websites, design, ads and automation — everything you need to get found, look premium and win more customers.',
  ctas: [{ label: BRAND.cta.primary, href: '/contact', kind: 'dark' }, { label: BRAND.cta.secondary, href: '/portfolio', kind: 'ghost' }],
  trust: [{ icon: 'clock', label: BRAND.facts[0] }, { icon: 'shield', label: BRAND.facts[1] }, { icon: 'chat', label: BRAND.facts[2] }],
};

function Cta({ c }) {
  const cls = c.kind === 'dark' ? 'btn-dark' : 'btn-ghost';
  if (c.kind === 'whatsapp') return <WhatsAppLink href={c.href} location="home_hero" className="btn-ghost">{c.label}</WhatsAppLink>;
  if (c.tracked) return <CtaLink href={c.href} location="home_hero" className={cls}>{c.label}</CtaLink>;
  return <Link href={c.href} className={cls}>{c.label}</Link>;
}

export default function Hero({ eyebrow = INDIA.eyebrow, title = INDIA.title, accent = INDIA.accent, lead = INDIA.lead, ctas = INDIA.ctas, trust = INDIA.trust }) {
  return (
    <section className="hero relative isolate overflow-hidden pb-16 pt-32 text-center lg:pb-24 lg:pt-44">
      <div aria-hidden className="hero-bg">
        <span className="hero-blob b1" />
        <span className="hero-blob b2" />
        <span className="hero-blob b3" />
      </div>

      <div className="container-site relative">
        <SectionHeader as="h1" size="display" align="center" eyebrow={eyebrow} title={title} accent={accent} lead={lead} className="!mb-8" />

        <div className="flex flex-wrap items-center justify-center gap-3">
          {ctas.map((c) => <Cta key={c.label} c={c} />)}
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold text-ink-700">
          {trust.map((t) => <li key={t.label} className="inline-flex items-center gap-2"><Icon name={t.icon} className="h-4 w-4 text-accent-ink" />{t.label}</li>)}
        </ul>

        <HomeShowcase />
      </div>
    </section>
  );
}
