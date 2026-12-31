import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Closing, PageHead } from '@/components/Blocks';
import GearArt from '@/components/GearArt';
import GearCards from '@/components/GearCards';
import { Reveal } from '@/components/Motion';
import { gear, getGear, type Gear } from '@/lib/equipment';
import { contact, siteConfig } from '@/lib/site';

interface Props { params: { slug: string } }

export const dynamicParams = false;
export const generateStaticParams = () => gear.map(g => ({ slug: g.slug }));

export function generateMetadata({ params }: Props): Metadata {
  const g = getGear(params.slug);
  if (!g) return { title: 'Service not found' };
  return {
    title: g.name,
    description: g.summary,
    alternates: { canonical: `/services/${g.slug}` },
    openGraph: { title: `${g.name} | ${siteConfig.name}`, description: g.summary, url: `/services/${g.slug}` },
  };
}

export default function Page({ params }: Props) {
  const g = getGear(params.slug);
  if (!g) notFound();
  const related = g.related.map(getGear).filter((x): x is Gear => Boolean(x));

  return (
    <>
      <PageHead title={g.headline} trail={[{ label: 'Services', href: '/services' }, { label: g.name, href: `/services/${g.slug}` }]} photo={{ src: `/services/${g.slug}.jpg`, alt: g.photo }}>{g.summary}</PageHead>
      <section className="facts" aria-label="At a glance"><dl className="wrap">{g.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>

      <section className="band"><div className="wrap two">
        <div><h2>Why it matters</h2><div className="svc-art" style={{ marginTop: 32 }}><GearArt id={g.art} /></div></div>
        <div>
          <div className="prose">{g.intro.map(p => <p key={p}>{p}</p>)}</div>
          <div className="fit" style={{ marginTop: 36 }}><h3>Best fit for</h3><ul className="ticks">{g.fit.map(x => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </div></section>

      <section className="dark-band"><div className="wrap">
        <h2>{g.rangeTitle}</h2>
        <ul className="range">{g.range.map((r, i) => <li key={r.name}><Reveal delay={(i % 2) * 80}><h3>{r.name}</h3><p>{r.text}</p></Reveal></li>)}</ul>
      </div></section>

      {g.specs && <section className="band"><div className="wrap two">
        <div><h2>Key figures</h2><p className="sub">Published by the manufacturer. They vary by model and conditions, so ask us for the datasheet before you decide.</p></div>
        <dl className="specs">{g.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div></section>}

      <section className="band tint"><div className="wrap"><h2>Often needed together</h2><GearCards items={related} /></div></section>
      <Closing title={`Need ${g.name.toLowerCase().replace('ssd', 'SSD')}?`} text="Send us your part type, volume and target. We will reply with options and a datasheet." cta="Ask for a quote" href={`/contact?about=${g.slug}`}><a className="more" href={contact.phoneHref}>{contact.phoneDisplay}</a></Closing>
    </>
  );
}
