'use client';

import { useTransition } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { LOCALES, type Locale } from '@/types';

export default function LanguageSwitcher() {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const handleLocaleChange = (newLocale: Locale) => {
    if (newLocale === locale) return;
    
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className="flex bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10 relative">
      {LOCALES.map((l) => (
        <button
          key={l}
          onClick={() => handleLocaleChange(l)}
          disabled={isPending}
          className={cn(
            "relative px-3 py-1.5 text-xs font-medium uppercase tracking-wider rounded-full transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500",
            locale === l ? "text-white" : "text-white/50 hover:text-white/80"
          )}
        >
          {locale === l && (
            <span 
              className="absolute inset-0 bg-gradient-to-r from-violet-500/50 to-cyan-500/50 rounded-full -z-10"
              style={{ boxShadow: '0 0 10px rgba(139, 92, 246, 0.3)' }}
            />
          )}
          {l}
        </button>
      ))}
    </div>
  );
}
