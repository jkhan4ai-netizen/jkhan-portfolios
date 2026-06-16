'use server';

import { createClient } from '@/lib/supabase/server';

export async function submitContactMessage(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const service = formData.get('service') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !phone || !message) {
    return { error: 'Required fields are missing' };
  }

  const supabase = await createClient();

  const { error } = await supabase.from('messages').insert({
    name,
    email,
    phone,
    service,
    message,
  });

  if (error) {
    console.error('Error submitting contact message:', error);
    return { error: 'Failed to send message' };
  }

  return { success: true };
}
