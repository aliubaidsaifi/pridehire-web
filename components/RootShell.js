import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import UtilityBar from '@/components/UtilityBar';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import { OrganizationSchema, WebsiteSchema } from '@/components/Schema';
import { GTMScript, GTMNoScript } from '@/components/Analytics';
import PageTracking from '@/components/PageTracking';
import AiReferrerTracking from '@/components/AiReferrerTracking';
import MarketBeacon from '@/components/MarketBeacon';
import { getLocale, getMarket, contactFor, waLink, ORG } from '@/lib/markets';
import { NAV } from '@/lib/site';
import S from '@/content/in/services';
import { saNav, saFooterStrings } from '@/lib/sa-nav';
import BRAND from '@/lib/brand';
import SiteWhatsApp from '@/components/SiteWhatsApp';
import { copyFor } from '@/lib/sa-home-copy';
import { arabicLogo } from '@/lib/brand-logo';

// Page names for the floating WhatsApp message: the service pages by path (other pages use the document title).
const WA_NAMES = Object.fromEntries(S.LIST.map((p) => [p.path, p.menuTitle || p.title]));

/**
 * The <html> document shared by every root layout. lang and dir come from lib/markets.js, so a locale's
 * language/direction is configured in one place. `fontClass` is the next/font variable class for that locale.
 */
export default function RootShell({ market = 'global', locale = 'en', fontClass = '', headExtra = null, children }) {
  const loc = getLocale(market, locale);
  const nav = market === 'sa' ? saNav(locale) : null; // Saudi service set + /sa links (null elsewhere)
  const mk = getMarket(market);
  const contact = contactFor(market);
  // Arabic hours line: wording needs the native review (listed in the master tracker). English comes from lib/markets.js.
  const hours = locale === 'ar' ? 'الأحد–الخميس 9–6 بتوقيت السعودية' : (mk.hoursLabel || getMarket('global').hoursLabel);
  const ar = locale === 'ar'; // Arabic labels for Facebook / Instagram are DRAFT (native review)
  const socials = [['linkedin', ar ? 'لينكدإن' : 'LinkedIn'], ['facebook', ar ? 'فيسبوك' : 'Facebook'], ['instagram', ar ? 'إنستغرام' : 'Instagram']].filter(([k]) => BRAND.social[k]).map(([k, label]) => ({ key: k, label, href: BRAND.social[k] })); // filled URLs only
  const saCopy = copyFor(locale === 'ar' ? 'ar' : 'en'); // Saudi floating-WhatsApp label and message (Arabic is a DRAFT, native review)
  const logoAr = market === 'sa' && locale === 'ar' ? arabicLogo() : null; // Arabic logo only on /sa/ar, and only once public/brand/logo-ar.png exists
  const footerStrings = market === 'sa' ? saFooterStrings(locale) : null; // Saudi footer + cookie banner labels, in the page language
  return (
    <html lang={loc.lang} dir={loc.dir} className={fontClass} style={{ '--font-display': 'var(--font-body)' }}>
      <head>
        {headExtra}
        <GTMScript />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <a href="#main" className="skip-link">{locale === 'ar' ? 'انتقل إلى المحتوى الرئيسي' : 'Skip to main content'}</a>
        <GTMNoScript />
        <PageTracking />
        <AiReferrerTracking />
        <MarketBeacon market={market} />
        <SmoothScroll>
          <OrganizationSchema logoPath={logoAr ? logoAr.src : undefined} />
          <WebsiteSchema inLanguage={market === 'sa' ? loc.lang : 'en'} />
          <UtilityBar phone={contact.phone} phoneDisplay={contact.display} email={ORG.email} hours={hours} socials={socials} />
          <Navbar market={market} whatsappHref={waLink(market)} saNav={nav} nav={NAV} serviceColumns={S.MENU} ctaLabel={BRAND.cta.nav} logoAr={logoAr} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer market={market} locale={locale} nav={nav} strings={footerStrings || {}} logoAr={logoAr} />
          {market === 'sa'
            ? <SiteWhatsApp base={`https://wa.me/${contact.whatsapp}`} fallback={saCopy.waFallback} label={saCopy.waLabel} greeting={saCopy.waGreeting} />
            : <SiteWhatsApp base={`https://wa.me/${contact.whatsapp}`} names={WA_NAMES} />}
          <CookieConsent strings={footerStrings} />
        </SmoothScroll>
      </body>
    </html>
  );
}
