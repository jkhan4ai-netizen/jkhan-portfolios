'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Play, ArrowUpRight } from 'lucide-react';
import type { Work } from '@/types';
import { WORK_CATEGORY_LABELS } from '@/lib/constants';

interface WorkCardProps {
  work: Work;
  onClick: (work: Work) => void;
  locale: string;
}

export default function WorkCard({ work, onClick, locale }: WorkCardProps) {
  const title =
    locale === 'uz'
      ? work.title_uz || work.title
      : locale === 'ru'
      ? work.title_ru || work.title
      : work.title;

  const categoryLabel = WORK_CATEGORY_LABELS[work.category as keyof typeof WORK_CATEGORY_LABELS];
  const catDisplay = categoryLabel
    ? locale === 'ru'
      ? categoryLabel.ru
      : locale === 'uz'
      ? categoryLabel.uz
      : categoryLabel.en
    : work.category;

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
      onClick={() => onClick(work)}
      className="cursor-pointer group block w-full text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06060e]"
      aria-label={`View project: ${title}`}
    >
      {/* Card */}
      <div className="stellar-card h-full transition-all duration-300 hover:-translate-y-1">
        <div className="stellar-card-inner flex flex-col">
          {/* Image area */}
          <div className="relative aspect-video overflow-hidden bg-black/30 rounded-t-[calc(var(--radius-xl)-1px)]">
            <Image
              src={work.cover_image}
              alt={title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              loading="lazy"
            />

            {/* Overlay on hover */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              style={{
                background: 'linear-gradient(to top, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.2) 60%, transparent 100%)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md"
                style={{
                  background: work.video_url ? 'rgba(168, 85, 247, 0.8)' : 'rgba(255,255,255,0.15)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                {work.video_url ? (
                  <Play size={18} className="fill-white text-white ml-0.5" aria-hidden="true" />
                ) : (
                  <ArrowUpRight size={18} className="text-white" aria-hidden="true" />
                )}
              </div>
            </div>

            {/* Category badge */}
            <div className="absolute top-3 left-3">
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-md"
                style={{
                  background: 'rgba(15,23,42,0.7)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.04em',
                }}
              >
                {catDisplay}
              </span>
            </div>
          </div>

          {/* Text area */}
          <div className="p-5 flex flex-col justify-between flex-grow">
            <h3 className="text-lg font-bold text-slate-100 mb-2 leading-tight">
              {title}
            </h3>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {work.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium px-2 py-0.5 rounded-md"
                  style={{
                    background: 'rgba(168, 85, 247, 0.1)',
                    border: '1px solid rgba(168, 85, 247, 0.2)',
                    color: 'rgba(192, 132, 252, 0.8)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center text-purple-400 text-sm font-semibold opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 mt-auto">
              <span>View details</span>
              <ArrowUpRight size={14} className="ml-1" />
            </div>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
