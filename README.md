# Faya Portfolio

Fadiyah Adiningsih’s bilingual software engineering portfolio, built with TypeScript, React, Tailwind CSS, and the Next.js App Router. English is available at `/` and Japanese at `/ja`. The header language switcher keeps a valid section link across locales.

The page leads with the hero, Selected Achievements, About Me, and Professional Experience, followed by Personal Projects, Skills and AI-Assisted Engineering, Education and Academic Research, Certifications & Languages, Contact, and the footer. Personal Projects uses three equal columns on desktop and a single column on smaller screens. The projects are Futari, a live collaborative JLPT N3 study app, JP-Dict, a live Japanese dictionary and independent study app, and Travel Log, an in-development private diary with a live preview. English and Japanese résumés are available by email request.

## Development

Use Node.js 20.9 or newer. CI uses Node.js 22 and installs from the lockfile.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 or http://localhost:3000/ja.

```sh
npm run typecheck
npm test
npm run build
npm start
```

The GitHub Actions production build runs type checking, tests, and the default Next.js build. `npm start` serves the built application locally.

## Structure

- `components/Portfolio.tsx` composes the shared page. `Projects.tsx` contains personal projects and `AcademicResearch.tsx` renders the thesis within Education.
- `app/(english)/` and `app/(japanese)/` define the localized routes. Shared content renders on the server, and the header and skill filters provide client-side interactions. Routes use request-driven revalidation with a 24-hour interval.
- `lib/i18n/` contains typed English message keys, Japanese translations, and localized search and social metadata. The app also serves a favicon, sitemap, and robots file.
- `app/globals.css` defines the palette, glass surfaces, focus and motion styles, and inclusive Tailwind breakpoints. At the default browser font size they are `phone:` (480px), `compact:` (875px), `menu:` (1024px), and `inset:` (1350px). The root font size is 125%.
- `public/assets/` contains the responsive WebP portrait, original source images, logos, and social sharing image.

## Vercel

Use the Next.js preset with the repository root and default build and output settings. The production origin is `https://faya-portfolio.vercel.app`. No environment variables are required.
