import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import HeaderNav from './components/HeaderNav';

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <HeaderNav user={user} />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        Team Hub Internal Portal &bull; Next.js 16 + PostgreSQL
      </footer>
    </div>
  );
}
