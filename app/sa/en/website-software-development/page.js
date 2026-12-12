import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/website-software-development.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('website-software-development', 'en');

export default function Page() {
  return <SaServiceRoute id="website-software-development" lang="en" />;
}
