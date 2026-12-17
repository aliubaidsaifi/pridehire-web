import Link from 'next/link';
import CookieSettingsLink from '@/components/CookieSettingsLink';
import Logo from '@/components/Logo';
import FooterFrame, { FooterHeading, footerLink } from '@/components/FooterFrame';
import FooterContact from '@/components/FooterContact';
import { SITE } from '@/lib/site';
import { waLink, ORG, PHONES } from '@/lib/markets';
import { saFooterLink } from '@/lib/sa-links';
import { inFooterLink } from '@/lib/in-links';
import S from '@/content/in/services';
import Icon from '@/components/Icons';
import BRAND from '@/lib/brand';
import { copyFor } from '@/lib/sa-home-copy';
import { cityFooterLinks } from '@/lib/city-pages';

// Global / India footer (docs/design/SERVICE-PAGE-BRIEF.md): a large call to action, four columns (brand + contact, Services, Company, Areas we serve), the legal row with the
// market switch, and the giant outlined wordmark (FooterFrame). The Saudi pages (/sa/en, /sa/ar) use THIS footer with a Saudi branch (market="sa" + nav + strings): same layout, spacing and sizes, but Saudi labels in the page language, links only to /sa pages,
// the Saudi phone, no Udyam/registration line and no office or address (the Saudi copy rules forbid them). Staged inbound links stay gated (lib/sa-links.js, lib/in-links.js).
const COMPANY = [
  { label: 'About', href: '/about' }, { label: 'Portfolio', href: '/portfolio' }, { label: 'Pricing', href: '/pricing' }, { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }, { label: 'Free audit', href: '/free-audit' },
];
// WhatsApp always; LinkedIn / Facebook / Instagram only when their URL is filled in lib/brand.js (no empty or "#" links).
const SOCIAL = [{ label: 'WhatsApp', href: null, icon: 'whatsapp' }, ...[['LinkedIn', 'linkedin'], ['Facebook', 'facebook'], ['Instagram', 'instagram']].filter(([, k]) => BRAND.social[k]).map(([label, k]) => ({ label, href: BRAND.social[k], icon: k }))];

export default function Footer({ market = 'global', nav = null, strings = {}, logoAr = null }) {
  if (market === 'sa' && nav) return <SaudiFooter nav={nav} strings={strings} logoAr={logoAr} />;
  const inSwitch = inFooterLink({ market: 'global', locale: 'en' });
  const saSwitch = saFooterLink({ market: 'global', locale: 'en' });
  const locations = cityFooterLinks({ market: 'global', locale: 'en' });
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
      {locations && (
          <>
            <FooterHeading className="mt-8">{locations.heading}</FooterHeading>
            <ul className="mt-3 space-y-3">{locations.groups[0].items.map((l) => <li key={l.href}><Link href={l.href} className={footerLink}>{l.label}</Link></li>)}</ul>
          </>
        )}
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

// ---- Saudi branch. Same FooterFrame, same four columns (brand + contact, Services, Company, Areas we serve) and legal row as the India footer.
function SaudiFooter({ nav, strings, logoAr = null }) {
  const ar = String(nav.homeHref || '').startsWith('/sa/ar');
  const c = copyFor(ar ? 'ar' : 'en'); // layout labels; the Arabic is a DRAFT for the native review (lib/sa-home-copy.js)
  const S = (k, d) => (strings[k] != null ? strings[k] : d);
  const wa = waLink('sa');
  const socials = [{ label: 'WhatsApp', href: wa, icon: 'whatsapp' }, ...[['LinkedIn', 'linkedin'], ['Facebook', 'facebook'], ['Instagram', 'instagram']].filter(([, k]) => BRAND.social[k]).map(([label, k]) => ({ label, href: BRAND.social[k], icon: k }))];
  const services = nav.categories && nav.categories.length ? nav.categories : nav.items;
  const company = [nav.company, nav.portfolio, nav.pricing, nav.blog, nav.contact].filter(Boolean);
  const areas = [c.area1, c.area2, c.area3];
  const locations = cityFooterLinks({ market: 'sa', locale: ar ? 'ar' : 'en' });
  const year = BRAND.copyrightYear();
  const legal = 'link-underline hover:text-white';
  const top = nav.cta ? { heading: c.footHeading, accent: c.footAccent, primary: nav.cta, whatsapp: { href: wa, label: c.footWa } } : null;

  const columns = (
    <>
      <div>
        <Logo href={nav.homeHref} dark ar={ar ? logoAr : null} />
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">{c.footAbout}</p>
        <div className="mt-6 space-y-3">
          <p className="text-sm text-white/70">
            <span className="text-xs font-semibold uppercase tracking-wider text-white">{S('footer.phone', c.footSaudi)}</span>
            <br />
            <a href={`tel:${PHONES.SA.e164}`} dir="ltr" className="link-underline inline-block text-white">{PHONES.SA.display}</a>
          </p>
          <a href={`mailto:${SITE.contactEmail}`} className="link-underline block text-sm text-white">{SITE.contactEmail}</a>
        </div>
        <div className="mt-6 flex gap-2">
          {socials.map((x) => (
            <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label}
              className="grid h-9 w-9 place-items-center rounded-pill border border-white/25 text-white transition-colors hover:bg-white hover:text-ink">
              <Icon name={x.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <nav aria-label={c.footServices}>
        <FooterHeading>{c.footServices}</FooterHeading>
        <ul className="mt-3 space-y-3">{services.map((l) => <li key={l.href}><Link href={l.href} className={footerLink}>{l.label}</Link></li>)}</ul>
      </nav>
      <nav aria-label={c.footCompany}>
        <FooterHeading>{c.footCompany}</FooterHeading>
        <ul className="mt-3 space-y-3">{company.map((l) => <li key={l.href}><Link href={l.href} className={footerLink}>{l.label}</Link></li>)}</ul>
      </nav>
      <div>
        <FooterHeading>{c.areasEyebrow}</FooterHeading>
        <ul className="mt-3 space-y-3">{areas.map((a) => <li key={a} className="py-0.5 text-sm text-white/70">{a}</li>)}</ul>
      {locations && (
          <>
            <FooterHeading className="mt-8">{locations.heading}</FooterHeading>
            <ul className="mt-3 space-y-3">{locations.groups[0].items.map((l) => <li key={l.href}><Link href={l.href} className={footerLink}>{l.label}</Link></li>)}</ul>
          </>
        )}
      </div>
    </>
  );

  const bottom = (
    <>
      <p>{ar ? <span>© {year} برايد هاير.</span> : <span dir="ltr" className="inline-block">© {year} {SITE.name}.</span>} {S('footer.rights', 'All rights reserved.')}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link href="/privacy" className={legal}>{S('footer.privacy', 'Privacy')}</Link>
        <Link href="/terms" className={legal}>{S('footer.terms', 'Terms')}</Link>
        <CookieSettingsLink label={c.cookieSettings} />
        <span className="inline-flex items-center overflow-hidden rounded-pill border border-white/25 text-xs font-semibold" role="group" aria-label={c.footMarket}>
          <Link href="/" className="px-3 py-1 text-white/80 hover:text-white">{c.footIndia}</Link>
          <span className="bg-white px-3 py-1 text-ink" aria-current="true">{c.footSaudi}</span>
        </span>
      </div>
    </>
  );
  return <FooterFrame top={top} columns={columns} bottom={bottom} wordmark={ar ? 'ar' : 'en'} />;
}
