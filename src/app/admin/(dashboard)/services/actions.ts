'use server'

import { createAdminClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function saveService(formData: FormData, isPopular: boolean, featuresJson: string, featuresUzJson: string, featuresRuJson: string) {
  const supabase = await createAdminClient()
  
  const id = formData.get('id') as string
  const title = formData.get('title') as string
  const title_uz = formData.get('title_uz') as string
  const title_ru = formData.get('title_ru') as string
  const price = formData.get('price') as string
  
  const cta_text = formData.get('cta_text') as string
  const cta_text_uz = formData.get('cta_text_uz') as string
  const cta_text_ru = formData.get('cta_text_ru') as string
  
  const features = JSON.parse(featuresJson)
  const features_uz = JSON.parse(featuresUzJson)
  const features_ru = JSON.parse(featuresRuJson)

  const payload = {
    title, title_uz, title_ru, price,
    cta_text, cta_text_uz, cta_text_ru,
    features, features_uz, features_ru,
    is_popular: isPopular,
    updated_at: new Date().toISOString()
  }

  if (id) {
    await supabase.from('services').update(payload).eq('id', id)
  } else {
    // Get max display_order
    const { data } = await supabase.from('services').select('display_order').order('display_order', { ascending: false }).limit(1)
    const maxOrder = data && data.length > 0 ? data[0].display_order : 0
    await supabase.from('services').insert({ ...payload, display_order: maxOrder + 1 })
  }

  revalidatePath('/admin/services')
  revalidatePath('/', 'layout')
}

export async function deleteService(id: string) {
  const supabase = await createAdminClient()
  await supabase.from('services').delete().eq('id', id)
  revalidatePath('/admin/services')
  revalidatePath('/', 'layout')
}

export async function updateServicesOrder(updates: { id: string; display_order: number }[]) {
  const supabase = await createAdminClient()
  for (const update of updates) {
    await supabase.from('services').update({ display_order: update.display_order }).eq('id', update.id)
  }
  revalidatePath('/admin/services')
  revalidatePath('/', 'layout')
}
