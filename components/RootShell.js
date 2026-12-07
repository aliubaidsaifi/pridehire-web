import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import UtilityBar from '@/components/UtilityBar';
import Footer from '@/components/Footer';
import SaFooter from '@/components/SaFooter';
import CookieConsent from '@/components/CookieConsent';
import { OrganizationSchema, WebsiteSchema } from '@/components/Schema';
import { GTMScript, GTMNoScript } from '@/components/Analytics';
import PageTracking from '@/components/PageTracking';
import AiReferrerTracking from '@/components/AiReferrerTracking';
import MarketBeacon from '@/components/MarketBeacon';
import { getLocale, getMarket, contactFor, waLink, ORG } from '@/lib/markets';
import { NAV, SERVICES } from '@/lib/site';
import { saNav, saFooterStrings } from '@/lib/sa-nav';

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
  const barLabels = { linkedin: locale === 'ar' ? 'لينكدإن' : 'LinkedIn' };
  const linkedin = ORG.sameAs.find((u) => u.includes('linkedin.com')) || null;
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
          <OrganizationSchema />
          <WebsiteSchema inLanguage={market === 'sa' ? loc.lang : 'en'} />
          <UtilityBar phone={contact.phone} phoneDisplay={contact.display} email={ORG.email} hours={hours} linkedin={linkedin} labels={barLabels} />
          <Navbar market={market} whatsappHref={waLink(market)} saNav={nav} nav={NAV} services={SERVICES.map((s) => ({ slug: s.slug, title: s.title, outcome: s.outcome }))} ctaLabel="Get Free Audit" />
          <main id="main" tabIndex={-1}>{children}</main>
          {nav ? <SaFooter nav={nav} strings={footerStrings} /> : <Footer market={market} locale={locale} saNav={nav} />}
          <CookieConsent strings={footerStrings} />
        </SmoothScroll>
      </body>
    </html>
  );
}
