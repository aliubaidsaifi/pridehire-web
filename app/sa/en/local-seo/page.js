import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/local-seo.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('local-seo', 'en');

export default function Page() {
  return <SaServiceRoute id="local-seo" lang="en" />;
}
