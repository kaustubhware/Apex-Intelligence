import Link from 'next/link';
import { gear } from '@/lib/equipment';
import { contact, siteConfig } from '@/lib/site';
import { Logo } from './Header';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <Logo />
          <p>Semiconductor test equipment, contact parts and lab tools, supplied across India from Nashik.</p>
        </div>
        <nav aria-label="Services" className="foot-svc"><h2>Services</h2>{gear.map(g => <Link key={g.slug} href={`/services/${g.slug}`}>{g.name}</Link>)}</nav>
        <nav aria-label="Company"><h2>Company</h2>
          <Link href="/about">About</Link><Link href="/process">How we work</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link>
        </nav>
        <div><h2>Contact</h2>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a><a href={contact.emailHref}>{contact.email}</a><p>{contact.addressLines.join(', ')}</p>
        </div>
      </div>
      <div className="wrap foot-end">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
    </footer>
  );
}
