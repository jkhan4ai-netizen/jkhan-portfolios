-- ============================================
-- Jkhan Portfolio — Seed Data (Demo)
-- Run this in Supabase SQL Editor AFTER 01_schema.sql
-- ============================================

-- ============================================
-- ABOUT
-- ============================================

INSERT INTO about (bio, bio_uz, bio_ru, photo_url, skills, tools) VALUES (
  'I''m a professional graphic and motion designer with 3+ years of experience. I specialize in creating compelling visual content for brands, YouTube creators, and streamers. My work combines modern aesthetics with functional design to deliver results that exceed expectations.',
  'Men 3+ yillik tajribaga ega professional grafik va motion dizayneriman. Brendlar, YouTube kontentmeykerlar va strimerlar uchun ajoyib vizual kontent yaratishga ixtisoslashganman. Mening ishlarim zamonaviy estetika va funksional dizaynni birlashtirib, kutilganidan yuqori natijalar beradi.',
  'Я профессиональный графический и моушн-дизайнер с опытом более 3 лет. Специализируюсь на создании привлекательного визуального контента для брендов, YouTube-создателей и стримеров. Мои работы сочетают современную эстетику с функциональным дизайном.',
  NULL,
  '[
    {"name": "Motion Graphics", "name_uz": "Motion Graphics", "name_ru": "Моушн Графика", "percentage": 95},
    {"name": "Video Editing", "name_uz": "Video Montaj", "name_ru": "Видеомонтаж", "percentage": 90},
    {"name": "YouTube Thumbnails", "name_uz": "YouTube Thumbnails", "name_ru": "YouTube Превью", "percentage": 95},
    {"name": "UI/UX Design", "name_uz": "UI/UX Dizayn", "name_ru": "UI/UX Дизайн", "percentage": 80},
    {"name": "Branding", "name_uz": "Brending", "name_ru": "Брендинг", "percentage": 85},
    {"name": "Stream Overlays", "name_uz": "Stream Overlays", "name_ru": "Оверлеи для стримов", "percentage": 90}
  ]'::jsonb,
  '[
    {"name": "After Effects", "icon": "ae"},
    {"name": "Premiere Pro", "icon": "pr"},
    {"name": "Photoshop", "icon": "ps"},
    {"name": "Illustrator", "icon": "ai"},
    {"name": "Figma", "icon": "figma"},
    {"name": "OBS Studio", "icon": "obs"}
  ]'::jsonb
);

-- ============================================
-- SERVICES
-- ============================================

INSERT INTO services (title, title_uz, title_ru, price, features, features_uz, features_ru, display_order, is_popular) VALUES
(
  'Motion Design',
  'Motion Dizayn',
  'Моушн Дизайн',
  '$150',
  ARRAY['Intro/Outro animation', 'Logo animation', 'Social media motion graphics', 'Up to 30 seconds', '2 revisions included', 'Source files included'],
  ARRAY['Intro/Outro animatsiya', 'Logo animatsiya', 'Ijtimoiy tarmoqlar uchun motion graphics', '30 sekundgacha', '2 ta qayta ishlash', 'Manba fayllar kiritilgan'],
  ARRAY['Интро/Аутро анимация', 'Анимация логотипа', 'Моушн графика для соцсетей', 'До 30 секунд', '2 правки включены', 'Исходные файлы включены'],
  1, false
),
(
  'Branding Package',
  'Brending Paketi',
  'Пакет Брендинга',
  '$250',
  ARRAY['Logo design (3 concepts)', 'Brand color palette', 'Typography selection', 'Business card design', 'Social media kit', 'Brand guidelines PDF', 'Unlimited revisions'],
  ARRAY['Logo dizayn (3 ta konsept)', 'Brend ranglar palitrasi', 'Tipografiya tanlash', 'Vizitka dizayni', 'Ijtimoiy tarmoqlar to''plami', 'Brend qo''llanma PDF', 'Cheksiz qayta ishlash'],
  ARRAY['Дизайн логотипа (3 концепта)', 'Цветовая палитра бренда', 'Подбор типографики', 'Дизайн визитки', 'Набор для соцсетей', 'Гайдлайн бренда PDF', 'Безлимитные правки'],
  2, true
),
(
  'Thumbnail Design',
  'Thumbnail Dizayn',
  'Дизайн Превью',
  '$30',
  ARRAY['Eye-catching YouTube thumbnail', 'Click-optimized design', 'A/B test variant', 'Fast 24h delivery', '1 revision included', 'PNG + PSD files'],
  ARRAY['Ko''zni tortuvchi YouTube thumbnail', 'Bosish uchun optimallashtirilgan dizayn', 'A/B test varianti', 'Tez 24 soatlik yetkazish', '1 ta qayta ishlash', 'PNG + PSD fayllar'],
  ARRAY['Привлекательное превью YouTube', 'Оптимизированный дизайн для кликов', 'Вариант для A/B теста', 'Быстрая доставка 24ч', '1 правка включена', 'PNG + PSD файлы'],
  3, false
),
(
  'Full Video Editing',
  'To''liq Video Montaj',
  'Полный Видеомонтаж',
  '$200',
  ARRAY['Professional video editing', 'Color grading & correction', 'Sound design & mixing', 'Motion graphics & titles', 'Up to 15 min video', '3 revisions included', 'Export in 4K'],
  ARRAY['Professional video montaj', 'Rang korreksiyasi', 'Ovoz dizayni va aralashtirish', 'Motion graphics va sarlavhalar', '15 daqiqagacha video', '3 ta qayta ishlash', '4K formatda eksport'],
  ARRAY['Профессиональный видеомонтаж', 'Цветокоррекция', 'Звуковой дизайн и сведение', 'Моушн графика и титры', 'Видео до 15 минут', '3 правки включены', 'Экспорт в 4K'],
  4, false
);

-- ============================================
-- WORKS (Demo Portfolio Items)
-- ============================================

INSERT INTO works (title, title_uz, title_ru, category, cover_image, description, description_uz, description_ru, video_url, tags, display_order) VALUES
(
  'Neon Pulse Intro',
  'Neon Pulse Intro',
  'Neon Pulse Интро',
  'motion-graphics',
  '/demo/work-motion-1.jpg',
  'A dynamic neon-themed intro animation for a gaming YouTube channel. Features glowing particle effects, smooth camera movements, and a pulsing neon logo reveal.',
  'Gaming YouTube kanali uchun dinamik neon mavzusidagi intro animatsiya. Porlayotgan zarracha effektlari, silliq kamera harakatlari va pulsatsiyalanuvchi neon logo ochilishi.',
  'Динамичная интро-анимация в неоновой тематике для игрового YouTube-канала. Светящиеся эффекты частиц, плавные движения камеры и пульсирующее раскрытие неонового логотипа.',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  ARRAY['motion', 'intro', 'neon', 'gaming'],
  1
),
(
  'Tech Review Thumbnail Pack',
  'Tech Review Thumbnail To''plami',
  'Набор Превью Tech Review',
  'youtube-thumbnails',
  '/demo/work-thumb-1.jpg',
  'A set of 10 eye-catching thumbnails designed for a tech review channel. Bold typography, vibrant colors, and product-focused compositions that drive clicks.',
  'Tech review kanali uchun 10 ta ko''zni tortuvchi thumbnail to''plami. Qalin tipografiya, yorqin ranglar va bosishga undovchi mahsulotga yo''naltirilgan kompozitsiyalar.',
  'Набор из 10 привлекательных превью для канала с обзорами техники. Жирная типографика, яркие цвета и продуктово-ориентированные композиции.',
  NULL,
  ARRAY['thumbnail', 'tech', 'youtube', 'design'],
  2
),
(
  'Cyber Stream Overlay Kit',
  'Cyber Stream Overlay To''plami',
  'Набор Оверлеев Cyber Stream',
  'stream-overlays',
  '/demo/work-overlay-1.jpg',
  'Complete streaming overlay package with a cyberpunk aesthetic. Includes webcam frame, alerts, panels, screen transitions, and an animated starting-soon screen.',
  'Kiberpunk estetikasiga ega to''liq stream overlay paketi. Veb-kamera ramkasi, ogohlantirishlar, panellar, ekran o''tishlari va animatsiyalangan boshlanish ekrani.',
  'Полный пакет оверлеев для стримов в стиле киберпанк. Включает рамку вебкамеры, уведомления, панели, переходы экрана и анимированный экран ожидания.',
  NULL,
  ARRAY['overlay', 'stream', 'cyberpunk', 'obs'],
  3
),
(
  'Travel Vlog Edit',
  'Sayohat Vlog Montaj',
  'Монтаж Travel Влога',
  'video-editing',
  '/demo/work-video-1.jpg',
  'A cinematic travel vlog edit featuring smooth transitions, color grading, and dynamic text overlays. Transformed raw drone and handheld footage into a compelling narrative.',
  'Silliq o''tishlar, rang korreksiyasi va dinamik matn qatlamlarini o''z ichiga olgan kinematografik sayohat vlog montaji. Dron va qo''l tasvirlarini qiziqarli hikoyaga aylantirdim.',
  'Кинематографичный монтаж travel-влога с плавными переходами, цветокоррекцией и динамическими текстовыми наложениями.',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  ARRAY['video', 'travel', 'vlog', 'cinematic'],
  4
),
(
  'Flavor Burst App Design',
  'Flavor Burst App Dizayni',
  'Дизайн приложения Flavor Burst',
  'ui-ux',
  '/demo/work-uiux-1.jpg',
  'Mobile app UI/UX design for a food delivery service. Clean, modern interface with intuitive navigation, vibrant food photography integration, and seamless checkout flow.',
  'Ovqat yetkazib berish xizmati uchun mobil ilova UI/UX dizayni. Intuitiv navigatsiya, yorqin ovqat fotografiyasi va uzluksiz to''lov oqimi bilan toza, zamonaviy interfeys.',
  'UI/UX дизайн мобильного приложения для сервиса доставки еды. Чистый, современный интерфейс с интуитивной навигацией.',
  NULL,
  ARRAY['ui', 'ux', 'mobile', 'food', 'app'],
  5
),
(
  'Urban Roast Brand Identity',
  'Urban Roast Brend Identifikatsiyasi',
  'Брендинг Urban Roast',
  'branding-print',
  '/demo/work-brand-1.jpg',
  'Complete brand identity for a specialty coffee shop. Logo design, business cards, packaging, menu design, and social media templates — all with a warm, rustic aesthetic.',
  'Maxsus kofe do''koni uchun to''liq brend identifikatsiyasi. Logo dizayni, vizitkalar, qadoqlash, menyu dizayni va ijtimoiy tarmoq shablonlari — barchasi iliq, rustik estetika bilan.',
  'Полная айдентика для кофейни. Дизайн логотипа, визитки, упаковка, дизайн меню и шаблоны для соцсетей — всё в тёплой, рустикальной эстетике.',
  NULL,
  ARRAY['branding', 'coffee', 'identity', 'print'],
  6
),
(
  'Electric Logo Reveal',
  'Electric Logo Reveal',
  'Electric Logo Reveal',
  'motion-graphics',
  '/demo/work-motion-2.jpg',
  'High-energy logo reveal animation with electric sparks and glitch effects. Perfect for tech brands and gaming channels looking for an impactful intro.',
  'Elektr uchqunlari va glitch effektlari bilan yuqori energiyali logo ochilish animatsiyasi. Ta''sirli intro izlayotgan texnologiya brendlari va gaming kanallari uchun ideal.',
  'Энергичная анимация раскрытия логотипа с электрическими искрами и глитч-эффектами. Идеально для техно-брендов и игровых каналов.',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  ARRAY['motion', 'logo', 'electric', 'glitch'],
  7
),
(
  'Gaming Thumbnails Collection',
  'Gaming Thumbnails Kolleksiyasi',
  'Коллекция Игровых Превью',
  'youtube-thumbnails',
  '/demo/work-thumb-2.jpg',
  'Bold and attention-grabbing thumbnail designs for gaming content. Each thumbnail uses dramatic lighting, character renders, and high-contrast typography.',
  'Gaming kontent uchun yorqin va diqqatni tortuvchi thumbnail dizaynlari. Har bir thumbnail dramatik yoritish, belgilar renderlari va yuqori kontrastli tipografiya ishlatadi.',
  'Яркие и привлекающие внимание превью для игрового контента. Каждое превью использует драматичное освещение и высококонтрастную типографику.',
  NULL,
  ARRAY['thumbnail', 'gaming', 'youtube', 'bold'],
  8
),
(
  'Minimal Stream Setup',
  'Minimal Stream Sozlamalari',
  'Минималистичный Stream Setup',
  'stream-overlays',
  '/demo/work-overlay-2.jpg',
  'Clean, minimal streaming overlay set for professional streamers. Features subtle animations, elegant webcam borders, and customizable panels with a monochrome palette.',
  'Professional strimerlar uchun toza, minimal stream overlay to''plami. Nozik animatsiyalar, nafis veb-kamera chegaralari va monoxrom palitrali moslashtirilgan panellar.',
  'Чистый минималистичный набор оверлеев для профессиональных стримеров. Деликатные анимации, элегантные рамки вебкамеры и настраиваемые панели.',
  NULL,
  ARRAY['overlay', 'minimal', 'stream', 'clean'],
  9
);
