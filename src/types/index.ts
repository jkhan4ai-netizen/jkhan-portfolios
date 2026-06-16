// ============================================
// Jkhan Portfolio — TypeScript Types
// ============================================

// Database table types
export interface Work {
  id: string;
  title: string;
  title_uz: string | null;
  title_ru: string | null;
  category: WorkCategory;
  cover_image: string;
  description: string | null;
  description_uz: string | null;
  description_ru: string | null;
  video_url: string | null;
  tags: string[];
  display_order: number;
  created_at: string;
  updated_at: string;
}

export type WorkCategory =
  | 'motion-graphics'
  | 'youtube-thumbnails'
  | 'stream-overlays'
  | 'video-editing'
  | 'ui-ux'
  | 'branding-print';

export const WORK_CATEGORIES: { value: WorkCategory; labelKey: string }[] = [
  { value: 'motion-graphics', labelKey: 'categories.motionGraphics' },
  { value: 'youtube-thumbnails', labelKey: 'categories.youtubeThumbnails' },
  { value: 'stream-overlays', labelKey: 'categories.streamOverlays' },
  { value: 'video-editing', labelKey: 'categories.videoEditing' },
  { value: 'ui-ux', labelKey: 'categories.uiUx' },
  { value: 'branding-print', labelKey: 'categories.brandingPrint' },
];

export interface Service {
  id: string;
  title: string;
  title_uz: string | null;
  title_ru: string | null;
  price: string;
  features: string[];
  features_uz: string[];
  features_ru: string[];
  cta_text: string;
  cta_text_uz: string | null;
  cta_text_ru: string | null;
  display_order: number;
  is_popular: boolean;
  created_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  service: string | null;
  is_read: boolean;
  created_at: string;
}

export interface About {
  id: string;
  bio: string;
  bio_uz: string | null;
  bio_ru: string | null;
  photo_url: string | null;
  skills: Skill[];
  tools: Tool[];
  updated_at: string;
}

export interface Skill {
  name: string;
  name_uz?: string;
  name_ru?: string;
  percentage: number;
}

export interface Tool {
  name: string;
  icon: string;
}

// Form types
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  service: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

// API response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// Auth types
export interface JwtPayload {
  email: string;
  role: 'admin';
  iat: number;
  exp: number;
}

// Locale types
export type Locale = 'uz' | 'ru' | 'en';

export const LOCALES: Locale[] = ['uz', 'ru', 'en'];
export const DEFAULT_LOCALE: Locale = 'uz';
