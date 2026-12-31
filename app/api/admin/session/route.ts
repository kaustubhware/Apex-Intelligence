import { NextResponse } from 'next/server';
import { adminReady, COOKIE, newSession, passwordMatches, sameSite, SESSION_SECONDS } from '@/lib/admin-auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_TRIES = 8;
/** Per server instance. Slows guessing; the long password is the real protection. */
const failed = new Map<string, number[]>();

const options = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/' } as const;
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  if (!sameSite(request)) return fail('Request refused.', 403);
  if (!adminReady()) return fail('Set ADMIN_PASSWORD (12 characters or more) first.', 503);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const recent = (failed.get(ip) ?? []).filter((t) => Date.now() - t < WINDOW_MS);
  if (recent.length >= MAX_TRIES) return fail('Too many tries. Wait 15 minutes.', 429);

  const body = await request.json().catch(() => null);
  if (typeof body?.password !== 'string' || !passwordMatches(body.password)) {
    if (failed.size > 500) failed.clear();
    failed.set(ip, [...recent, Date.now()]);
    return fail('Wrong password.', 401);
  }
  failed.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, newSession(), { ...options, maxAge: SESSION_SECONDS });
  return res;
}

export async function DELETE(request: Request) {
  if (!sameSite(request)) return fail('Request refused.', 403);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, '', { ...options, maxAge: 0 });
  return res;
}
