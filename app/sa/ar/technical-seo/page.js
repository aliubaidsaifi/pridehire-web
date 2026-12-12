import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/technical-seo.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('technical-seo', 'ar');

export default function Page() {
  return <SaServiceRoute id="technical-seo" lang="ar" />;
}
