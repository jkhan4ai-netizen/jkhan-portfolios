'use client'

import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { fetchCbuRates } from './actions'

export default function CbuFetchButton() {
  const [loading, setLoading] = useState(false)

  const handleFetch = async () => {
    setLoading(true)
    const rates = await fetchCbuRates()
    if (rates) {
      const uzsInput = document.getElementById('usd_to_uzs') as HTMLInputElement
      const rubInput = document.getElementById('usd_to_rub') as HTMLInputElement
      if (uzsInput) uzsInput.value = rates.USD_TO_UZS.toFixed(2)
      if (rubInput) rubInput.value = rates.USD_TO_RUB.toFixed(2)
    }
    setLoading(false)
  }

  return (
    <button
      type="button"
      onClick={handleFetch}
      disabled={loading}
      className="flex items-center gap-2 text-sm bg-white/5 hover:bg-white/10 border border-white/10 text-white px-4 py-2 rounded-lg font-medium transition-all"
    >
      <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
      Auto-fetch from CBU
    </button>
  )
}
