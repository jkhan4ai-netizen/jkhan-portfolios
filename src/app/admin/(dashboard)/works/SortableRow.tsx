'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Edit2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import DeleteButton from './DeleteButton';
import { deleteWork } from './actions';
import { Image as ImageIcon } from 'lucide-react';
import type { Work } from '@/types';

interface SortableRowProps {
  work: Work;
}

export default function SortableRow({ work }: SortableRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: work.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.8 : 1,
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className={`hover:bg-white/5 transition-colors group ${isDragging ? 'bg-white/10 shadow-xl' : ''}`}
    >
      <td className="p-4 align-middle w-16">
        <button
          {...attributes}
          {...listeners}
          className="p-1.5 rounded-md hover:bg-white/10 text-white/40 hover:text-white transition-colors cursor-grab active:cursor-grabbing"
          title="Drag to reorder"
        >
          <GripVertical size={20} />
        </button>
      </td>
      <td className="p-4 align-middle w-16">
        <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium">
          {work.display_order}
        </span>
      </td>
      <td className="p-4 align-middle w-24">
        <div className="w-16 h-12 relative rounded-md overflow-hidden bg-white/5">
          {work.cover_image ? (
            <Image
              src={work.cover_image}
              alt={work.title}
              fill
              className="object-cover"
              sizes="64px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageIcon size={16} className="text-white/30" />
            </div>
          )}
        </div>
      </td>
      <td className="p-4 align-middle">
        <p className="font-semibold text-white mb-1">{work.title}</p>
        <span className="inline-block px-2 py-1 rounded-md bg-cyan-500/10 text-cyan-400 text-xs font-medium">
          {work.category}
        </span>
      </td>
      <td className="p-4 align-middle text-right">
        <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <Link
            href={`/admin/works/${work.id}`}
            className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
            title="Edit"
          >
            <Edit2 size={16} />
          </Link>
          <form action={deleteWork.bind(null, work.id)}>
            <DeleteButton />
          </form>
        </div>
      </td>
    </tr>
  );
}
