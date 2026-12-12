import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/web-development.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('web-development', 'ar');

export default function Page() {
  return <SaServiceRoute id="web-development" lang="ar" />;
}
