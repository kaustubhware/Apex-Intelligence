import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { Closing, PageHead } from '@/components/Blocks';
import { Reveal } from '@/components/Motion';
import { contact } from '@/lib/site';
import { techPrinciples, techStack } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Tech Stack — What We Build With',
  description:
    'The frontend, backend, data, ML, cloud and integration tools Apex Intelligence uses, and the reasoning behind each choice.',
  alternates: { canonical: '/products/tech-stack' },
  openGraph: {
    title: 'Tech Stack | Apex Intelligence',
    description: 'What we build with, and why we picked each piece.',
    url: '/products/tech-stack',
  },
};

const handover = [
  'Source code in your repository',
  'Cloud and domain accounts in your name',
  'Environment and deployment documentation',
  'A recorded training session',
  'Runbooks for the likely failures',
  '30 days of free fixes',
];

export default function Page() {
  return (
    <>
      <PageHead title="What we build with and why" trail={[{ label: 'Work', href: '/products' }]}>No stack is right for everything. Here is what we reach for by default, what we reach for when the default is wrong, and the reasoning in both cases.</PageHead>
      <section className="band"><div className="wrap">
        <h2>How we choose</h2><p className="sub">Four rules that decide most of it. They are why our stack looks unexciting, which is the point.</p>
        <ul className="stages">{techPrinciples.map((p, i) => <li key={p.title}><Reveal delay={i * 80}><h3>{p.title}</h3><p>{p.body}</p></Reveal></li>)}</ul>
      </div></section>
      <section className="band tint"><div className="wrap">
        <h2>Everything we use in production</h2><p className="sub">If something is not on this list, we either have not needed it or would not recommend it to you.</p>
        <div className="tools">{techStack.map(g => <Reveal key={g.title}><h3>{g.title}</h3><p>{g.blurb}</p><ul>{g.items.map(t => <li key={t.name}><b>{t.name}</b><span>{t.note}</span></li>)}</ul></Reveal>)}</div>
      </div></section>
      <section className="dark-band"><div className="wrap two">
        <div>
          <h2>You own all of it</h2>
          <p className="sub">Every project ends with the code in your Git repository, the cloud accounts in your name, and no proprietary layer of ours sitting in the middle. If you decide to move to another team, nothing has to be asked of us first.</p>
          <p className="sub">That is deliberate. We would rather keep clients because the work is good than because leaving is expensive, which is also why 98% of AMC clients renew without being locked in.</p>
          <Link className="more" href="/products/case-studies">See it applied <FiArrowRight aria-hidden /></Link>
        </div>
        <ul className="ticks big-ticks">{handover.map(x => <li key={x}>{x}</li>)}</ul>
      </div></section>
      <Closing title="Not sure what your project needs?" text="Tell us the problem rather than the technology. Recommending the stack is our job." cta="Get a recommendation"><a className="more" href={contact.phoneHref}>{contact.phoneDisplay}</a></Closing>
    </>
  );
}
