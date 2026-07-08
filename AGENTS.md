# MANGO — Interactive Presentation

## Tech Stack
- React 19
- Vite 6
- TypeScript
- TailwindCSS 3
- Framer Motion 11
- GSAP 3 (ScrollTrigger)
- Lenis Scroll
- Lucide React

## Commands
- `npm run dev` — Development server
- `npm run build` — TypeScript check + production build
- `npm run preview` — Preview production build
- `npm run deploy` — Build and deploy to GitHub Pages

## Project Structure
```
src/
  components/  — Reusable UI components
  sections/    — Page sections (each = one "slide")
  hooks/       — Custom React hooks
  animations/  — GSAP animation configs
  data/        — Static content
  styles/      — Global styles (Tailwind)
  types/       — TypeScript types/interfaces
  utils/       — Utility functions
```

## Build Output
Static site in `dist/`, ready for GitHub Pages.
