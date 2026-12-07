import { notFound } from 'next/navigation';
import SaHomePage from '@/components/SaHomePage';
import { loadRenderablePage, pageView, homeView } from '@/lib/market-pages';
import { buildMetadata } from '@/lib/seo';

const ID = 'hub'; // content/sa/hub.json (ARABIC DRAFT: a 404 in any production build until a native reviewer has reviewed it and the owner has approved it)

export async function generateMetadata() {
  const page = loadRenderablePage('sa', ID, 'ar');
  if (!page) return {};
  const v = pageView(page, 'ar');
  return buildMetadata({ title: v.title, description: v.description, path: v.path, market: 'sa', locale: 'ar', absoluteTitle: true });
}

export default function Page() {
  const page = loadRenderablePage('sa', ID, 'ar');
  if (!page) notFound(); // not approved, or not allowed to render here
  const view = homeView(page, 'ar'); // strict parse of the homepage fields
  if (!view) notFound(); // any required homepage field missing or malformed: fail closed
  return <SaHomePage view={view} lang="ar" />;
}
