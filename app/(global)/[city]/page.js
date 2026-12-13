import CityRoute, { cityMetadata, inStaticParams } from '@/components/CityRoute';

// India city landing pages, served at the top level: /website-design-muzaffarnagar, /website-design-meerut, /graphic-design-muzaffarnagar, /digital-marketing-muzaffarnagar.
// Content: content/cities/index.js. Anything else under /[city] is a 404 (dynamicParams = false).
export const dynamicParams = false;
export const generateStaticParams = inStaticParams;
export const generateMetadata = ({ params }) => cityMetadata({ params, market: 'in' });

export default function Page({ params }) {
  return <CityRoute params={params} market="in" />;
}
