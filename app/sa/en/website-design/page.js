import CityIndex, { cityIndexMetadata } from '@/components/CityIndex';

// Index of the Saudi website-design city pages (Al Khobar, Dammam, Dhahran). Content: content/cities/index.js (SA_INDEX).
export const generateMetadata = () => cityIndexMetadata('web', 'en');

export default function Page() {
  return <CityIndex indexKey="web" lang="en" />;
}
