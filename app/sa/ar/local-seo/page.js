import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/local-seo.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('local-seo', 'ar');

export default function Page() {
  return <SaServiceRoute id="local-seo" lang="ar" />;
}
