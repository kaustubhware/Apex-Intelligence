import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { Closing, Faqs, JsonLd } from '@/components/Blocks';
import Clients from '@/components/Clients';
import { Count, Reveal, Ribbons } from '@/components/Motion';
import Sectors from '@/components/Sectors';
import ServiceTabs from '@/components/ServiceTabs';
import Steps from '@/components/Steps';
import ThermalDemo from '@/components/ThermalDemo';
import { gearFaqs } from '@/lib/equipment';
import { audiences, numbers, problems } from '@/lib/home';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export const revalidate = 3600;

const websiteSchema = { '@context': 'https://schema.org', '@type': 'WebSite', name: siteConfig.name, url: siteConfig.url };

export default function Page() {
  return (
    <>
      <JsonLd data={websiteSchema} />
      <section className="hero">
        <Ribbons />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>Equipment that <em>tests chips</em> properly.</h1>
            <p className="lead">Thermal systems, probe pins, socket cleaning, inspection machines and lab tools for semiconductor teams in India. Built by specialist manufacturers, supplied by Skyvolt.</p>
            <div className="row"><Link href="/contact?about=semiconductor" className="btn big">Ask for a quote</Link><Link href="/services" className="btn big ghost">See our services</Link></div>
          </div>
          <ThermalDemo />
        </div>
      </section>

      <section className="ticker" aria-label="Who we supply">
        <div className="ticker-run">
          {[0, 1].map(k => <ul key={k} aria-hidden={k === 1}>{audiences.map(x => <li key={x}>{x}</li>)}</ul>)}
        </div>
      </section>

      <section className="dark-band">
        <div className="wrap">
          <Reveal><h2>From the test pin to the whole floor</h2><p className="sub">Nine groups of equipment and supplies for testing, packaging and handling chips.</p></Reveal>
          <ServiceTabs />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal className="split-head"><div><h2>Start with the <em>problem</em></h2><p className="sub">You do not need to know the machine. Pick what is going wrong and we will take it from there.</p></div><Link className="more" href="/services">See all services <FiArrowRight aria-hidden /></Link></Reveal>
          <ul className="projects">
            {problems.map(p => <li key={p.slug}><Link href={`/services/${p.slug}`}><h3>{p.head}</h3><p>{p.fix}</p></Link></li>)}
          </ul>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap two">
          <div className="stick"><h2>Know what you are buying</h2><p className="sub">Real options, plain explanations and the full cost in writing before you commit.</p><Link className="more" href="/process">See how we work <FiArrowRight aria-hidden /></Link></div>
          <Steps />
        </div>
      </section>

      <Sectors />

      <section className="dark-band">
        <div className="wrap two">
          <div><h2>What the equipment can do</h2><p className="sub">Figures published by the manufacturers. They vary by model, so ask us for the datasheet.</p></div>
          <dl className="nums">{numbers.map(n => <div key={n.label}><dt>{n.label}</dt><dd><Count to={n.value} suffix={n.suffix} /></dd></div>)}</dl>
        </div>
      </section>

      <Clients limit={12} />

      <section className="band">
        <div className="wrap two">
          <div><h2>Before you ask</h2><p className="sub">Straight answers on who makes it, who supports it and what it costs.</p><Link className="more" href="/faq">Read the full FAQ <FiArrowRight aria-hidden /></Link></div>
          <Faqs items={gearFaqs} />
        </div>
      </section>
      <Closing />
    </>
  );
}
