import Link from 'next/link';
import { posts } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { Closing, JsonLd, PageHead } from './Blocks';
import { Reveal } from './Motion';

export const PAGE_SIZE = 6;
export const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
const href = (n: number) => (n === 1 ? '/insights/blog' : `/insights/blog/page/${n}`);

/** One page of articles. New posts in lib/blog.ts add pages automatically. */
export default function BlogList({ page }: { page: number }) {
  const shown = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Blog', name: `${siteConfig.name} Blog`, url: `${siteConfig.url}/insights/blog`,
        blogPost: shown.map(p => ({ '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.date, author: { '@type': 'Organization', name: siteConfig.name } })),
      }} />
      <PageHead title="Notes from the team" trail={[{ label: 'Insights', href: '/insights' }]}>What we have learned building software for businesses in Nashik and across Maharashtra. Just the things we end up explaining on calls.</PageHead>
      <section className="band"><div className="wrap">
        <h2>{page === 1 ? 'Most recent' : `Earlier articles, page ${page}`}</h2>
        <PostRows items={shown} />
        {pageCount > 1 && (
          <nav className="pager" aria-label="Blog pages">
            {Array.from({ length: pageCount }, (_, i) => i + 1).map(n => <Link key={n} href={href(n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined}>{n}</Link>)}
          </nav>
        )}
      </div></section>
      <Closing title="Got a question one of these does not answer?" text="Ask it directly. We would rather have the conversation than write another article about it." cta="Ask us"><Link className="more" href="/insights/faq">Read the FAQ</Link></Closing>
    </>
  );
}

export function PostRows({ items }: { items: typeof posts }) {
  return (
    <div className="posts">
      {items.map(p => (
        <Reveal key={p.id}><article><div><time dateTime={p.date}>{p.displayDate}</time><span>{p.readTime}</span></div><h3>{p.title}</h3><p>{p.excerpt}</p></article></Reveal>
      ))}
    </div>
  );
}
