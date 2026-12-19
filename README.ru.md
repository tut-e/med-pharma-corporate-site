# NurturaRx — Корпоративный сайт фармацевтической компании

[English](README.md) | [Русский](README.ru.md)

![HTML5](https://shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![SCSS](https://shields.io/badge/SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![JavaScript](https://shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

Многостраничный адаптивный корпоративный сайт фармацевтической компании **NurturaRx**, сверстанный по методологии БЭМ для десктопных, планшетных и мобильных устройств.

🔗 **Демо-версия:** [https://med-pharma-corporate-site.vercel.app/](https://med-pharma-corporate-site.vercel.app/o)

## Страницы проекта

- `index.html` — Главная страница (Hero, превью о компании, преимущества, ценности, превью продуктов и новостей, форма обратной связи).
- `about.html` — О компании (миссия, расширенное описание, ценности в светлой теме, блок руководства _Our Leaders_).
- `products.html` — Каталог продукции (сетка препаратов и интерактивный просмотр).
- `news.html` — Новости и блог (главная статья, архив из 9 новостей с кнопкой _Load More_ для мобильных устройств).
- `careers.html` — Вакансии (интерактивный аккордеон открытых позиций с требованиями и обязанностями).

## Стек технологий

- **HTML5** — семантическая разметка.
- **SCSS (Sass)** — модульная архитектура стилей, переменные, миксины, БЭМ-нейминг.
- **JavaScript (ES6+)** — мобильное бургер-меню, аккордеон вакансий, подгрузка новостей.
- **Vite** — сборка проекта и локальный dev-сервер.

## Структура проекта

```text
├── public/
│   └── img/               # Изображения, иконки и логотипы
├── src/
│   ├── js/
│   │   ├── modules/       # JS-модули (меню, аккордеон, пагинация новостей)
│   │   └── main.js        # Точка входа JS
│   └── scss/
│       ├── base/          # Переменные, миксины, сброс стилей
│       ├── blocks/        # Стили отдельных секций и компонентов
│       └── main.scss      # Главный файл стилей
├── index.html
├── about.html
├── products.html
├── news.html
├── careers.html
└── package.json
```

## Запуск проекта

1. Установите зависимости:

   ```bash
   npm install
   ```

2. Запустите локальный сервер для разработки:

   ```bash
   npm run dev
   ```

3. Соберите продакшн-версию в папку `dist`:
   ```bash
   npm run build
   ```
