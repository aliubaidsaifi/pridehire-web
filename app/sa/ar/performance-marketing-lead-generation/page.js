import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/performance-marketing-lead-generation.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('performance-marketing-lead-generation', 'ar');

export default function Page() {
  return <SaServiceRoute id="performance-marketing-lead-generation" lang="ar" />;
}
