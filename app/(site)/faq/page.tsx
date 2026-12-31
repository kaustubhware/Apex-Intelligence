import type { Metadata } from 'next';
import { Closing, Faqs, JsonLd, PageHead } from '@/components/Blocks';
import { allFaqs, faqGroups } from '@/lib/faq';
import { contact } from '@/lib/site';

export const metadata: Metadata = {
  title: 'FAQ: Buying Test Equipment',
  description:
    'Who makes the equipment, how pricing works, who handles installation and warranty, and how to choose. Answered plainly.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'FAQ | Skyvolt',
    description: 'Pricing, installation, warranty and how to choose. Answered plainly.',
    url: '/faq',
  },
};

/** FAQPage schema — these can surface directly in search results. */
const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: allFaqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHead title="Questions to ask before you buy">{allFaqs.length} answers on price, support and choosing equipment. If yours is not here, call {contact.phoneDisplay} and ask.</PageHead>
      <section className="band"><div className="wrap">
        <nav className="jump" aria-label="Question groups" style={{ marginBottom: 64 }}>{faqGroups.map(g => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}</nav>
        {faqGroups.map(g => <div key={g.id} id={g.id} className="two group"><div><h2>{g.title}</h2><p className="sub">{g.intro}</p></div><Faqs items={g.items} /></div>)}
      </div></section>
      <Closing title="Still have a question?" text="Call, WhatsApp or send a brief. You will get a straight answer from one of the founders." cta="Ask us directly"><a className="more" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp us</a></Closing>
    </>
  );
}
