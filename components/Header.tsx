'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiChevronDown, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { serviceCards } from '@/lib/home';

interface Item { label: string; href: string; note: string }

const menu: { label: string; href: string; items?: Item[] }[] = [
  { label: 'Services', href: '/services', items: serviceCards.map(s => ({ label: s.name, href: `/services/${s.slug}`, note: s.line })) },
  { label: 'Work', href: '/products', items: [
    { label: 'Case studies', href: '/products/case-studies', note: 'Six projects and what changed' },
    { label: 'Tech stack', href: '/products/tech-stack', note: 'What we build with, and why' },
  ] },
  { label: 'How we work', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights', items: [
    { label: 'Blog', href: '/insights/blog', note: 'Notes on ERP, cloud and analytics' },
    { label: 'FAQ', href: '/insights/faq', note: 'Costs, timelines and ownership' },
  ] },
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Apex Intelligence, home">
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
        <path d="M14 3 26 25H18.6L14 16.2 9.4 25H2Z" fill="var(--ember)" />
      </svg>
      Apex Intelligence
    </Link>
  );
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const [dark, setDark] = useState(false);

  const close = () => { setOpen(false); setDrop(null); };
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), []);
  useEffect(close, [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('apexTheme', next ? 'dark' : 'light'); } catch {}
  };
  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? 'page' as const : undefined);

  return (
    <header className="head">
      <div className="wrap head-in">
        <Logo />
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {menu.map(m => m.items ? (
            <div key={m.href} className="drop" onMouseEnter={() => !open && setDrop(m.href)} onMouseLeave={() => !open && setDrop(null)}>
              <span className="drop-top">
                <Link href={m.href} aria-current={current(m.href)} onClick={close}>{m.label}</Link>
                <button aria-label={`Show ${m.label} pages`} aria-expanded={drop === m.href} onClick={() => setDrop(v => (v === m.href ? null : m.href))}><FiChevronDown aria-hidden /></button>
              </span>
              <div className={`drop-list${m.items.length < 4 ? ' slim' : ''}${drop === m.href ? ' on' : ''}`}>
                {m.items.map(i => <Link key={i.href} href={i.href} onClick={close}><b>{i.label}</b><span>{i.note}</span></Link>)}
              </div>
            </div>
          ) : <Link key={m.href} href={m.href} aria-current={current(m.href)} onClick={close}>{m.label}</Link>)}
        </nav>
        <div className="head-act">
          <button className="icon-btn" onClick={flip} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>{dark ? <FiSun aria-hidden /> : <FiMoon aria-hidden />}</button>
          <Link href="/contact" className="btn small">Contact us</Link>
          <button className="icon-btn menu" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <FiX aria-hidden /> : <FiMenu aria-hidden />}</button>
        </div>
      </div>
    </header>
  );
}
