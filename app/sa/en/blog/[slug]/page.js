import SaPostPage, { saPostMetadata } from '@/components/SaPostPage';
import { saPosts } from '@/lib/sa-posts';

// Saudi English blog posts (content/blog/*.mdx with `market: sa`). English only; there is no /sa/ar/blog/<slug>.
export const dynamicParams = false;
export const generateStaticParams = () => saPosts().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }) { return saPostMetadata((await params).slug); }

export default async function Page({ params }) {
  return <SaPostPage slug={(await params).slug} />;
}
