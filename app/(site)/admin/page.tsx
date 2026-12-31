import type { Metadata } from 'next';
import AdminLogin from '@/components/AdminLogin';
import ChangePassword from '@/components/ChangePassword';
import ClientManager from '@/components/ClientManager';
import { adminReady, loginOff, signedIn } from '@/lib/admin-auth';
import { storageReady } from '@/lib/client-store';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false }, alternates: { canonical: null } };

export default async function Page() {
  const open = loginOff();
  const inside = await signedIn();
  return (
    <section className="band"><div className="wrap admin">
      <h1>Clients</h1>
      {open && <p className="admin-note">Sign-in is off on this computer. Set <code>ADMIN_LOGIN_REQUIRED=true</code> in <code>.env.local</code> to turn it on.</p>}
      {!adminReady() && !open ? <p className="sub">Admin is off. Set <code>ADMIN_PASSWORD</code> (12 characters or more) to turn it on.</p>
        : !inside ? <AdminLogin />
        : !storageReady() ? <p className="sub">Image storage is not connected yet. Create a Blob store for this project in Vercel, then deploy again.</p>
        : <><ClientManager canSignOut={!open} />{!open && <ChangePassword />}</>}
    </div></section>
  );
}
