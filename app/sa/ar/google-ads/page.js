import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/google-ads.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('google-ads', 'ar');

export default function Page() {
  return <SaServiceRoute id="google-ads" lang="ar" />;
}
