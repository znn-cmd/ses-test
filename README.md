# SES Mansion — Landing Page

Многоязычный (RU / TR / EN) конверсионный лендинг жилого комплекса **SES Mansion** (Алания, район Клеопатры).
Built with **Next.js 16**, **React 19** and **Tailwind CSS v4**.

Многоязычный, адаптивный, оптимизированный под все устройства одностраничный сайт с формой заявки.

## Возможности / Features

- 🌍 3 языка: Русский / Türkçe / English — переключатель в шапке, автоопределение по языку браузера, запоминание в `localStorage`.
- 📱 Полностью адаптивный дизайн (мобильные, планшеты, десктоп).
- 🎨 Фирменный стиль из макетов: тёмно-синий + золото, шрифты Montserrat / Inter.
- 🏠 Секции: Hero, преимущества, планировки (1+1…5+1 дуплексы с раскрывающимися планами), инфраструктура, галерея (экстерьер/интерьер с лайтбоксом), план оплаты, акция со скидками, цены, локация с картой, форма заявки.
- 📨 Форма заявки → API-роут `/api/lead` (+ автоматический fallback в WhatsApp).
- ⚡ Оптимизация изображений через `next/image`, SEO-метаданные, Open Graph.

## Локальный запуск / Local development

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Production-сборка:

```bash
npm run build
npm run start
```

> **Примечание.** Сборка использует webpack (`next build --webpack`), т.к. Turbopack падает, если путь к проекту содержит не-ASCII символы (например, «Новая папка»). На Vercel путь всегда ASCII — сборка проходит в любом случае.

## Развёртывание на Vercel / Deploy to Vercel

**Вариант 1 — Vercel CLI:**

```bash
npm i -g vercel
vercel        # предпросмотр
vercel --prod # прод
```

**Вариант 2 — GitHub:** запушьте папку `ses-mansion` в репозиторий и импортируйте проект на [vercel.com/new](https://vercel.com/new). Framework определится как Next.js автоматически, дополнительная настройка не требуется.

## ⚠️ Что заменить перед публикацией / Replace before launch

Все контактные данные вынесены в один объект `CONTACT` в файле [`src/lib/content.ts`](src/lib/content.ts):

| Поле | Значение сейчас (заглушка) | Заменить на |
| --- | --- | --- |
| `phoneDisplay` | `+90 538 011 64 45` | реальный телефон (для показа) |
| `phoneHref` | `905380116445` | телефон для ссылки `tel:` (без `+`) |
| `whatsappHref` | `905380116445` | номер WhatsApp (без `+`) |
| `email` | `info@sesconstruction.com` | реальный e-mail |
| `instagram` | `instagram.com/sesconstruction` | ссылка на Instagram |
| `mapUrl` / `mapEmbed` | ссылка Google Maps | точная точка на карте при необходимости |

Тексты, цены и планировки — в том же файле `src/lib/content.ts` (объекты `ru`, `tr`, `en`).

### Доставка заявок / Lead delivery (опционально)

По умолчанию заявки пишутся в логи функции (видны в Vercel → Logs). Чтобы пересылать их в Telegram / CRM / на почту, задайте переменную окружения `LEAD_WEBHOOK_URL` — на неё будет уходить POST с JSON заявки. См. [`src/app/api/lead/route.ts`](src/app/api/lead/route.ts).

## Медиа / Media

Изображения (рендеры из исходных материалов) лежат в `public/images/`:
`exterior/` — фасады и территория, `infrastructure/` — инфраструктура и общественные зоны, `apartments/` — дизайн квартир.
