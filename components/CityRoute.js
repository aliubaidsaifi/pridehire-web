import { notFound } from 'next/navigation';
import ServicePage from '@/components/ServicePage';
import { buildCityProps, copyOf, findInPage, findSaPage, inPages, saPages, pathOf } from '@/lib/city-pages';
import { buildMetadata } from '@/lib/seo';

// Thin helpers for the city landing page routes (content/cities/index.js). Each route file is a few lines:
//   India:  app/(global)/[city]/page.js            -> cityMetadata / CityPage with { market: 'in', path }
//   Saudi:  app/sa/{en,ar}/<service>/[city]/page.js -> { market: 'sa', service, city, lang }
export const inStaticParams = () => inPages().map((p) => ({ city: p.path.slice(1) }));
export const saStaticParams = (service) => saPages().filter((p) => p.paths.en.split('/')[3] === service).map((p) => ({ city: p.city }));

const resolve = async ({ params, market, service, lang }) => {
  const { city } = await params;
  return market === 'sa' ? findSaPage(service, city) : findInPage(`/${city}`);
};

export async function cityMetadata({ params, market = 'in', service, lang = 'en' }) {
  const p = await resolve({ params, market, service, lang });
  if (!p) return {};
  const c = copyOf(p, lang);
  return buildMetadata({ title: c.metaTitle || c.title, description: c.description, path: pathOf(p, lang), market: market === 'sa' ? 'sa' : 'global', locale: lang });
}

export default async function CityRoute({ params, market = 'in', service, lang = 'en' }) {
  const p = await resolve({ params, market, service, lang });
  if (!p) notFound();
  const props = buildCityProps(p, lang);
  if (!props) notFound();
  return <ServicePage {...props} />;
}
