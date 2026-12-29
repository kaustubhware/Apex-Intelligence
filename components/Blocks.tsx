import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { caseStudies } from '@/lib/work';
import type { FaqEntry } from '@/types';
import { Reveal, Ribbons } from './Motion';

interface Crumb { label: string; href: string }

export function PageHead({ title, trail, children }: { title: string; trail?: Crumb[]; children: React.ReactNode }) {
  return (
    <section className="page-head">
      <Ribbons />
      <div className="wrap">
        {trail && <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{trail.map(c => <Link key={c.href} href={c.href}>{c.label}</Link>)}</nav>}
        <h1>{title}</h1><p className="lead">{children}</p>
      </div>
    </section>
  );
}

/** Case studies as a list. Client names are withheld on purpose: see lib/work.ts. */
export function Projects() {
  return (
    <ul className="projects">
      {caseStudies.map(c => (
        <li key={c.id}><Link href={`/products/case-studies#${c.id}`}><h3>{c.title}</h3><p>{c.results[0].label}: {c.results[0].value}</p><span>{c.sector}</span></Link></li>
      ))}
    </ul>
  );
}

export function Faqs({ items }: { items: FaqEntry[] }) {
  return <div className="faqs">{items.map(f => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

interface ClosingProps { title?: string; text?: string; cta?: string; children?: React.ReactNode }
export function Closing({ title = 'Have a project in mind?', text = "Tell us what you need. We'll come back with a clear plan and a fixed price, usually the same day.", cta = 'Book a free call', children }: ClosingProps) {
  return (
    <section className="closing">
      <Ribbons />
      <div className="wrap"><h2>{title}</h2><p>{text}</p><div className="closing-row"><Link href="/contact" className="btn big">{cta} <FiArrowRight aria-hidden /></Link>{children}</div></div>
    </section>
  );
}
