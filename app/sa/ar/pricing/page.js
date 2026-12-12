import SaPricingPage from '@/components/SaPricingPage';
import { saPageMetadata } from '@/lib/sa-pages';

export const generateMetadata = async () => saPageMetadata('pricing', 'ar');

export default function Page() {
  return <SaPricingPage lang="ar" />;
}
