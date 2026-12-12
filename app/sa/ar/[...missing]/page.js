import { notFound } from 'next/navigation';

// Catch-all for URLs under this Saudi root layout that match no page: renders THIS segment's not-found.js (Saudi shell, Saudi phone, links inside /sa),
// instead of the India global 404. Real pages are static routes and always win over this one. Always a 404 with noindex.
export const metadata = { robots: { index: false, follow: false } };

export default function Missing() {
  notFound();
}
