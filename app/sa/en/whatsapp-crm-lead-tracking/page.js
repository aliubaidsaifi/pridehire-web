import SaServiceRoute, { saServiceMetadata } from '@/components/SaServiceRoute';

// content/sa/whatsapp-crm-lead-tracking.json (en) + content/sa/services/*.js, rendered on the shared ServicePage template.
export const generateMetadata = () => saServiceMetadata('whatsapp-crm-lead-tracking', 'en');

export default function Page() {
  return <SaServiceRoute id="whatsapp-crm-lead-tracking" lang="en" />;
}
