---
name: Sirawit Portfolio
description: Indigo-night developer portfolio built around the intro reel and project showcase renders.
colors: # OKLCH channels, defined in src/app/globals.css
  bg: "0.165 0.032 281 (dark) / 0.975 0.006 280 (light)"
  surface: "0.205 0.036 282 / 0.995 0.003 280"
  ink: "0.955 0.008 280 / 0.21 0.035 280"
  muted: "0.76 0.025 280 / 0.46 0.03 280"
  line: "0.31 0.035 282 / 0.885 0.012 280"
  accent: "0.85 0.16 86" # yellow, fills only in light mode
  accent-text: "0.86 0.15 86 / 0.52 0.12 75" # accent for text, readable in both themes
  glow: "0.48 0.22 298 / 0.62 0.2 300" # purple key light behind media
typography:
  display: "Kanit 500–700, tight tracking (-0.025em max)"
  body: "Anuphan 400–600 (Thai + Latin)"
  mono: "JetBrains Mono 400–500, tech stack labels and dates only"
rounded:
  media: "20px (hero/detail), 16px (featured), 12px (grid)"
  pill: "9999px buttons"
---

# Design System: Sirawit Portfolio

## North star

The site borrows its world from the assets: the intro reel and the showcase renders are indigo night with a purple key light and one warm yellow. The page stays quiet so those images carry the color.

## Color

- Dark is the default; light mode is supported through the same tokens.
- Yellow (`accent`) is used for the primary button, bullet dots, the one highlighted phrase in the hero, and the drenched contact band. Nowhere else.
- Use `accent-text` for yellow text so it stays readable on light backgrounds.
- `glow` is a blurred ambient light behind the hero video and detail images, never on cards.

## Type

- Kanit for headings only; Anuphan for everything people read.
- Mono is not decoration: only tech stacks and dates.
- No uppercase tracked eyebrows above sections.

## Layout

- Container `max-w-page` (75rem), `px-5 sm:px-8`.
- Featured work: alternating 7/5 image/text rows. Other work: two-column gallery without boxes.
- Experience: sticky heading column + ruled list with a date column.

## Motion

- Hero: `.rise` staggered text (`--i`), `.frame-in` clip-path reveal for the video.
- Scroll: `.reveal` uses `animation-timeline: view()` inside `@supports`; content is visible without it.
- Everything is disabled under `prefers-reduced-motion`; the video does not autoplay there.

## Media

- Showcases: `/public/work/*.webp` at 1920w and `-960.webp`, rendered by `WorkImage` with `srcSet`.
- Intro: `/public/video/intro.mp4` (H.264, faststart, no audio) + `intro-poster.webp`. Pauses when off-screen.
