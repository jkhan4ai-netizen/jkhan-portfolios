import { createAdminClient } from '@/lib/supabase/server'
import { Server } from 'lucide-react'
import SortableServicesTable from './SortableServicesTable'
import Link from 'next/link'

export default async function ServicesPage() {
  const supabase = await createAdminClient()
  const { data: services } = await supabase.from('services').select('*').order('display_order', { ascending: true })

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Server size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Services</h1>
            <p className="text-white/50 mt-1">Manage pricing cards and services.</p>
          </div>
        </div>
        
        <Link 
          href="/admin/services/new"
          className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-xl font-semibold hover:bg-white/90 transition-colors"
        >
          Add Service
        </Link>
      </div>

      <div className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl">
        {services && services.length > 0 ? (
          <SortableServicesTable initialServices={services} />
        ) : (
          <div className="p-12 text-center text-white/50">
            <Server size={48} className="mx-auto mb-4 opacity-20" />
            <p>No services found. Click "Add Service" to create one.</p>
          </div>
        )}
      </div>
    </div>
  )
}
