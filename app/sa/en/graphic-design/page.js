import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/graphic-design.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('graphic-design', 'en');

export default function Page() {
  return <SaServiceRoute id="graphic-design" lang="en" />;
}
