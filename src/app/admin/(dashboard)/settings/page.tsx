import { getExchangeRates, saveExchangeRates } from './actions'
import { Settings as SettingsIcon, Save } from 'lucide-react'
import GlassCard from '@/components/public/GlassCard'
import CbuFetchButton from './CbuFetchButton'

export default async function SettingsPage() {
  const rates = await getExchangeRates()

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
          <SettingsIcon size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-white/50 mt-1">Manage global site settings and exchange rates.</p>
        </div>
      </div>

      <GlassCard className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Exchange Rates</h2>
          <CbuFetchButton />
        </div>
        
        <form action={saveExchangeRates} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="usd_to_uzs" className="block text-sm font-medium text-white/70">
                1 USD to UZS
              </label>
              <input
                type="number"
                step="0.01"
                id="usd_to_uzs"
                name="usd_to_uzs"
                defaultValue={rates.USD_TO_UZS}
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="usd_to_rub" className="block text-sm font-medium text-white/70">
                1 USD to RUB
              </label>
              <input
                type="number"
                step="0.01"
                id="usd_to_rub"
                name="usd_to_rub"
                defaultValue={rates.USD_TO_RUB}
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
              />
            </div>
          </div>
          
          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg shadow-violet-500/25"
            >
              <Save size={18} />
              Save Settings
            </button>
          </div>
        </form>
      </GlassCard>
    </div>
  )
}
