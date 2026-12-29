import type { Metadata } from 'next';
import { Closing, PageHead } from '@/components/Blocks';
import Steps from '@/components/Steps';
import { promises } from '@/lib/home';

export const metadata: Metadata = {
  title: 'How We Work — Our Process',
  description:
    'Four steps, no surprises: discovery, design with a fixed quote, build with weekly demos, and launch with 30 days of hypercare.',
  alternates: { canonical: '/process' },
  openGraph: {
    title: 'How We Work — Our Process | Apex Intelligence',
    description:
      'Four steps, no surprises: discovery, design with a fixed quote, build with weekly demos, and launch with 30 days of hypercare.',
    url: '/process',
  },
};

const compare = [
  ['Fixed price before development', 'Always', 'Rarely'],
  ['Working demo within 14 days', 'Guaranteed', 'Weeks of planning first'],
  ['Co-founder on every call', 'Yes', 'Account manager'],
  ['On-site support in Maharashtra', 'Yes, in person', 'Remote only'],
  ['30-day post-launch hypercare', 'Included', 'Billed separately'],
  ['Full documentation and training', 'Included', 'Optional add-on'],
  ['AMC renewal rate', '98%', 'Industry avg ~60%'],
];

export default function Page() {
  return (
    <>
      <PageHead title="How a project actually runs">Four steps. Fixed price. Working demo in 14 days. No endless back-and-forth.</PageHead>
      <section className="band"><div className="wrap two"><div className="stick"><h2>Four steps, no surprises</h2><p className="sub">Every project follows the same path. You always know where things stand.</p></div><Steps detail /></div></section>
      <section className="dark-band"><div className="wrap two"><h2>What every project includes</h2><ul className="ticks big-ticks">{promises.map(p => <li key={p}>{p}</li>)}</ul></div></section>
      <section className="band"><div className="wrap">
        <h2>Us vs. a typical agency</h2><p className="sub">Most agencies make the process complicated. We keep it simple.</p>
        <div className="compare" tabIndex={0} role="region" aria-label="Comparison table"><table>
          <thead><tr><th>What clients care about</th><th>Apex Intelligence</th><th>Typical agency</th></tr></thead>
          <tbody>{compare.map(r => <tr key={r[0]}>{r.map(c => <td key={c}>{c}</td>)}</tr>)}</tbody>
        </table></div>
      </div></section>
      <Closing title="Want to get started?" text="Book a free 30-minute call. We'll look at your situation and give you an honest answer, no sales pitch." />
    </>
  );
}
