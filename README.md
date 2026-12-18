# Playwright Saucedemo E2E

Набор автотестов на TypeScript + Playwright для [Swag Labs](https://www.saucedemo.com/).

## Что внутри
- Page Object Model (`pages/`) и переиспользуемый компонент `Header`
- Кастомные фикстуры (`fixtures/test.ts`) и авторизация через `storageState` (`tests/auth.setup.ts`)
- 18 тестов: data-driven логин, каталог и сортировка, корзина, оформление заказа, сетевые моки
- CI на GitHub Actions (`.github/workflows/playwright.yml`)

## Быстрый старт

```bash
npm ci                    # установка зависимостей по lock-файлу
npx playwright install   # установка браузеров
npm test                 # все тесты
npm run test:smoke       # только @smoke-тесты
npm run report           # открыть HTML-отчёт```
