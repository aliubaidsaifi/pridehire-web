import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/seo-digital-growth.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('seo-digital-growth', 'ar');

export default function Page() {
  return <SaServiceRoute id="seo-digital-growth" lang="ar" />;
}
