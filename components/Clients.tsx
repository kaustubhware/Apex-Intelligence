import Image from 'next/image';
import Link from 'next/link';
import { publicClients } from '@/lib/client-store';
import { kindLabels, type ClientKind } from '@/lib/client-types';

const kinds: ClientKind[] = ['equipment', 'software'];

/** Clients added at /admin, grouped so software work is not mistaken for equipment supply. */
export default async function Clients({ limit }: { limit?: number }) {
  const { items: all, layout } = await publicClients();
  if (!all.length) return null;
  const sorted = kinds.flatMap((k) => all.filter((c) => c.kind === k));
  const shown = sorted.slice(0, limit);
  return (
    <section className="band tint" id="clients"><div className="wrap">
      <h2>Clients we have worked with</h2>
      {kinds.map((kind) => {
        const items = shown.filter((c) => c.kind === kind);
        return items.length > 0 && <div key={kind} className="client-group">
          <p className="sub">{kindLabels[kind]}.</p>
          <div className="scroll-row" role="region" aria-label={`Clients: ${kindLabels[kind]}`} tabIndex={0}>{layout === 'logos' ? <ul className="logos">{items.map((c) => <li key={c.id}>{c.image ? <Image src={c.image} alt={c.name} title={c.name} width={160} height={72} unoptimized /> : <span>{c.name}</span>}</li>)}</ul>
          : <ul className="clients">{items.map((c) => <li key={c.id}>{c.image && <span className="client-pic"><Image src={c.image} alt="" width={180} height={72} unoptimized /></span>}<h3>{c.name}</h3><p>{c.work}</p></li>)}</ul>}</div>
        </div>;
      })}
      {shown.length < sorted.length && <Link className="more" href="/about#clients">See all {sorted.length} clients</Link>}
    </div></section>
  );
}
