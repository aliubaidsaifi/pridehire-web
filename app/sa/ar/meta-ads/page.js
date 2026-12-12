import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/meta-ads.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('meta-ads', 'ar');

export default function Page() {
  return <SaServiceRoute id="meta-ads" lang="ar" />;
}
