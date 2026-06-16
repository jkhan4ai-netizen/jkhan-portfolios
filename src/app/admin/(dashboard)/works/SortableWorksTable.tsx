'use client';

import { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import SortableRow from './SortableRow';
import { updateWorksOrder } from './actions';
import type { Work } from '@/types';

interface SortableWorksTableProps {
  initialWorks: Work[];
}

export default function SortableWorksTable({ initialWorks }: SortableWorksTableProps) {
  const [works, setWorks] = useState(initialWorks);

  useEffect(() => {
    setWorks(initialWorks);
  }, [initialWorks]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setWorks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        const newOrder = arrayMove(items, oldIndex, newIndex);

        // Calculate new display orders
        const updates = newOrder.map((item, index) => ({
          id: item.id,
          display_order: index + 1,
        }));

        // Fire server action to update DB asynchronously
        updateWorksOrder(updates).catch(console.error);

        // Update local state with new display_order optimistically
        return newOrder.map((item, index) => ({
          ...item,
          display_order: index + 1,
        }));
      });
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 bg-white/5">
            <th className="p-4 w-16"></th>
            <th className="p-4 text-sm font-medium text-white/60 w-16">Order</th>
            <th className="p-4 text-sm font-medium text-white/60 w-24">Image</th>
            <th className="p-4 text-sm font-medium text-white/60">Title & Category</th>
            <th className="p-4 text-sm font-medium text-white/60 w-32 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          <SortableContext items={works.map((w) => w.id)} strategy={verticalListSortingStrategy}>
            {works.map((work) => (
              <SortableRow key={work.id} work={work} />
            ))}
          </SortableContext>
        </tbody>
      </table>
    </DndContext>
  );
}
