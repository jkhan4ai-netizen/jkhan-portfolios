'use server'

import { createAdminClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function fetchCbuRates() {
  try {
    const res = await fetch('https://cbu.uz/ru/arkhiv-kursov-valyut/json/')
    const data = await res.json()
    const usd = data.find((d: any) => d.Ccy === 'USD')
    const rub = data.find((d: any) => d.Ccy === 'RUB')
    
    if (!usd || !rub) throw new Error('Rates not found')

    const usdToUzs = parseFloat(usd.Rate)
    const rubToUzs = parseFloat(rub.Rate)
    const usdToRub = usdToUzs / rubToUzs

    return {
      USD_TO_UZS: usdToUzs,
      USD_TO_RUB: usdToRub
    }
  } catch (error) {
    console.error('Error fetching CBU rates:', error)
    return null
  }
}

export async function saveExchangeRates(formData: FormData) {
  const supabase = await createAdminClient()
  
  const usdToUzs = parseFloat(formData.get('usd_to_uzs') as string)
  const usdToRub = parseFloat(formData.get('usd_to_rub') as string)
  
  const value = { USD_TO_UZS: usdToUzs, USD_TO_RUB: usdToRub }
  
  await supabase
    .from('settings')
    .upsert({ id: 'exchange_rates', value, updated_at: new Date().toISOString() })
    
  revalidatePath('/admin/settings')
  revalidatePath('/', 'layout')
}

export async function getExchangeRates() {
  const supabase = await createAdminClient()
  const { data } = await supabase.from('settings').select('value').eq('id', 'exchange_rates').single()
  return data?.value || { USD_TO_UZS: 12500, USD_TO_RUB: 90 }
}
