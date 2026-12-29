import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { Closing, PageHead } from '@/components/Blocks';
import { Reveal } from '@/components/Motion';
import { contact } from '@/lib/site';
import { caseStudies } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Case Studies — Work We Have Shipped',
  description:
    'Six projects across retail, e-commerce, construction, manufacturing, hospitality and healthcare — the problem, the approach and what changed.',
  alternates: { canonical: '/products/case-studies' },
  openGraph: {
    title: 'Case Studies | Apex Intelligence',
    description:
      'Six projects across retail, e-commerce, construction, manufacturing, hospitality and healthcare.',
    url: '/products/case-studies',
  },
};

export default function Page() {
  return (
    <>
      <PageHead title="What we built and what changed" trail={[{ label: 'Work', href: '/products' }]}>Six projects, described the way we would describe them to you on a call: the problem, what we did, and what was different afterwards.</PageHead>
      <section className="band"><div className="wrap two">
        <h2>Sectors, not logos</h2>
        <p className="lead">Most of this is internal software, and the businesses would rather not publish how their operations run. Sector, scale and outcome are real; the names are withheld. We are happy to arrange a reference call.</p>
      </div></section>
      <div className="wrap">
        {caseStudies.map(c => (
          <article key={c.id} id={c.id} className="case">
            <p className="case-top"><b>{c.sector}</b><span>{c.place}</span></p>
            <h2>{c.title}</h2>
            <div className="case-in">
              <Reveal className="case-copy">
                <div><h3>The problem</h3><p>{c.challenge}</p></div>
                <div><h3>What we did</h3><p>{c.approach}</p></div>
                <div><h3>What changed</h3><p>{c.outcome}</p></div>
              </Reveal>
              <Reveal delay={90}>
                <dl className="gains">{c.results.map(r => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>
                <ul className="chips">{c.stack.map(x => <li key={x}>{x}</li>)}</ul>
                <Link className="more" href={c.service.href}>{c.service.label} <FiArrowRight aria-hidden /></Link>
              </Reveal>
            </div>
          </article>
        ))}
      </div>
      <Closing title="Want to talk to one of them?" text="We can usually arrange a reference call with a client in your sector. Ask when you get in touch." cta="Start a project"><a className="more" href={contact.phoneHref}>{contact.phoneDisplay}</a></Closing>
    </>
  );
}
