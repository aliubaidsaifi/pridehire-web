import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/qr-menus.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('qr-menus', 'en');

export default function Page() {
  return <SaServiceRoute id="qr-menus" lang="en" />;
}
