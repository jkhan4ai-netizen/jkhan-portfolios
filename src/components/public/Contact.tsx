'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Loader2, Mail, MessageSquare } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/constants';
import { submitContactMessage } from '@/app/actions';

export default function Contact() {
  const t = useTranslations('Contact');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await submitContactMessage(formData);

    if (result.error) {
      setStatus('error');
    } else {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 4000);
      form.reset();
    }
  };

  return (
    <section id="contact" className="section-padding relative z-10" aria-labelledby="contact-heading">
      {/* Background accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(124,58,237,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="container relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="mb-16"
        >
          <p className="section-label mb-3">{t('letsWork')}</p>
          <h2 id="contact-heading" className="section-heading mb-4">
            {t('title')}
          </h2>
          <div className="gradient-divider" />
          <p className="mt-4 max-w-xl" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start max-w-5xl">
          {/* Left side info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-2 space-y-8"
          >
            <div
              className="flex items-start gap-4 p-5 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.2)' }}
                aria-hidden="true"
              >
                <Mail size={18} className="text-violet-400" />
              </div>
              <div>
                <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  {t('emailMe')}
                </p>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {t('emailDesc')}
                </p>
              </div>
            </div>

            <div
              className="flex items-start gap-4 p-5 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(8,145,178,0.12)', border: '1px solid rgba(8,145,178,0.2)' }}
                aria-hidden="true"
              >
                <MessageSquare size={18} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  {t('socials')}
                </p>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {t('socialsDesc')}
                </p>
                <div className="flex gap-3 mt-3">
                  <a
                    href={SOCIAL_LINKS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    style={{
                      background: 'rgba(8,145,178,0.1)',
                      border: '1px solid rgba(8,145,178,0.2)',
                      color: '#22d3ee',
                    }}
                    aria-label="Telegram"
                  >
                    Telegram
                  </a>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    style={{
                      background: 'rgba(124,58,237,0.1)',
                      border: '1px solid rgba(124,58,237,0.2)',
                      color: '#a78bfa',
                    }}
                    aria-label="Instagram"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div aria-live="polite" className="w-full">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                      style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.25)' }}
                      role="img"
                      aria-label="Success"
                    >
                      <CheckCircle className="w-8 h-8 text-green-400" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{t('success')}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>{t('successMessage')}</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                          {t('name')} <span aria-label="required" className="text-violet-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          required
                          disabled={status === 'loading'}
                          className="glass-input"
                          placeholder={t('namePlaceholder')}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                          {t('emailOrTg')} <span aria-label="required" className="text-violet-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="contact-email"
                          name="email"
                          autoComplete="off"
                          spellCheck={false}
                          required
                          disabled={status === 'loading'}
                          className="glass-input"
                          placeholder={t('emailOrTgPlaceholder')}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                          {t('phone')} <span aria-label="required" className="text-violet-400">*</span>
                        </label>
                        <input
                          type="tel"
                          id="contact-phone"
                          name="phone"
                          autoComplete="tel"
                          required
                          disabled={status === 'loading'}
                          className="glass-input"
                          placeholder={t('phonePlaceholder')}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                          {t('service')} <span aria-label="required" className="text-violet-400">*</span>
                        </label>
                        <select
                          id="contact-service"
                          name="service"
                          required
                          disabled={status === 'loading'}
                          className="glass-select"
                          defaultValue=""
                        >
                          <option value="" disabled>{t('selectService')}</option>
                          <option value="motion">{t('servicesOptions.motion')}</option>
                          <option value="branding">{t('servicesOptions.branding')}</option>
                          <option value="thumbnail">{t('servicesOptions.thumbnail')}</option>
                          <option value="video">{t('servicesOptions.video')}</option>
                          <option value="other">{t('servicesOptions.other')}</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                        {t('message')} <span aria-label="required" className="text-violet-400">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        autoComplete="off"
                        required
                        rows={5}
                        disabled={status === 'loading'}
                        className="glass-textarea"
                        placeholder={t('messagePlaceholder')}
                      />
                    </div>

                    <div className="flex items-start gap-3 pt-2 pb-1">
                      <div className="flex items-center h-5 mt-0.5">
                        <input
                          id="contact-agreement"
                          name="agreement"
                          type="checkbox"
                          required
                          disabled={status === 'loading'}
                          className="w-4 h-4 rounded border border-white/20 bg-white/5 text-violet-500 focus:ring-violet-500 focus:ring-offset-gray-900 cursor-pointer"
                        />
                      </div>
                      <div className="text-sm">
                        <label htmlFor="contact-agreement" style={{ color: 'var(--text-muted)' }} className="cursor-pointer select-none">
                          {t('agreement')} <span aria-label="required" className="text-violet-400">*</span>
                        </label>
                      </div>
                    </div>

                    {status === 'error' && (
                      <p className="text-sm text-red-400" role="alert">{t('error')}</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full justify-center gap-2 group"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          {t('sending')}
                        </>
                      ) : (
                        <>
                          {t('send')}
                          <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
