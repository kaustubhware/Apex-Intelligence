import type { Metadata } from 'next';
import BlogList, { pageCount } from '@/components/BlogList';

interface Props { params: { page: string } }

/** Page 1 lives at /insights/blog, so numbered pages start at 2. */
export const dynamicParams = false;
export const generateStaticParams = () => Array.from({ length: pageCount - 1 }, (_, i) => ({ page: String(i + 2) }));
export const generateMetadata = ({ params }: Props): Metadata => ({
  title: `Blog, page ${params.page}`,
  description: 'Earlier articles on ERP, cloud cost, security, analytics and machine learning for Indian SMEs.',
  alternates: { canonical: `/insights/blog/page/${params.page}` },
});

export default function Page({ params }: Props) {
  return <BlogList page={Number(params.page)} />;
}
