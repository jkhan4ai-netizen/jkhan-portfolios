'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Edit2 } from 'lucide-react'
import Link from 'next/link'
import DeleteButton from './DeleteButton'
import { deleteService } from './actions'
import type { Service } from '@/types'

export default function SortableServiceRow({ service }: { service: Service }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: service.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.8 : 1,
  }

  return (
    <tr ref={setNodeRef} style={style} className={`hover:bg-white/5 transition-colors group ${isDragging ? 'bg-white/10 shadow-xl' : ''}`}>
      <td className="p-4 align-middle w-16">
        <button {...attributes} {...listeners} className="p-1.5 rounded-md hover:bg-white/10 text-white/40 hover:text-white transition-colors cursor-grab active:cursor-grabbing">
          <GripVertical size={20} />
        </button>
      </td>
      <td className="p-4 align-middle w-16">
        <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium">
          {service.display_order}
        </span>
      </td>
      <td className="p-4 align-middle">
        <p className="font-semibold text-white mb-1 flex items-center gap-2">
          {service.title}
          {service.is_popular && <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 text-[10px] font-bold uppercase">Popular</span>}
        </p>
        <span className="inline-block text-cyan-400 text-sm font-medium">
          {service.price}
        </span>
      </td>
      <td className="p-4 align-middle text-right">
        <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <Link href={`/admin/services/${service.id}`} className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors" title="Edit">
            <Edit2 size={16} />
          </Link>
          <form action={deleteService.bind(null, service.id)}>
            <DeleteButton />
          </form>
        </div>
      </td>
    </tr>
  )
}
