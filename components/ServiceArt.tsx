import type { ArtId } from '@/lib/home';

const T = (p: React.SVGProps<SVGTextElement>) => <text fontSize="17" fontWeight="600" fill="var(--art-ink)" textAnchor="middle" {...p} />;

function Erp() {
  const nodes: [number, number, string][] = [[90, 60, 'Stock'], [390, 60, 'Finance'], [70, 180, 'Tally'], [410, 180, 'Payroll'], [120, 290, 'POS'], [360, 290, 'HR']];
  return <>
    {nodes.map(([x, y], i) => <g key={i}><path d={`M${x} ${y}L240 172`} className="a-line" /><path d={`M${x} ${y}L240 172`} className="a-flow" style={{ animationDelay: `${i * -0.5}s` }} /></g>)}
    {nodes.map(([x, y, t]) => <g key={t}><rect x={x - 52} y={y - 23} width="104" height="46" rx="8" className="a-box" /><T x={x} y={y + 6}>{t}</T></g>)}
    <rect x="178" y="126" width="124" height="92" rx="12" fill="var(--main-white)" /><rect x="178" y="126" width="124" height="92" rx="12" className="a-hot" /><T x="240" y="179" fontSize="24" fontWeight="700" style={{ fill: 'var(--text-on-red)' }}>ERP</T>
  </>;
}
function Web() {
  return <>
    <rect x="40" y="30" width="400" height="280" rx="12" className="a-box" /><path d="M40 72H440" className="a-line" />
    <T x="62" y="58" textAnchor="start">Your store</T><rect x="342" y="40" width="82" height="24" rx="12" className="a-hot" /><T x="383" y="57" fontSize="15" style={{ fill: 'var(--text-on-red)' }}>Cart 3</T>
    {[0, 1, 2].map(i => <g key={i} className="a-rise" style={{ animationDelay: `${i * 130}ms` }}><rect x={62 + i * 122} y="94" width="110" height="122" rx="8" className="a-soft" /><circle cx={117 + i * 122} cy="150" r="28" className={i === 1 ? 'a-hot' : 'a-warm'} /><rect x={62 + i * 122} y="228" width="78" height="9" rx="4" className="a-mute" /><rect x={62 + i * 122} y="246" width="48" height="9" rx="4" className="a-mute" /></g>)}
    <rect x="62" y="274" width="354" height="16" rx="8" className="a-soft" /><rect x="62" y="274" width="354" height="16" rx="8" className="a-hot a-grow-x" />
  </>;
}
function Apps() {
  return <>
    <rect x="40" y="50" width="300" height="200" rx="12" className="a-box" /><path d="M150 50V250" className="a-line" />
    {[0, 1, 2, 3].map(i => <rect key={i} x="60" y={78 + i * 38} width="70" height="12" rx="6" className={i ? 'a-mute' : 'a-hot'} />)}
    {[0, 1, 2].map(i => <rect key={i} x="170" y={76 + i * 52} width="150" height="38" rx="6" className="a-soft a-rise" style={{ animationDelay: `${i * 120}ms` }} />)}
    <rect x="296" y="96" width="126" height="224" rx="20" className="a-solid" /><rect x="336" y="108" width="46" height="8" rx="4" className="a-mute" />
    {[0, 1, 2].map(i => <rect key={i} x="312" y={134 + i * 46} width="94" height="34" rx="6" className="a-soft a-rise" style={{ animationDelay: `${300 + i * 120}ms` }} />)}
    <rect x="312" y="276" width="94" height="28" rx="14" className="a-hot" /><T x="359" y="296" fontSize="15" style={{ fill: 'var(--text-on-red)' }}>Approve</T>
  </>;
}
function Analytics() {
  const v = [90, 130, 112, 168, 150, 206, 232];
  return <>
    {[90, 160, 230].map(y => <path key={y} d={`M40 ${y}H440`} className="a-line" />)}
    {v.map((h, i) => <rect key={i} x={52 + i * 56} y={300 - h} width="36" height={h} rx="4" className={`${i === 6 ? 'a-hot' : 'a-warm'} a-grow-y`} style={{ animationDelay: `${i * 70}ms` }} />)}
    <path d="M40 300H440" className="a-axis" /><T x="40" y="36" textAnchor="start">Sales by week</T>
  </>;
}
function Ml() {
  return <>
    {[90, 160, 230].map(y => <path key={y} d={`M40 ${y}H440`} className="a-line" />)}
    <path d="M280 170C320 140 370 110 440 60V170C380 178 330 176 280 170Z" className="a-warm a-fade" />
    <path d="M40 240C80 210 100 250 140 220S210 180 230 196 262 184 280 170" className="a-stroke" pathLength={1} />
    <path d="M280 170C330 150 380 130 440 112" className="a-guess" /><circle cx="280" cy="170" r="7" className="a-hot" />
    <path d="M40 300H440" className="a-axis" /><T x="40" y="36" textAnchor="start">Demand</T><T x="440" y="36" textAnchor="end">Forecast</T>
  </>;
}
function Cloud() {
  return <>
    <path d="M80 100H400" className="a-line" /><path d="M80 100H400" className="a-flow" />
    {['Code', 'Test', 'Build', 'Live'].map((t, i) => <g key={t}><rect x={38 + i * 107} y="74" width="84" height="52" rx="8" className={i === 3 ? 'a-hot' : 'a-solid'} /><T x={80 + i * 107} y="106" style={i === 3 ? { fill: 'var(--text-on-red)' } : undefined}>{t}</T></g>)}
    <path d="M401 126V170" className="a-flow" /><rect x="38" y="170" width="405" height="130" rx="12" className="a-box" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={60 + (i % 6) * 62} y={190 + Math.floor(i / 6) * 48} width="48" height="36" rx="6" className={`${i % 5 === 2 ? 'a-hot' : 'a-warm'} a-rise`} style={{ animationDelay: `${i * 50}ms` }} />)}
  </>;
}
function Care() {
  return <>
    <T x="40" y="46" textAnchor="start">Server checks</T><T x="440" y="46" textAnchor="end">All clear</T>
    {Array.from({ length: 60 }, (_, i) => <rect key={i} x={40 + (i % 12) * 33.8} y={68 + Math.floor(i / 12) * 34} width="27" height="27" rx="5" className={`${i === 31 ? 'a-hot a-blink' : 'a-warm'} a-rise`} style={i === 31 ? undefined : { animationDelay: `${i * 12}ms` }} />)}
    <rect x="40" y="254" width="400" height="50" rx="8" className="a-box" /><circle cx="66" cy="279" r="7" className="a-hot" /><T x="86" y="285" textAnchor="start">Issue found, fix in progress</T>
  </>;
}

const art: Record<ArtId, () => JSX.Element> = { erp: Erp, web: Web, apps: Apps, analytics: Analytics, ml: Ml, cloud: Cloud, maintenance: Care };

export default function ServiceArt({ id }: { id: ArtId }) {
  const Art = art[id];
  return <svg className="art" viewBox="0 0 480 340" aria-hidden><Art /></svg>;
}
