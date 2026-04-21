# CLAUDE.md — Проект "Зерно" (Креативное пространство)

## Описание проекта
Мультиязычный сайт креативного пространства "Зерно" в Челябинске. Пространство включает: музей (3 зала), ресторан, зону мастер-классов и конференц-зал. Это high-fidelity демо для потенциального клиента — сайт должен выглядеть как готовый продукт.

## Стек
- **Next.js 14+** (App Router, `src/app/`)
- **TypeScript**
- **Tailwind CSS** (с кастомной темой)
- **next-intl** для мультиязычности (RU, EN, CN)
- **Framer Motion** для анимаций
- **Swiper.js** для слайдеров/каруселей
- **Lucide React** для иконок

## Структура проекта

```
src/
├── app/
│   └── [locale]/           # Динамический locale (ru, en, zh)
│       ├── layout.tsx       # Root layout с Header + Footer
│       ├── page.tsx         # Главная
│       ├── museum/
│       │   └── page.tsx
│       ├── restaurant/
│       │   └── page.tsx
│       ├── workshops/
│       │   └── page.tsx
│       ├── conference/
│       │   └── page.tsx
│       ├── events/
│       │   └── page.tsx
│       ├── about/
│       │   └── page.tsx
│       ├── contacts/
│       │   └── page.tsx
│       └── account/
│           └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Навигация + переключатель языков
│   │   ├── Footer.tsx
│   │   └── MobileMenu.tsx
│   ├── home/
│   │   ├── HeroSlider.tsx
│   │   ├── AboutSection.tsx
│   │   ├── DirectionsGrid.tsx
│   │   ├── EventsPreview.tsx
│   │   ├── ReviewsCarousel.tsx
│   │   └── ContactSection.tsx
│   ├── museum/
│   │   ├── HallsGallery.tsx
│   │   └── TicketForm.tsx
│   ├── restaurant/
│   │   ├── MenuSection.tsx
│   │   ├── DeliveryForm.tsx
│   │   └── ReservationForm.tsx
│   ├── workshops/
│   │   └── WorkshopCard.tsx
│   ├── conference/
│   │   └── BookingForm.tsx
│   ├── shared/
│   │   ├── SectionHeading.tsx
│   │   ├── AnimatedSection.tsx  # Fade-in при скролле
│   │   ├── PhotoGallery.tsx     # Lightbox галерея
│   │   ├── VideoGallery.tsx
│   │   ├── SearchModal.tsx
│   │   ├── ShareButtons.tsx
│   │   └── GrainOverlay.tsx     # Зернистая текстура
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       └── Modal.tsx
├── data/
│   ├── menu.ts              # Меню ресторана (mock)
│   ├── events.ts            # Афиша (mock)
│   ├── workshops.ts         # Мастер-классы (mock)
│   ├── reviews.ts           # Отзывы (mock)
│   └── halls.ts             # Залы музея (mock)
├── i18n/
│   ├── request.ts           # next-intl конфиг
│   └── routing.ts           # Routing конфиг
├── messages/
│   ├── ru.json              # Русские переводы
│   ├── en.json              # Английские переводы
│   └── zh.json              # Китайские переводы
├── lib/
│   └── utils.ts             # Утилиты (cn() для classnames)
└── styles/
    └── globals.css           # Tailwind + кастомные стили + grain texture
```

## Дизайн-система

### Цвета (tailwind.config.ts)
```
colors: {
  zerno: {
    gold: '#C8A96E',        // Primary — пшеничное золото
    'gold-light': '#D4B87A',
    brown: '#8B7355',       // Secondary — тёплый коричневый
    copper: '#D4A574',      // Accent — медный
    bg: '#1C1917',          // Фон — тёплый чёрный (stone-950)
    surface: '#292524',     // Поверхность — stone-800
    'surface-light': '#44403C', // stone-700
    text: '#FAFAF9',        // Текст — stone-50
    'text-muted': '#A8A29E', // Приглушённый — stone-400
  }
}
```

### Типографика
- **Заголовки:** Playfair Display (серифный, premium)
- **Основной текст:** Inter (sans-serif, чистый)
- **Акценты/цитаты:** Cormorant Garamond (элегантный серифный)

### Стиль UI
- Скруглённые углы: `rounded-lg` (8px) для карточек, `rounded-full` для кнопок-акций
- Тени: минимальные, тёплые (`shadow-lg shadow-black/20`)
- Границы: `border-zerno-surface-light` тонкие (1px)
- Кнопки:
  - Primary: `bg-zerno-gold text-zerno-bg hover:bg-zerno-gold-light`
  - Secondary: `border border-zerno-gold text-zerno-gold hover:bg-zerno-gold/10`
- Hover на карточках: лёгкий scale (1.02) + подсветка border

### Анимации (Framer Motion)
- Fade-in при скролле: `initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}`
- Stagger дочерних элементов: `staggerChildren: 0.1`
- Навигация: плавное появление/исчезание
- Hero: ken-burns эффект на фото (медленный zoom)
- Transition: `duration: 0.6, ease: "easeOut"`

## Правила разработки

### Общие
- Весь код на TypeScript, strict mode
- Не использовать `any` — типизировать всё
- Компоненты — функциональные, с React hooks
- Каждый компонент в отдельном файле
- Mock-данные хранить в `src/data/` как типизированные константы

### i18n (мультиязычность)
- Использовать `next-intl` с App Router
- Все тексты ОБЯЗАТЕЛЬНО через `useTranslations()` — никакого хардкода текстов
- Локали: `ru` (по умолчанию), `en`, `zh`
- Переключатель языков в Header (флаги + код: RU/EN/中文)
- Структура messages:
  ```json
  {
    "nav": { "home": "Главная", "museum": "Музей", ... },
    "home": { "hero": { "title": "...", "subtitle": "..." }, ... },
    "museum": { ... },
    ...
  }
  ```

### Изображения
- Использовать `next/image` с `placeholder="blur"` где возможно
- Для демо: Unsplash фото (прямые URL через next.config.js domains)
- Тематика фото: пшеница, зерно, хлеб, музейные экспозиции, рестораны, мастерские
- Размеры: Hero 1920x1080, карточки 800x600, галерея 1200x800

### Формы
- Все формы работают на клиенте (useState)
- При "отправке" — показать toast "Заявка отправлена" (setTimeout)
- Валидация полей: required, email формат, телефон
- Не подключать реальный бэкенд

### Адаптивность
- Mobile-first подход
- Breakpoints: sm (640), md (768), lg (1024), xl (1280)
- Мобильное меню: hamburger → выдвижная панель
- На мобильных: карточки в 1 колонку, меню скрыто

### SEO
- Каждая страница: уникальный `<title>` и `<meta description>`
- Генерировать через `generateMetadata` в Next.js
- Open Graph теги для соцсетей
- Структурированные данные (JSON-LD) для ресторана

## Контент (mock-данные)

### Музей "Зерно"
- Зал 1: "История хлеба" — от древних зёрен до современных технологий
- Зал 2: "Культура зерна" — зерно в искусстве и культуре народов мира
- Зал 3: "Будущее питания" — интерактивная экспозиция

### Ресторан
Меню из 4 категорий:
- Завтраки (5 позиций, 350-750₽)
- Основные блюда (6 позиций, 650-1800₽)
- Десерты (4 позиции, 350-600₽)
- Напитки (5 позиций, 200-550₽)
Каждое блюдо: название, описание, цена, фото (Unsplash)

### Мастер-классы
4-5 предстоящих мастер-классов:
- Выпечка хлеба (2500₽)
- Керамика (3000₽)
- Кулинарный мастер-класс (3500₽)
- Арт-класс для детей (1500₽)

### Афиша
5-6 событий на ближайший месяц с датами, описаниями, ценами

### Отзывы
6-8 отзывов с именами, фото (placeholder), рейтингом, текстом

## Деплой
- Vercel (подключить GitHub репо)
- Домен: будет авто-сгенерирован (zerno-space.vercel.app или подобный)
- Environment variables: не нужны (нет бэкенда)

## Чего НЕ делать
- Не подключать реальную оплату
- Не делать реальную авторизацию (только UI)
- Не подключать реальную базу данных
- Не тратить время на backend API
- Не использовать тяжёлые анимации (page load < 3s)
- Не использовать Wordpress, Tilda, конструкторы — только код
