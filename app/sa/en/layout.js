import '../../tokens.css'; // design tokens first (single source of truth), then the stylesheet that uses them
import '../../globals.css';
import RootShell from '@/components/RootShell';
import { plusJakarta } from '@/lib/fonts';
import { baseMetadata } from '@/lib/seo';

// Saudi English (en-SA). Root layout => <html lang="en-SA" dir="ltr">. Sibling of app/sa/ar (Arabic root layout; Arabic stays off until reviewed). Served under /sa/en (see the 301s from /sa in next.config.js).
// Pages render only when the render gate in lib/market-pages.js allows (local dev, or PH_SHOW_SA=1).
export const metadata = baseMetadata({ market: 'sa', locale: 'en' });
export const viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 };

export default function SaEnglishRootLayout({ children }) {
  return <RootShell market="sa" locale="en" fontClass={`${plusJakarta.variable} sa-brand`}>{children}</RootShell>;
}
