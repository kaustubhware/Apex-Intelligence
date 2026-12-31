import { readLocalImage } from '@/lib/client-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Images added in the local preview. The live site serves them from Vercel Blob instead. */
export async function GET(_: Request, { params }: { params: { name: string } }) {
  const image = await readLocalImage(params.name);
  if (!image) return new Response('Not found', { status: 404 });
  return new Response(new Uint8Array(image.bytes), { headers: { 'Content-Type': image.type } });
}
