'use client'

import { useState, useEffect } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import SortableServiceRow from './SortableServiceRow'
import { updateServicesOrder } from './actions'
import type { Service } from '@/types'

export default function SortableServicesTable({ initialServices }: { initialServices: Service[] }) {
  const [services, setServices] = useState(initialServices)

  useEffect(() => setServices(initialServices), [initialServices])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setServices((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id)
        const newIndex = items.findIndex((item) => item.id === over.id)
        const newOrder = arrayMove(items, oldIndex, newIndex)
        
        const updates = newOrder.map((item, index) => ({ id: item.id, display_order: index + 1 }))
        updateServicesOrder(updates).catch(console.error)
        
        return newOrder.map((item, index) => ({ ...item, display_order: index + 1 }))
      })
    }
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 bg-white/5">
            <th className="p-4 w-16"></th>
            <th className="p-4 text-sm font-medium text-white/60 w-16">Order</th>
            <th className="p-4 text-sm font-medium text-white/60">Title & Price</th>
            <th className="p-4 text-sm font-medium text-white/60 w-32 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          <SortableContext items={services.map(s => s.id)} strategy={verticalListSortingStrategy}>
            {services.map(service => (
              <SortableServiceRow key={service.id} service={service} />
            ))}
          </SortableContext>
        </tbody>
      </table>
    </DndContext>
  )
}
