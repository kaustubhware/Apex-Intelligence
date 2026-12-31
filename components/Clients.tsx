import { Reveal } from '@/components/Motion';
import { clients } from '@/lib/home';

/** Past software clients. The intro says what the work was, so nobody reads it as chip equipment supply. */
export default function Clients() {
  return (
    <section className="band tint" id="clients"><div className="wrap">
      <h2>Clients we have worked with</h2>
      <p className="sub">Software projects our team delivered as Apex Intelligence, our earlier name.</p>
      <ul className="clients">{clients.map((c, i) => <li key={c.name}><Reveal delay={(i % 3) * 80}><h3>{c.name}</h3><p>{c.work}</p></Reveal></li>)}</ul>
    </div></section>
  );
}
