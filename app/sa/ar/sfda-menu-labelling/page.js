import SaArticlePage from '@/components/SaArticlePage';
import { saPageMetadata } from '@/lib/sa-pages';

export const generateMetadata = async () => saPageMetadata('sfda-menu-labelling', 'ar');

export default function Page() {
  return <SaArticlePage id="sfda-menu-labelling" lang="ar" />;
}
