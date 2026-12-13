import CityRoute, { cityMetadata, saStaticParams } from '@/components/CityRoute';

// Saudi city landing page (ar): /sa/ar/restaurant-digital-menu/<al-khobar|dammam|dhahran>. Content: content/cities/index.js. Arabic is a DRAFT (noindex while sa.ar is not live).
export const dynamicParams = false;
export const generateStaticParams = () => saStaticParams('restaurant-digital-menu');
export const generateMetadata = ({ params }) => cityMetadata({ params, market: 'sa', service: 'restaurant-digital-menu', lang: 'ar' });

export default function Page({ params }) {
  return <CityRoute params={params} market="sa" service="restaurant-digital-menu" lang="ar" />;
}
