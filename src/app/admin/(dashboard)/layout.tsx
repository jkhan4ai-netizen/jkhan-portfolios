import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { LogOut, LayoutDashboard, Briefcase, Mail, Settings, Server, User } from 'lucide-react';
import Link from 'next/link';
import { logout } from '../actions';
import GlassCard from '@/components/public/GlassCard';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Sidebar */}
      <aside className="w-64 fixed inset-y-0 left-0 z-50 p-6 flex flex-col border-r border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="mb-10 px-2">
          <Link href="/" className="text-xl font-bold tracking-tighter">
            JKHAN<span className="text-cyan-400">.ADMIN</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-2">
          <Link 
            href="/admin" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Overview</span>
          </Link>
          <Link 
            href="/admin/works" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Briefcase size={20} />
            <span className="font-medium">Portfolio Works</span>
          </Link>
          <Link 
            href="/admin/messages" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Mail size={20} />
            <span className="font-medium">Messages</span>
          </Link>
          <Link 
            href="/admin/settings" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </Link>
          <Link 
            href="/admin/services" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Server size={20} />
            <span className="font-medium">Services</span>
          </Link>
          <Link 
            href="/admin/about" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <User size={20} />
            <span className="font-medium">About</span>
          </Link>
        </nav>

        <div className="pt-6 border-t border-white/10 mt-auto">
          <div className="flex items-center gap-3 px-4 py-3 mb-4 rounded-xl bg-white/5 border border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-500 to-cyan-500 flex items-center justify-center text-sm font-bold uppercase">
              {user.email?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.email}</p>
              <p className="text-xs text-white/40">Admin</p>
            </div>
          </div>
          <form action={logout}>
            <button 
              type="submit" 
              className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <LogOut size={20} />
              <span className="font-medium">Log out</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pl-64 relative min-h-screen">
        <div className="p-8 sm:p-12">
          {/* Decorative background blur */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
          
          {children}
        </div>
      </main>
    </div>
  );
}
