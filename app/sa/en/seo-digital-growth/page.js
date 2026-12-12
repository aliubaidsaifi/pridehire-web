import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/seo-digital-growth.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('seo-digital-growth', 'en');

export default function Page() {
  return <SaServiceRoute id="seo-digital-growth" lang="en" />;
}
