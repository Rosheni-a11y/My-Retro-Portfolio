# Rosheni's Field Quest

An interactive pixel-art portfolio built as a treasure hunt. Instead of scrolling a page, you walk an explorer across a hand-drawn map and open eight chests, each one revealing a chapter — background, experience, projects, skills, achievements, certifications, contact, and finally the résumé.

**Live site:** https://roshenios95.vercel.app/

## How it works

The map holds eight stops laid along a dotted trail. Stops unlock in order: the next chest glows, the ones ahead stay locked, and the explorer sprite walks to each chest before it opens. Chapters you've already found stay open, so you can go back to any of them at any time.

| # | Stop | Chapter |
|---|------|---------|
| 1 | Origin Cove | Background and education |
| 2 | Workshop Harbor | Internship experience |
| 3 | Maker's Grove | Projects |
| 4 | Toolkeeper's Camp | Skills |
| 5 | Hall of Banners | Achievements |
| 6 | Archive Ruins | Certifications |
| 7 | Message Beacon | Contact |
| 8 | The Grand Chest | Résumé |

Each project opens its own page with a written journal entry, the tech stack, a link to its repository, and a live demo where one exists.

## Built with

- **React 18** + **TypeScript**
- **Vite 6**
- **Hand-written CSS** — no utility framework
- **Lucide React** for interface icons
- **DM Mono** as the display typeface

## Pixel art

The explorer and the map scenery aren't images. Each sprite is a grid of characters in the source, mapped to a colour palette and rendered as SVG rectangles:

```ts
const PINE = [
  '....G....',
  '...GGg...',
  '..GGGGg..',
  // ...
];
```

This keeps every sprite editable as text, crisp at any scale, and tiny in the bundle. The explorer uses two leg frames swapped on a timer to animate her walk.

## Running locally

Requires Node 18 or newer.

```bash
git clone https://github.com/Rosheni-a11y/My-Retro-Portfolio.git
cd My-Retro-Portfolio
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
src/
  App.tsx            Screens, map state, sprites, chapter bodies
  portfolio-data.ts  All content: projects, skills, education, contacts
  index.css          Full stylesheet
public/
  projects/          Project cover art (SVG)
  ROSHENI_BOLONNE_CV.pdf
```

Content lives in `portfolio-data.ts`, separate from layout — adding a project means adding an object to the `projects` array.

## Accessibility

Keyboard focus is visible throughout, chests carry descriptive labels announcing whether they're locked, ready, or already found, and `prefers-reduced-motion` disables the walking and idle animations. The layout is responsive down to 390px.

## Contact

**Rosheni Bolonne**
[LinkedIn](https://www.linkedin.com/in/roshenibolonne/) · [GitHub](https://github.com/Rosheni-a11y) · roshenibolonne@gmail.com
