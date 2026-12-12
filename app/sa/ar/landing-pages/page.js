import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/landing-pages.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('landing-pages', 'ar');

export default function Page() {
  return <SaServiceRoute id="landing-pages" lang="ar" />;
}
