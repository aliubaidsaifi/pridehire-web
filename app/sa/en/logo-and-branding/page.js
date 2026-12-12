import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/logo-and-branding.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('logo-and-branding', 'en');

export default function Page() {
  return <SaServiceRoute id="logo-and-branding" lang="en" />;
}
