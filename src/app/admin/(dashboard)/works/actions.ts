'use server'

import { createAdminClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function deleteWork(id: string) {
  const supabase = await createAdminClient()
  
  // Optionally fetch the work to delete the image from storage
  const { data: work } = await supabase.from('works').select('cover_image').eq('id', id).single()
  
  await supabase.from('works').delete().eq('id', id)
  
  if (work?.cover_image && work.cover_image.includes('supabase.co/storage/v1/object/public/portfolio-images/')) {
    const filePath = work.cover_image.split('portfolio-images/')[1]
    if (filePath) {
      await supabase.storage.from('portfolio-images').remove([filePath])
    }
  }

  revalidatePath('/admin/works')
  revalidatePath('/', 'layout')
}

export async function saveWork(prevState: any, formData: FormData) {
  const supabase = await createAdminClient()
  
  const id = formData.get('id') as string | null
  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const display_order = parseInt(formData.get('display_order') as string) || 0
  const video_url = formData.get('video_url') as string || null
  const tagsString = formData.get('tags') as string || ''
  const tags = tagsString.split(',').map(t => t.trim()).filter(Boolean)
  
  const imageFile = formData.get('imageFile') as File | null
  let cover_image = formData.get('cover_image') as string

  // Handle new image upload
  if (imageFile && imageFile.size > 0) {
    const fileExt = imageFile.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`
    
    const { data, error } = await supabase.storage
      .from('portfolio-images')
      .upload(`works/${fileName}`, imageFile, {
        cacheControl: '3600',
        upsert: false
      })
      
    if (error) {
      return { error: 'Failed to upload image: ' + error.message }
    }
    
    // Get public URL
    const { data: urlData } = supabase.storage.from('portfolio-images').getPublicUrl(`works/${fileName}`)
    cover_image = urlData.publicUrl
  }

  if (!cover_image) {
    return { error: 'Cover image is required' }
  }

  const workData = {
    title,
    title_uz: formData.get('title_uz') as string || null,
    title_ru: formData.get('title_ru') as string || null,
    category,
    cover_image,
    description: formData.get('description') as string || null,
    description_uz: formData.get('description_uz') as string || null,
    description_ru: formData.get('description_ru') as string || null,
    video_url,
    display_order,
    tags
  }

  if (id) {
    const { error } = await supabase.from('works').update(workData).eq('id', id)
    if (error) return { error: error.message }
  } else {
    const { error } = await supabase.from('works').insert(workData)
    if (error) return { error: error.message }
  }

  revalidatePath('/admin/works')
  revalidatePath('/', 'layout')
  redirect('/admin/works')
}

export async function updateWorksOrder(updates: { id: string; display_order: number }[]) {
  const supabase = await createAdminClient()

  await Promise.all(
    updates.map((update) =>
      supabase.from('works').update({ display_order: update.display_order }).eq('id', update.id)
    )
  )

  revalidatePath('/admin/works')
  revalidatePath('/', 'layout')
}
