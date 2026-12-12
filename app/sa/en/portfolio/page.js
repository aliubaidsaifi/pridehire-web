import SaPortfolioPage from '@/components/SaPortfolioPage';
import { saPageMetadata } from '@/lib/sa-pages';

export const generateMetadata = async () => saPageMetadata('portfolio', 'en');

export default function Page() {
  return <SaPortfolioPage lang="en" />;
}
