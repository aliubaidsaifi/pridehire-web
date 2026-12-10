import Link from 'next/link';
import CookieSettingsLink from '@/components/CookieSettingsLink';
import Logo from '@/components/Logo';
import FooterFrame, { FooterHeading, footerLink } from '@/components/FooterFrame';
import FooterContact from '@/components/FooterContact';
import { SITE } from '@/lib/site';
import { waLink, ORG } from '@/lib/markets';
import { saFooterLink } from '@/lib/sa-links';
import { inFooterLink } from '@/lib/in-links';
import S from '@/content/in/services';
import Icon from '@/components/Icons';
import BRAND from '@/lib/brand';

// Global / India footer (docs/design/SERVICE-PAGE-BRIEF.md): a large call to action, four columns (brand + contact, Services, Company, Areas we serve), the legal row with the
// market switch, and the giant outlined wordmark (FooterFrame). The Saudi pages use SaFooter on the same shell. Staged inbound links stay gated (lib/sa-links.js, lib/in-links.js).
const COMPANY = [
  { label: 'About', href: '/about' }, { label: 'Portfolio', href: '/portfolio' }, { label: 'Pricing', href: '/pricing' }, { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }, { label: 'Free audit', href: '/free-audit' },
];
// WhatsApp always; LinkedIn / Facebook / Instagram only when their URL is filled in lib/brand.js (no empty or "#" links).
const SOCIAL = [{ label: 'WhatsApp', href: null, icon: 'whatsapp' }, ...[['LinkedIn', 'linkedin'], ['Facebook', 'facebook'], ['Instagram', 'instagram']].filter(([, k]) => BRAND.social[k]).map(([label, k]) => ({ label, href: BRAND.social[k], icon: k }))];

export default function Footer({ market = 'global' }) {
  const inSwitch = inFooterLink({ market: 'global', locale: 'en' });
  const saSwitch = saFooterLink({ market: 'global', locale: 'en' });
  const areaNames = BRAND.regionList; // owner decision 2026-12: no city names in the visible footer (cities stay in schema areaServed)
  const year = BRAND.copyrightYear();
  const legal = 'link-underline hover:text-white';
  const top = { heading: 'Let’s build something that', accent: 'brings you customers.', primary: { href: '/contact', label: BRAND.cta.primary }, whatsapp: { href: waLink(market), label: BRAND.cta.whatsapp } };

  const columns = (
    <>
      <div>
        <Logo href="/" dark />
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">Websites, design and digital marketing for local businesses, with honest advice and a team that replies on WhatsApp.</p>
        <div className="mt-6 space-y-3">
          <FooterContact dark inHref={inSwitch ? inSwitch.href : null} saHref={saSwitch ? saSwitch.href : null} />
          <a href={`mailto:${SITE.contactEmail}`} className="link-underline block text-sm text-white">{SITE.contactEmail}</a>
        </div>
        <div className="mt-6 flex gap-2">
          {SOCIAL.map((s) => (
            <a key={s.label} href={s.label === 'WhatsApp' ? waLink(market) : s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
              className="grid h-9 w-9 place-items-center rounded-pill border border-white/25 text-white transition-colors hover:bg-white hover:text-ink">
              <Icon name={s.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <nav aria-label="Services">
        <FooterHeading>Services</FooterHeading>
        <ul className="mt-3 space-y-3">{S.HUBS.map((h) => <li key={h.path}><Link href={h.path} className={footerLink}>{h.menuTitle}</Link></li>)}</ul>
      </nav>
      <nav aria-label="Company">
        <FooterHeading>Company</FooterHeading>
        <ul className="mt-3 space-y-3">{COMPANY.map((l) => <li key={l.href}><Link href={l.href} className={footerLink}>{l.label}</Link></li>)}</ul>
      </nav>
      <div>
        <FooterHeading>Areas we serve</FooterHeading>
        <ul className="mt-3 space-y-3">{areaNames.map((a) => <li key={a} className="py-0.5 text-sm text-white/70">{a}</li>)}{inSwitch && <li><Link href={inSwitch.href} className={footerLink}>{inSwitch.label}</Link></li>}</ul>
      </div>
    </>
  );

  const bottom = (
    <>
      <p>© {year} {SITE.name} · Udyam Registration No: {ORG.udyam}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link href="/privacy" className={legal}>Privacy</Link>
        <Link href="/terms" className={legal}>Terms</Link>
        <CookieSettingsLink />
        {(inSwitch || saSwitch) && (
          <span className="inline-flex items-center overflow-hidden rounded-pill border border-white/25 text-xs font-semibold" role="group" aria-label="Market">
            <span className="bg-white px-3 py-1 text-ink" aria-current="true">India</span>
            {saSwitch ? <Link href={saSwitch.href} className="px-3 py-1 text-white/80 hover:text-white">Saudi Arabia</Link> : null}
          </span>
        )}
      </div>
    </>
  );

  return <FooterFrame top={top} columns={columns} bottom={bottom} />;
}
