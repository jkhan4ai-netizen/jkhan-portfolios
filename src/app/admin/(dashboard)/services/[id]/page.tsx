import { createAdminClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ServiceForm from '../ServiceForm'

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createAdminClient()
  
  const { data: service } = await supabase.from('services').select('*').eq('id', id).single()
  
  if (!service) notFound()

  return <ServiceForm service={service} />
}
