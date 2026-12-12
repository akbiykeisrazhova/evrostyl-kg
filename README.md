# EVROSTYL KG — сайт оптовой продажи стройматериалов

React + Vite + Tailwind CSS + Lucide Icons + Supabase. Готов к публикации на Vercel.

## 1. Запуск на компьютере

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # продакшн-сборка в папку dist
```

Без настройки Supabase сайт работает в **демо-режиме**: каталог, поиск, фильтры, заявки и админка работают,
но данные хранятся только в вашем браузере. Админка: `/admin`, демо-пароль `admin123`.

## 2. Подключение Supabase (общая база для всех посетителей)

1. Зарегистрируйтесь на https://supabase.com и создайте проект.
2. **SQL Editor → New query**: вставьте содержимое `supabase/schema.sql` → **Run**.
3. Там же выполните `supabase/seed.sql` (стартовые категории и товары).
4. **Authentication → Users → Add user**: создайте владельца (e-mail + пароль, поставьте «Auto Confirm User»).
5. **Authentication → Sign In / Providers → Email**: **выключите «Allow new users to sign up»** — иначе любой сможет создать аккаунт и войти в админку.
6. **Project Settings → API**: скопируйте `Project URL` и `anon public key`.
7. Создайте файл `.env` (по образцу `.env.example`):
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
8. Перезапустите `npm run dev`. Теперь вход в `/admin` — по e-mail и паролю владельца.

## 3. Публикация на Vercel

1. Загрузите проект на GitHub.
2. https://vercel.com → **Add New → Project** → выберите репозиторий (Vite определится сам).
3. **Environment Variables**: добавьте `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY`.
4. **Deploy**. Файл `vercel.json` уже настроен для работы прямых ссылок.

## 4. Что можно менять в админке (`/admin`)

- **Заявки** — просмотр, звонок, ответ в WhatsApp, отметка «обработана», удаление.
- **Товары** — добавление, редактирование, загрузка фото, цены, удаление, звёздочка ⭐ = акция, скрытие с сайта.
- **Категории** — добавление, переименование, порядок, удаление.

Изменения сразу видны на сайте.

## 5. Настройки

`src/lib/config.js` — телефон, Instagram, адрес (если заполнить `address`, он появится в контактах и подвале).

## Структура

```
src/
  components/   Header, Footer, ProductCard, OrderForm, WhatsAppButton…
  pages/        Home, Catalog, ProductPage, Promo, About, Contacts, Admin
  admin/        вкладки админ-панели
  context/      данные каталога, окно заявки
  lib/          api (Supabase / демо), seed (стартовые товары), форматирование
supabase/       schema.sql, seed.sql
public/products иллюстрации товаров (SVG) — замените реальными фото через админку
scripts/        генераторы иллюстраций и seed.sql
```

## Важно

- Стартовые товары, характеристики, минимальные заказы — **образцы**. Проверьте и исправьте в админке.
  Цены 1880 сом (грунтовка) и 90 сом (гвозди) взяты из акций в Instagram — проверьте единицу измерения.
- Картинки товаров — иллюстрации. Загрузите реальные фото вашего товара в админке (кнопка «Загрузить фото»).
