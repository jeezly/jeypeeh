# JeyPeeh — Personal Portfolio

Personal portfolio showcasing software development, digital design and creative work.

**Live site:** https://jeypeeh.com/

## Featured projects

- **VOLTS** — connected IoT ecosystem, Android app and enterprise web platform.
- **MySpa2** — spa management, reservations and e-commerce/PWA.
- **BOING!** — playable 3D arcade survival beta built with Godot; an ongoing learning project.

The project archive includes Casa León, jpokedex2, EcoReco and earlier work.

## Tech stack

React, Vite, React Router, Tailwind CSS, daisyUI and JavaScript. The site includes Spanish and English content, Light and Skull themes, responsive layouts, project case studies and multimedia galleries.

## Local development

Use Node.js 22 LTS (22.12+), or another version supported by Vite 7, and npm.

```bash
npm ci
npm run dev
```

## Production checks

```bash
npm run lint
npm run build
npm run preview
```

Vite produces the production site in `dist/`. Configure the hosting service to serve `index.html` for client-side routes.

## Project structure

- `src/sections/` — portfolio sections and Hero styles.
- `src/features/work/projects.js` — project data and translations.
- `src/app/` — navigation, routing and shared UI.
- `public/` — public-facing assets and resumes.

## Español

Portafolio personal de desarrollo de software, diseño y creatividad digital. Ejecuta `npm ci` y `npm run dev` para trabajar en local. Antes de publicar, revisa `npm run lint` y `npm run build`.

**Privacy / Privacidad:** Only publish assets intended for public access. Do not commit private records, credentials, local archives, or dependency folders.

**Contact:** [GitHub](https://github.com/jeezly) · [LinkedIn](https://www.linkedin.com/in/jeezly/)
