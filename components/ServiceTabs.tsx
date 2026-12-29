'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { serviceCards } from '@/lib/home';
import ServiceArt from './ServiceArt';

export default function ServiceTabs() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = serviceCards[i];
  const key = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + serviceCards.length) % serviceCards.length;
    setI(next);
    tabs.current[next]?.focus();
  };
  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Services" onKeyDown={key}>
        {serviceCards.map((x, k) => (
          <button key={x.slug} ref={el => { tabs.current[k] = el; }} role="tab" id={`tab-${x.slug}`} aria-selected={k === i} aria-controls="service-panel" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>{x.short}</button>
        ))}
      </div>
      <div className="panel" role="tabpanel" id="service-panel" aria-labelledby={`tab-${s.slug}`}>
        <div className="panel-copy" key={s.slug}>
          <h3>{s.line}</h3>
          <p>{s.text}</p>
          <ul>{s.items.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul>
          <Link className="more" href={`/services/${s.slug}`}>More about {s.name} <FiArrowRight aria-hidden /></Link>
        </div>
        <div className="panel-art" key={s.slug + 'art'}><ServiceArt id={s.art} /></div>
      </div>
    </div>
  );
}
