'use client';

import { useTranslations } from 'next-intl';
import { motion, Variants } from 'framer-motion';
import ParticleBackground from './ParticleBackground';
import { SOCIAL_LINKS } from '@/lib/constants';
import { ArrowRight, Send, Megaphone } from 'lucide-react';

const InstagramIcon = ({ size = 24, ...props }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ size = 24, ...props }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.17 1 12 1 12s0 3.83.46 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.83 23 12 23 12s0-3.83-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.25, 1, 0.5, 1] },
  },
};

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  telegram: <Send size={16} />,
  telegramChannel: <Megaphone size={16} />,
  instagram: <InstagramIcon size={16} />,
  youtube: <YoutubeIcon size={16} />,
};

export default function Hero() {
  const t = useTranslations('Hero');

  return (
    <section
      id="home"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Stellar grid background */}
      <div className="stellar-grid" />

      {/* Large background glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Main content */}
      <div className="container relative z-10 py-32 pt-40">
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Role badge */}
          <motion.div variants={FADE_UP} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
              style={{
                background: 'rgba(124,58,237,0.1)',
                borderColor: 'rgba(124,58,237,0.25)',
                color: '#a78bfa',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse-ring" aria-hidden="true" />
              Graphic &amp; Motion Designer
            </span>
          </motion.div>

          {/* Big name heading — the signature moment */}
          <motion.h1
            variants={FADE_UP}
            className="mb-6"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(3.5rem, 12vw, 8.5rem)',
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
            }}
          >
            <span className="block text-slate-100">{t('greeting')}</span>
            <span className="block relative text-stellar-gradient drop-shadow-sm">
              Jkhan
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={FADE_UP}
            className="mb-12 text-lg md:text-xl max-w-2xl"
            style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}
          >
            {t('subtitle')}
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={FADE_UP}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#portfolio"
              className="btn-primary group"
              aria-label="View my work"
            >
              {t('viewWork')}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </a>
            <a
              href="#contact"
              className="btn-glass"
              aria-label="Contact me"
            >
              {t('contactMe')}
            </a>
          </motion.div>

          {/* Social links row */}
          <motion.div
            variants={FADE_UP}
            className="mt-16 flex items-center gap-1"
            aria-label="Social links"
          >
            <span className="text-xs font-medium tracking-widest uppercase mr-4"
              style={{ color: 'var(--text-muted)' }}>
              {t('findMe')}
            </span>
            {Object.entries(SOCIAL_LINKS).map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200"
                style={{
                  color: 'var(--text-muted)',
                  background: 'transparent',
                  border: '1px solid transparent',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)';
                  (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.06)';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.1)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)';
                  (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'transparent';
                }}
              >
                <span className="flex items-center justify-center">{SOCIAL_ICONS[name] ?? name.slice(0, 2).toUpperCase()}</span>
                <span className="hidden sm:inline">{name}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        aria-hidden="true"
      >
        <motion.div
          className="w-px h-10 rounded-full"
          style={{ background: 'linear-gradient(to bottom, rgba(124,58,237,0.5), transparent)' }}
          animate={{ scaleY: [1, 0.3, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
