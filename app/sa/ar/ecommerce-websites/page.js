import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/ecommerce-websites.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('ecommerce-websites', 'ar');

export default function Page() {
  return <SaServiceRoute id="ecommerce-websites" lang="ar" />;
}
