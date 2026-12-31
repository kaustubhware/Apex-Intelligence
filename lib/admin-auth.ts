/**
 * Sign-in for /admin.
 * The first password is ADMIN_PASSWORD. "Change password" replaces it with a stored record.
 * Forgotten it? Set a different ADMIN_PASSWORD and deploy: that cancels the stored record.
 */
import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { readAuth, saveAuth, type AuthRecord } from './auth-store';
import { isDev } from './client-store';

export const COOKIE = 'skyvolt_admin';
export const SESSION_SECONDS = 8 * 60 * 60;
export const MIN_LENGTH = 12;

/** ADMIN_LOGIN_REQUIRED=false skips sign-in, in the local preview only. The live site always asks. */
export const loginOff = () => isDev && process.env.ADMIN_LOGIN_REQUIRED?.trim().toLowerCase() === 'false';

const first = () => process.env.ADMIN_PASSWORD ?? '';
export const adminReady = () => first().length >= MIN_LENGTH;

/** Why admin is off. Says nothing about the password itself beyond missing or too short. */
export const offReason = () => (first() ? `ADMIN_PASSWORD is too short. Use ${MIN_LENGTH} characters or more.` : 'ADMIN_PASSWORD is missing or empty.');

/** Known only to the server. Without it the stored record is useless, even to someone who finds its address. */
const secret = () => process.env.BLOB_READ_WRITE_TOKEN || (isDev ? 'local-preview' : '');
export const canChangePassword = () => Boolean(secret());

const sha = (s: string) => createHash('sha256').update(s).digest();
const same = (a: string, b: string) => timingSafeEqual(sha(a), sha(b));
const keyed = (key: string, s: string) => createHmac('sha256', key).update(s).digest('hex');
const slowHash = (password: string, salt: string) => scryptSync(keyed(secret(), `password:${password}`), salt, 32).toString('hex');
const firstMark = () => keyed(secret(), `first:${first()}`);

/** The stored record, unless ADMIN_PASSWORD has been changed since it was made. */
async function current(): Promise<AuthRecord | null> {
  if (!canChangePassword()) return null;
  const record = await readAuth();
  return record && same(record.env, firstMark()) ? record : null;
}

const sessionKey = (record: AuthRecord | null) => `skyvolt-admin:${record ? record.hash + secret() : first()}`;

function session(record: AuthRecord | null) {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return `${expires}.${keyed(sessionKey(record), expires)}`;
}

const matches = (record: AuthRecord | null, given: string) => (record ? same(slowHash(given, record.salt), record.hash) : same(given, first()));

/** Returns a new session, or null if the password is wrong. */
export async function signIn(given: string) {
  if (!adminReady()) return null;
  const record = await current();
  return matches(record, given) ? session(record) : null;
}

/** Returns a new session, or null if the current password is wrong. Every other session ends. */
export async function changePassword(given: string, next: string) {
  if (!matches(await current(), given)) return null;
  const salt = randomBytes(16).toString('hex');
  const record = { salt, hash: slowHash(next, salt), env: firstMark() };
  await saveAuth(record);
  return session(record);
}

export async function signedIn() {
  if (loginOff()) return true;
  if (!adminReady()) return false;
  const [expires, mac] = (cookies().get(COOKIE)?.value ?? '').split('.');
  if (!expires || !mac || !(Number(expires) > Date.now())) return false;
  return same(mac, keyed(sessionKey(await current()), expires));
}

/** Refuses requests sent from another website. */
export function sameSite(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try { return new URL(origin).host === request.headers.get('host'); } catch { return false; }
}
