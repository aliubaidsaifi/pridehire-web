import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/qr-menus.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('qr-menus', 'ar');

export default function Page() {
  return <SaServiceRoute id="qr-menus" lang="ar" />;
}
