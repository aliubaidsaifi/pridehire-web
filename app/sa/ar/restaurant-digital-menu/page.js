import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/restaurant-digital-menu.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('restaurant-digital-menu', 'ar');

export default function Page() {
  return <SaServiceRoute id="restaurant-digital-menu" lang="ar" />;
}
