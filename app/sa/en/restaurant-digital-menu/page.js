import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/restaurant-digital-menu.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('restaurant-digital-menu', 'en');

export default function Page() {
  return <SaServiceRoute id="restaurant-digital-menu" lang="en" />;
}
