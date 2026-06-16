// ============================================
// Jkhan Portfolio — Constants
// ============================================

export const SITE_CONFIG = {
  name: 'Jkhan',
  fullName: 'Jkhan Bakhromov',
  role: 'Graphic & Motion Designer',
  email: 'admin@jkhan.uz',
  domain: 'jkhan.vercel.app',
} as const;

export const SOCIAL_LINKS = {
  telegram: 'https://t.me/JkhanYT',
  telegramChannel: 'https://t.me/jkhanbakhromov',
  instagram: 'https://www.instagram.com/jahongirxonbaxromov/',
  youtube: 'https://www.youtube.com/@jkhanbakhromov',
} as const;

export const WORK_CATEGORY_LABELS: Record<string, { en: string; uz: string; ru: string }> = {
  'motion-graphics': {
    en: 'Motion Graphics',
    uz: 'Motion Graphics',
    ru: 'Моушн Графика',
  },
  'youtube-thumbnails': {
    en: 'YouTube Thumbnails',
    uz: 'YouTube Thumbnails',
    ru: 'YouTube Превью',
  },
  'stream-overlays': {
    en: 'Stream Overlays',
    uz: 'Stream Overlays',
    ru: 'Оверлеи для Стримов',
  },
  'video-editing': {
    en: 'Video Editing',
    uz: 'Video Montaj',
    ru: 'Видеомонтаж',
  },
  'ui-ux': {
    en: 'UI/UX Design',
    uz: 'UI/UX Dizayn',
    ru: 'UI/UX Дизайн',
  },
  'branding-print': {
    en: 'Branding & Print',
    uz: 'Brending & Bosma',
    ru: 'Брендинг и Печать',
  },
} as const;

export const SERVICE_OPTIONS = [
  { value: 'motion-design', labelKey: 'Motion Design' },
  { value: 'branding', labelKey: 'Branding Package' },
  { value: 'thumbnails', labelKey: 'Thumbnail Design' },
  { value: 'video-editing', labelKey: 'Video Editing' },
] as const;
