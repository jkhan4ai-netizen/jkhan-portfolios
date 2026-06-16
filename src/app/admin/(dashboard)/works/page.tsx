import { createClient } from '@/lib/supabase/server';
import GlassCard from '@/components/public/GlassCard';
import { Plus, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { deleteWork } from './actions';
import Image from 'next/image';
import DeleteButton from './DeleteButton';
import SortableWorksTable from './SortableWorksTable';

export default async function WorksPage() {
  const supabase = await createClient();
  const { data: works } = await supabase
    .from('works')
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Portfolio Works</h1>
          <p className="text-white/60">Manage your portfolio projects and case studies.</p>
        </div>
        <Link 
          href="/admin/works/new" 
          className="btn-primary shrink-0"
        >
          <Plus size={18} />
          <span>Add New Work</span>
        </Link>
      </div>

      <GlassCard hoverEffect={false} className="overflow-hidden">
        {works && works.length > 0 ? (
          <div className="overflow-x-auto">
            <SortableWorksTable initialWorks={works} />
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-4">
              <ImageIcon className="w-8 h-8 text-white/20" />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">No works found</h3>
            <p className="text-white/50 mb-6">Start building your portfolio by adding your first project.</p>
            <Link href="/admin/works/new" className="inline-flex btn-primary">
              <Plus size={18} /> Add New Work
            </Link>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
