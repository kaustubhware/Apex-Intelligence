'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ClientItem, ClientLayout } from '@/lib/client-types';

interface List { items: ClientItem[]; page: number; pages: number; total: number; layout: ClientLayout }

const layouts: { value: ClientLayout; name: string; text: string }[] = [
  { value: 'details', name: 'Details', text: 'Name, work and logo for each client' },
  { value: 'logos', name: 'Logos only', text: 'Same-size boxes. Clients without a logo show their name' },
];

/** Shrinks the picture in the browser, so large photos upload quickly. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 640 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((done, stop) => canvas.toBlob((b) => (b ? done(b) : stop(new Error('Image not readable'))), 'image/webp', 0.9));
}

export default function ClientManager({ canSignOut }: { canSignOut: boolean }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [list, setList] = useState<List | null>(null);
  const [editing, setEditing] = useState<ClientItem | null>(null);
  /** Client whose details fill the form for a new entry. */
  const [copying, setCopying] = useState<ClientItem | null>(null);
  const [removing, setRemoving] = useState('');
  const [message, setMessage] = useState('');
  const [layoutNote, setLayoutNote] = useState('');
  const [busy, setBusy] = useState(false);

  /** Returns the reply, or null after showing what went wrong. */
  const call = useCallback(async (url: string, init?: RequestInit) => {
    try {
      const res = await fetch(url, init);
      const data = await res.json();
      if (res.ok) return data;
      setMessage(data.error);
      if (res.status === 401) router.refresh();
    } catch { setMessage('Could not connect. Please try again.'); }
    return null;
  }, [router]);

  const load = useCallback(async (page: number) => {
    const data = await call(`/api/admin/clients?page=${page}`);
    if (data) setList(data);
  }, [call]);

  useEffect(() => { load(1); }, [load]);

  function edit(item: ClientItem | null) {
    setEditing(item); setCopying(null); setMessage('');
    form.current?.reset();
    if (item) form.current?.scrollIntoView({ block: 'center' });
  }

  function copy(item: ClientItem) {
    setEditing(null); setCopying(item); setMessage('');
  }

  // The name must change, so put the cursor on it, selected and ready to type over.
  useEffect(() => {
    if (!copying) return;
    const name = form.current?.elements.namedItem('name') as HTMLInputElement | null;
    name?.select();
    form.current?.scrollIntoView({ block: 'center' });
  }, [copying]);

  const filled = editing ?? copying;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true); setMessage('');
    const file = data.get('image');
    data.delete('image');
    try {
      if (file instanceof File && file.size) data.set('image', await shrink(file), 'image');
    } catch { setMessage('That image could not be read. Use a PNG, JPG or WebP file.'); setBusy(false); return; }
    if (editing) data.set('id', editing.id);
    if (await call('/api/admin/clients', { method: 'POST', body: data })) {
      const last = Math.ceil(((list?.total ?? 0) + 1) / 10);
      const page = editing ? list?.page ?? 1 : last;
      edit(null);
      setMessage(editing ? 'Changes saved.' : 'Client added.');
      await load(page);
    }
    setBusy(false);
  }

  async function remove(id: string) {
    setBusy(true); setMessage('');
    if (await call(`/api/admin/clients?id=${encodeURIComponent(id)}`, { method: 'DELETE' })) {
      if (editing?.id === id) edit(null);
      setMessage('Client removed.');
      await load(list?.page ?? 1);
    }
    setRemoving(''); setBusy(false);
  }

  async function changeLayout(layout: ClientLayout) {
    setBusy(true); setLayoutNote('');
    const saved = await call('/api/admin/clients', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ layout }) });
    if (saved) { setList((l) => l && { ...l, layout }); setLayoutNote('Layout saved.'); }
    else setLayoutNote('Layout not saved. Please try again.');
    setBusy(false);
  }

  async function signOut() {
    if (await call('/api/admin/session', { method: 'DELETE' })) router.refresh();
  }

  return (
    <>
      <p className="sub">Add a client below. It appears on the homepage and the About page.</p>
      {list && <fieldset className="admin-layout" disabled={busy}>
        <legend>How clients appear on the site</legend>
        {layouts.map((l) => <label key={l.value}><input type="radio" name="layout" value={l.value} checked={list.layout === l.value} onChange={() => changeLayout(l.value)} /><span><strong>{l.name}</strong>{l.text}</span></label>)}
        <p role="status">{layoutNote} <a href="/#clients" target="_blank">See it on the homepage</a></p>
      </fieldset>}
      <form ref={form} key={editing?.id ?? (copying ? `copy-${copying.id}` : 'new')} className="form admin-form" onSubmit={submit}>
        <h2 className="full">{editing ? `Edit ${editing.name}` : copying ? `New client, copied from ${copying.name}` : 'Add a client'}</h2>
        {copying && <p className="full admin-note">Change the name and details, then add this client&apos;s own logo. Nothing is saved until you press Add client.</p>}
        <label>Client name<input name="name" maxLength={80} defaultValue={filled?.name} required /></label>
        <label>Type of work<select name="kind" defaultValue={filled?.kind ?? 'equipment'}><option value="equipment">Equipment supplied by Skyvolt</option><option value="software">Software project (Apex Intelligence)</option></select></label>
        <label className="full">What you supplied or built<input name="work" maxLength={160} defaultValue={filled?.work} required /></label>
        <label className="full">Logo or image (optional)<input type="file" name="image" accept="image/png,image/jpeg,image/webp" /></label>
        {editing?.image && <label className="full check"><input type="checkbox" name="removeImage" value="yes" /> Remove the current image</label>}
        <label className="full check"><input type="checkbox" name="permission" value="yes" required /> I have this client&apos;s written permission to show their name, and their logo if I add one.</label>
        <p className="full admin-note">Do not upload the national emblem or armed forces crests without government authorisation.</p>
        <div className="full form-end">
          <button className="btn" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add client'}</button>
          {filled && <button type="button" className="btn ghost" onClick={() => edit(null)}>Cancel</button>}
          <p role="status">{message}</p>
        </div>
      </form>

      <h2>On the site{list && ` (${list.total})`}</h2>
      {!list ? <p className="sub">Loading…</p> : !list.total ? <p className="sub">No clients yet. The section stays hidden until you add one.</p> : (
        <ul className="admin-list">{list.items.map((c) => (
          <li key={c.id}>
            <span className="admin-pic">{c.image ? <Image src={c.image} alt="" width={96} height={64} unoptimized /> : 'No image'}</span>
            <div><h3>{c.name}</h3><p>{c.work}</p><p className="admin-kind">{c.kind === 'equipment' ? 'Equipment' : 'Software'}</p></div>
            <div className="admin-act">{removing === c.id ? <>
              <button type="button" className="btn small" disabled={busy} onClick={() => remove(c.id)}>Yes, remove {c.name}</button>
              <button type="button" className="btn small ghost" onClick={() => setRemoving('')}>Keep</button>
            </> : <>
              <button type="button" className="btn small ghost" onClick={() => edit(c)}>Edit<span className="sr"> {c.name}</span></button>
              <button type="button" className="btn small ghost" onClick={() => copy(c)}>Copy<span className="sr"> {c.name}</span></button>
              <button type="button" className="btn small ghost" onClick={() => setRemoving(c.id)}>Remove<span className="sr"> {c.name}</span></button>
            </>}</div>
          </li>
        ))}</ul>
      )}
      {list && list.pages > 1 && <div className="row admin-pages">
        <button type="button" className="btn small ghost" disabled={list.page <= 1} onClick={() => load(list.page - 1)}>Previous</button>
        <span>Page {list.page} of {list.pages}</span>
        <button type="button" className="btn small ghost" disabled={list.page >= list.pages} onClick={() => load(list.page + 1)}>Next</button>
      </div>}
      {canSignOut && <p><button type="button" className="more" onClick={signOut}>Sign out</button></p>}
    </>
  );
}
