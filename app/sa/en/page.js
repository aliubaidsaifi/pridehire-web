import { notFound } from 'next/navigation';
import SaHomePage from '@/components/SaHomePage';
import { loadRenderablePage, pageView, homeView } from '@/lib/market-pages';
import { buildMetadata } from '@/lib/seo';

const ID = 'hub'; // content/sa/hub.json

export async function generateMetadata() {
  const page = loadRenderablePage('sa', ID, 'en');
  if (!page) return {};
  const v = pageView(page, 'en');
  return buildMetadata({ title: v.title, description: v.description, path: v.path, market: 'sa', locale: 'en', absoluteTitle: true });
}

export default function Page() {
  const page = loadRenderablePage('sa', ID, 'en');
  if (!page) notFound(); // gate closed, text not approved, or not allowed to render here
  const view = homeView(page, 'en'); // strict parse of the homepage fields
  if (!view) notFound(); // any required homepage field missing or malformed: fail closed
  return <SaHomePage view={view} lang="en" />;
}
