import { notFound } from 'next/navigation';
import ServicePage from '@/components/ServicePage';
import { buildMetadata } from '@/lib/seo';
import S from '@/content/in/services';

// Sub-service pages, e.g. /services/marketing/seo. Only pages with real content exist (content/in/services/index.js).
export const dynamicParams = false;
export function generateStaticParams() { return S.LIST.filter((p) => p.kind === 'sub').map((p) => { const [, , hub, sub] = p.path.split('/'); return { hub, sub }; }); }

const find = async (params) => { const { hub, sub } = await params; return S.BY_PATH[`/services/${hub}/${sub}`]; };

export async function generateMetadata({ params }) {
  const p = await find(params);
  if (!p || p.kind !== 'sub') return {};
  return buildMetadata({ title: p.metaTitle, description: p.description, path: p.path });
}

export default async function SubServicePage({ params }) {
  const p = await find(params);
  if (!p || p.kind !== 'sub') notFound();
  return <ServicePage page={p} />;
}
