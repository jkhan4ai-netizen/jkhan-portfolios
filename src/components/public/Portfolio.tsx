'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import type { Work } from '@/types';
import WorkCard from './WorkCard';
import WorkModal from './WorkModal';
import { WORK_CATEGORY_LABELS } from '@/lib/constants';

interface PortfolioProps {
  works: Work[];
  locale: string;
}

export default function Portfolio({ works, locale }: PortfolioProps) {
  const t = useTranslations('Portfolio');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);

  const filteredWorks =
    activeCategory === 'all'
      ? works
      : works.filter((work) => work.category === activeCategory);

  const categories = ['all', ...Object.keys(WORK_CATEGORY_LABELS)];

  return (
    <section id="portfolio" className="section-padding relative z-10" aria-labelledby="portfolio-heading">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="mb-16"
        >
          <p className="section-label mb-3">Selected works</p>
          <h2 id="portfolio-heading" className="section-heading mb-4">
            {t('title')}
          </h2>
          <div className="gradient-divider" />
          <p className="mt-4 max-w-xl" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Filter pills */}
        <motion.div
          className="flex flex-wrap gap-2 mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
          role="group"
          aria-label="Filter by category"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                style={
                  isActive
                    ? {
                        background: 'linear-gradient(135deg, #7c3aed, #0891b2)',
                        color: '#fff',
                        boxShadow: '0 0 20px rgba(124,58,237,0.35)',
                        border: '1px solid transparent',
                      }
                    : {
                        background: 'rgba(255,255,255,0.04)',
                        color: 'var(--text-secondary)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }
                }
              >
                {t(`categories.${category}`)}
              </button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work) => (
              <WorkCard
                key={work.id}
                work={work}
                onClick={setSelectedWork}
                locale={locale}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredWorks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <WorkModal
        work={selectedWork}
        isOpen={!!selectedWork}
        onClose={() => setSelectedWork(null)}
        locale={locale}
      />
    </section>
  );
}
