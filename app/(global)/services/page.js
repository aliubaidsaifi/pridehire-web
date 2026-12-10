import ServicePage from '@/components/ServicePage';
import { buildMetadata } from '@/lib/seo';
import S from '@/content/in/services';

// Services overview: the four hubs. Content in content/in/services/index.js.
export const metadata = buildMetadata({ title: S.OVERVIEW.metaTitle, description: S.OVERVIEW.description, path: S.OVERVIEW.path });

export default function ServicesPage() {
  return <ServicePage page={S.OVERVIEW} />;
}
