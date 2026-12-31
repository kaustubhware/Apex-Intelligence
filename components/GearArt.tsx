import type { GearArtId } from '@/lib/equipment';

const T = (p: React.SVGProps<SVGTextElement>) => <text fontSize="17" fontWeight="600" fill="var(--art-ink)" textAnchor="middle" {...p} />;
const onRed = { fill: 'var(--text-on-red)' };
const n = (k: number) => Array.from({ length: k }, (_, i) => i);

function Thermal() {
  return <>
    {[80, 170, 260].map(y => <path key={y} d={`M92 ${y}H440`} className="a-line" />)}
    <T x="80" y="86" textAnchor="end">150°C</T><T x="80" y="176" textAnchor="end">25°C</T><T x="80" y="266" textAnchor="end">-55°C</T>
    <path d="M92 170H130C150 170 150 80 172 80H232C262 80 262 260 292 260H352C376 260 376 170 398 170H440" className="a-stroke" pathLength={1} style={{ stroke: 'var(--ember)' }} />
    <rect x="172" y="30" width="60" height="32" rx="6" className="a-hot" /><T x="202" y="52" fontSize="15" style={onRed}>Hot</T>
    <rect x="290" y="278" width="64" height="32" rx="6" className="a-box" /><T x="322" y="300" fontSize="15">Cold</T>
  </>;
}
function Probe() {
  return <>
    <rect x="70" y="36" width="340" height="66" rx="8" className="a-box" /><T x="240" y="76">Chip</T>
    {n(7).map(i => <g key={i}><circle cx={102 + i * 46} cy="114" r="12" className="a-mute" />
      <g className="a-rise" style={{ animationDelay: `${i * 70}ms` }}><path d={`M${94 + i * 46} 146l8-16 8 16v44h-16z`} className="a-hot" /><rect x={90 + i * 46} y="190" width="24" height="62" rx="4" className="a-warm" /></g></g>)}
    <rect x="70" y="222" width="340" height="50" rx="8" className="a-box" /><T x="240" y="253">Socket</T><path d="M70 300H410" className="a-axis" />
  </>;
}
function Clean() {
  return <>
    <path d="M206 30h68v52l-18 30h-32l-18-30z" className="a-solid" /><rect x="224" y="112" width="32" height="14" className="a-hot" />
    {n(5).map(i => <g key={i}><path d={`M240 128L${130 + i * 55} 236`} className="a-line" /><path d={`M240 128L${130 + i * 55} 236`} className="a-flow" style={{ animationDelay: `${i * -0.6}s` }} /></g>)}
    <rect x="70" y="240" width="340" height="60" rx="8" className="a-box" />
    {n(9).map(i => <rect key={i} x={90 + i * 35} y="254" width="20" height="32" rx="4" className={i < 6 ? 'a-warm' : 'a-mute'} />)}
    <T x="70" y="70" textAnchor="start">No liquid</T><T x="410" y="70" textAnchor="end">No residue</T>
  </>;
}
function Contact() {
  return <>
    <T x="40" y="46" textAnchor="start">Socket map</T><T x="440" y="46" textAnchor="end">1 pin to change</T>
    {n(60).map(i => <circle key={i} cx={56 + (i % 12) * 33.4} cy={84 + Math.floor(i / 12) * 34} r="11" className={`${i === 31 ? 'a-hot a-blink' : 'a-warm'} a-rise`} style={i === 31 ? undefined : { animationDelay: `${i * 12}ms` }} />)}
    <rect x="40" y="254" width="400" height="50" rx="8" className="a-box" /><circle cx="66" cy="279" r="7" className="a-hot" /><T x="86" y="285" textAnchor="start">Row 3, pin 8: resistance too high</T>
  </>;
}
function Ssd() {
  return <>
    {n(8).map(i => { const x = 40 + (i % 4) * 104, y = 40 + Math.floor(i / 4) * 120; return <g key={i}><rect x={x} y={y} width="88" height="104" rx="8" className="a-box" /><rect x={x + 14} y={y + 16} width="60" height="34" rx="4" className="a-soft" /><rect x={x + 14} y={y + 72} width="60" height="10" rx="5" className="a-soft" /><rect x={x + 14} y={y + 72} width={i === 6 ? 26 : 60} height="10" rx="5" className={`${i === 6 ? 'a-hot' : 'a-warm'} a-grow-x`} /></g>; })}
    <T x="40" y="308" textAnchor="start">7 drives done</T><T x="440" y="308" textAnchor="end">1 updating</T>
  </>;
}
function Line() {
  return <>
    <rect x="196" y="30" width="88" height="60" rx="8" className="a-solid" /><circle cx="240" cy="60" r="16" className="a-hot" /><T x="240" y="22" fontSize="15">Camera</T>
    <path d="M216 90L176 206H304L264 90Z" className="a-warm a-fade" />
    {n(4).map(i => <g key={i} className="a-rise" style={{ animationDelay: `${i * 120}ms` }}><rect x={54 + i * 104} y="182" width="62" height="42" rx="6" className={i === 3 ? 'a-hot' : 'a-box'} /><rect x={70 + i * 104} y="194" width="30" height="18" rx="3" className={i === 3 ? 'a-warm' : 'a-mute'} /></g>)}
    <rect x="34" y="230" width="412" height="26" rx="13" className="a-solid" />{n(8).map(i => <circle key={i} cx={56 + i * 52.5} cy="243" r="7" className="a-mute" />)}
    <T x="397" y="296">Reject</T><T x="85" y="296">Load</T><T x="240" y="296">Inspect</T>
  </>;
}
function Scope() {
  return <>
    <rect x="40" y="30" width="400" height="280" rx="14" className="a-box" /><rect x="60" y="50" width="276" height="240" rx="6" className="a-soft" />
    {[110, 170, 230].map(y => <path key={y} d={`M60 ${y}H336`} className="a-line" />)}{[129, 198, 267].map(x => <path key={x} d={`M${x} 50V290`} className="a-line" />)}
    <path d="M60 130H88V84H122V130H150V84H200V130H222V84H250V130H300V84H336" className="a-stroke" pathLength={1} />
    <path d="M60 230C80 180 100 180 120 230S160 280 180 230 220 180 240 230 280 280 300 230 326 200 336 200" className="a-stroke" pathLength={1} style={{ stroke: 'var(--ember)' }} />
    {[78, 138].map(y => <circle key={y} cx="388" cy={y} r="22" className="a-warm" />)}<circle cx="388" cy="138" r="8" className="a-hot" />
    {n(3).map(i => <rect key={i} x="360" y={184 + i * 36} width="56" height="22" rx="6" className={i ? 'a-mute' : 'a-hot'} />)}
  </>;
}
function Lab() {
  const rows: [string, number, string][] = [['Voltage sweep', 150, 'Done'], ['Cold start', 150, 'Done'], ['Memory test', 96, 'Running'], ['Overnight run', 0, 'Queued']];
  return <>
    <rect x="40" y="30" width="400" height="280" rx="12" className="a-box" /><T x="62" y="64" textAnchor="start">Tonight’s tests</T><path d="M40 84H440" className="a-line" />
    {rows.map(([t, w, s], i) => <g key={t}><T x="62" y={123 + i * 52} textAnchor="start" fontSize="16">{t}</T><rect x="194" y={112 + i * 52} width="150" height="12" rx="6" className="a-soft" />{w > 0 && <rect x="194" y={112 + i * 52} width={w} height="12" rx="6" className={`${w < 150 ? 'a-hot' : 'a-warm'} a-grow-x`} />}<T x="422" y={123 + i * 52} textAnchor="end" fontSize="15">{s}</T></g>)}
  </>;
}
function Floor() {
  return <>
    <rect x="50" y="150" width="220" height="16" rx="4" className="a-hot" /><path d="M70 166V300M250 166V300" className="a-axis" style={{ strokeWidth: 6 }} /><rect x="70" y="226" width="180" height="10" className="a-mute" />
    <rect x="80" y="112" width="70" height="38" rx="5" className="a-warm a-rise" /><rect x="164" y="96" width="82" height="54" rx="5" className="a-box a-rise" />
    <rect x="312" y="40" width="118" height="260" rx="8" className="a-box" />{n(3).map(i => <g key={i}><path d={`M312 ${126 + i * 58}H430`} className="a-line" />{n(3).map(k => <rect key={k} x={324 + k * 34} y={92 + i * 58} width="26" height="34" rx="4" className={`${i === 1 && k === 1 ? 'a-hot' : 'a-warm'} a-rise`} style={{ animationDelay: `${(i * 3 + k) * 60}ms` }} />)}</g>)}
    <path d="M30 300H450" className="a-axis" /><T x="160" y="62">Static-safe bench</T>
  </>;
}

const art: Record<GearArtId, () => JSX.Element> = { thermal: Thermal, probe: Probe, clean: Clean, contact: Contact, ssd: Ssd, line: Line, scope: Scope, lab: Lab, floor: Floor };

export default function GearArt({ id }: { id: GearArtId }) {
  const Art = art[id];
  return <svg className="art" viewBox="0 0 480 340" aria-hidden><Art /></svg>;
}
