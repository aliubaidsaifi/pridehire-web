import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/performance-marketing-lead-generation.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('performance-marketing-lead-generation', 'en');

export default function Page() {
  return <SaServiceRoute id="performance-marketing-lead-generation" lang="en" />;
}
