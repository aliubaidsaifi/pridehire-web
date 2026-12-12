import { notFound } from 'next/navigation';
import ServicePage from '@/components/ServicePage';
import { buildSaService } from '@/lib/sa-services';
import { loadRenderablePage, pageView } from '@/lib/market-pages';
import { buildMetadata } from '@/lib/seo';

// One Saudi service page or hub on the shared ServicePage template. Each route file is a thin wrapper:
//   export const generateMetadata = () => saServiceMetadata('web-development', 'en');
//   export default function Page() { return <SaServiceRoute id="web-development" lang="en" />; }
export function saServiceMetadata(id, lang) {
  const page = loadRenderablePage('sa', id, lang);
  if (!page) return {};
  const v = pageView(page, lang);
  return buildMetadata({ title: v.title, description: v.description, path: v.path, market: 'sa', locale: lang, absoluteTitle: true });
}

export default function SaServiceRoute({ id, lang }) {
  const props = buildSaService(id, lang);
  if (!props) notFound(); // not approved, or not allowed to render here
  return <ServicePage {...props} />;
}
