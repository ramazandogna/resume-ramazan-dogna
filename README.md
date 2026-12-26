# Ramazan Doğan - Personal Portfolio Website

This project is a modern and functional portfolio website published at [ramazandogna.com](https://ramazandogna.com/). The goal is to professionally showcase my software experience, projects, and technical skills.

## Overview

- **Technologies:** React.js, TypeScript, Vite, UnoCSS, React Router, SCSS
- **Structure:** Component-based, scalable, and clean code architecture
- **Theme:** Minimalist, fast, and user-focused interface

## Main Sections

- **About:** Short bio and technical focus
- **Experience:** Companies, roles, and technologies used
- **Projects:** Highlighted projects, brief descriptions, and technologies
- **Skills:** Main frontend and backend technologies I use
- **Education & Languages:** Academic background and language proficiency
- **Contact:** Email, phone, and personal website

## Featured Projects

- **[Scrape & Compare](https://github.com/ramazandogna/scrape-and-compare):** AI-powered job matching engine (NestJS, Next.js, BullMQ, Redis, Playwright, Google Gemini).
- **[Local Sales System](https://github.com/ramazandogna/local-sales-system):** Offline-first POS & digital ordering for restaurants (React, Fastify, SQLite, Electron, Socket.IO).
- **[Japanese C2C Marketplace](https://github.com/ramazandogna/online-2nd-hand):** SEO-first second-hand marketplace (Next.js, Prisma, PostgreSQL, Cloudflare R2, Docker).
- **[Full-Stack Interview Prep](https://github.com/ramazandogna/computer-science/tree/main/fullstack-interview-prep):** Seven read-every-line projects spanning HTML, JS, Vue, React, Next.js, Express, and NestJS.
- **[Nihongo Grammar](https://github.com/ramazandogna/nihongo-grammar-n5):** Single-file JLPT N5 & N4 study guide with an interactive quiz engine (vanilla HTML/CSS/JS).

## Installation & Run

```bash
pnpm install
pnpm dev
```

## Build & Publish

Two sites come from this repository. Upload what is inside each folder to the root of its address.

| Address | Command | Folder |
| --- | --- | --- |
| ramazandogna.com | `pnpm build` | `dist` |
| boncuk.ramazandogna.com | `pnpm build:boncuk` | `dist-boncuk` |

The Boncuk site carries the app itself. For a new version, run `scripts/release.sh` in the boncuk project, copy `target/release-files/Boncuk_<version>_universal.dmg` to `boncuk/public`, and change `src/hanko/boncuk/release.ts`. The build stops when a file that is offered is missing. For Windows, copy `Boncuk_<version>_x64-setup.exe` there too and write its size in `release.ts`; until then the page says "coming soon".

The build writes a finished page for each of the twelve languages (`/`, `/tr/`, `/de/` …) with its own title, description, links to the other languages and structured data, and the sitemap (`boncuk/pages.ts`, `src/hanko/boncuk/render.tsx`). The words are in `src/hanko/boncuk/words`. The film is in `src/assets/boncuk/film` and is loaded only after a click.

## Folder Structure (src/)

- **components/**: UI and layout components
- **sections/**: Page sections (about, projects, experience, etc.)
- **Data/**: Experience, project, and skill data
- **styles/**: Global and custom CSS files
- **layouts/**: Page layouts
- **pages/**: Main and error pages
- **routers/**: React Router configuration

## Features

- Fully functional, responsive, and fast
- Modern animations and interactions
- Easy data update (add experience/project in a single file)
- Open source, customizable structure

---

Feel free to contact me for any suggestions or contributions.

I have designed and developed this entire structure. Please contact me before using it 🙂

Ramazan Doğan
