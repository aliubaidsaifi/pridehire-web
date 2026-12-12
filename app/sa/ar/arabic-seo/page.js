import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/arabic-seo.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('arabic-seo', 'ar');

export default function Page() {
  return <SaServiceRoute id="arabic-seo" lang="ar" />;
}
