'use client';

import { Trash2 } from 'lucide-react';
import { useFormStatus } from 'react-dom';

export default function DeleteButton() {
  const { pending } = useFormStatus();

  return (
    <button 
      type="submit"
      disabled={pending}
      className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-50"
      title="Delete"
      onClick={(e) => {
        if(!confirm('Are you sure you want to delete this work?')) e.preventDefault();
      }}
    >
      <Trash2 size={16} />
    </button>
  );
}
