import SaPricingPage from '@/components/SaPricingPage';
import { saPageMetadata } from '@/lib/sa-pages';

export const generateMetadata = async () => saPageMetadata('pricing', 'en');

export default function Page() {
  return <SaPricingPage lang="en" />;
}
