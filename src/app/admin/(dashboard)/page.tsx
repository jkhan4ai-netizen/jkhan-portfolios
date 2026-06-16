import { createClient } from '@/lib/supabase/server';
import GlassCard from '@/components/public/GlassCard';
import { Briefcase, Eye, Mail, Star } from 'lucide-react';

export default async function DashboardPage() {
  const supabase = await createClient();
  
  // Fetch actual data from Supabase
  const [worksResponse, messagesResponse] = await Promise.all([
    supabase.from('works').select('*', { count: 'exact', head: true }),
    supabase.from('messages').select('*', { count: 'exact', head: true }).eq('is_read', false)
  ]);
  const worksCount = worksResponse.count;
  const unreadMessages = messagesResponse.count;

  const stats = [
    { label: 'Total Works', value: worksCount || 0, icon: Briefcase, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    { label: 'Unread Messages', value: unreadMessages || 0, icon: Mail, color: 'text-violet-400', bg: 'bg-violet-400/10' },
    { label: 'Profile Views', value: '1,248', icon: Eye, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Featured Projects', value: '4', icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard Overview</h1>
        <p className="text-white/60">Welcome back. Here's what's happening with your portfolio today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <GlassCard key={i} className="p-6" hoverEffect={false}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-white/60 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Recent Activity placeholder */}
      <div className="mt-8">
        <h2 className="text-xl font-bold tracking-tight mb-6">Recent Activity</h2>
        <GlassCard className="p-8 text-center" hoverEffect={false}>
          <div className="w-16 h-16 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-4">
            <Briefcase className="w-8 h-8 text-white/30" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">Ready to grow your portfolio</h3>
          <p className="text-white/50 max-w-sm mx-auto mb-6">
            You haven't uploaded any new works this week. Keep your portfolio fresh to attract more clients!
          </p>
          <a href="/admin/works/new" className="inline-flex btn-primary px-6 py-2.5 rounded-full text-sm font-medium">
            Add New Project
          </a>
        </GlassCard>
      </div>
    </div>
  );
}
