import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/business-automation.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('business-automation', 'en');

export default function Page() {
  return <SaServiceRoute id="business-automation" lang="en" />;
}
