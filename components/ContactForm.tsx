'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

import { contact } from '@/lib/site';
import type { ContactPayload, ContactStatus } from '@/types';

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

  /** When the form was rendered — used to spot instant bot submissions. */
  const mountedAt = useRef<number>(Date.now());

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Keep a reference: React clears currentTarget once we await.
    const form = e.currentTarget;

    setStatus('submitting');
    setError(null);

    const data = new FormData(form);
    const payload: ContactPayload & { company: string; elapsed: number } = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      subject: String(data.get('subject') ?? ''),
      message: String(data.get('message') ?? ''),
      // Honeypot — a real person never sees or fills this in
      company: String(data.get('company') ?? ''),
      elapsed: Date.now() - mountedAt.current,
    };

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

  const submitting = status === 'submitting';

  return (
    <form className="form" onSubmit={handleSubmit}>
      {/* Honeypot. Hidden from sight and from screen readers, and skipped
          in the tab order — only an automated filler ever populates it. */}
      <div aria-hidden="true" className="offscreen">
        <label htmlFor="company">Company (leave this empty)</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <label>Name<input name="name" autoComplete="name" maxLength={120} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
      <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
      <label>Subject<input name="subject" placeholder="ERP for my business" maxLength={200} required /></label>
      <label className="full">Message<textarea name="message" rows={5} minLength={10} maxLength={5000} required /></label>
      <div className="full form-end">
        <button type="submit" className="btn big" disabled={submitting}>{submitting ? 'Sending…' : 'Send message'}</button>
        <p role="status">
          {status === 'success' && "Message sent. We'll get back to you within 1 business day."}
          {status === 'error' && <>{error ?? 'Something went wrong.'} You can also email <a href={contact.emailHref}>{contact.email}</a>.</>}
        </p>
      </div>
    </form>
  );
}
