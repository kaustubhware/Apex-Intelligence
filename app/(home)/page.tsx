import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { Closing, JsonLd, Projects } from '@/components/Blocks';
import LiveDemo from '@/components/LiveDemo';
import { Count, Reveal, Ribbons } from '@/components/Motion';
import ServiceTabs from '@/components/ServiceTabs';
import Steps from '@/components/Steps';
import { connects, industries, numbers, quotes, tech } from '@/lib/home';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: siteConfig.url,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${siteConfig.url}/insights?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={websiteSchema} />
      <section className="hero">
        <Ribbons />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>Software that <em>actually works</em> for your business.</h1>
            <p className="lead">Websites, ERP systems, ML tools and cloud infrastructure. Quoted upfront, demoed in 14 days, supported long after launch.</p>
            <div className="row"><Link href="/contact" className="btn big">Book a free call</Link><Link href="/products" className="btn big ghost">See our work</Link></div>
          </div>
          <LiveDemo />
        </div>
      </section>

      <section className="ticker" aria-label="Industries we work with">
        <div className="ticker-run">
          {[0, 1].map(k => <ul key={k} aria-hidden={k === 1}>{industries.map(x => <li key={x}>{x}</li>)}</ul>)}
        </div>
      </section>

      <section className="dark-band">
        <div className="wrap">
          <Reveal><h2>One team for the whole system</h2><p className="sub">From a business website to a full ERP with integrations, we handle the whole thing.</p></Reveal>
          <ServiceTabs />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal className="split-head"><h2><em>Results</em> our clients talk about</h2><Link className="more" href="/products/case-studies">Read the case studies <FiArrowRight aria-hidden /></Link></Reveal>
          <div className="quotes">
            {quotes.map((q, i) => <Reveal key={q.head} delay={i * 90}><blockquote><h3>{q.head}</h3><p>“{q.text}”</p><footer><b>{q.who}</b>{q.org}</footer></blockquote></Reveal>)}
          </div>
          <Projects />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap two">
          <div className="stick"><h2>A working demo in 14 days</h2><p className="sub">Something you can click through, not a slide deck. You know the full cost before we write any code.</p><Link className="more" href="/process">See the full process <FiArrowRight aria-hidden /></Link></div>
          <Steps />
        </div>
      </section>

      <section className="dark-band">
        <div className="wrap two">
          <h2>Small team. Full ownership.</h2>
          <dl className="nums">{numbers.map(n => <div key={n.label}><dt>{n.label}</dt><dd><Count to={n.value} suffix={n.suffix} /></dd></div>)}</dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <Reveal><h2>Built around the tools you already run</h2><p className="sub">If the data exists somewhere, we can usually get to it.</p></Reveal>
          <Reveal delay={90}><ul className="chips strong">{connects.map(x => <li key={x}>{x}</li>)}</ul><p className="chips-note">What we build with</p><ul className="chips">{tech.map(x => <li key={x}>{x}</li>)}</ul></Reveal>
        </div>
      </section>
      <Closing />
    </>
  );
}
