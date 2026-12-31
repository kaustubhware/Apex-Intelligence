'use client';

import { useState } from 'react';

export default function ChangePassword() {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('next') !== data.get('again')) { setNote('The two new passwords do not match.'); return; }
    setBusy(true); setNote('');
    try {
      const res = await fetch('/api/admin/session', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ current: data.get('current'), next: data.get('next') }) });
      if (res.ok) { form.reset(); setNote('Password changed. Use the new one next time you sign in.'); }
      else setNote((await res.json()).error);
    } catch { setNote('Could not connect. Please try again.'); }
    setBusy(false);
  }

  return (
    <details className="admin-password">
      <summary>Change password</summary>
      <form className="form" onSubmit={submit}>
        <input type="text" name="username" autoComplete="username" value="admin" readOnly hidden />
        <label className="full">Current password<input type="password" name="current" autoComplete="current-password" required /></label>
        <label>New password<input type="password" name="next" autoComplete="new-password" minLength={12} maxLength={200} required /></label>
        <label>New password again<input type="password" name="again" autoComplete="new-password" minLength={12} maxLength={200} required /></label>
        <p className="full admin-note">At least 12 characters. Changing it signs out every other device.</p>
        <div className="full form-end"><button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Change password'}</button><p role="status">{note}</p></div>
      </form>
    </details>
  );
}
