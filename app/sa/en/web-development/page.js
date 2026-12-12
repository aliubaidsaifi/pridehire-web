import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/web-development.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('web-development', 'en');

export default function Page() {
  return <SaServiceRoute id="web-development" lang="en" />;
}
