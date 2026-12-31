import type { Metadata } from 'next';
import { Closing, PageHead } from '@/components/Blocks';
import Steps from '@/components/Steps';
import { promises } from '@/lib/home';

const title = 'How We Work';
const description = 'Four steps to buying semiconductor test equipment from Skyvolt: the problem, the options, a full written quote, and one contact after delivery.';

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/process' },
  openGraph: { title: `${title} | Skyvolt`, description, url: '/process' },
};

export default function Page() {
  return (
    <>
      <PageHead title="How buying from us works">Four steps, from the problem on your test floor to support after delivery.</PageHead>
      <section className="band"><div className="wrap two"><div className="stick"><h2>Four steps, no surprises</h2><p className="sub">The same path for a box of pins or a full machine. Small orders just move through it faster.</p></div><Steps detail /></div></section>
      <section className="dark-band"><div className="wrap two"><h2>What every order includes</h2><ul className="ticks big-ticks">{promises.map(p => <li key={p}>{p}</li>)}</ul></div></section>
      <Closing title="Ready to start?" text="Send us your package type, volume and what you want to improve." />
    </>
  );
}
