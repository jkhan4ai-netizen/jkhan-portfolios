import { createAdminClient } from '@/lib/supabase/server'
import { User } from 'lucide-react'
import AboutForm from './AboutForm'

export default async function AboutPage() {
  const supabase = await createAdminClient()
  const { data: about } = await supabase.from('about').select('*').maybeSingle()

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
          <User size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">About Me</h1>
          <p className="text-white/50 mt-1">Manage your biography, skills, and tools.</p>
        </div>
      </div>

      <AboutForm initialData={about} />
    </div>
  )
}
