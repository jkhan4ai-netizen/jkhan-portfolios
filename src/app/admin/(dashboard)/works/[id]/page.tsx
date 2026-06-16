import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import WorkForm from '../WorkForm'

export default async function EditWorkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  
  const { data: work } = await supabase
    .from('works')
    .select('*')
    .eq('id', id)
    .single()

  if (!work) {
    notFound()
  }

  return <WorkForm work={work} />
}
