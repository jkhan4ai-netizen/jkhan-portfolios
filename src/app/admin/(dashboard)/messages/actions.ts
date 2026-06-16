'use server'

import { createAdminClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function markAsRead(id: string) {
  const supabase = await createAdminClient()
  await supabase.from('messages').update({ is_read: true }).eq('id', id)
  revalidatePath('/admin/messages')
  revalidatePath('/admin')
}

export async function deleteMessage(id: string) {
  const supabase = await createAdminClient()
  await supabase.from('messages').delete().eq('id', id)
  revalidatePath('/admin/messages')
  revalidatePath('/admin')
}
