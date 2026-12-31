import type { Metadata } from 'next';
import AdminLogin from '@/components/AdminLogin';
import ClientManager from '@/components/ClientManager';
import { adminReady, signedIn } from '@/lib/admin-auth';
import { storageReady } from '@/lib/client-store';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false }, alternates: { canonical: null } };

export default function Page() {
  return (
    <section className="band"><div className="wrap admin">
      <h1>Clients</h1>
      {!adminReady() ? <p className="sub">Admin is off. Set <code>ADMIN_PASSWORD</code> (12 characters or more) to turn it on.</p>
        : !signedIn() ? <AdminLogin />
        : !storageReady() ? <p className="sub">Image storage is not connected yet. Create a Blob store for this project in Vercel, then deploy again.</p>
        : <ClientManager />}
    </div></section>
  );
}
