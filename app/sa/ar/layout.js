import '../../tokens.css'; // design tokens first (single source of truth), then the stylesheet that uses them
import '../../globals.css';
import RootShell from '@/components/RootShell';
import './plex-arabic.css';
import { baseMetadata } from '@/lib/seo';

// Saudi Arabic (ar-SA, RTL). Root layout => <html lang="ar-SA" dir="rtl">. The Arabic font (IBM Plex Sans Arabic) is self-hosted from /fonts (see ./plex-arabic.css) so that
// ONLY these pages preload it: the two most used files are preloaded below. (With next/font every page on the site preloaded all 8 Arabic font files.)
export const metadata = baseMetadata({ market: 'sa', locale: 'ar' });
export const viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 };

export default function SaArabicRootLayout({ children }) {
  const PRELOAD = ['/fonts/plex-ar-400-arabic.woff2', '/fonts/plex-ar-700-arabic.woff2'].map((href) => (
    <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
  ));
  return <RootShell market="sa" locale="ar" fontClass="font-plex-ar sa-brand" headExtra={PRELOAD}>{children}</RootShell>;
}
