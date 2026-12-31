/**
 * Client list and images, edited at /admin.
 * Live site: Vercel Blob. Local preview: the .local-data folder (never pushed or deployed).
 * Until something is saved, the list in lib/home.ts is shown.
 */
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { del, list, put } from '@vercel/blob';
import { unstable_cache } from 'next/cache';
import { clients as starter } from './home';
import type { ClientData, ClientItem } from './client-types';

export const CLIENTS_TAG = 'clients';
const DATA = 'clients/data-';
export const localDir = process.env.LOCAL_DATA_DIR ?? path.join(process.cwd(), '.local-data');
export const isDev = process.env.NODE_ENV === 'development';

export const storageReady = () => isDev || Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

const defaults = (): ClientData => ({ layout: 'logos', items: starter.map((c, i) => ({ id: `starter-${i + 1}`, kind: 'software', ...c })) });

/** Lists saved before layouts existed are a plain array. */
const parse = (data: ClientData | ClientItem[]): ClientData => (Array.isArray(data) ? { layout: 'details', items: data } : data);

/** Current list straight from storage. Throws if storage cannot be reached, so a save never overwrites unseen data. */
export async function readClients(): Promise<ClientData> {
  if (!storageReady()) return defaults();
  if (isDev) {
    try { return parse(JSON.parse(await readFile(path.join(localDir, 'clients.json'), 'utf8'))); }
    catch (err) { if ((err as NodeJS.ErrnoException).code === 'ENOENT') return defaults(); throw err; }
  }
  const latest = (await list({ prefix: DATA })).blobs.sort((a, b) => b.pathname.localeCompare(a.pathname))[0];
  if (!latest) return defaults();
  // Not 'no-store': Next refuses that while building a public page. Each save has its own address, so this is never out of date.
  const res = await fetch(latest.url, { cache: 'force-cache' });
  if (!res.ok) throw new Error(`Client list could not be read (${res.status})`);
  return parse(await res.json());
}

const cached = unstable_cache(readClients, ['clients'], { tags: [CLIENTS_TAG], revalidate: 3600 });

/** For public pages: cached, and falls back to the starter list if storage is down. */
export async function publicClients(): Promise<ClientData> {
  try { return isDev ? await readClients() : await cached(); }
  catch (err) { console.error('[clients] using the starter list:', err); return defaults(); }
}

export async function saveClients(data: ClientData) {
  const body = JSON.stringify(data, null, 2);
  if (isDev) { await mkdir(localDir, { recursive: true }); await writeFile(path.join(localDir, 'clients.json'), body); return; }
  // A new file each time, because an overwritten one can be served from cache for a while.
  const saved = await put(`${DATA}${Date.now()}.json`, body, { access: 'public', contentType: 'application/json', addRandomSuffix: true });
  const old = (await list({ prefix: DATA })).blobs.filter((b) => b.pathname < saved.pathname).map((b) => b.url);
  if (old.length) await del(old).catch((err) => console.warn('[clients] old list not removed:', err));
}

const types = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' } as const;

/** Real file type from its first bytes. SVG is refused because it can carry scripts. */
function sniff(b: Buffer): keyof typeof types | null {
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return 'webp';
  return null;
}

/** Returns the image address, or null if the file is not a PNG, JPG or WebP. */
export async function saveImage(bytes: Buffer): Promise<string | null> {
  const ext = sniff(bytes);
  if (!ext) return null;
  const name = `${randomUUID()}.${ext}`;
  if (isDev) { await mkdir(localDir, { recursive: true }); await writeFile(path.join(localDir, name), bytes); return `/api/client-images/${name}`; }
  return (await put(`clients/images/${name}`, bytes, { access: 'public', contentType: types[ext] })).url;
}

const localName = /^[0-9a-f-]{36}\.(png|jpg|webp)$/;

export async function readLocalImage(name: string) {
  const ext = name.match(localName)?.[1] as keyof typeof types | undefined;
  if (!isDev || !ext) return null;
  try { return { bytes: await readFile(path.join(localDir, name)), type: types[ext] }; } catch { return null; }
}

export async function deleteImage(url?: string) {
  if (!url || url.startsWith('/clients/')) return; // starting logos ship with the site
  try {
    if (!isDev) await del(url);
    else { const name = url.split('/').pop() ?? ''; if (localName.test(name)) await unlink(path.join(localDir, name)); }
  } catch (err) { console.warn('[clients] image not removed:', err); }
}
