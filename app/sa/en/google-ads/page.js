import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/google-ads.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('google-ads', 'en');

export default function Page() {
  return <SaServiceRoute id="google-ads" lang="en" />;
}
