'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiChevronDown, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { gear } from '@/lib/equipment';

interface Item { label: string; href: string; note: string; photo: string }

const menu: { label: string; href: string; items?: Item[] }[] = [
  { label: 'Services', href: '/services', items: gear.map(g => ({ label: g.name, href: `/services/${g.slug}`, note: g.line, photo: `/services/${g.slug}.jpg` })) },
  { label: 'How we work', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Skyvolt, home">
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
        <path d="M17 2 5 16h7.5L10.5 26 23 11.5h-7.5Z" fill="var(--ember)" />
      </svg>
      Skyvolt
    </Link>
  );
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  /** Menu option whose photo is showing */
  const [pick, setPick] = useState<string | null>(null);
  /** Photos load only once the menu has been opened */
  const [used, setUsed] = useState(false);

  const close = () => { setOpen(false); setDrop(null); };
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), []);
  useEffect(() => { close(); setPick(null); }, [path]);
  useEffect(() => { if (drop) setUsed(true); }, [drop]);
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

  const shown = (items: Item[]) => pick ?? items.find(i => i.href === path)?.href ?? items[0].href;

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
              <div className={`drop-list${drop === m.href ? ' on' : ''}`}>
                <div className="drop-links">
                  {m.items.map(i => (
                    <Link key={i.href} href={i.href} onClick={close} onMouseEnter={() => setPick(i.href)} onFocus={() => setPick(i.href)}>
                      {used && <Image className="drop-thumb" src={i.photo} alt="" width={64} height={48} />}
                      <b>{i.label}</b><span>{i.note}</span>
                    </Link>
                  ))}
                </div>
                <div className="drop-pic" aria-hidden>
                  {used && m.items.map(i => <Image key={i.href} src={i.photo} alt="" fill sizes="300px" loading="eager" className={i.href === shown(m.items!) ? 'on' : ''} />)}
                </div>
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
