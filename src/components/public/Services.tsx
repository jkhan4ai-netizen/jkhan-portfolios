'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import type { Service } from '@/types';

interface ServicesProps {
  services: Service[];
  locale: string;
  rates?: { USD_TO_UZS: number; USD_TO_RUB: number };
}

export default function Services({ services, locale, rates }: ServicesProps) {
  const t = useTranslations('Services');

  const formatPrice = (basePrice: string) => {
    const numericPrice = parseFloat(basePrice.replace(/[^0-9.]/g, ''));
    if (isNaN(numericPrice)) return basePrice;

    if (locale === 'ru' && rates?.USD_TO_RUB) {
      const converted = Math.round(numericPrice * rates.USD_TO_RUB);
      return new Intl.NumberFormat('ru-RU').format(converted) + ' ₽';
    }
    if (locale === 'uz' && rates?.USD_TO_UZS) {
      const converted = Math.round(numericPrice * rates.USD_TO_UZS);
      return new Intl.NumberFormat('uz-UZ').format(converted) + " so'm";
    }
    return '$' + numericPrice;
  };

  return (
    <section id="services" className="section-padding relative z-10" aria-labelledby="services-heading">
      {/* Subtle background accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(124,58,237,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="container relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="mb-16"
        >
          <p className="section-label mb-3">What I offer</p>
          <h2 id="services-heading" className="section-heading mb-4">
            {t('title')}
          </h2>
          <div className="gradient-divider" />
          <p className="mt-4 max-w-xl" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, idx) => {
            const title =
              locale === 'uz'
                ? service.title_uz || service.title
                : locale === 'ru'
                ? service.title_ru || service.title
                : service.title;
            const features =
              locale === 'uz'
                ? service.features_uz || service.features
                : locale === 'ru'
                ? service.features_ru || service.features
                : service.features;
            const ctaText =
              locale === 'uz'
                ? service.cta_text_uz || service.cta_text
                : locale === 'ru'
                ? service.cta_text_ru || service.cta_text
                : service.cta_text;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.25, 1, 0.5, 1] }}
                className="relative flex flex-col"
              >
                {/* Popular badge */}
                {service.is_popular && (
                  <div
                    className="absolute -top-3.5 left-6 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      background: 'linear-gradient(135deg, #7c3aed, #22d3ee)',
                      color: '#fff',
                      letterSpacing: '0.06em',
                    }}
                    aria-label="Most popular"
                  >
                    <Zap size={11} fill="currentColor" aria-hidden="true" />
                    {t('popular').toUpperCase()}
                  </div>
                )}

                {/* Card */}
                <div className="stellar-card h-full transition-all duration-300 hover:-translate-y-1">
                  <div className="stellar-card-inner flex flex-col p-6">
                    {/* Price & Title */}
                    <div className="mb-6">
                      <h3
                        className="text-lg font-bold mb-3"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {title}
                      </h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-stellar-gradient drop-shadow-sm">
                          {formatPrice(service.price)}
                        </span>
                        {service.price !== 'Custom' && (
                          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                            /project
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="flex-grow space-y-3 mb-8" role="list">
                      {features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          <span
                            className="shrink-0 mt-0.5 w-4 h-4 rounded-full flex items-center justify-center"
                            style={{ background: 'rgba(168, 85, 247, 0.15)' }}
                            aria-hidden="true"
                          >
                            <Check size={10} className="text-purple-400" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <a
                      href="#contact"
                      className={service.is_popular ? 'btn-primary w-full justify-center' : 'btn-glass w-full justify-center'}
                      aria-label={`Order ${title}`}
                    >
                      {ctaText}
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
