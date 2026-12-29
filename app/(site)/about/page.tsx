import type { Metadata } from 'next';
import { Closing, PageHead } from '@/components/Blocks';
import { Count, Reveal } from '@/components/Motion';
import { numbers, promises, values } from '@/lib/home';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Four engineers from Nashik building software people actually use. Learn how Apex Intelligence works, what we value, and who we build for.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us | Apex Intelligence',
    description:
      'Four engineers from Nashik building software people actually use. Learn how Apex Intelligence works, what we value, and who we build for.',
    url: '/about',
  },
};

export default function Page() {
  return (
    <>
      <PageHead title="We build software people actually use">Four engineers from Nashik who got tired of watching businesses run on broken tools and endless spreadsheets.</PageHead>
      <section className="band"><div className="wrap two">
        <h2>Why we started</h2>
        <Reveal className="prose">
          <p>We started Apex Intelligence in 2025 after seeing the same problem everywhere: expensive software that nobody used. Vendors who disappeared after launch. Systems that needed a consultant just to run a report.</p>
          <p>We work with clients in retail, construction, hospitality, and telecom. We build their websites, ERP systems, dashboards, and cloud setups.</p>
          <p className="pull">Software should work for the people using it, not the other way around.</p>
        </Reveal>
      </div></section>
      <section className="dark-band"><div className="wrap two"><h2>Where we stand</h2><dl className="nums">{numbers.map(n => <div key={n.label}><dt>{n.label}</dt><dd><Count to={n.value} suffix={n.suffix} /></dd></div>)}</dl></div></section>
      <section className="band"><div className="wrap"><h2>What matters to us on every project</h2>
        <div className="values">{values.map((v, i) => <Reveal key={v.head} delay={(i % 3) * 80}><h3>{v.head}</h3><p>{v.text}</p></Reveal>)}</div>
      </div></section>
      <section className="band tint"><div className="wrap two"><div><h2>Why clients pick us</h2><p className="sub">We&apos;re not a large agency and we&apos;re not a freelancer. We&apos;re a small team that takes full ownership of what we build.</p></div><ul className="ticks big-ticks">{promises.map(p => <li key={p}>{p}</li>)}</ul></div></section>
      <Closing title="Want to work with us?" text="Book a free 30-minute call. We'll look at your workflow and tell you honestly what we can and can't do for you." />
    </>
  );
}
