import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { Closing, PageHead, Projects } from '@/components/Blocks';
import { Reveal } from '@/components/Motion';
import { tech } from '@/lib/home';

export const metadata: Metadata = {
  title: 'Our Work — Case Studies & Tech Stack',
  description:
    'Case studies and the technology stack behind Apex Intelligence projects across retail, construction, healthcare and manufacturing.',
  alternates: { canonical: '/products' },
  openGraph: {
    title: 'Our Work — Case Studies & Tech Stack | Apex Intelligence',
    description:
      'Case studies and the technology stack behind Apex Intelligence projects across retail, construction, healthcare and manufacturing.',
    url: '/products',
  },
};

export default function Page() {
  return (
    <>
      <PageHead title="Things we've built and shipped">Real projects for businesses in Nashik and across Maharashtra.</PageHead>
      <section className="band"><div className="wrap">
        <div className="split-head"><h2>Projects we&apos;ve delivered</h2><Link className="more" href="/products/case-studies">Read the case studies <FiArrowRight aria-hidden /></Link></div>
        <Projects />
      </div></section>
      <section className="band tint"><div className="wrap two">
        <div><h2>Tech we use</h2><p className="sub">Tools we&apos;ve actually shipped with, not just listed on a resume.</p><Link className="more" href="/products/tech-stack">See the full stack, and why <FiArrowRight aria-hidden /></Link></div>
        <Reveal><ul className="chips">{tech.map(x => <li key={x}>{x}</li>)}</ul></Reveal>
      </div></section>
      <Closing />
    </>
  );
}
