'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError('');
    const password = new FormData(event.currentTarget).get('password');
    try {
      const res = await fetch('/api/admin/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      if (res.ok) router.refresh();
      else setError((await res.json()).error);
    } catch { setError('Could not connect. Please try again.'); }
    setBusy(false);
  }

  return (
    <form className="form admin-login" onSubmit={submit}>
      <label className="full">Password<input type="password" name="password" autoComplete="current-password" required /></label>
      <div className="full form-end"><button className="btn big" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button><p role="alert">{error}</p></div>
    </form>
  );
}
