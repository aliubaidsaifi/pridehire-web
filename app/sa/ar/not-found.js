import NotFoundContent from '@/components/SaNotFoundContent';

export const metadata = { title: 'الصفحة غير موجودة', robots: { index: false, follow: false } }; // DRAFT Arabic (native review)

export default function NotFound() {
  return <NotFoundContent lang="ar" />;
}
