import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/ecommerce-websites.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('ecommerce-websites', 'en');

export default function Page() {
  return <SaServiceRoute id="ecommerce-websites" lang="en" />;
}
