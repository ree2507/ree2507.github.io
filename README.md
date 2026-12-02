# Portfolio

Source for https://ree2507.github.io, a personal portfolio and blog built with Astro.

## Commands

- `npm install`
- `npm run dev`, local dev server
- `npm run build`, static build into `dist/`
- `npm run preview`, serve the built site

Node 22.23.4 or newer is required by Astro 7.

## Content

All copy is placeholder (lorem ipsum) until the real content lands.

- `src/content/projects/*.md`: case studies. Frontmatter has title, year, role, stack, summary and optional repo/live links. The body uses Context / What I did / Result headings.
- `src/content/writing/*.md`: posts with title, date and summary frontmatter.
- `src/site.ts`: site name, description and the contact list. A contact without `href` renders as plain text, so a placeholder never becomes a dead link. Add `href` to make it a link.

## Structure

- `src/pages/index.astro`: home, selected work and latest writing
- `src/pages/projects/`: list and `[...slug].astro` case study template
- `src/pages/writing/`: list and `[...slug].astro` post template
- `src/pages/about.astro`, `src/pages/404.astro`
- `src/layouts/Base.astro`: head, header, footer, theme toggle
- `src/styles/global.css`: the entire stylesheet
- `.github/workflows/deploy.yml`: build and deploy to GitHub Pages on push to main

## Design decisions

- One monospace family (Inconsolata) everywhere: the owner's chosen identity, after the yggdrasil.id reference. The mono type and whitespace are the whole aesthetic.
- Light theme by default; the toggle switches to dark, persists in localStorage, and the first visit follows the system preference.
- The accent colour appears only on the current nav item, link hover and focus outlines. Everything else is neutral.
- Entries are grouped by year in plain lists. No cards, no images, no animation. The content is the design.
- No client-side framework. The only JavaScript is the theme toggle, inline.
- Placeholder contacts render as text, not links, so no control is dead while the real handles are missing.

Design read: portfolio and blog for recruiters and clients, minimal typographic language, ENERGY 1 / RHYTHM 1 / MOTION 1.
