import CityIndex, { cityIndexMetadata } from '@/components/CityIndex';

// Arabic DRAFT of the website-design city index (noindex while sa.ar is not live). Content: content/cities/index.js (SA_INDEX); the Arabic needs native review.
export const generateMetadata = () => cityIndexMetadata('web', 'ar');

export default function Page() {
  return <CityIndex indexKey="web" lang="ar" />;
}
