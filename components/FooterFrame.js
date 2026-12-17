import Link from 'next/link';
import WhatsAppLink from '@/components/WhatsAppLink';

// The shared footer shell (India / global and Saudi): dark ink-900, a large call to action on top (optional), four columns, a bottom row and, at the very bottom, a giant
// outlined PRIDE HIRE wordmark spanning the container (decorative: aria-hidden). Content comes in as props, so each market keeps its own words, links and rules.
//   top      { heading, accent, primary: { href, label }, whatsapp: { href, label } } or null
//   columns  four React nodes (brand, services, company, areas)
//   bottom   React node for the bottom row (copyright, legal links, market switch)
export default function FooterFrame({ top = null, columns, bottom, wordmark = 'en' }) {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink-900 text-white">
      <div className="container-site">
        {top && (
          <div data-footer-band className="flex flex-col items-start justify-between gap-8 border-b border-white/15 py-16 lg:flex-row lg:items-end lg:py-24">
            <p className="h2 max-w-2xl text-white">{top.heading} <span className="text-accent">{top.accent}</span></p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href={top.primary.href} className="btn-primary">{top.primary.label}</Link>
              <WhatsAppLink href={top.whatsapp.href} location="footer_cta" className="btn border-white/30 text-white hover:border-white hover:bg-white/10">{top.whatsapp.label}</WhatsAppLink>
            </div>
          </div>
        )}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">{columns}</div>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 py-6 text-xs text-white/70 lg:flex-row lg:items-center">{bottom}</div>
        {wordmark === 'ar' ? (
          // Arabic pages: "برايد هاير" in IBM Plex Sans Arabic Bold (the page font), same outline and colour. direction rtl + text-anchor middle at x=50% keeps it centred and on screen;
          // textLength (spacingAndGlyphs, ~13% scale) fills the width like the English one and never inserts gaps, so the letters stay joined. Natural width at 280px is about 1030.
          <svg data-wordmark="ar" viewBox="0 0 1200 440" className="ph-wordmark pb-6 pt-2" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
            <text x="50%" y="320" textAnchor="middle" direction="rtl" textLength="1160" lengthAdjust="spacingAndGlyphs" fill="none" strokeWidth="2" className="stroke-ink-700" fontSize={280} fontWeight={700} style={{ fontFamily: "'Plex AR', var(--font-body), system-ui, sans-serif" }}>برايد هاير</text>
          </svg>
        ) : (
          <svg data-wordmark="en" viewBox="0 0 1200 170" className="ph-wordmark pb-6 pt-2" style={{ direction: 'ltr' }} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
            <text x="0" y="150" textLength="1200" lengthAdjust="spacingAndGlyphs" fill="none" strokeWidth="2" className="stroke-ink-700" fontSize={190} fontWeight={700}>PRIDE HIRE</text>
          </svg>
        )}
      </div>
    </footer>
  );
}

export const FooterHeading = ({ children, className = '' }) => <p className={`flex h-10 items-center font-display text-xs font-semibold uppercase tracking-wider text-white ${className}`}>{children}</p>;
export const footerLink = 'text-sm text-white/70 transition-colors hover:text-white';
