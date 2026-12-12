import NotFoundContent from '@/components/SaNotFoundContent';

export const metadata = { title: 'Page not found', robots: { index: false, follow: false } };

export default function NotFound() {
  return <NotFoundContent lang="en" />;
}
