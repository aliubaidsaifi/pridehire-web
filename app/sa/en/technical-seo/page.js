import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/technical-seo.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('technical-seo', 'en');

export default function Page() {
  return <SaServiceRoute id="technical-seo" lang="en" />;
}
