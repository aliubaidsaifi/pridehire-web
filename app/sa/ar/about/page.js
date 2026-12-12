import SaAboutPage from '@/components/SaAboutPage';
import { saPageMetadata } from '@/lib/sa-pages';

export const generateMetadata = async () => saPageMetadata('about', 'ar');

export default function Page() {
  return <SaAboutPage lang="ar" />;
}
