import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import type { Gear } from '@/lib/equipment';
import { Reveal } from './Motion';

export default function GearCards({ items }: { items: Gear[] }) {
  return (
    <div className="gear">
      {items.map((g, i) => (
        <Reveal key={g.slug} delay={(i % 3) * 80}>
          <Link href={`/services/${g.slug}`}><div className="gear-pic"><Image src={`/services/${g.slug}.jpg`} alt={g.photo} fill sizes="(max-width: 760px) 100vw, (max-width: 1140px) 50vw, 33vw" /></div><h3>{g.name}</h3><p>{g.summary}</p><span className="more">See details <FiArrowRight aria-hidden /></span></Link>
        </Reveal>
      ))}
    </div>
  );
}
