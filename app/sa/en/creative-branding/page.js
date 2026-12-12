import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/creative-branding.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('creative-branding', 'en');

export default function Page() {
  return <SaServiceRoute id="creative-branding" lang="en" />;
}
