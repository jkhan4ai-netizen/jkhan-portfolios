'use server'

import { createAdminClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { About } from '@/types'

export async function saveAbout(formData: FormData, skillsJson: string, toolsJson: string) {
  const supabase = await createAdminClient()
  
  const bio = formData.get('bio') as string
  const bio_uz = formData.get('bio_uz') as string
  const bio_ru = formData.get('bio_ru') as string
  const photo_url = formData.get('photo_url') as string || null
  
  const skills = JSON.parse(skillsJson)
  const tools = JSON.parse(toolsJson)

  // Fetch existing about to get ID, or insert new
  const { data: existing } = await supabase.from('about').select('id').maybeSingle()
  
  if (existing) {
    await supabase.from('about').update({
      bio, bio_uz, bio_ru, photo_url, skills, tools, updated_at: new Date().toISOString()
    }).eq('id', existing.id)
  } else {
    await supabase.from('about').insert({
      bio, bio_uz, bio_ru, photo_url, skills, tools
    })
  }

  revalidatePath('/admin/about')
  revalidatePath('/', 'layout')
}
