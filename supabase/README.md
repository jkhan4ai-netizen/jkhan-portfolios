# Supabase Setup — Инструкция

## 1. Создание проекта Supabase

1. Перейдите на [supabase.com](https://supabase.com) и войдите в аккаунт
2. Нажмите **"New Project"**
3. Заполните:
   - **Name**: `jkhan-portfolio`
   - **Database Password**: придумайте надёжный пароль (сохраните его!)
   - **Region**: выберите ближайший (например, `Frankfurt` для EU)
4. Нажмите **"Create new project"** — подождите ~2 минуты

## 2. Получение ключей

После создания проекта:

1. Перейдите в **Settings → API**
2. Скопируйте:
   - **Project URL** → вставьте в `.env.local` как `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → вставьте как `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → вставьте как `SUPABASE_SERVICE_ROLE_KEY`

> ⚠️ **service_role key** — секретный ключ! Никогда не публикуйте его.

## 3. Выполнение SQL-скриптов

Перейдите в **SQL Editor** в Supabase Dashboard и выполните скрипты **по порядку**:

### Шаг 1: Создание таблиц
Скопируйте содержимое файла `supabase/01_schema.sql` и выполните.

### Шаг 2: Настройка Storage
Скопируйте содержимое файла `supabase/02_storage.sql` и выполните.

### Шаг 3: Загрузка демо-данных
Скопируйте содержимое файла `supabase/03_seed.sql` и выполните.

## 4. Проверка

После выполнения скриптов:

1. Перейдите в **Table Editor** — должны быть видны таблицы:
   - `works` (9 записей)
   - `services` (4 записи)
   - `messages` (пустая)
   - `about` (1 запись)

2. Перейдите в **Storage** — должен быть bucket `portfolio-images`

3. Перейдите в **Authentication → Policies** — RLS должен быть включён на всех таблицах

## 5. Обновление .env.local

Замените placeholder-значения в `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-actual-service-role-key
JWT_SECRET=generate-a-random-32-char-string
ADMIN_EMAIL=admin@jkhan.uz
ADMIN_PASSWORD_HASH=будет_сгенерирован_позже
```

Для генерации JWT_SECRET можете использовать:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
