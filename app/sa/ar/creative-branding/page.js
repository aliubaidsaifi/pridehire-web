import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/creative-branding.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('creative-branding', 'ar');

export default function Page() {
  return <SaServiceRoute id="creative-branding" lang="ar" />;
}
