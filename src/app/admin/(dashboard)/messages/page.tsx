import { createAdminClient } from '@/lib/supabase/server';
import GlassCard from '@/components/public/GlassCard';
import { Mail, CheckCircle, Trash2 } from 'lucide-react';
import { markAsRead, deleteMessage } from './actions';

export default async function MessagesPage() {
  const supabase = await createAdminClient();
  const { data: messages } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Messages</h1>
        <p className="text-white/60">Manage inquiries from your contact form.</p>
      </div>

      <GlassCard hoverEffect={false} className="overflow-hidden">
        {messages && messages.length > 0 ? (
          <div className="divide-y divide-white/10">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`p-6 flex flex-col md:flex-row gap-6 transition-colors ${
                  message.is_read ? 'bg-white/5 opacity-80' : 'bg-white/10'
                }`}
              >
                <div className="flex-shrink-0 pt-1">
                  <div className={`p-3 rounded-full ${message.is_read ? 'bg-white/5 text-white/40' : 'bg-violet-500/20 text-violet-400'}`}>
                    <Mail size={24} />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-white">{message.name}</h3>
                    <span className="text-sm text-white/40">
                      {new Date(message.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-white/60">
                    <a href={`mailto:${message.email}`} className="hover:text-cyan-400 transition-colors">
                      {message.email}
                    </a>
                    {message.phone && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-white/20"></span>
                        <a href={`tel:${message.phone}`} className="hover:text-cyan-400 transition-colors">
                          {message.phone}
                        </a>
                      </>
                    )}
                    {message.service && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-white/20"></span>
                        <span className="px-2 py-0.5 rounded-md bg-white/10">{message.service}</span>
                      </>
                    )}
                  </div>
                  
                  <p className="text-white/80 whitespace-pre-wrap">{message.message}</p>
                </div>
                
                <div className="flex shrink-0 flex-row md:flex-col gap-2 justify-start md:justify-center">
                  {!message.is_read && (
                    <form action={markAsRead.bind(null, message.id)}>
                      <button 
                        type="submit"
                        className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
                        title="Mark as read"
                      >
                        <CheckCircle size={20} />
                      </button>
                    </form>
                  )}
                  <form action={deleteMessage.bind(null, message.id)}>
                    <button 
                      type="submit"
                      className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                      title="Delete message"
                    >
                      <Trash2 size={20} />
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <Mail className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">No messages yet</h3>
            <p className="text-white/50">When someone fills out your contact form, it will appear here.</p>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
