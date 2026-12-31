import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import type { FaqEntry } from '@/types';
import { Reveal, Ribbons } from './Motion';

interface Crumb { label: string; href: string }

interface Photo { src: string; alt: string }

/** Page heading. With a photo, it takes the place of the ribbons. */
export function PageHead({ title, trail, photo, children }: { title: string; trail?: Crumb[]; photo?: Photo; children: React.ReactNode }) {
  return (
    <section className={photo ? 'page-head has-photo' : 'page-head'}>
      {!photo && <Ribbons />}
      <div className="wrap">
        {trail && <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{trail.map(c => <Link key={c.href} href={c.href}>{c.label}</Link>)}</nav>}
        <h1>{title}</h1><p className="lead">{children}</p>
      </div>
      {photo && <figure><Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 980px) 100vw, 50vw" /><figcaption>Photo for illustration</figcaption></figure>}
    </section>
  );
}

export function Faqs({ items }: { items: FaqEntry[] }) {
  return <div className="faqs">{items.map(f => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

interface ClosingProps { title?: string; text?: string; cta?: string; href?: string; children?: React.ReactNode }
export function Closing({ title = 'Setting up or fixing a test floor?', text = 'Tell us what you test, how many, and where it goes wrong. We will come back with options.', cta = 'Ask for a quote', href = '/contact?about=semiconductor', children }: ClosingProps) {
  return (
    <section className="closing">
      <Ribbons />
      <div className="wrap"><h2>{title}</h2><p>{text}</p><div className="closing-row"><Link href={href} className="btn big">{cta} <FiArrowRight aria-hidden /></Link>{children}</div></div>
    </section>
  );
}
