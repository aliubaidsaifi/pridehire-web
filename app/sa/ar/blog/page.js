import SaBlogIndex from '@/components/SaBlogIndex';
import { saPageMetadata } from '@/lib/sa-pages';

export const generateMetadata = async () => saPageMetadata('blog', 'ar');

export default function Page() {
  return <SaBlogIndex lang="ar" />;
}
