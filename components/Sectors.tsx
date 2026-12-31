import { FaAtom, FaFlask, FaSatellite, FaShieldAlt } from 'react-icons/fa';
import { Reveal } from '@/components/Motion';
import { sectors } from '@/lib/home';

const icons = { defence: FaShieldAlt, space: FaSatellite, nuclear: FaAtom, labs: FaFlask };

export default function Sectors() {
  return (
    <section className="band" id="sectors"><div className="wrap">
      <h2>Sectors we want to serve</h2>
      <p className="sub">Work in one of these? Tell us what you test and we will tell you what we can supply.</p>
      <ul className="sectors">{sectors.map((s, i) => { const Icon = icons[s.icon]; return <li key={s.name}><Reveal delay={i * 80}><Icon aria-hidden /><h3>{s.name}</h3><p>{s.text}</p></Reveal></li>; })}</ul>
    </div></section>
  );
}
