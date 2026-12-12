import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/whatsapp-crm-lead-tracking.json (ar) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('whatsapp-crm-lead-tracking', 'ar');

export default function Page() {
  return <SaServiceRoute id="whatsapp-crm-lead-tracking" lang="ar" />;
}
