'use client'

import { useState } from 'react'
import { Save, Plus, Trash2 } from 'lucide-react'
import GlassCard from '@/components/public/GlassCard'
import { saveAbout } from './actions'

export default function AboutForm({ initialData }: { initialData: any }) {
  const [skills, setSkills] = useState<any[]>(initialData?.skills || [])
  const [tools, setTools] = useState<any[]>(initialData?.tools || [])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    await saveAbout(formData, JSON.stringify(skills), JSON.stringify(tools))
    setLoading(false)
  }

  const addSkill = () => setSkills([...skills, { name: '', name_uz: '', name_ru: '', percentage: 50 }])
  const updateSkill = (index: number, field: string, value: any) => {
    const newSkills = [...skills]
    newSkills[index][field] = value
    setSkills(newSkills)
  }
  const removeSkill = (index: number) => setSkills(skills.filter((_, i) => i !== index))

  const addTool = () => setTools([...tools, { name: '', icon: '' }])
  const updateTool = (index: number, field: string, value: any) => {
    const newTools = [...tools]
    newTools[index][field] = value
    setTools(newTools)
  }
  const removeTool = (index: number) => setTools(tools.filter((_, i) => i !== index))

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Bio section */}
      <GlassCard className="p-8">
        <h2 className="text-xl font-semibold mb-6">Biography</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">Bio (English)</label>
            <textarea name="bio" defaultValue={initialData?.bio} required rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">Bio (Uzbek)</label>
            <textarea name="bio_uz" defaultValue={initialData?.bio_uz} rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">Bio (Russian)</label>
            <textarea name="bio_ru" defaultValue={initialData?.bio_ru} rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500" />
          </div>
        </div>
      </GlassCard>

      {/* Skills section */}
      <GlassCard className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Skills</h2>
          <button type="button" onClick={addSkill} className="text-sm flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors">
            <Plus size={16} /> Add Skill
          </button>
        </div>
        <div className="space-y-4">
          {skills.map((skill, index) => (
            <div key={index} className="flex gap-4 items-start p-4 bg-black/30 rounded-xl border border-white/5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
                <input type="text" placeholder="Name (EN)" value={skill.name} onChange={e => updateSkill(index, 'name', e.target.value)} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" required />
                <input type="text" placeholder="Name (UZ)" value={skill.name_uz} onChange={e => updateSkill(index, 'name_uz', e.target.value)} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" />
                <input type="text" placeholder="Name (RU)" value={skill.name_ru} onChange={e => updateSkill(index, 'name_ru', e.target.value)} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" />
                <input type="number" placeholder="Percentage (0-100)" value={skill.percentage} onChange={e => updateSkill(index, 'percentage', parseInt(e.target.value))} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" min={0} max={100} required />
              </div>
              <button type="button" onClick={() => removeSkill(index)} className="text-red-400 hover:text-red-300 p-2">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Tools section */}
      <GlassCard className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Tools</h2>
          <button type="button" onClick={addTool} className="text-sm flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors">
            <Plus size={16} /> Add Tool
          </button>
        </div>
        <div className="space-y-4">
          {tools.map((tool, index) => (
            <div key={index} className="flex gap-4 items-center p-4 bg-black/30 rounded-xl border border-white/5">
              <div className="grid grid-cols-2 gap-4 flex-1">
                <input type="text" placeholder="Tool Name (e.g. Photoshop)" value={tool.name} onChange={e => updateTool(index, 'name', e.target.value)} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" required />
                <input type="text" placeholder="Icon code (e.g. ps, ae, figma)" value={tool.icon} onChange={e => updateTool(index, 'icon', e.target.value)} className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" required />
              </div>
              <button type="button" onClick={() => removeTool(index)} className="text-red-400 hover:text-red-300 p-2">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="flex justify-end">
        <button type="submit" disabled={loading} className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white px-8 py-3 rounded-xl font-medium transition-all">
          <Save size={18} /> {loading ? 'Saving...' : 'Save About Me'}
        </button>
      </div>
    </form>
  )
}
