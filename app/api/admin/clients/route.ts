import { randomUUID } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { sameSite, signedIn } from '@/lib/admin-auth';
import { CLIENTS_TAG, deleteImage, readClients, saveClients, saveImage, storageReady } from '@/lib/client-store';
import { MAX_CLIENTS, type ClientData, type ClientItem } from '@/lib/client-types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PAGE_SIZE = 10;
const MAX_IMAGE = 1024 * 1024;
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

function refused(request: Request) {
  if (request.method !== 'GET' && !sameSite(request)) return fail('Request refused.', 403);
  if (!signedIn()) return fail('Please sign in again.', 401);
  if (!storageReady()) return fail('Image storage is not connected yet.', 503);
  return null;
}

async function commit(data: ClientData) {
  await saveClients(data);
  revalidateTag(CLIENTS_TAG);
  revalidatePath('/');
  revalidatePath('/about');
}

const guard = (run: (request: Request) => Promise<NextResponse>) => async (request: Request) => {
  const no = refused(request);
  if (no) return no;
  try { return await run(request); }
  catch (err) { console.error('[admin] clients:', err); return fail('Could not save or load. Please try again.', 500); }
};

export const GET = guard(async (request) => {
  const { items, layout } = await readClients();
  const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.trunc(Number(new URL(request.url).searchParams.get('page'))) || 1));
  return NextResponse.json({ ok: true, items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), page, pages, total: items.length, layout });
});

/** Adds a client, or updates one when the form carries an id. */
export const POST = guard(async (request) => {
  if (Number(request.headers.get('content-length')) > MAX_IMAGE + 20_000) return fail('The image is too large (1 MB at most).', 413);
  const form = await request.formData().catch(() => null);
  if (!form) return fail('Request not understood.', 400);
  const text = (key: string) => { const v = form.get(key); return typeof v === 'string' ? v.trim() : ''; };

  const [id, name, work, kind] = [text('id'), text('name'), text('work'), text('kind')];
  if (!name || name.length > 80) return fail('Enter a client name (80 characters at most).', 422);
  if (!work || work.length > 160) return fail('Enter what you supplied or built (160 characters at most).', 422);
  if (kind !== 'equipment' && kind !== 'software') return fail('Choose the type of work.', 422);
  if (text('permission') !== 'yes') return fail('Confirm that you have written permission to show this client.', 422);

  const { items, layout } = await readClients();
  const current = id ? items.find((c) => c.id === id) : undefined;
  if (id && !current) return fail('This client no longer exists. Refresh the page.', 404);
  if (!current && items.length >= MAX_CLIENTS) return fail(`The list is full (${MAX_CLIENTS} clients).`, 422);
  if (items.some((c) => c !== current && c.name.toLowerCase() === name.toLowerCase())) return fail('That client is already on the list.', 409);

  let image = text('removeImage') === 'yes' ? undefined : current?.image;
  const file = form.get('image');
  if (file instanceof File && file.size) {
    if (file.size > MAX_IMAGE) return fail('The image is too large (1 MB at most).', 413);
    const saved = await saveImage(Buffer.from(await file.arrayBuffer()));
    if (!saved) return fail('Use a PNG, JPG or WebP image.', 415);
    image = saved;
  }

  const item: ClientItem = { id: current?.id ?? randomUUID(), name, work, kind, ...(image && { image }) };
  await commit({ layout, items: current ? items.map((c) => (c === current ? item : c)) : [...items, item] });
  if (current?.image && current.image !== image) await deleteImage(current.image);
  return NextResponse.json({ ok: true, item });
});

/** Chooses how clients appear on the site. */
export const PUT = guard(async (request) => {
  const layout = (await request.json().catch(() => null))?.layout;
  if (layout !== 'details' && layout !== 'logos') return fail('Choose a layout.', 422);
  const { items } = await readClients();
  await commit({ layout, items });
  return NextResponse.json({ ok: true, layout });
});

export const DELETE = guard(async (request) => {
  const id = new URL(request.url).searchParams.get('id');
  const { items, layout } = await readClients();
  const gone = items.find((c) => c.id === id);
  if (!gone) return fail('This client no longer exists. Refresh the page.', 404);
  await commit({ layout, items: items.filter((c) => c !== gone) });
  await deleteImage(gone.image);
  return NextResponse.json({ ok: true });
});
