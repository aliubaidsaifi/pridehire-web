import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/business-automation.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('business-automation', 'ar');

export default function Page() {
  return <SaServiceRoute id="business-automation" lang="ar" />;
}
