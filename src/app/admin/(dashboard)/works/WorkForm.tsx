'use client'

import { useActionState, useState } from 'react'
import { saveWork } from './actions'
import GlassCard from '@/components/public/GlassCard'
import { Loader2, ArrowLeft, Upload, ImageIcon } from 'lucide-react'
import Link from 'next/link'
import { WORK_CATEGORY_LABELS } from '@/lib/constants'
import Image from 'next/image'

export default function WorkForm({ work }: { work?: any }) {
  const [state, formAction, isPending] = useActionState(saveWork, { error: '' })
  const [preview, setPreview] = useState<string | null>(work?.cover_image || null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPreview(URL.createObjectURL(file))
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-4">
        <Link href="/admin/works" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1">
            {work ? 'Edit Work' : 'Add New Work'}
          </h1>
          <p className="text-white/60">
            {work ? 'Update your portfolio project details.' : 'Showcase a new project in your portfolio.'}
          </p>
        </div>
      </div>

      <GlassCard hoverEffect={false} className="p-8">
        <form action={formAction} className="space-y-8">
          {work && <input type="hidden" name="id" value={work.id} />}
          {work && <input type="hidden" name="cover_image" value={work.cover_image} />}

          {/* Cover Image Upload */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-white/80">Cover Image</label>
            <div className="relative group rounded-xl overflow-hidden bg-white/5 border-2 border-dashed border-white/10 hover:border-cyan-500/50 transition-colors">
              <input 
                type="file" 
                name="imageFile" 
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                required={!work}
              />
              <div className="h-64 flex flex-col items-center justify-center p-6 text-center">
                {preview ? (
                  <>
                    <Image src={preview} alt="Preview" fill className="object-contain opacity-60 group-hover:opacity-40 transition-opacity" />
                    <div className="relative z-10 flex flex-col items-center gap-2 drop-shadow-md">
                      <div className="p-3 rounded-full bg-black/50 text-white backdrop-blur-md">
                        <Upload size={24} />
                      </div>
                      <p className="text-sm font-medium">Click or drag to replace image</p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-3 text-white/50 group-hover:text-cyan-400 transition-colors">
                    <div className="p-4 rounded-full bg-white/5">
                      <ImageIcon size={32} />
                    </div>
                    <div>
                      <p className="font-medium text-white/80">Click to upload image</p>
                      <p className="text-sm mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="title" className="text-sm font-medium text-white/80">Title (English)</label>
              <input type="text" id="title" name="title" defaultValue={work?.title} required className="glass-input" />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="category" className="text-sm font-medium text-white/80">Category</label>
              <select id="category" name="category" defaultValue={work?.category || ''} required className="glass-select" style={{backgroundColor: '#0a0a1a'}}>
                <option value="" disabled>Select category...</option>
                {Object.entries(WORK_CATEGORY_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>{label.en}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="title_uz" className="text-sm font-medium text-white/80">Title (Uzbek)</label>
              <input type="text" id="title_uz" name="title_uz" defaultValue={work?.title_uz} className="glass-input" />
            </div>

            <div className="space-y-2">
              <label htmlFor="title_ru" className="text-sm font-medium text-white/80">Title (Russian)</label>
              <input type="text" id="title_ru" name="title_ru" defaultValue={work?.title_ru} className="glass-input" />
            </div>

            <div className="space-y-2">
              <label htmlFor="video_url" className="text-sm font-medium text-white/80">YouTube Video URL (Optional)</label>
              <input type="url" id="video_url" name="video_url" defaultValue={work?.video_url} className="glass-input" placeholder="https://youtube.com/watch?v=..." />
            </div>

            <div className="space-y-2">
              <label htmlFor="display_order" className="text-sm font-medium text-white/80">Display Order</label>
              <input type="number" id="display_order" name="display_order" defaultValue={work?.display_order || 0} required className="glass-input" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="tags" className="text-sm font-medium text-white/80">Tags (comma separated)</label>
              <input type="text" id="tags" name="tags" defaultValue={work?.tags?.join(', ')} className="glass-input" placeholder="design, 3d, animation" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="description" className="text-sm font-medium text-white/80">Description (English)</label>
              <textarea id="description" name="description" defaultValue={work?.description} rows={4} className="glass-textarea" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="description_uz" className="text-sm font-medium text-white/80">Description (Uzbek)</label>
              <textarea id="description_uz" name="description_uz" defaultValue={work?.description_uz} rows={4} className="glass-textarea" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="description_ru" className="text-sm font-medium text-white/80">Description (Russian)</label>
              <textarea id="description_ru" name="description_ru" defaultValue={work?.description_ru} rows={4} className="glass-textarea" />
            </div>
          </div>

          <div aria-live="polite">
            {state?.error && (
              <p className="text-red-400 text-sm p-4 rounded-xl bg-red-400/10 border border-red-400/20">
                {state.error}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-end gap-4">
            <Link href="/admin/works" className="btn-secondary px-6">
              Cancel
            </Link>
            <button type="submit" disabled={isPending} className="btn-primary px-8">
              {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Work'}
            </button>
          </div>
        </form>
      </GlassCard>
    </div>
  )
}
