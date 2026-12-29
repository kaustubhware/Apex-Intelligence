import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/Blocks';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist or has been moved.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found">The page you&apos;re looking for doesn&apos;t exist or has been moved.</PageHead>
      <div className="wrap band"><div className="row" style={{ marginTop: 0 }}><Link href="/" className="btn big">Back to home</Link><Link href="/contact" className="btn big ghost">Contact us</Link></div></div>
    </>
  );
}
