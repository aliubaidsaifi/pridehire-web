import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/b2b-lead-generation.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('b2b-lead-generation', 'en');

export default function Page() {
  return <SaServiceRoute id="b2b-lead-generation" lang="en" />;
}
