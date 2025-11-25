# Запуск проекта

```bash
npm i
npm run json-server
npm run dev
```

# About

Небольшое pet‑приложение на React + TypeScript.  
Проект сделан для практики современного фронтенд‑стека: маршрутизация, глобальное состояние, ленивая подзагрузка данных, адаптивный дизайн, адаптация к медленному интрнету, продвинутая валидация форм, локализация и работа с мок‑данными.

## Скриншоты

![Авторизация](./images/auth.png)
![Toast](./images/incorrectauth.png)
![Локализация](./images/enloc.png)
![Форма + Тёмная тема](./images/form.png)
![Графики](./images/chart.png)

## Используемый стек

**Frontend:** TypeScript, React, React Router, Tailwind CSS, shadcn/ui, Redux Toolkit, React Redux, Formik, Zod, Recharts, Axios, i18next.

Дополнительно используются:
- json-server (моковый backend)
- Vite (сборка и dev‑сервер)

## Функциональность (кратко)

- Несколько страниц (Home, Login, UserDetails, Form, View, NotFound) с маршрутизацией через React Router.
- Авторизация и хранение пользовательского состояния через Redux Toolkit (`authenticationSlice`, `settingsSlice`).
- Формы с валидацией на базе Formik и Zod (`utils/formikValidation.ts`, `utils/validateActionData.ts`).
- Локализация интерфейса (ru/en) через i18next (`i18n.ts`, папка `locales`).
- Темы (светлая/тёмная тема) на основе `next-themes` и Tailwind/shadcn.
- Графики и визуализации с помощью Recharts.
- Мобильная адаптация