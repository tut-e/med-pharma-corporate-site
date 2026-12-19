# NurturaRx — Corporate Pharmaceutical Website

[English](README.md) | [Русский](README.ru.md)

![HTML5](https://shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![SCSS](https://shields.io/badge/SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![JavaScript](https://shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

A responsive multi-page corporate website for the pharmaceutical company **NurturaRx**, built using BEM methodology and optimized for desktop, tablet, and mobile devices.

🔗 **Live Demo:** [https://med-pharma-corporate-site.vercel.app/](https://med-pharma-corporate-site.vercel.app/)

## Pages

- `index.html` — Home page (Hero, About preview, Why Choose Us, Our Values, Products & News previews, Contact CTA).
- `about.html` — About Us (company mission, extended overview, light-themed Our Values section, _Our Leaders_ block).
- `products.html` — Product Catalog (medication grid with interactive details).
- `news.html` — News & Updates (featured article, 9-card news archive with mobile _Load More_ functionality).
- `careers.html` — Careers (interactive job accordion with qualifications and responsibilities).

## Tech Stack

- **HTML5** — semantic markup.
- **SCSS (Sass)** — modular architecture, variables, mixins, BEM naming convention.
- **JavaScript (ES6+)** — mobile burger menu, job accordion, news pagination.
- **Vite** — fast development server and production bundler.

## Project Structure

```text
├── public/
│   └── img/               # Images, icons, and logos
├── src/
│   ├── js/
│   │   ├── modules/       # JS modules (navigation, accordion, news pagination)
│   │   └── main.js        # JS entry point
│   └── scss/
│       ├── base/          # Variables, mixins, reset
│       ├── blocks/        # Section and component styles
│       └── main.scss      # Main stylesheet
├── index.html
├── about.html
├── products.html
├── news.html
├── careers.html
└── package.json
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the local development server:

   ```bash
   npm run dev
   ```

3. Build for production (`dist/` folder):
   ```bash
   npm run build
   ```
