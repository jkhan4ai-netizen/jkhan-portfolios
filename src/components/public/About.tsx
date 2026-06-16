'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import type { About as AboutType } from '@/types';

interface AboutProps {
  about: AboutType;
  locale: string;
}

export default function About({ about, locale }: AboutProps) {
  const t = useTranslations('About');

  const bio =
    locale === 'uz'
      ? about.bio_uz || about.bio
      : locale === 'ru'
      ? about.bio_ru || about.bio
      : about.bio;

  const skills = about.skills.map((skill) => ({
    ...skill,
    displayName:
      locale === 'uz'
        ? skill.name_uz || skill.name
        : locale === 'ru'
        ? skill.name_ru || skill.name
        : skill.name,
  }));

  const stats = [
    { value: '3+', label: locale === 'ru' ? 'Года опыта' : locale === 'uz' ? 'Yil tajriba' : 'Years exp.' },
    { value: '150+', label: locale === 'ru' ? 'Проектов' : locale === 'uz' ? 'Loyihalar' : 'Projects' },
    { value: '100%', label: locale === 'ru' ? 'Качество' : locale === 'uz' ? 'Sifat' : 'Quality' },
  ];

  return (
    <section id="about" className="section-padding relative z-10" aria-labelledby="about-heading">
      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'rgba(0,0,0,0.15)',
        }}
      />

      <div className="container relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="mb-16"
        >
          <p className="section-label mb-3">Who I am</p>
          <h2 id="about-heading" className="section-heading mb-4">
            {t('title')}
          </h2>
          <div className="gradient-divider" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Left: Bio + Stats + Tools */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Who Am I */}
            <div>
              <h3
                className="text-xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-secondary)', letterSpacing: '-0.01em' }}
              >
                {t('whoAmI')}
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '1rem' }}>
                {bio}
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <div
                    className="text-2xl font-black mb-1"
                    style={{
                      fontFamily: 'var(--font-display)',
                      background: 'linear-gradient(135deg, #a78bfa, #22d3ee)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                    aria-label={`${stat.value} ${stat.label}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium" style={{ color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Tools */}
            <div>
              <h4
                className="text-xs font-bold mb-4 uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}
              >
                {t('tools')}
              </h4>
              <div className="flex flex-wrap gap-2" role="list">
                {about.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    role="listitem"
                    className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200"
                    style={{
                      background: 'rgba(124,58,237,0.08)',
                      border: '1px solid rgba(124,58,237,0.18)',
                      color: 'rgba(167,139,250,0.85)',
                    }}
                  >
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Skills bars */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-3"
          >
            <h3
              className="text-xl font-bold mb-8"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-secondary)', letterSpacing: '-0.01em' }}
            >
              {t('skills')}
            </h3>

            <div className="space-y-7" role="list">
              {skills.map((skill, idx) => (
                <div key={idx} role="listitem">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-body)' }}>
                      {skill.displayName}
                    </span>
                    <span
                      className="text-xs font-bold tabular-nums"
                      style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
                      aria-label={`${skill.percentage}%`}
                    >
                      {skill.percentage}%
                    </span>
                  </div>
                  {/* Track */}
                  <div
                    className="relative h-1.5 w-full rounded-full overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                    role="progressbar"
                    aria-valuenow={skill.percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={skill.displayName}
                  >
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #7c3aed, #22d3ee)',
                        boxShadow: '0 0 8px rgba(124,58,237,0.5)',
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3 + idx * 0.08, ease: [0.25, 1, 0.5, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
