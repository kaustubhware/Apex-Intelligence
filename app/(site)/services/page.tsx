import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { Closing, PageHead } from '@/components/Blocks';
import { Reveal } from '@/components/Motion';
import ServiceArt from '@/components/ServiceArt';
import { serviceCards } from '@/lib/home';

export const metadata: Metadata = {
  title: 'Services — Web Dev, ERP, ML, Analytics & More',
  description:
    'Web development, ERP systems, machine learning, data analytics, cloud & DevOps, and AMC support. All in-house, all from Nashik.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services — Web Dev, ERP, ML, Analytics & More | Apex Intelligence',
    description:
      'Web development, ERP systems, machine learning, data analytics, cloud & DevOps, and AMC support. All in-house, all from Nashik.',
    url: '/services',
  },
};

export default function Page() {
  return (
    <>
      <PageHead title="What we build and how we do it">Web, ERP, ML, analytics, cloud, and maintenance. All in-house, all from Nashik.</PageHead>
      <div className="wrap svc-list">
        {serviceCards.map(s => (
          <section key={s.slug} id={s.slug} className="svc">
            <Reveal className="svc-art"><ServiceArt id={s.art} /></Reveal>
            <Reveal delay={80}><h2>{s.name}</h2><p className="sub">{s.text}</p><ul className="ticks">{s.items.map(t => <li key={t}>{t}</li>)}</ul><Link className="more" href={`/services/${s.slug}`}>Scope, timeline and pricing <FiArrowRight aria-hidden /></Link></Reveal>
          </section>
        ))}
      </div>
      <Closing />
    </>
  );
}
