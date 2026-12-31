import type { Metadata } from 'next';
import { Closing, Faqs, PageHead } from '@/components/Blocks';
import GearCards from '@/components/GearCards';
import { Reveal } from '@/components/Motion';
import { gear, gearFaqs } from '@/lib/equipment';
import { steps } from '@/lib/home';

const title = 'Services: Semiconductor Test Equipment & Supplies';
const description = 'Thermal test systems, probe pins, sockets, cleaning, inspection machines, instruments and lab software for chip makers and electronics labs in India.';

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/services' },
  openGraph: { title: `${title} | Skyvolt`, description, url: '/services' },
};


export default function Page() {
  return (
    <>
      <PageHead title="Equipment for testing and packaging chips" photo={{ src: '/services/wafer.jpg', alt: 'Close-up of chips on a silicon wafer' }}>From the pin that touches the chip to the software that runs the lab. Built by specialist manufacturers, supplied in India by Skyvolt.</PageHead>
      <section className="band"><div className="wrap">
        <h2>What we supply</h2><p className="sub">Nine product groups for chip plants, design labs and electronics makers.</p>
        <GearCards items={gear} />
      </div></section>
      <section className="dark-band"><div className="wrap">
        <h2>How buying from us works</h2>
        <ol className="stages">{steps.map((s, i) => <li key={s.name}><Reveal delay={i * 80}><span className="when">{s.when}</span><h3>{s.head}</h3><p>{s.text}</p></Reveal></li>)}</ol>
      </div></section>
      <section className="band"><div className="wrap two">
        <div><h2>Before you ask</h2><p className="sub">Straight answers on who makes it, who supports it and what it costs.</p></div>
        <Faqs items={gearFaqs} />
      </div></section>
      <Closing />
    </>
  );
}
