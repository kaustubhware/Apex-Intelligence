/** Shared application types. */

/** Payload accepted by POST /api/contact. */
export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export type ContactStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface FaqEntry {
  question: string;
  answer: string;
}
