# MySite

A geek-themed, AI-focused personal website — zero dependencies, no build step, pure vanilla HTML/CSS/JS. Installable PWA with offline support.

🌐 **Live:** [jameryw.dev](https://www.jameryw.dev)

## Features

- **Data-driven rendering** — all content from a single `data.js`, new entries need zero HTML changes
- **Dark / Light theme** — CSS custom properties with `[data-theme]` switching
- **Glass-morphism UI** — `backdrop-filter: blur()` panels with console aesthetics
- **Scroll reveal** — IntersectionObserver-powered entrance animations
- **Command palette** — `⌘K` global search across projects, notes, and pages
- **PWA support** — service worker + web app manifest for offline-capable install
- **Self-hosted analytics** — Umami pageviews + session replays (15% sample), no third-party trackers
- **Strict CSP** — `default-src 'self'` on every page, with the inline boot script pinned by sha256 and only Umami (`stats.jameryw.dev`) allowed
- **Responsive** — breakpoints at 980px and 760px, mobile menu with hamburger toggle
- **Accessible** — skip links, ARIA labels, `prefers-reduced-motion` support
- **Social profile links** — GitHub, X, and Xiaohongshu (小红书) entries in topbar, about contact card, and footer with brand icons (inline SVG for GitHub/X, image for Xiaohongshu)

## Quick Start

```bash
# clone
git clone https://github.com/JameryW/MySite.git
cd MySite

# start dev server (Python 3)
npm run dev
# → http://localhost:4173

# release checks (CSP hashes, cache versions, refs, sitemap)
npm run check

# deploy public/ to the production VPS (see Deployment)
npm run deploy
```

No install step. No dependencies. The `dev` script runs `python3 -m http.server 4173 --directory public`.

## Project Structure

```
public/
├── index.html          # homepage (hero, #work [Core Builds], #notes)
├── projects.html       # project listing
├── showcase.html       # showcase / live demos page
├── notes.html          # notes listing
├── about.html          # about page
├── project.html        # project detail shell (JS-rendered from ?slug=)
├── note.html           # note detail shell (JS-rendered from ?slug=)
├── 404.html            # custom 404 page
├── data.js             # all content data (window.siteData = {profile, projects[6], notes[13]})
├── app.js              # rendering, interactions, nav, animations
├── styles.css          # shared stylesheet (home/about load styles-home.css / styles-about.css)
├── sw.js               # service worker (network-first navigations)
├── manifest.json       # PWA manifest
├── umami-config.js     # Umami analytics configuration
├── favicon-v2.svg      # site icon (JW monogram tile; PNG variants for PWA/iOS)
├── sitemap.xml         # SEO sitemap
└── robots.txt          # crawler rules

deploy/nginx.conf       # production nginx config for the VPS (source of truth)
scripts/verify-site.mjs # zero-dependency release checks (run by CI)
scripts/deploy.sh       # rsync deploy with server-side backup + verification
scripts/deploy-nginx.sh # upload/validate/reload deploy/nginx.conf
```

## Architecture

**Zero-build static site + PWA.** All files live in `public/`. Content is data-driven via `data.js`, which sets `window.siteData = { profile, projects[6], notes[13] }` (listing pages load the pruned `data-list.js` emitted by `npm run gen:seo`). `app.js` reads `data-*` DOM attributes to render per-page content. Detail pages (`project.html`, `note.html`) are shells filled by JS from the `?slug=` query param (with prerendered heroes under `public/p/`). Cross-referencing between entries uses `relatedNotes[]` / `relatedProjects[]` slug arrays.

**7 HTML pages** plus 404 and static archive: `index`, `projects`, `showcase`, `notes`, `about`, `project` (detail shell), `note` (detail shell).

**Shared chrome:** topbar nav (Home / Projects / Showcase / Notes / About), decorative overlays (noise, particle-bg canvas, parallax orbs, cursor-glow, scroll-progress), ⌘K command palette, dark/light theme, glass-morphism.

**PWA:** `manifest.json` + `sw.js` (network-first navigations, cache-first versioned statics; the `CACHE` name and `?v=` query versions are checked by `npm run check`).

**SEO:** JSON-LD, Open Graph tags, `sitemap.xml`, `robots.txt`.

**Fonts:** Space Grotesk + Syne (self-hosted latin woff2) + system CJK stack (PingFang SC / Microsoft YaHei) — no webfont requests for Chinese.

The 6 projects map to the corresponding public and private builds under active development.

## Adding Content

Edit `data.js` — add an entry to `projects[]` or `notes[]` with required fields:

```js
{
  slug: "my-project",       // URL-friendly identifier
  code: "A1",               // display code
  label: "Category",
  title: "My Project",
  summary: "One-line description",
  href: "https://github.com/...",
  status: "Active",
  stack: ["Tech1", "Tech2"],
  // ... see data.js for full schema
}
```

The rendering, listing pages, detail pages, and search all update automatically.

## Analytics

Self-hosted [Umami](https://umami.is/) at `stats.jameryw.dev`:

- **Pageviews** — `script.js` loaded on every page
- **Session replays** — `recorder.js` at 15% sample rate, lazy-injected by `app.js` after window load + idle
- Blocked by no third-party trackers; CSP allows only `self` and `stats.jameryw.dev`

## SEO & GEO

- Every page ships a canonical URL, page-specific description, Open Graph/Twitter cards (`og:locale` + `og:locale:alternate`), an RSS discovery link, and JSON-LD: `WebSite` + `Person` (home), `ProfilePage` (about), `CollectionPage` + `BreadcrumbList` (listings), and runtime `CreativeWork` / `BlogPosting` + breadcrumbs on detail pages.
- **GEO surface** (for AI answer engines): `public/llms.txt` (compact index), `public/llms-full.txt` (whole site as plain markdown), `public/feed.xml` (notes RSS with `pubDate`), `public/archive.html` (JS-free static index) and `public/sitemap.xml` (with `lastmod`) are generated from `data.js` — run `npm run gen:seo` after content edits. Every project/note carries `date` + `updated` (derived from git history, kept in `data.js`) which feed RSS, JSON-LD dates, and sitemap lastmod. `npm run check` fails when they are stale; `npm run deploy` regenerates them first.
- `robots.txt` explicitly allows AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot) and points at the sitemap, llms files, and feed.
- `404.html` is `noindex, follow`; invalid detail slugs switch to `noindex` at runtime so soft 404s never get indexed.
- nginx adds the response-level CSP (mirrors page meta + `frame-ancestors`/`base-uri`/`form-action`/`object-src`), HSTS, nosniff, Referrer-Policy, X-Frame-Options and Permissions-Policy; `/.well-known/security.txt` carries the security contact (refresh its `Expires` yearly).

## Deployment

Production is a single VPS (`jwip`, `142.93.21.26`): nginx serves `public/` from `/var/www/html`, and TLS certificates are issued/renewed by **acme.sh** (DNS-01 via Aliyun) into `/root/.acme.sh/jameryw.dev_ecc/` — see `AGENTS.md` for the full pipeline. GitHub Pages is **not** a deploy target: it holds a read-only mirror of `public/` at `https://jameryw.github.io/MySite/` through `.github/workflows/pages.yml`, and canonical URLs keep the VPS as the only indexable source.

- `deploy/nginx.conf` is the tracked site config for `/etc/nginx/nginx.conf` — HTTP→HTTPS redirect, apex→www canonical redirect, custom 404, gzip, cache headers, and response hardening. Server-specific extensions are loaded from root-only local snippets outside the repository through wildcard includes, so `deploy:nginx` preserves them without exposing private configuration.
- `npm run deploy` runs `npm run check`, backs up the current web root on the server (`/root/deploy-backups/`), rsyncs `public/`, then verifies the deployed cache versions.
- `npm run deploy -- --dry-run` shows the file diff without touching production.
- `npm run deploy:nginx` uploads `deploy/nginx.conf`, validates it with `nginx -t`, backs up the previous config, installs it, and reloads nginx.
- GitHub Actions (`.github/workflows/checks.yml`) runs the same checks on every PR/push: CSP hash ↔ inline script, cache version consistency, service-worker precache keys, broken local refs, external-script ban, and sitemap coverage.

Rollback a bad deploy with the timestamped backup:

```bash
ssh jwip 'tar xzf /root/deploy-backups/mysite-html-<timestamp>.tgz -C /var/www'
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | Vanilla HTML5 |
| Styling | CSS custom properties, glass-morphism, no preprocessors |
| Scripting | Vanilla JS (ES2018), no framework |
| Fonts | Space Grotesk + Syne (self-hosted latin) + system CJK stack |
| PWA | Service Worker + Web App Manifest |
| Analytics | Self-hosted Umami (pageviews + session replays) |
| Security | Strict CSP per page (sha256-pinned inline boot script) |
| CI | GitHub Actions — `node scripts/verify-site.mjs` |
| Deploy | `scripts/deploy.sh` (rsync) + `scripts/deploy-nginx.sh` |
| Hosting | VPS (nginx) + acme.sh TLS |

## Browser Support

Modern browsers with `backdrop-filter` and CSS custom properties support:
Chrome 80+, Firefox 103+, Safari 15.4+, Edge 80+

## License

[MIT](./LICENSE)
