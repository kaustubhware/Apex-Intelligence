/** Sign-in for /admin. One password, from ADMIN_PASSWORD. Changing it signs everyone out. */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const COOKIE = 'skyvolt_admin';
export const SESSION_SECONDS = 8 * 60 * 60;
const MIN_LENGTH = 12;

const password = () => process.env.ADMIN_PASSWORD ?? '';
export const adminReady = () => password().length >= MIN_LENGTH;

const hash = (s: string) => createHash('sha256').update(s).digest();
const sign = (s: string) => createHmac('sha256', `skyvolt-admin:${password()}`).update(s).digest('hex');

export const passwordMatches = (given: string) => adminReady() && timingSafeEqual(hash(given), hash(password()));

export function newSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires)}`;
}

export function signedIn() {
  if (!adminReady()) return false;
  const [expires, mac] = (cookies().get(COOKIE)?.value ?? '').split('.');
  if (!expires || !mac || !(Number(expires) > Date.now())) return false;
  return timingSafeEqual(hash(mac), hash(sign(expires)));
}

/** Refuses requests sent from another website. */
export function sameSite(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try { return new URL(origin).host === request.headers.get('host'); } catch { return false; }
}
