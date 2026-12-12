import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/industrial-websites.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('industrial-websites', 'en');

export default function Page() {
  return <SaServiceRoute id="industrial-websites" lang="en" />;
}
