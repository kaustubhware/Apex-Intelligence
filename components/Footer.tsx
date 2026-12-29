import Link from 'next/link';
import { serviceCards } from '@/lib/home';
import { contact, siteConfig } from '@/lib/site';
import { Logo } from './Header';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <Logo />
          <p>Websites, ERP, ML, analytics and cloud, built in Nashik since {siteConfig.founded}.</p>
        </div>
        <nav aria-label="Services"><h2>Services</h2>{serviceCards.map(s => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</nav>
        <nav aria-label="Company"><h2>Company</h2>
          <Link href="/about">About</Link><Link href="/process">How we work</Link><Link href="/products/case-studies">Case studies</Link><Link href="/products/tech-stack">Tech stack</Link><Link href="/insights/blog">Blog</Link><Link href="/insights/faq">FAQ</Link>
        </nav>
        <div><h2>Contact</h2>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a><a href={contact.emailHref}>{contact.email}</a><p>{contact.addressLines.join(', ')}</p>
        </div>
      </div>
      <div className="wrap foot-end">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
    </footer>
  );
}
