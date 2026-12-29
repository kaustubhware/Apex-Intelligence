import type { Metadata } from 'next';
import BlogList from '@/components/BlogList';

export const metadata: Metadata = {
  title: 'Blog — Notes From the Team',
  description:
    'Practical writing on ERP, cloud cost, security, analytics and machine learning for Indian SMEs — from the people doing the work.',
  alternates: { canonical: '/insights/blog' },
  openGraph: {
    title: 'Blog | Apex Intelligence',
    description: 'Practical writing on ERP, cloud, security and analytics for Indian SMEs.',
    url: '/insights/blog',
  },
};

export default function Page() {
  return <BlogList page={1} />;
}
