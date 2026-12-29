import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { Closing, Faqs, PageHead } from '@/components/Blocks';
import { PostRows } from '@/components/BlogList';
import { posts } from '@/lib/blog';
import { faqs } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Insights — Blog & FAQ',
  description:
    'Practical articles on ERP, cloud and security, plus answers to the questions businesses ask us most often.',
  alternates: { canonical: '/insights' },
  openGraph: {
    title: 'Insights — Blog & FAQ | Apex Intelligence',
    description:
      'Practical articles on ERP, cloud and security, plus answers to the questions businesses ask us most often.',
    url: '/insights',
  },
};

export default function Page() {
  return (
    <>
      <PageHead title="Notes from the team">Things we&apos;ve learned building software for businesses in Nashik and across India.</PageHead>
      <section id="blog" className="band"><div className="wrap">
        <div className="split-head"><h2>Latest from the blog</h2><Link className="more" href="/insights/blog">All articles <FiArrowRight aria-hidden /></Link></div>
        <PostRows items={posts.slice(0, 3)} />
      </div></section>
      <section id="faq" className="band tint"><div className="wrap two">
        <div><h2>Questions we get asked a lot</h2><p className="sub">Honest answers before you pick up the phone.</p><Link className="more" href="/insights/faq">Read the full FAQ <FiArrowRight aria-hidden /></Link></div>
        <Faqs items={faqs} />
      </div></section>
      <Closing />
    </>
  );
}
