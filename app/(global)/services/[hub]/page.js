import { notFound } from 'next/navigation';
import ServicePage from '@/components/ServicePage';
import { buildMetadata } from '@/lib/seo';
import S from '@/content/in/services';

// Hub pages: /services/web-development, /services/graphic-design, /services/marketing, /services/branding. Content in content/in/services/*.js.
export const dynamicParams = false;
export function generateStaticParams() { return S.HUBS.map((h) => ({ hub: h.path.split('/')[2] })); }

const find = async (params) => S.BY_PATH[`/services/${(await params).hub}`];

export async function generateMetadata({ params }) {
  const p = await find(params);
  if (!p || p.kind !== 'hub') return {};
  return buildMetadata({ title: p.metaTitle, description: p.description, path: p.path });
}

export default async function HubPage({ params }) {
  const p = await find(params);
  if (!p || p.kind !== 'hub') notFound();
  return <ServicePage page={p} />;
}
