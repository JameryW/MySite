# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static personal website for Jamery Wang — a geek-themed, AI-focused personal site. No framework, no build step, no bundler. Vanilla HTML/CSS/JS served directly.

## Development Commands

- `npm run dev` — start local dev server at `http://localhost:4173` (Python HTTP server serving `public/`)
- `npm run check` — zero-dependency release checks (CSP hashes, cache versions, SW precache keys, refs, sitemap)
- `npm run gen:seo` — regenerate llms.txt / llms-full.txt / feed.xml / archive.html / sitemap.xml from `data.js`
- `npm run deploy` — rsync `public/` to the production VPS with backup + verification
- `npm run qa:live` — post-deploy QA against the live origin (precache 200s, prerendered-index + hydration-parity assertions, overflow matrix, CLS/LCP, offline SW) using a local Chrome
- No test suite, linter, or build step is configured

## Architecture

All site files live in `public/`. There is no `src/` directory and no compilation step. Production is served by nginx on the `jwip` VPS — see the Deployment section in `AGENTS.md` and `deploy/nginx.conf`.

### Data-driven rendering

Content is driven entirely by `data.js`, which sets `window.siteData` with `projects[]` and `notes[]` arrays. `app.js` reads `data-*` attributes on DOM nodes to decide what to render on each page. Detail pages (`project.html`, `note.html`) are empty shells — their content is injected by JavaScript based on the `?slug=` query parameter.

**Page routing by data attributes:**
- `[data-home-projects]` / `[data-home-notes]` — homepage featured items
- `[data-project-library]` / `[data-note-library]` — listing pages
- `[data-project-detail]` / `[data-note-detail]` — detail pages (slug from URL)
- `[data-project-count]` / `[data-note-count]` — count badges
- `body[data-page]` — drives nav active state (values: `home`, `projects`, `notes`, `about`)

**Cross-referencing:** Projects and notes link to each other via `relatedNotes[]` and `relatedProjects[]` slug arrays.

**Boot adopts the prerendered DOM:** `adoptStatic` in `app.js` keeps the static listings / home bands / detail bodies and only adds `.reveal`, instead of re-rendering them with `innerHTML` (the static pairs keep working for language switches; a container without pairs falls back to the JS render path). **Prerendered listings:** `p/<slug>.html` carries the full detail body for both kinds — notes (lens, points, builds, pager, rail) and projects (highlights, related notes, pager) — as well as the hero, so `note.html?slug=` / `project.html?slug=` are readable without JS. `notes.html` ships a generated copy of the essays index (lead + rows) between `<!-- gen:essay-index start/end -->`, `projects.html` ships its six cards between `<!-- gen:project-index start/end -->`, `showcase.html` ships its three demo cards between `<!-- gen:showcase-index start/end -->`, `index.html` ships its home bands (including the hero `gen:home-stats` counts and the animated `gen:home-reel` slides from `scripts/hero-scenes.mjs`) between `<!-- gen:home-* start/end -->`, and `about.html` ships its focus chips / now rows / counts between `<!-- gen:about-* start/end -->` — all with bilingual pairs (and static counts), written by `npm run gen:seo`; `npm run check` fails when any of them drifts from `data.js`. Never edit inside the markers by hand.

### File responsibilities

| File | Purpose |
|------|---------|
| `data.js` | All content data (projects + notes with slugs, metadata, cross-references) |
| `app.js` | Rendering logic, scroll interactions, nav state, time display, reveal animations |
| `styles.css` | Shared stylesheet (dark theme, glass-morphism, responsive) |
| `styles-home.css` | Homepage-only rules |
| `styles-about.css` | About-page-only rules |

### HTML pages

- `index.html` — homepage (hero, principles, work, notes)
- `projects.html` — project listing
- `notes.html` — notes listing
- `about.html` — about page
- `showcase.html` — online demo showcase listing
- `project.html` — project detail shell (JS-rendered from slug)
- `note.html` — note detail shell (JS-rendered from slug)
- `404.html` — custom 404 page (static, does not load `app.js` or record sessions)

All pages share the same header/nav structure; listing pages load `data-list.js`, detail shells load full `data.js`.

## Coding Conventions

- 2-space indentation for HTML, CSS, JS, and JSON
- Content is bilingual: Chinese primary, English secondary; site-wide `site-lang` toggle
- Keep product keywords in English in both locales (Agent, Kernel, DAG, Showcase, Replay, hy-memory)
- CSS custom properties for theming (`--bg`, `--cyan`, `--pink`, `--lime`, `--text`, `--muted`, `--line`)
- Fonts: self-hosted latin variable woff2 under `public/fonts/` (Space Grotesk body + Syne headings) + system CJK stack (PingFang SC / Microsoft YaHei) — no Google Fonts requests anywhere
- Responsive breakpoints: 980px and 760px
- `prefers-reduced-motion` support required for all animations
- Conventional Commits format (e.g., `feat:`, `fix:`)

## Adding Content

To add a new project or note, edit `data.js` — add an entry to the `projects` or `notes` array with all required fields (slug, code, label, title, summary, etc.). Projects need `summaryEn` / `overviewEn` / `highlightsEn[]`; notes need bilingual mirror fields (`titleEn`, `detailTitleEn`, `summaryEn`, `overviewEn`, `bulletsEn[]`, `lensZh`) — see the site-wide bilingual contract in `AGENTS.md`. The rendering and detail pages update automatically. No HTML changes needed for new entries.

## Design Notes

- Dark theme with glass-morphism cards (`backdrop-filter: blur()`)
- IntersectionObserver-based `.reveal` scroll animations (add `.reveal` class to new sections)
- Parallax orb movement on pointer move (`.orb-a`, `.orb-b`); particle net / data-streams / cursor glow stay home-only
- Keep atmospheric FX quieter on listing and detail pages so content stays the signal
