import type { Metadata } from 'next';
import { PageHead } from '@/components/Blocks';
import ContactForm from '@/components/ContactForm';
import { contact } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Call, WhatsApp or email Apex Intelligence in Nashik. Send a brief and we usually reply the same day with a clear plan and a fixed price.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Us | Apex Intelligence',
    description:
      'Call, WhatsApp or email Apex Intelligence in Nashik. Send a brief and we usually reply the same day with a clear plan and a fixed price.',
    url: '/contact',
  },
};

export default function Page() {
  return (
    <>
      <PageHead title="Let's talk about your project">Drop us a message or call directly. We usually reply the same day.</PageHead>
      <section className="band"><div className="wrap two">
        <dl className="reach">
          <div><dt>Phone</dt><dd><a href={contact.phoneHref}>{contact.phoneDisplay}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">{contact.phoneDisplay}</a></dd></div>
          <div><dt>Email</dt><dd><a href={contact.emailHref}>{contact.email}</a></dd></div>
          <div><dt>Address</dt><dd>{contact.addressLines.join(', ')}</dd></div>
        </dl>
        <ContactForm />
      </div></section>
    </>
  );
}
