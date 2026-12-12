import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/industrial-websites.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('industrial-websites', 'ar');

export default function Page() {
  return <SaServiceRoute id="industrial-websites" lang="ar" />;
}
