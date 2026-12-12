import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/b2b-lead-generation.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('b2b-lead-generation', 'ar');

export default function Page() {
  return <SaServiceRoute id="b2b-lead-generation" lang="ar" />;
}
