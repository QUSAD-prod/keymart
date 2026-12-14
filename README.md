# keymart

Интернет-магазин цифровых товаров. Vue 3 + Vite + vue-router, стили — LESS (scoped в компонентах, переменные и миксины в `src/styles/` подключаются автоматически).

## Запуск

```bash
npm install
npm run dev      # дев-сервер на http://localhost:8000
npm run build    # продакшен-сборка в dist/
```

## Структура

- `src/pages/` — страницы (роуты в `src/router.js`)
- `src/components/` — переиспользуемые компоненты
- `src/data/` — товары, отзывы, платформы
- `src/styles/` — базовые стили, переменные, миксины
- `public/` — картинки, иконки, шрифты
