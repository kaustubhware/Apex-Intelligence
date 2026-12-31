'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { gear } from '@/lib/equipment';

export default function ServiceTabs() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const g = gear[i];
  const key = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + gear.length) % gear.length;
    setI(next);
    tabs.current[next]?.focus();
  };
  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Services" onKeyDown={key}>
        {gear.map((x, k) => (
          <button key={x.slug} ref={el => { tabs.current[k] = el; }} role="tab" id={`tab-${x.slug}`} aria-selected={k === i} aria-controls="service-panel" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>{x.short}</button>
        ))}
      </div>
      <div className="panel" role="tabpanel" id="service-panel" aria-labelledby={`tab-${g.slug}`}>
        <div className="panel-copy" key={g.slug}>
          <h3>{g.headline}</h3>
          <p>{g.summary}</p>
          <ul>{g.range.slice(0, 3).map(r => <li key={r.name}>{r.name}</li>)}</ul>
          <Link className="more" href={`/services/${g.slug}`}>More about {g.name} <FiArrowRight aria-hidden /></Link>
        </div>
        <div className="panel-pic" key={g.slug + 'pic'}><Image src={`/services/${g.slug}.jpg`} alt={g.photo} fill sizes="(max-width: 980px) 100vw, 58vw" /></div>
      </div>
    </div>
  );
}
