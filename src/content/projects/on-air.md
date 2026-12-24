---
title: On-Air FISIP Untad Website
date: 2026-12-01
period: Dec 2026 - Dec 2026
role: Frontend Developer
stack:
  - React
  - Vite
  - Tailwind CSS
  - framer-motion
summary: Single-page profile site for the On-Air student broadcasting organisation at FISIP Untad, redesigned from a Canva template.
live: https://on-air-lac.vercel.app
---

## Context

On-Air (Organisasi Pecinta Televisi dan Radio) is a student organisation at FISIP, Tadulako University, founded in 2016. Its official profile was a seven-block Canva template with no outbound links, which gave partners and prospective members nothing that read as an institutional reference.

## What I did

- Restructured the page into one scroll: a top bar with the organisation and university logos and section anchors that hide when scrolling down, a hero with the archive photo, an About section with a diagram of the logo's meaning, four numbered divisions (Television, Radio, Digital Media, Public Relations), a two-photo gallery, the founders strip and a footer with the three official channels.
- Built it with React 19, Vite 8 and Tailwind CSS 4, with framer-motion for the entrance and section reveals; all motion is turned off under `prefers-reduced-motion`.
- Self-hosted the Anton, Archivo and IBM Plex Mono fonts and drew the signal lines, diagram pointers and social icons as inline SVG and CSS, with no extra image assets.
- Kept the markup accessible: a skip link, visible keyboard focus, labelled sections and images with explicit width and height.
- Checked the page at 320, 390, 768, 1024 and 1440 px, with no horizontal overflow, WCAG AA contrast on every text pair, and keyboard focus reaching every link.

## Result

A single-page profile site in Indonesian, served as a static build, that replaces the Canva template with its own dark studio theme. The page loads without a client-side backend and the whole content is editable in one React component; no client sign-off yet, so the visual direction is still open to revision.
