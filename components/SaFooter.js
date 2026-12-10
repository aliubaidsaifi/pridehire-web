import Link from 'next/link';
import Logo from '@/components/Logo';
import { SITE } from '@/lib/site';
import { PHONES, waLink } from '@/lib/markets';
import CookieSettingsLink from '@/components/CookieSettingsLink';
import { copyFor } from '@/lib/sa-home-copy';
import FooterFrame, { FooterHeading, footerLink } from '@/components/FooterFrame';

// Saudi footer: same structure, spacing and sizes as the India Footer (brand + CTA, Explore, Contact, Follow us, bottom bar), but
// - every label comes from content/sa/footer.json in the page language (so Arabic pages get an Arabic footer),
// - links go only to /sa pages (plus the shared Privacy / Terms pages),
// - it shows NO office / address, NO registration (Udyam) line and NO India number: the Saudi copy rules forbid office and registration wording.
const SOCIAL = [
  { label: 'WhatsApp', icon: <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2s-.8.9-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4z M12 3.8a8.2 8.2 0 016.6 13l.2.3-.9 3.1-3.2-.8-.3.2A8.2 8.2 0 013.8 12 8.2 8.2 0 0112 3.8z" /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/pride-hire/', icon: <path d="M6.94 5a1.94 1.94 0 11-3.88 0 1.94 1.94 0 013.88 0zM3.5 8.5h3.9V21H3.5zM10 8.5h3.7v1.7h.05c.52-.98 1.8-2 3.7-2 3.95 0 4.68 2.6 4.68 6V21h-3.9v-5.3c0-1.26-.02-2.9-1.76-2.9-1.77 0-2.04 1.38-2.04 2.8V21H10z" /> },
];

export default function SaFooter({ nav, strings = {} }) {
  const S = (k, d) => (strings[k] != null ? strings[k] : d);
  const year = new Date().getFullYear();
  // Company, the four approved categories (when their hubs render; else the individual services), Blog, Contact
  const links = [nav.company, nav.services, ...(nav.categories && nav.categories.length ? nav.categories : nav.items), nav.blog, nav.contact].filter(Boolean);
  const legal = 'link-underline hover:text-white';
  // Same dark shell and heading band as the global footer (FooterFrame).
  const columns = (
    <>
      <div className="flex flex-col items-start">
        <Logo href={nav.homeHref} dark />
        {nav.cta && <Link href={nav.cta.href} className="btn-primary mt-6 whitespace-nowrap">{nav.cta.label}</Link>}
      </div>
      <nav aria-label={S('footer.explore', 'Explore')}>
        <FooterHeading>{S('footer.explore', 'Explore')}</FooterHeading>
        <ul className="mt-3 space-y-3">{links.map((l) => <li key={l.href}><Link href={l.href} className={footerLink}>{l.label}</Link></li>)}</ul>
      </nav>
      <div className="space-y-3">
        <FooterHeading>{S('footer.contact', 'Contact')}</FooterHeading>
        <a href={`mailto:${SITE.contactEmail}`} className="link-underline mt-2 block text-sm text-white">{SITE.contactEmail}</a>
        <p className="text-sm text-white/70">
          <span className="text-xs font-semibold uppercase tracking-wider text-white">{S('footer.phone', 'Saudi Arabia')}</span>
          <br />
          <a href={`tel:${PHONES.SA.e164}`} dir="ltr" className="link-underline inline-block text-white">{PHONES.SA.display}</a>
        </p>
      </div>
      <div>
        <FooterHeading>{S('footer.follow', 'Follow us')}</FooterHeading>
        <div className="mt-5 flex gap-2">
          {SOCIAL.map((s) => (
            <a key={s.label} href={s.label === 'WhatsApp' ? waLink('sa') : s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
              className="grid h-9 w-9 place-items-center rounded-pill border border-white/25 text-white transition-colors hover:bg-white hover:text-ink">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>{s.icon}</svg>
            </a>
          ))}
        </div>
      </div>
    </>
  );
  const bottom = (
    <>
      <p><span dir="ltr" className="inline-block">© {year} {SITE.name}.</span> {S('footer.rights', 'All rights reserved.')}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <Link href="/privacy" className={legal}>{S('footer.privacy', 'Privacy')}</Link>
        <Link href="/terms" className={legal}>{S('footer.terms', 'Terms')}</Link>
        <CookieSettingsLink label={String(nav.homeHref || '').startsWith('/sa/ar') ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie settings'} />
      </div>
    </>
  );
  const ar = String(nav.homeHref || '').startsWith('/sa/ar');
  const C = copyFor(ar ? 'ar' : 'en'); // the heading band's Arabic is a DRAFT (needs native review; listed in the Arabic review package via lib/sa-home-copy.js)
  const top = nav.cta ? { heading: C.footHeading, accent: C.footAccent, primary: nav.cta, whatsapp: { href: waLink('sa'), label: C.footWa } } : null;
  return <FooterFrame top={top} columns={columns} bottom={bottom} />;
}
