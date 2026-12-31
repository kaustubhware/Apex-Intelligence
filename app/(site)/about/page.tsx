import type { Metadata } from 'next';
import { Closing, PageHead } from '@/components/Blocks';
import Clients from '@/components/Clients';
import { Reveal } from '@/components/Motion';
import Sectors from '@/components/Sectors';
import { promises, values } from '@/lib/home';

const title = 'About Us';
const description = 'Skyvolt is a Nashik company supplying semiconductor test equipment, contact parts and lab tools to chip makers and electronics labs in India.';

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/about' },
  openGraph: { title: `${title} | Skyvolt`, description, url: '/about' },
};

export const revalidate = 3600;

export default function Page() {
  return (
    <>
      <PageHead title="We help chip teams buy the right equipment" photo={{ src: '/services/wafer.jpg', alt: 'Close-up of chips on a silicon wafer' }}>Four engineers from Nashik, supplying test equipment, contact parts and lab tools to semiconductor teams in India.</PageHead>
      <section className="band"><div className="wrap two">
        <h2>What we do</h2>
        <Reveal className="prose">
          <p>Chip testing depends on small things going right: a clean contact, a steady temperature, a pin that still has its spring. When one of them slips, good parts get thrown away.</p>
          <p>Specialist manufacturers already build equipment for this. The hard part is knowing which option fits your package, your volume and your budget, and who to call once it arrives.</p>
          <p>That is our job. We help you choose, get you a clear quote, and stay your contact in India after delivery.</p>
          <p className="pull">Start with the problem on the test floor. Then pick the machine.</p>
        </Reveal>
      </div></section>
      <section className="band tint"><div className="wrap"><h2>What matters to us</h2>
        <div className="values">{values.map((v, i) => <Reveal key={v.head} delay={(i % 3) * 80}><h3>{v.head}</h3><p>{v.text}</p></Reveal>)}</div>
      </div></section>
      <section className="dark-band"><div className="wrap two"><div><h2>What you can expect</h2><p className="sub">The same for one box of probe pins or a full line.</p></div><ul className="ticks big-ticks">{promises.map(p => <li key={p}>{p}</li>)}</ul></div></section>
      <Clients />
      <Sectors />
      <Closing title="Want to work with us?" text="Tell us what you test and where it goes wrong. We will tell you honestly what we can and cannot supply." />
    </>
  );
}
