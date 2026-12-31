import { NextResponse } from 'next/server';
import { adminReady, canChangePassword, changePassword, COOKIE, MIN_LENGTH, sameSite, SESSION_SECONDS, signedIn, signIn } from '@/lib/admin-auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_TRIES = 8;
/** Per server instance. Slows guessing; the long password is the real protection. */
const failed = new Map<string, number[]>();

const options = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/' } as const;
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

function done(session: string) {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, session, { ...options, maxAge: SESSION_SECONDS });
  return res;
}

/** Runs a password check, counting wrong tries. */
async function check(request: Request, wrong: string, run: () => Promise<string | null>) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const recent = (failed.get(ip) ?? []).filter((t) => Date.now() - t < WINDOW_MS);
  if (recent.length >= MAX_TRIES) return fail('Too many tries. Wait 15 minutes.', 429);
  try {
    const session = await run();
    if (session) { failed.delete(ip); return done(session); }
  } catch (err) {
    console.error('[admin] password:', err);
    return fail('Could not reach the storage. Please try again.', 500);
  }
  if (failed.size > 500) failed.clear();
  failed.set(ip, [...recent, Date.now()]);
  return fail(wrong, 401);
}

/** Sign in. */
export async function POST(request: Request) {
  if (!sameSite(request)) return fail('Request refused.', 403);
  if (!adminReady()) return fail(`Set ADMIN_PASSWORD (${MIN_LENGTH} characters or more) first.`, 503);
  const body = await request.json().catch(() => null);
  const password = typeof body?.password === 'string' ? body.password.slice(0, 200) : '';
  return check(request, 'Wrong password.', () => signIn(password));
}

/** Change password. */
export async function PUT(request: Request) {
  if (!sameSite(request)) return fail('Request refused.', 403);
  if (!(await signedIn().catch(() => false))) return fail('Please sign in again.', 401);
  if (!adminReady()) return fail('Set ADMIN_PASSWORD first.', 503);
  if (!canChangePassword()) return fail('Connect the Blob store first.', 503);
  const body = await request.json().catch(() => null);
  const { current, next } = body ?? {};
  if (typeof current !== 'string' || typeof next !== 'string') return fail('Request not understood.', 400);
  if (next.length < MIN_LENGTH || next.length > 200) return fail(`Use at least ${MIN_LENGTH} characters for the new password.`, 422);
  if (next !== next.trim()) return fail('The new password cannot start or end with a space.', 422);
  if (next === current) return fail('Choose a password different from the current one.', 422);
  // 403, not 401: the person is still signed in, only the typed password is wrong.
  const res = await check(request, 'The current password is wrong.', () => changePassword(current.slice(0, 200), next));
  return res.status === 401 ? fail('The current password is wrong.', 403) : res;
}

/** Sign out. */
export async function DELETE(request: Request) {
  if (!sameSite(request)) return fail('Request refused.', 403);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, '', { ...options, maxAge: 0 });
  return res;
}
