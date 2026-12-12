import SaArticlePage from '@/components/SaArticlePage';
import { saPageMetadata } from '@/lib/sa-pages';

export const generateMetadata = async () => saPageMetadata('ai-visibility', 'ar');

export default function Page() {
  return <SaArticlePage id="ai-visibility" lang="ar" />;
}
