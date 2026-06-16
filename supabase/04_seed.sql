-- Migrate demo data for services
INSERT INTO services (title, title_uz, title_ru, price, features, features_uz, features_ru, cta_text, cta_text_uz, cta_text_ru, display_order, is_popular)
VALUES
(
  'Motion Design',
  'Motion Dizayn',
  'Моушн Дизайн',
  '$150',
  ARRAY['Intro/Outro animation', 'Logo animation', 'Social media motion graphics', 'Up to 30 seconds', '2 revisions included', 'Source files included'],
  ARRAY['Intro/Outro animatsiya', 'Logo animatsiya', 'Ijtimoiy tarmoqlar uchun motion graphics', '30 sekundgacha', '2 ta qayta ishlash', 'Manba fayllar kiritilgan'],
  ARRAY['Интро/Аутро анимация', 'Анимация логотипа', 'Моушн графика для соцсетей', 'До 30 секунд', '2 правки включены', 'Исходные файлы включены'],
  'Order', 'Buyurtma berish', 'Заказать',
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
  'Order', 'Buyurtma berish', 'Заказать',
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
  'Order', 'Buyurtma berish', 'Заказать',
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
  'Order', 'Buyurtma berish', 'Заказать',
  4, false
);

-- Migrate demo data for about
INSERT INTO about (bio, bio_uz, bio_ru, skills, tools)
VALUES (
  'I''m a professional graphic and motion designer with 3+ years of experience. I specialize in creating compelling visual content for brands, YouTube creators, and streamers. My work combines modern aesthetics with functional design to deliver results that exceed expectations.',
  'Men 3+ yillik tajribaga ega professional grafik va motion dizayneriman. Brendlar, YouTube kontentmeykerlar va strimerlar uchun ajoyib vizual kontent yaratishga ixtisoslashganman. Mening ishlarim zamonaviy estetika va funksional dizaynni birlashtirib, kutilganidan yuqori natijalar beradi.',
  'Я профессиональный графический и моушн-дизайнер с опытом более 3 лет. Специализируюсь на создании привлекательного визуального контента для брендов, YouTube-создателей и стримеров. Мои работы сочетают современную эстетику с функциональным дизайном.',
  '[{"name": "Motion Graphics", "name_uz": "Motion Graphics", "name_ru": "Моушн Графика", "percentage": 95}, {"name": "Video Editing", "name_uz": "Video Montaj", "name_ru": "Видеомонтаж", "percentage": 90}, {"name": "YouTube Thumbnails", "name_uz": "YouTube Thumbnails", "name_ru": "YouTube Превью", "percentage": 95}, {"name": "UI/UX Design", "name_uz": "UI/UX Dizayn", "name_ru": "UI/UX Дизайн", "percentage": 80}, {"name": "Branding", "name_uz": "Brending", "name_ru": "Брендинг", "percentage": 85}, {"name": "Stream Overlays", "name_uz": "Stream Overlays", "name_ru": "Оверлеи для стримов", "percentage": 90}]'::jsonb,
  '[{"icon": "ae", "name": "After Effects"}, {"icon": "pr", "name": "Premiere Pro"}, {"icon": "ps", "name": "Photoshop"}, {"icon": "ai", "name": "Illustrator"}, {"icon": "figma", "name": "Figma"}, {"icon": "obs", "name": "OBS Studio"}]'::jsonb
);
