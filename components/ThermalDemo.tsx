'use client';
import { useEffect, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';

const stages = ['25°C', '150°C', '-55°C', '25°C'];
/** One made-up test cycle: stage, chip temperature, what happens, result. */
const cycle: [number, number, string, string][] = [
  [0, 25, 'Chip seated in socket', 'OK'],
  [0, 25, 'Contact check', 'Pass'],
  [1, 70, 'Heating to 150°C', '…'],
  [1, 115, 'Heating to 150°C', '…'],
  [1, 150, 'Holding steady', 'Stable'],
  [1, 150, 'Hot test', 'Pass'],
  [2, 80, 'Cooling to -55°C', '…'],
  [2, 10, 'Cooling to -55°C', '…'],
  [2, -35, 'Cooling to -55°C', '…'],
  [2, -55, 'Holding steady', 'Stable'],
  [2, -55, 'Cold test', 'Pass'],
  [3, -15, 'Back to room temperature', '…'],
  [3, 25, 'Final check', 'Pass'],
];
const at = (n: number) => cycle[((n % cycle.length) + cycle.length) % cycle.length];

export default function ThermalDemo() {
  const [n, setN] = useState(5);
  const [run, setRun] = useState(false);

  useEffect(() => setRun(!matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => { if (!document.hidden) setN(v => v + 1); }, 1700);
    return () => clearInterval(id);
  }, [run]);

  const [stage, temp] = at(n);
  return (
    <figure className="demo">
      <div className="demo-src" aria-hidden>
        {stages.map((s, i) => <span key={i} className={i === stage ? 'on' : ''}>{s}</span>)}
      </div>
      <svg className="demo-wires" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden>
        {[50, 150, 250, 350].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 0 C${x} 30 200 18 200 48`} />
            {i === stage && <path key={n} className="pulse" pathLength={1} d={`M${x} 0 C${x} 30 200 18 200 48`} />}
          </g>
        ))}
      </svg>
      <div className="demo-win" aria-hidden>
        <div className="demo-bar"><b>Thermal test</b><span>Running</span></div>
        <div className="demo-kpis">
          <div><span>Chip temperature</span><strong key={temp}>{temp}°C</strong></div>
          <div><span>Target</span><strong key={stage}>{stages[stage]}</strong></div>
        </div>
        <div className="demo-chart">
          {Array.from({ length: 13 }, (_, i) => <i key={i} style={{ transform: `scaleY(${(at(n - 12 + i)[1] + 70) / 225})` }} />)}
        </div>
        <ul className="demo-feed">
          {[0, 1, 2].map(k => { const [, t, text, res] = at(n - k); return <li key={n - k}><em>{t}°C</em><span>{text}</span><b>{res}</b></li>; })}
        </ul>
      </div>
      <figcaption>
        <span>One chip tested hot and cold. Sample data.</span>
        <button onClick={() => setRun(v => !v)} aria-label={run ? 'Pause demo animation' : 'Play demo animation'}>{run ? <FiPause aria-hidden /> : <FiPlay aria-hidden />}</button>
      </figcaption>
    </figure>
  );
}
