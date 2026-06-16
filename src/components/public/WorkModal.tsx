'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import type { Work } from '@/types';
import { getEmbedUrl } from '@/lib/utils';
import GlassCard from './GlassCard';

interface WorkModalProps {
  work: Work | null;
  isOpen: boolean;
  onClose: () => void;
  locale: string;
}

export default function WorkModal({ work, isOpen, onClose, locale }: WorkModalProps) {
  if (!work) return null;

  const title = locale === 'uz' ? work.title_uz || work.title : locale === 'ru' ? work.title_ru || work.title : work.title;
  const description = locale === 'uz' ? work.description_uz || work.description : locale === 'ru' ? work.description_ru || work.description : work.description;
  const embedUrl = work.video_url ? getEmbedUrl(work.video_url) : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl max-h-[90vh] flex flex-col z-10 overflow-hidden rounded-2xl"
          >
            <GlassCard variant="static" hoverEffect={false} className="p-1 md:p-2 w-full h-full flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="flex justify-between items-center p-4 border-b border-white/10">
                <h2 className="text-2xl font-bold text-white">{title}</h2>
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-grow overflow-y-auto p-4 custom-scrollbar">
                <div className="rounded-xl overflow-hidden bg-black/40 mb-6 aspect-video relative">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={title}
                      className="absolute inset-0 w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <Image
                      src={work.cover_image}
                      alt={title}
                      fill
                      className="object-contain"
                    />
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold text-white mb-2">Project Overview</h3>
                    <p className="text-white/70 leading-relaxed">
                      {description}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {work.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-sm font-medium text-cyan-400 bg-cyan-400/10 px-3 py-1.5 rounded-md border border-cyan-400/20"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
