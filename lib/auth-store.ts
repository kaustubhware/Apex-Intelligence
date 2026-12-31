/** Keeps the password record made by "Change password" on /admin. Never holds the password itself. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { del, list, put } from '@vercel/blob';
import { isDev, localDir, storageReady } from './client-store';

export interface AuthRecord { salt: string; hash: string; env: string }

const PREFIX = 'admin/auth-';
const file = path.join(localDir, 'admin-auth.json');

/** Null if the password was never changed. Throws if storage cannot be read, so an old password is never let back in. */
export async function readAuth(): Promise<AuthRecord | null> {
  if (isDev) {
    try { return JSON.parse(await readFile(file, 'utf8')); }
    catch (err) { if ((err as NodeJS.ErrnoException).code === 'ENOENT') return null; throw err; }
  }
  if (!storageReady()) return null;
  const latest = (await list({ prefix: PREFIX })).blobs.sort((a, b) => b.pathname.localeCompare(a.pathname))[0];
  if (!latest) return null;
  const res = await fetch(latest.url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Password record could not be read (${res.status})`);
  return res.json();
}

export async function saveAuth(record: AuthRecord) {
  const body = JSON.stringify(record);
  if (isDev) { await mkdir(localDir, { recursive: true }); await writeFile(file, body); return; }
  const saved = await put(`${PREFIX}${Date.now()}.json`, body, { access: 'public', contentType: 'application/json', addRandomSuffix: true });
  const old = (await list({ prefix: PREFIX })).blobs.filter((b) => b.pathname < saved.pathname).map((b) => b.url);
  if (old.length) await del(old).catch((err) => console.warn('[admin] old record not removed:', err));
}
