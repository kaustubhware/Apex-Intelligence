'use client';
import { useEffect, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';

const sources = ['POS', 'Website', 'Tally', 'Excel'];
const events = [
  { src: 0, text: 'Counter sale, 2 items', amt: 4280, stock: -2 },
  { src: 1, text: 'Online order received', amt: 7650, stock: -3 },
  { src: 2, text: 'Invoice posted to Tally', amt: 0, stock: 0 },
  { src: 3, text: 'Supplier sheet imported', amt: 0, stock: 40 },
  { src: 1, text: 'Online order received', amt: 2190, stock: -1 },
  { src: 0, text: 'Counter sale, 5 items', amt: 11400, stock: -5 },
];
const bars = [38, 52, 46, 64, 58, 76];
const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

export default function LiveDemo() {
  const [n, setN] = useState(3);
  const [run, setRun] = useState(false);

  useEffect(() => setRun(!matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => { if (!document.hidden) setN(v => (v >= 26 ? 3 : v + 1)); }, 2300);
    return () => clearInterval(id);
  }, [run]);

  const done = Array.from({ length: n }, (_, i) => events[i % events.length]);
  const sales = done.reduce((s, e) => s + e.amt, 84300);
  const stock = done.reduce((s, e) => s + e.stock, 1240);
  const active = events[(n - 1) % events.length].src;
  const feed = [0, 1, 2].map(k => ({ key: n - k, ...events[(n - 1 - k) % events.length] }));

  return (
    <figure className="demo">
      <div className="demo-src" aria-hidden>
        {sources.map((s, i) => <span key={s} className={i === active ? 'on' : ''}>{s}</span>)}
      </div>
      <svg className="demo-wires" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden>
        {[50, 150, 250, 350].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 0 C${x} 30 200 18 200 48`} />
            {i === active && <path key={n} className="pulse" pathLength={1} d={`M${x} 0 C${x} 30 200 18 200 48`} />}
          </g>
        ))}
      </svg>
      <div className="demo-win" aria-hidden>
        <div className="demo-bar"><b>Today</b><span>All systems connected</span></div>
        <div className="demo-kpis">
          <div><span>Sales</span><strong key={sales}>{inr(sales)}</strong></div>
          <div><span>In stock</span><strong key={stock}>{stock.toLocaleString('en-IN')}</strong></div>
        </div>
        <div className="demo-chart">
          {[...bars, 42 + (n % 7) * 8].map((b, i) => <i key={i} style={{ transform: `scaleY(${b / 100})` }} />)}
        </div>
        <ul className="demo-feed">
          {feed.map(f => <li key={f.key}><em>{sources[f.src]}</em><span>{f.text}</span><b>{f.amt ? inr(f.amt) : f.stock ? `+${f.stock}` : 'Synced'}</b></li>)}
        </ul>
      </div>
      <figcaption>
        <span>Your tools feeding one system. Sample data.</span>
        <button onClick={() => setRun(v => !v)} aria-label={run ? 'Pause demo animation' : 'Play demo animation'}>{run ? <FiPause aria-hidden /> : <FiPlay aria-hidden />}</button>
      </figcaption>
    </figure>
  );
}
