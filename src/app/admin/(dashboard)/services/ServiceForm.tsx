'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react'
import GlassCard from '@/components/public/GlassCard'
import Link from 'next/link'
import { saveService } from './actions'
import type { Service } from '@/types'

export default function ServiceForm({ service }: { service?: Service }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [features, setFeatures] = useState<string[]>(service?.features || [''])
  const [featuresUz, setFeaturesUz] = useState<string[]>(service?.features_uz || [''])
  const [featuresRu, setFeaturesRu] = useState<string[]>(service?.features_ru || [''])

  const handleArrayChange = (setter: any, arr: string[], index: number, val: string) => {
    const newArr = [...arr]
    newArr[index] = val
    setter(newArr)
  }
  
  const addFeature = () => {
    setFeatures([...features, ''])
    setFeaturesUz([...featuresUz, ''])
    setFeaturesRu([...featuresRu, ''])
  }
  
  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index))
    setFeaturesUz(featuresUz.filter((_, i) => i !== index))
    setFeaturesRu(featuresRu.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    const isPopular = formData.get('is_popular') === 'on'
    
    // filter out empty features
    const cleanFeatures = features.filter(f => f.trim() !== '')
    const cleanFeaturesUz = featuresUz.filter(f => f.trim() !== '')
    const cleanFeaturesRu = featuresRu.filter(f => f.trim() !== '')

    await saveService(formData, isPopular, JSON.stringify(cleanFeatures), JSON.stringify(cleanFeaturesUz), JSON.stringify(cleanFeaturesRu))
    setLoading(false)
    router.push('/admin/services')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/services" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">{service ? 'Edit Service' : 'New Service'}</h1>
          <p className="text-white/50 text-sm">Fill in the details for the pricing card.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {service && <input type="hidden" name="id" value={service.id} />}
        
        <GlassCard className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">Title (EN)</label>
              <input type="text" name="title" defaultValue={service?.title} required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">Price (e.g. $150 or Custom)</label>
              <input type="text" name="price" defaultValue={service?.price} required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">Title (UZ)</label>
              <input type="text" name="title_uz" defaultValue={service?.title_uz || ''} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">Title (RU)</label>
              <input type="text" name="title_ru" defaultValue={service?.title_ru || ''} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">CTA Text (EN)</label>
              <input type="text" name="cta_text" defaultValue={service?.cta_text || 'Order'} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
            </div>
            <div className="space-y-2 flex items-end">
              <label className="flex items-center gap-3 cursor-pointer p-3 border border-white/10 rounded-xl w-full bg-black/20 hover:bg-black/40 transition-colors">
                <input type="checkbox" name="is_popular" defaultChecked={service?.is_popular} className="w-5 h-5 rounded border-white/20 bg-black/50 text-violet-500 focus:ring-violet-500" />
                <span className="font-medium">Mark as Popular</span>
              </label>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">CTA Text (UZ)</label>
              <input type="text" name="cta_text_uz" defaultValue={service?.cta_text_uz || 'Buyurtma berish'} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">CTA Text (RU)</label>
              <input type="text" name="cta_text_ru" defaultValue={service?.cta_text_ru || 'Заказать'} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Features</h2>
            <button type="button" onClick={addFeature} className="text-sm flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors">
              <Plus size={16} /> Add Feature
            </button>
          </div>
          
          <div className="space-y-4">
            {features.map((feat, index) => (
              <div key={index} className="flex gap-4 items-start p-4 bg-black/30 rounded-xl border border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                  <input type="text" placeholder="Feature (EN)" value={feat} onChange={e => handleArrayChange(setFeatures, features, index, e.target.value)} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" required />
                  <input type="text" placeholder="Feature (UZ)" value={featuresUz[index] || ''} onChange={e => handleArrayChange(setFeaturesUz, featuresUz, index, e.target.value)} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" />
                  <input type="text" placeholder="Feature (RU)" value={featuresRu[index] || ''} onChange={e => handleArrayChange(setFeaturesRu, featuresRu, index, e.target.value)} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" />
                </div>
                <button type="button" onClick={() => removeFeature(index)} className="text-red-400 hover:text-red-300 p-2">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="flex justify-end gap-4">
          <Link href="/admin/services" className="px-6 py-3 rounded-xl font-medium bg-white/5 hover:bg-white/10 transition-colors">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-lg shadow-violet-500/25">
            <Save size={18} /> {loading ? 'Saving...' : 'Save Service'}
          </button>
        </div>
      </form>
    </div>
  )
}
