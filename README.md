# Šumperk Dietos — Website

Modern, responsive website for the Šumperk Dietos American Football team. Built with **TypeScript**, semantic **HTML5**, and modern **CSS** (Grid, Flexbox, custom properties). No heavy frameworks — just clean, maintainable vanilla code.

## Design

Brutalist-editorial sports aesthetic inspired by NFL broadcast graphics and European design magazines:
- Oversized **Bebas Neue** display type
- **JetBrains Mono** for technical/stat moments
- **Manrope** for body copy
- Brand palette preserved: red (`#E31B23`), black, bone/paper
- Asymmetric grid with diagonal red stripes, noise grain overlay, marquee ticker

## Project structure

```
dietos/
├─ index.html              # Semantic HTML5 structure
├─ styles/
│  └─ main.css             # Design tokens + all component styles
├─ src/
│  ├─ main.ts              # Entry point: mount + interactivity
│  ├─ data.ts              # Typed data (news, matches, gallery)
│  └─ renderers.ts         # Pure rendering functions
├─ package.json
└─ tsconfig.json
```

## Quick start

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. **Works out of the box in StackBlitz** — just open the folder.

## Features

- Sticky nav with scroll-activated background
- Active-section highlighting via `IntersectionObserver`
- Mobile drawer menu
- Dynamically rendered news cards, schedule, gallery (TypeScript)
- Scroll-reveal fade-ins
- Smooth anchor scrolling
- Fully responsive (mobile-first breakpoints at 720px and 1024px)
- Respects `prefers-reduced-motion`

## Build

```bash
npm run build
```

Produces static files in `dist/` ready to deploy anywhere.
