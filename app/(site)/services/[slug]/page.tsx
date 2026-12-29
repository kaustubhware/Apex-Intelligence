import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowRight } from 'react-icons/fi';

import { Closing, Faqs, JsonLd, PageHead } from '@/components/Blocks';
import { Reveal } from '@/components/Motion';
import ServiceArt from '@/components/ServiceArt';
import { artFor } from '@/lib/home';
import { getService, services, serviceSlugs } from '@/lib/services';
import { contact, siteConfig } from '@/lib/site';

interface Props {
  params: { slug: string };
}

/** All seven service pages are prerendered at build time. */
export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getService(params.slug);
  if (!service) return { title: 'Service not found' };

  const title = `${service.name} — Nashik & across India`;

  return {
    title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | ${siteConfig.name}`,
      description: service.summary,
      url: `/services/${service.slug}`,
    },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = getService(params.slug);
  if (!service) notFound();

  const related = service.related
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  /** Service schema so the page can win a rich result of its own. */
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.summary,
    serviceType: service.name,
    provider: {
      '@type': 'ProfessionalService',
      name: siteConfig.name,
      telephone: contact.phoneDisplay,
      email: contact.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: contact.city,
        addressRegion: contact.region,
        addressCountry: 'IN',
      },
    },
    areaServed: 'IN',
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHead title={`${service.headline} ${service.headlineAccent}`} trail={[{ label: 'Services', href: '/services' }]}>{service.summary}</PageHead>
      <section className="facts" aria-label="At a glance"><dl className="wrap">
        <div><dt>Typical timeline</dt><dd>{service.timeline}</dd></div>
        <div><dt>Starting from</dt><dd>{service.priceFrom}</dd></div>
        <div><dt>Quote</dt><dd>Fixed, before we build</dd></div>
        <div><dt>After launch</dt><dd>30 days free fixes</dd></div>
      </dl></section>

      <section className="band"><div className="wrap two">
        <div><h2>What this actually is</h2><div className="svc-art" style={{ marginTop: 32 }}><ServiceArt id={artFor(service.slug)} /></div></div>
        <div>
          <div className="prose">{service.intro.map(p => <p key={p}>{p}</p>)}</div>
          <div className="fit" style={{ marginTop: 36 }}><h3>Best fit if</h3><ul className="ticks">{service.bestFor.map(b => <li key={b}>{b}</li>)}</ul></div>
        </div>
      </div></section>

      <section className="dark-band"><div className="wrap two">
        <div className="stick"><h2>What&apos;s included</h2><p className="sub">Everything here is inside the fixed quote. Anything outside it we tell you about before starting, not after.</p></div>
        <ul className="ticks big-ticks">{service.includes.map(x => <li key={x}>{x}</li>)}</ul>
      </div></section>

      <section className="band"><div className="wrap">
        <h2>How the project runs</h2>
        <ol className="stages">{service.steps.map((s, i) => <li key={s.title}><Reveal delay={i * 80}><span className="when">{s.duration}</span><h3>{s.title}</h3><p>{s.body}</p></Reveal></li>)}</ol>
      </div></section>

      <section className="band tint"><div className="wrap two">
        <div><h2>What you end up owning</h2><p className="sub">Every engagement ends with the same handover, whether or not you continue with us. No hostage code, no accounts in our name.</p><ul className="ticks" style={{ gridTemplateColumns: '1fr' }}>{service.deliverables.map(x => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>What we build it with</h2><p className="sub">Chosen for how long you will have to live with it, not for what is fashionable this year.</p><div className="stack" style={{ marginTop: 28 }}>{service.stack.map(g => <div key={g.group}><h3>{g.group}</h3><ul className="chips">{g.items.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div></div>
      </div></section>

      <section className="band"><div className="wrap two">
        <div><h2>Asked most often</h2><p className="sub">If yours is not here, call {contact.phoneDisplay} and ask. We would rather answer it before you commit.</p></div>
        <Faqs items={service.faqs} />
      </div></section>

      <section className="band tint"><div className="wrap">
        <h2>Often paired with</h2>
        <div className="pair">{related.map(r => <Link key={r.slug} href={`/services/${r.slug}`}><h3>{r.name}</h3><p>{r.summary}</p><span className="more">Read more <FiArrowRight aria-hidden /></span></Link>)}</div>
      </div></section>
      <Closing title={`Thinking about ${service.name}?`} text="Send a brief or call directly. You get a clear plan and a fixed price, usually the same day." cta="Start a project"><a className="more" href={contact.phoneHref}>{contact.phoneDisplay}</a></Closing>
    </>
  );
}
