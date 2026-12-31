'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

import { FaWhatsapp } from 'react-icons/fa';

import { getGear } from '@/lib/equipment';
import { contact } from '@/lib/site';
import type { ContactPayload, ContactStatus } from '@/types';

/** Opens WhatsApp with the enquiry typed in. The visitor still has to press send there. */
function whatsappLink(p: ContactPayload) {
  const text = ['New website enquiry', '', `Subject: ${p.subject}`, `Name: ${p.name}`, `Email: ${p.email}`, p.phone ? `Phone: ${p.phone}` : undefined, '', p.message.slice(0, 1500)]
    .filter((line) => line !== undefined)
    .join('\n');
  return `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;
}

function read(form: HTMLFormElement): ContactPayload {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? '').trim();
  return { name: get('name'), email: get('email'), phone: get('phone') || undefined, subject: get('subject'), message: get('message') };
}

/**
 * Contact form.
 *
 * Submits JSON to the internal `/api/contact` route rather than posting
 * straight to a third-party endpoint. That keeps the provider (and its
 * credentials) on the server, where it can be swapped without touching
 * this component. See app/api/contact/route.ts.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<ContactStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  /** WhatsApp link for the enquiry last submitted, offered next to the result. */
  const [waLink, setWaLink] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  /** When the form was rendered — used to spot instant bot submissions. */
  const mountedAt = useRef<number>(Date.now());

  const subject = useRef<HTMLInputElement>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
    // Links such as /contact?about=ssd-testing fill in the subject. Only known names are used.
    const about = new URLSearchParams(window.location.search).get('about');
    const name = about === 'semiconductor' ? 'Semiconductor equipment' : about && getGear(about)?.name;
    if (name && subject.current && !subject.current.value) subject.current.value = `Enquiry: ${name}`;
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Keep a reference: React clears currentTarget once we await.
    const form = e.currentTarget;

    setStatus('submitting');
    setError(null);

    const data = new FormData(form);
    const payload: ContactPayload & { company: string; elapsed: number } = {
      ...read(form),
      // Honeypot — a real person never sees or fills this in
      company: String(data.get('company') ?? ''),
      elapsed: Date.now() - mountedAt.current,
    };

    setWaLink(whatsappLink(payload));

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !body.ok) {
        throw new Error(body.error ?? 'Request failed');
      }

      setStatus('success');
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setStatus('error');
    }
  }

  function openWhatsApp() {
    const form = formRef.current;
    if (!form?.reportValidity()) return;
    window.open(whatsappLink(read(form)), '_blank', 'noopener,noreferrer');
  }

  const submitting = status === 'submitting';

  return (
    <form ref={formRef} className="form" onSubmit={handleSubmit}>
      {/* Honeypot. Hidden from sight and from screen readers, and skipped
          in the tab order — only an automated filler ever populates it. */}
      <div aria-hidden="true" className="offscreen">
        <label htmlFor="company">Company (leave this empty)</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <label>Name<input name="name" autoComplete="name" maxLength={120} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
      <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
      <label>Subject<input ref={subject} name="subject" placeholder="Probe pins for BGA packages" maxLength={200} required /></label>
      <label className="full">Message<textarea name="message" rows={5} minLength={10} maxLength={5000} required /></label>
      <div className="full form-end">
        <button type="submit" className="btn big" disabled={submitting}>{submitting ? 'Sending…' : 'Send enquiry'}</button>
        <button type="button" className="btn big wa-btn" onClick={openWhatsApp}><FaWhatsapp aria-hidden /> Send on WhatsApp</button>
        <p role="status">
          {status === 'success' && <>Enquiry sent. We&apos;ll get back to you within 1 business day. Want a faster reply? <a href={waLink} target="_blank" rel="noopener noreferrer">Send it on WhatsApp too</a>.</>}
          {status === 'error' && <>{error ?? 'Something went wrong.'} <a href={waLink} target="_blank" rel="noopener noreferrer">Send this enquiry on WhatsApp</a>.</>}
        </p>
      </div>
    </form>
  );
}
