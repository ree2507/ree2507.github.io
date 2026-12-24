# Portfolio

Source for https://ree2507.github.io, a personal portfolio and blog built with Astro.

## Commands

- `npm install`
- `npm run dev`, local dev server
- `npm run build`, static build into `dist/`
- `npm run preview`, serve the built site

Node 22.23.4 or newer is required by Astro 7.

## Content

Project copy is real (`src/content/projects/`). The blog reads from `src/content/writing/`. The home about copy (description, experience, competition, skills, education, languages) is filled in `src/pages/index.astro`.

- `src/content/projects/*.md`: case studies. Frontmatter has title, date, period, role, stack, summary and optional repo/live links (`live` renders as Website). `period` is the range shown on the page (e.g. Mar 2026 - May 2026); `date` is the start date and drives the list grouping and order. The body uses Context / What I did / Result headings, with the stack listed under a Tech Stack heading after the body.
- `src/content/writing/*.md`: posts with title, date and summary frontmatter.
- `src/site.ts`: site name, full name, role line, the footer email and the social contacts (GitHub, LinkedIn, Instagram, Threads).

## Structure

- `src/pages/index.astro`: home, hero with initials avatar placeholder, about (description, experience, competition, skills, education, languages)
- `src/pages/projects/`: list and `[...slug].astro` case study template
- `src/pages/writing/`: list and `[...slug].astro` post template
- `src/pages/404.astro`
- `src/components/SocialLinks.astro`: icon links for the social profiles
- `src/layouts/Base.astro`: head, header, footer, theme toggle
- `src/styles/global.css`: the entire stylesheet
- `.github/workflows/deploy.yml`: build and deploy to GitHub Pages on push to main

## Design decisions

- One monospace family (Inconsolata) everywhere: the owner's chosen identity, after the yggdrasil.id reference. The mono type and whitespace are the whole aesthetic.
- Light theme by default; the toggle is an icon button that switches to dark, persists in localStorage, and the first visit follows the system preference.
- The accent colour appears only on the current nav item, link hover and focus outlines. Everything else is neutral.
- Links animate colour and underline on hover, as the owner asked. The transition is skipped under `prefers-reduced-motion`.
- Entries are grouped by year in plain lists. No cards, no images, no page animation. The content is the design.
- No client-side framework. The only JavaScript is the theme toggle, inline.
- Social profiles are icon links in the header, each with an accessible name; the email is a plain `mailto:` link in the footer.
- About content sits on the home page; there is no separate About route, as the owner asked.
- The profile photo is an initials placeholder (`.avatar` in `src/pages/index.astro`); swap it for an `<img>` when the right photo exists.

Design read: portfolio and blog for recruiters and clients, minimal typographic language, ENERGY 1 / RHYTHM 1 / MOTION 1.
