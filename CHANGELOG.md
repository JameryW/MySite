# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- **Multi-platform, multi-channel is now the headline of the Personal Growth OS story and the visual showcase.** The project label became `Multi-Channel OS`, the detail title `The Multi-Channel Personal Growth OS`, and the summary/overview now open with “多平台多渠道 / multi-platform, multi-channel”. The five design highlights were reordered: the lead card is now **多平台多渠道** — one canonical idea through 11 channel plugins, a public matrix spanning 8 major channels (Xiaohongshu, WeChat Official Accounts, Douyin, Bilibili, Zhihu, Weibo, X, Hongguo Short Drama), each in its native structure — followed by the six growth planes, human boundaries, the digital twin with the cross-channel 4D scorecard, and data sovereignty. The page-level framing follows suit: home work summary, projects hero subtitle/lead (`Multi-Channel · Agent · Kernel · Quant`), About now summary, Showcase lead, the `profile.now` A1 beat and the project meta description all name multi-platform/multi-channel. All four project screenshots were replaced with the public **“一个想法，八个主流渠道 / One idea. Eight mainstream channels.”** section (eight platform cards + six-stage workflow): `personal-growth-os-v2.webp`, `personal-growth-os-light-v2.webp`, `personal-growth-os-en-v2.webp`, `personal-growth-os-light-en-v2.webp` (1920×1200, ~93–108 KB); the v1 hero captures were removed. The project OG card was rebuilt with the `MULTI-CHANNEL OS` kicker and new subtitle; `updated` moved to 2026-12-29. Bumps data v72, data-list v29, app.js v151 and SW cache `mysite-v303`.

- **XhsGrowthAgent upgraded to Personal Growth OS on `pgos.jameryw.dev`.** The project outgrew its single-platform origin: it is now a cross-channel personal growth OS with six growth planes (sovereign personal core, multi-channel studio, audience & digital twin, trusted execution kernel, compounding learning, and data sovereignty/open ecosystem), 11 channel plugins, an append-only PersonalModel with human-approved evidence adoption, a LangGraph-backed trusted kernel with a shared EffectLedger, a 4D Growth Scorecard, and a SHA-256-verified portable archive with a 9-tool MCP server and `pgos` CLI/TUI. The site entry now carries the new product name, `Growth OS` label, `2026-12-28` date, new summary/overview in both locales, five rewritten highlights and outputs, stack tags `Python · Vue 3 · LangGraph · FastAPI · MCP`, GitHub URL `JameryW/PersonalGrowthOS`, demo URL `https://pgos.jameryw.dev` (old `xhs.jameryw.dev` paths 301 there), and updated `profile.now` + Showcase lead copy in `I18N` and static markup. The legacy slug `xhs-growth-agent` is retained so old project URLs, `p/xhs-growth-agent.html` and `og/project-xhs-growth-agent.jpg` keep resolving; the OG card was rebuilt with the new title/kicker/subtitle. Four fresh 1920×1200 WebP captures (`personal-growth-os-v1.webp`, `-light-v1`, `-en-v1`, `-light-en-v1`) replace the old XHS shots (removed). Bumps data v71, data-list v28, app.js v150, styles v213, styles-home v48 and SW cache `mysite-v302`.

- **Private nginx extensions moved out of the repository.** Server-specific location blocks now live in root-only `/etc/nginx/site-local/{www,apex}/*.conf` snippets loaded by wildcard `include` from `deploy/nginx.conf`; the split config was validated and production reloaded so `deploy:nginx` preserves the private snippets while tracked config contains site behavior only. No asset versions changed.

- **Overall palette refresh: petrol-ink nocturne and warm porcelain paper.** The dark theme moves from pure navy to a deep petrol-slate base (`#070b12` · `#0a131c` · `#05090f`) with warm ivory ink (`#f4f0e6`), softer mist hairlines (`rgba(188, 204, 220, …)`) and a calmer accent set — sea-glass aqua (`--cyan #7ce9f2`), jade mint (`--lime #a9efd3`), champagne amber (`--amber #f5c78f`), wisteria iris (`--iris #c9b9f4`), terracotta coral (`--coral #f2ad9b`) and rose (`--pink #f27ec5`). Card surfaces, hover states, CTA gradient, stream/radar/canvas hues, listing subtitle gradients and the home title gradient were rebuilt on that set. The light theme leaves cool blue-grey behind for warm porcelain (`#f7f3eb` → `#eef1ea` → `#f5efe6`), warm ink (`#15161a`), warm muted copy (`#54514c`), warm-white cards/hairlines/shadows and watercolour aqua/peach/sky/sage/lavender/amber washes; accent ink tokens were deepened for AA (`--cyan #0b7e93` / text `#0b6479`, `--lime #0f8177` / `#0e665a`, `--amber #a65a14` / `#85480c`, `--iris #6640b8` / `#57309e`, `--coral #ad4a38` / `#8a3424`). Page-title accent ends and the About subtitle gradient were retuned to match; the command palette, archive kicker, boot-guard link and skip-link inks now consume the same tokens. Theme-color metas, the inline boot script (new CSP hash pinned in all pages, `nginx.conf` and the generator) and `manifest.json` follow the new base. All 28 Open Graph cards (9 page cards including 404 + 6 project + 13 note) were regenerated in the new palette with amber kickers, aqua→mint rule and mascot dot, warm ivory Syne 700 titles and the same auto-fit layout; 404 gained its own `og/404.jpg` and Person JSON-LD images now point at `og/home.jpg` / `og/about.jpg` (the old `og-image.png` was removed). `verify-site` now requires an existing 1200×630 JPEG card under `og/` for every page, flags orphans across all files there, and no longer lets a PNG escape the dimension check. Bumps styles v212, styles-home v47, styles-about v21, app.js v149 and SW cache `mysite-v301`.

- **All project showcase screenshots refreshed from the live UIs at 1920×1200 (2.4× the old linear resolution).** Every demo is recaptured from its current production site in all four theme/language states: XhsGrowthAgent is now the blue/teal showcase redesign (dark/light × zh/en; `xhs-growth-agent-v5.webp`, `xhs-growth-agent-light-v3.webp`, `xhs-growth-agent-en-v3.webp`, `xhs-growth-agent-light-en-v3.webp`), QuantAgent uses the latest orbit dashboard in Chinese and English (dark/light; `quant-agent-zh-v2.webp`, `quant-agent-zh-light-v2.webp`, `quant-agent-en-v2.webp`, `quant-agent-en-light-v2.webp`), and UltimateAgents uses its latest product tour in both themes/languages (`ultimate-agents-v4.webp`, `ultimate-agents-light-v2.webp`, `ultimate-agents-en-v3.webp`, `ultimate-agents-light-en-v2.webp`). All 12 are 1920×1200 16:10 WebP at q86 (~76–98 KB each) instead of 800×500; `width`/`height` declarations, generator output, preloads and docs were updated, the superseded shots removed, and `verify-site` now enforces 1920×1200 WebP plus no orphan files in `public/shots/`. Bumps data v70, data-list v27, app.js v149 and regenerates the prerendered pages.

- **Page titles carry the page accent.** Listing H1 mains, project/note detail H1s, About and 404 titles now run a subtle gradient from standard title ink to the page's accent ink (amber on builds, iris on essays, cyan on Showcase, coral on About; bold-light variants for light theme), with detail subtitles restored to muted ink and About's profile-subtitle gradient preserved. 404 ring/underline moved to the new spectrum. Bumps styles v211, styles-about v20 and SW cache `mysite-v300`

- **Family-coloured hover effects and broader spectrum motion.** Card spotlights and hover shimmer now follow each family's accent (projects amber→coral, notes iris→cyan, demos/tracks cyan→mint), and the featured essay card gained a pointer violet spotlight. Home stream lanes, the radar sweep, the hero-copy border ring and the cursor halo now cycle the full accent set. Motion stays under the existing reduced-motion/hover-none resets. Bumps styles v210, styles-home v46, app.js v148 and SW cache `mysite-v299`

- **Page accents reach navigation, card edges and the chrome.** Added `--page-accent` / `--page-accent-2` / `--page-accent-glow` per area (projects amber→coral, notes iris→cyan, showcase cyan→mint, about coral→amber, home cyan→mint): the nav underline/hover and topbar status dot now follow the page colour. Project/work card top and hover borders are amber and note cards iris (touch fallbacks unchanged, hovers scoped to `hover:hover`). Scroll progress and the footer hairline now use the full cyan→mint→amber→iris→coral spectrum. Bumps styles v209, styles-about v19 and SW cache `mysite-v298`

- **About identity colour + per-page ambient glow.** Added coral (`#ffb3a2` dark / `#b23a2d` light, `--coral-text` `#8a2a1f` light) for the About page: its profile subtitle gradient (coral→amber→iris), monogram/ID card, live clock, timeline indices/hover/meta counts and contact links now use coral, and the 聚焦 label moved to amber. The body's top radial is now page-scoped via `--page-glow` / `--page-glow-light`: projects amber, notes iris, showcase cyan, about coral, home unchanged. Bumps styles v208, styles-about v18 and SW cache `mysite-v297`

- **Section-coded palette: warm builds, iris essays, mint/cyan actions.** Added an iris accent (`#c9b8ff` dark / `#6d3fc0` light, `--iris-text` `#5b2ea8` on light) for essays: note codes/labels, essay lead panel, essay row hover/labels, point indices, lens/rails and the note-detail ghost folio; the third home principle numeral moved from pink to iris. Project/work card labels and demo card labels joined amber, while lights-out card surfaces now carry faint amber (work/project/showcase) or iris (note/track) sheens and the essay lead gets iris + amber washes; the background adds a restrained violet radial (dark) / lavender radial (light) and a slightly stronger warm glow. Touch hover fallbacks mirror the tints. Bumps styles v207, styles-home v45 and SW cache `mysite-v296`

- **Two-accent palette: amber counterpoint to mint/cyan.** Kickers and eyebrows, section counters, listing folios, work/project ghost numerals, the footer kicker and secondary-button outlines now use a warm `--amber` (`#ffc98a` dark / `#b45309` light, `--amber-text` `#8a4e0b` on light) while titles, primary CTAs, data labels and links stay mint/cyan. Added a restrained warm bottom-left radial and warm `.orb-c` to the dark background (and a warm bottom-right glow on light) so the navy field is no longer all-blue. Bumps styles v206, styles-home v44 and SW cache `mysite-v295`

- **QuantAgent now has Chinese and English screenshots in dark and light.** QuantAgent's live UI gained Chinese (`dashboard:locale=zh`) and its earlier light theme, so it was recaptured in all four states and wired as `preview` / `previewLight` / `previewEn` / `previewLightEn` (`quant-agent-zh-v1.webp`, `quant-agent-zh-light-v1.webp`, `quant-agent-en-v1.webp`, `quant-agent-en-light-v1.webp`); the old English-only shots were removed. QuantAgent's `updated` date moved to 2026-12-27. Bumps data v69 and data-list v26.

- **One page-title scale across the site.** Page H1s had drifted between 53–94px on desktop and 33–54px on mobile. `--type-display` and `--type-hero` now share `clamp(1.85rem, 5vw, 4.6rem)` (72px at 1440, 33.3px at 390), and the per-page overrides for home, listings, about, project `.is-medium`/`.is-long`, note `.essay-title`, archive and 404 were removed (modifier classes remain for letter-spacing). Bumps styles v205, styles-home v43, styles-about v17 and SW cache `mysite-v294`

- **Latest demo screenshots, including UltimateAgents light mode.** All three demos were recaptured from their current live UIs: XhsGrowthAgent gets fresh zh/en × dark/light shots (v4 / light-v2 / en-v2 / light-en-v2), QuantAgent fresh dark/light English shots (v4 / light-v2), and UltimateAgents fresh zh/en × dark/light shots — its live home now supports light mode, so `previewLight` and `previewLightEn` were added (light-v1 / light-en-v1) and it is no longer dark-only. Superseded shot files were removed and the three projects' `updated` dates moved to 2026-12-27. Bumps data v68, data-list v25 and SW cache `mysite-v293`

- **Mobile theme switch now visible in the topbar.** The dark/light toggle used to live only inside the hamburger menu on phones. Every app page now has a second `.mobile-theme-toggle` in `.topbar-end` (shown ≤980px), while the in-menu copy is hidden at ≤980px so there is one visible control; `app.js` binds every `.theme-toggle` and the 404 already kept its toggle outside. To keep the extra button on a single row, topbar controls use the compact 34–36px sizing up to 430px and the JAMERY WANG wordmark is hidden at ≤360px (JW icon remains); 320/350/360/390/430 tops were checked with no overflow. Bumps `app.js` v147, `styles.css` v204 and SW cache `mysite-v292`

- **Project detail copy condensed.** Every project's hero overview was cut to one or two sentences and each “关键设计” highlight to a one-line card, in both Chinese and English (the long UltimateAgents and AwesomeWorkflows overviews and bullets were the worst offenders). UltimateAgents dropped from six highlights to five so the five-card editorial grid applies consistently; all six detail pages now read much faster while keeping the key technical terms. Regenerated `p/*.html`, meta descriptions, `llms*.txt`, feed, archive and sitemap. Bumps data v67, data-list v24 and SW cache `mysite-v291`

- **Desktop hero title scaled down and separated from the demo reel.** The longer “Jamery's Wild Agents” title at the old `clamp(3.2rem, 6.6vw, 5.8rem)` (and the ≥1600px `clamp(5.2rem, 6.6vw, 6.4rem)` step) reached the demo screenshot's top edge — the grid rows had no gap, so glyph descenders visually overlapped the reel. The desktop size is now `clamp(2.8rem, 5vw, 4.6rem)` (54–83px across 1081–2560), the ≥1600px enlargement is removed, and row 3 (`.hero-lower` / `.hero-preview`) gets `margin-top: 20px` at ≥1081px, leaving a measured 20px gap at every desktop width. Mobile sizes and the two-line phone wrap are unchanged. Bumps `styles-home.css` v42 and SW cache `mysite-v290`

- **Home title now “Jamery’s Wild Agents”, without the small JAMERY WANG line above it.** `home.titleSub` (zh + en) and the static index pair changed to “Jamery's Wild Agents”; the `.home-brand` span in the hero h1 was removed together with its three CSS rules, so the eyebrow now sits directly above the title. Desktop keeps the one-line masthead (title fits the 1200px frame at 1440 and the wider frames above), phones wrap it to two lines and still keep the demo image inside the first viewport at 320×568. The home OG card (`public/og/home.jpg`) was regenerated at 1200×630 with the new title at 96px. Bumps `app.js` v146, `styles-home.css` v41 and SW cache `mysite-v289`

- **QuantAgent light-theme screenshot.** QuantAgent's dashboard ships a light theme (`dashboard:theme=light`), so its preview now has a second real capture (`quant-agent-light-v1.webp`, `previewLight`) that follows the site's dark/light toggle; the dashboard is English-only, so both shots serve zh and en. XhsGrowthAgent still has all four theme/language combinations and UltimateAgents switches zh/en but remains dark-only because its live home has no light theme. Bumps data v66, data-list v23 and SW cache `mysite-v288` (app/styles unchanged)

- **Home title shortened to “Wild Agents”.** The masthead line (shown in both locales) changed from “Agents in the Wild” to “Wild Agents” in `I18N` (`home.titleSub`) and the static index pair; the hero sizing rules are unchanged, so the title now sits comfortably on one line with less horizontal weight. The home OG card (`public/og/home.jpg`) was regenerated at 1200×630 with the new title at 144px. Bumps `app.js` v145 and SW cache `mysite-v287` (styles/data unchanged)

- **English-mode screenshots.** The preview system now follows the site language as well as the theme. XhsGrowthAgent gained English dark/light captures (`xhs-growth-agent-en-v1.webp`, `xhs-growth-agent-light-en-v1.webp`) and UltimateAgents gained an English dark capture (`ultimate-agents-en-v1.webp`); QuantAgent's live UI is already English, so its existing shot serves both languages. `data.js` exposes optional `previewEn` / `previewLightEn` fields; `gen-seo` and `app.js` render the cartesian product of theme and language variants and `styles.css` hides the inactive language via `html[data-lang="en"]`, so switching language swaps screenshots in the hero reel, Live Demos, Showcase and project detail without JS. Only the default image stays eager/high-priority; extra variants are lazy to keep hidden combinations off the initial load. Bumps styles v203, app v144, data v65, data-list v22 and SW cache `mysite-v286`

- **New brand icon.** The old cyan→magenta ring-and-dot favicon was replaced by a JW monogram tile: cyan-to-mint strokes on a deep navy rounded badge, an inset mint border and a small signal dot. It ships as `favicon-v2.svg` plus fresh `apple-touch-icon-v2.png` (180), `icon-192-v2.png` and `icon-512-v2.png`, wired into every page head, `manifest.json`, the generated archive head and the SW precache; the superseded icon files were removed. The topbar brand mark now renders the same tile at 22px (18px on phones) instead of the old gradient dot. Bumps styles v202 and SW cache `mysite-v285` (`app.js` v143, data v64 unchanged)

- **Desktop page tops tightened.** PC pages had a 40–48px blank band between the sticky topbar and the first hero content (home 40px; projects/showcase/about and project detail 48px; notes listing 40px; note detail 34px). The desktop page-hero top padding is now 28px at ≥981px and the home hero 28px at ≥1081px, with explicit selectors for the notes listing, note detail, project detail and about hero so their higher-specificity padding rules cannot win. Mobile/tablet hero spacing is unchanged. Bumps styles v201, styles-home v40, styles-about v16 and SW cache `mysite-v284` (`app.js` v143, data v64 unchanged)

- **Theme-aware Xhs preview; mint accent and a richer light theme.** XhsGrowthAgent now carries both UI themes: its default dark shot (`xhs-growth-agent-v3.webp`) is paired with a new light-theme capture (`xhs-growth-agent-light-v1.webp`), and CSS switches them with `html[data-theme="light"]` in the hero reel, Live Demos, Showcase and project detail (both shots are preloaded on the detail page). QuantAgent and UltimateAgents ship dark-only demo UIs, so they keep a single shot in both themes. The yellow-green accent was shifted to mint across the site (`--lime` `#9ff5d5` dark / `#0d9488` light, `--lime-text` `#0f6b5c`); title gradients, the primary CTA, LIVE pills and all former lime glows now use it. The dark background was made quieter (lower-alpha blue/teal body radials, softer orbs, fainter hero radar, neutral ink base), while light mode gained a warmer, less flat field — aqua top glow, peach orb, sky glow and mint bottom glow over a warm/cool paper gradient. Bumps styles v200, styles-home v39, app v143, data v64, data-list v21 and SW cache `mysite-v283`

- **Ambient background retuned from magenta/cyan/lime to a deep-navy blue/teal palette.** The old body gradients and orbs mixed glowing magenta (left), cyan (top/right) and lime (bottom), which competed with the real demo screenshots and the lime CTA. The body now fades navy → ink with blue-indigo left and cyan-teal right glows, the orbs are blue/indigo/teal, the hero radar tail, 404 radar, data-stream glow and essay-lead glow use indigo instead of pink, and the light theme mirrors the same cool paper/blue mix. Magenta and lime remain as small foreground accents (brand mark, title gradient, CTA, LIVE pills, selection, hover touches) rather than ambient fog. No layout, type or contrast tokens changed. Bumps styles v199, styles-home v38 and SW cache `mysite-v282` (`app.js` v142, data v63 unchanged)

- **Topbar backdrop now spans the full viewport; demo previews refreshed; hero metadata enlarged.** In dark mode (and visibly in light), the sticky header's background, fade, border and blur stopped at the centered site frame, leaving empty side gaps on desktop and 14px gutters on phones. `.topbar::before` now paints a 100vw full-height backdrop behind the content; the scrolled and light-theme backgrounds/shadows moved to the same pseudo so content alignment is untouched. Demo screenshots refreshed: QuantAgent (`quant-agent-v3.webp`, the healthy 20:04 dashboard with the latest pipeline/alerts/capital sections), UltimateAgents (`ultimate-agents-v2.webp`, the new UA topbar and home layout), and XhsGrowthAgent switched to its dark theme (`xhs-growth-agent-v3.webp`); superseded shots were removed. The small metadata under the hero CTAs was enlarged: stats labels 0.82rem (0.74rem on phones), the SIGNAL.LOG heading 0.78rem, A1 codes 0.8rem, signal titles 1.04rem and LIVE pills 0.68rem. On phone/tablet widths the flattened stacked hero (`display: contents` on `.hero-copy`/`.hero-lower`, explicit `order`) now puts the real work reel immediately after the CTAs and before the stats/signal rows, so the demo screenshot is fully visible in the first screen; a ≤360px trim keeps the full 390px card and the 320×568 reel image inside the first viewport. The desktop grid is untouched. `verify-site` now fails if the hero reel stops rendering real 800×500 screenshot images; README's note count is corrected to 13; QuantAgent's content date is refreshed. Bumps styles v198, styles-home v37, data v63, data-list v20 and SW cache `mysite-v281` (`app.js` stays v142)

- **Home hero shows the real demos again (and on mobile); project data catches up with UltimateAgents.** The CSS/SVG vignettes and `scripts/hero-scenes.mjs` are gone: `gen:home-reel` emits each project's actual 800×500 preview WebP inside a 16:10 frame (first slide eager + `fetchpriority="high"`, rest lazy) and keeps the shared slide, dots, pause, hover and reduced-motion reel. The single-card two-column layout stays, but the preview's visual styles are now base CSS with only the grid placement desktop-only, so phones and tablets show the work reel under the copy/stats/signals instead of hiding it — the mobile hero now displays the real work. The active hero screenshot is the LCP at 390/1440/1920 (measured alongside the existing CLS 0 on a throttled cold load and fallback/loaded hero parity). Project content: **UltimateAgents** replaces UltimateCoders across the site — title, `Agent Runtime` label, `github.com/JameryW/UltimateAgents`, `agents.jameryw.dev`, rewritten summary/overview/highlights/outputs/stack, `profile.now`, the showcase lead, meta descriptions, and the 1200×630 OG card; the internal project slug stays `ultimate-coders` so existing links keep resolving. XhsGrowthAgent gets a fresh preview for its new dark UI (`xhs-growth-agent-v2.webp`) with `updated` 2026-12-26; UltimateAgents ships `ultimate-agents.webp`; QuantAgent keeps the clean recent `quant-agent-v2.webp`. Outside the repo, the Umami website for the app (`749d69f7-3b3d-4b88-bcc4-52d92b6c901f`) is renamed `agents` with domain `agents.jameryw.dev`; the old `uc.jameryw.dev` nginx server already answers 308 to the new host. Bumps styles-home v36, app v142, data v62, data-list v19 and SW cache `mysite-v280`

- **The hero is now one animated work showcase, not a pair of cards.** The desktop stage (≥1081px) is two equal columns: the left column carries the tagline, CTAs, the full-width 3-up stats row and the `signal.log` rows as a plain index list (no panel, no border/background; the beats are hidden), while the right column is the only framed surface — a larger 16:9 work reel. The old per-slide LIVE overlay was removed because it collided with the scene headers. The reel slides no longer show static screenshots: `scripts/hero-scenes.mjs` provides a bespoke vignette per project, emitted by `gen:home-reel` and sized in `cqw` against the frame — XhsGrowthAgent's drifting warm replay card, stage lights and highlighted steps; QuantAgent's rotating sweep, pulsing orbit dots and filling metric bars; UltimateCoders' execution loop with glow, headline glint and step lights. Each scene is aria-hidden and each slide carries `aria-label="<title> — live demo"`; a project without a scene still falls back to its preview still, and the real screenshots remain in the Live Demos band. Scenes animate only while their slide is active and `.is-reel` is present; hover, the pause button and `prefers-reduced-motion` stop or remove all scene motion. Layout, stats and signal-height parity were re-measured; the English tagline now fits at 1.16rem with no narrow-width step-down; LCP remains the H1 at 1081/1440/1920 (title span at 390), and a throttled (300ms / ~100KB/s) cold load measures CLS 0 at 1440 and 390. `qa:live` home hydration checks still see the 101px signal block before/after boot. Bumps styles-home v35 and SW cache `mysite-v279` (`app.js` stays v141)

- **Hero reel motion polish.** The track now glides over 900ms on a cubic-bezier(0.33, 1, 0.68, 1) curve while inactive slides fade to 0.55 and scale to 0.985, returning to full opacity/scale as they become active, so the change reads as a layered screen swap instead of a flat cut. The progress line gained a cyan/green glow, the entry sheen is 1050ms with a brighter centre, and the shared browser host and project name animate in with a 360ms rise (host staggered 60ms) through the Web Animations API on every switch; those text runs are skipped under reduced motion, along with the slide transform transition. Autoplay, pause, dots and ARIA stay as shipped; no layout geometry changed (LCP still the H1 at 1081/1440/1920 and the title span at 390, hero heights unchanged). Bumps home v34, app v141 and SW cache `mysite-v278`

- **The hero's live preview is now an autoplaying work reel.** The middle column's single QuantAgent shot became a generated `gen:home-reel` carousel of every demo project with a preview — XhsGrowthAgent → QuantAgent → UltimateCoders — with a shared browser bar, LIVE pill, project name and 打开演示 ↗ link. The track slides every 5.2 s (`--hero-reel-ms`), the active shot slowly zooms, a one-shot sheen sweeps on entry, the LIVE dot pulses and a gradient progress line fills; CSS `animationend` on the progress bar advances the track in `app.js` (no interval timers, no layout reads at boot). Three dots jump between slides; a play/pause button toggles `.is-paused`; hovering pauses the CSS animations; a resume click while still hovered sets `.is-forced-playing` until `pointerleave`; hidden tabs pause through `html.page-hidden`. `prefers-reduced-motion` disables all of it, hides the toggle and leaves the dots for manual switching. `.is-reel` (added by JS) starts the animations, so without JS the first slide is static; inactive slides are `aria-hidden`/`tabindex="-1"`; the card label and toggle use `home.reelLabel` / `home.reelPause` / `home.reelPlay`. The reel is checked by `verify-site` (slide/dot counts, single active slide) alongside the stats; measured LCP is still the H1 at 1081/1440/1920 and the title span at 390, fallback-vs-loaded hero heights stay identical across the width matrix, and the hero adds ~2px at 1440. Bumps home v33, app v140 and SW cache `mysite-v277`

### Changed

- **The home first screen now carries live proof and real numbers.** From 1081px the masthead's lower stage is a three-column deck: left `.hero-lower` (tagline, two CTAs, and `.hero-stats` — `6 构建 / 13 随笔 / 3 演示` linking to `#work` / `#notes` / `#demos`), middle `.hero-preview` (browser-framed QuantAgent screenshot, `quant.jameryw.dev` bar, LIVE pill and 打开演示 ↗, linking to the live demo), right the existing signal.log console. The stats are generated by a new `gen:home-stats` region from `projects.length` / `notes.length` / demo-with-preview count (`verify-site` checks the three values; `app.js` owns `[data-demo-count]` alongside the project/note counts); three new `I18N` keys `home.statBuilds` / `home.statEssays` / `home.statDemos` back the static pairs. The preview is `display: none` below 1081px and its image is `loading="lazy"`, so phones never fetch it; on desktop its rendered area stays below the H1, keeping the text as LCP (measured H1 LCP 1440/1081/1920, span LCP at 390, image unloaded on mobile). At the narrow end of the 3-column stage (1081–1180px) the tagline steps to 0.98rem so the loaded English line (396px) and fallback can't flip between one and two lines; fallback-vs-loaded geometry is identical across 1081–1300 and the other tested widths. Bumps home v32, app v139 and SW cache `mysite-v276`

### Changed

- **Homepage masthead title switched to an English brand line: "Agents in the Wild" (shown in both locales).** Replaces 把 Agent 跑通 / Make the Agent run; the Chinese view keeps its Chinese tagline (先看构建与演示，再读判断。), which carries the description under the English headline. Uses the existing enlarged title caps (`clamp(3.2rem, 6.6vw, 5.8rem)`, `clamp(5.2rem, 6.6vw, 6.4rem)` ≥1600px) and still fits one line across 1081–2560 and fits the 390px hero; fallback-vs-loaded geometry is identical at every measured width (line-count parity). The 1200×630 `public/og/home.jpg` was rebuilt with the new title (Syne, white, same dark/grid/kicker template). Bumps app v138 and SW cache `mysite-v275`

### Changed

- **Homepage hero title shortened and enlarged.** The masthead line is now **把 Agent 跑通 / Make the Agent run** (was 公开构建的 Agent 工作台 / An open Agent build surface); the tagline drops the repeated 跑通/running: **先看构建与演示，再读判断。 / Builds and demos first — judgment after.** Both `I18N` dictionaries and the static index pairs changed together. The shorter line lets the title run larger — `clamp(3.2rem, 6.6vw, 5.8rem)` below 1600px and `clamp(5.2rem, 6.6vw, 6.4rem)` from 1600px, with the 6.4rem cap sized to keep the English line (1170px worst case) inside the 1320/1400px frame. Fallback-vs-loaded geometry stays identical at 1081/1280/1440/1500/1560/1599/1600/1700/1800/1920/2560 and 390 in both languages (title ink widths differ by 7–23px only; no line-count flips; hero heights are 511.9px at 1440 and 539.5px at 1920). The 1200×630 home social card `public/og/home.jpg` was rebuilt with the new title in the existing dark template. Bumps home v31, app v137 and SW cache `mysite-v274`

### Changed

- **QuantAgent demo screenshot refreshed.** Recaptured the live Quant Heuristic Agent UI at `https://quant.jameryw.dev/` (1280×800, the panel now shows the HEALTHY Decision/Execution/Learning header, the orbit of nominated → approved → filled particles, Trading performance / Trade pipeline and Operator Alerts). Encoded to `public/shots/quant-agent-v2.webp` at 800×500, ~23.6 KB (down from 26 KB), and switched `data.js`'s `preview` to the versioned filename; the old `quant-agent.webp` is removed. A new filename is deliberate: `/shots/` answers with a 30-day `max-age` and the service worker lazily caches unversioned assets, so overwriting the old path would keep serving the previous UI. Regenerated `data-list.js`, `index.html`, `showcase.html` and `p/quant-agent.html` (including its image preload); bumped `data.js` v61, `data-list.js` v18 and SW cache `mysite-v273`

### Changed

- **Homepage first glance: the hero becomes a full-width masthead.** From 1081px the h1 spans the whole frame (`clamp(3rem, 5.2vw, 4.5rem)`, 4.85rem cap from 1600px) with the brand line above and a white→cyan→lime gradient on the title (ink→teal→olive in light), while the lower stage pairs the tagline + CTAs with the signal console. `.hero-copy` dissolves into the grid (`display: contents`); a new `.hero-lower` wrapper in `index.html` keeps the ≤1080px flex stage pixel-identical via `display: contents` there. The title cap is bounded by the English one-line fit: measured loaded/fallback hero, h1, title, console and work-top geometry are identical at 1081/1280/1440/1500/1560/1599/1600/1700/1800/1920/2560 and 390 zh+en (title ink widths differ by 6–23px only; no line-count flips). The hero radar moved from `.home-hero::before` to a fixed `.hero-radar` wrapper whose `::before` rotates slowly (36s, transform-only, paused under `prefers-reduced-motion`, touch and hidden tabs; wrapper `overflow: hidden` keeps the rotated layer out of scrollWidth), with stronger rings/wedge. Bumps home v30 and SW cache `mysite-v272`

### Changed

- **Visual follow-up: data-driven detail polish.** About timeline rows now carry the project's ghost code (`A1` / `E5`, from `staticAboutNowRow` and the `app.js` renderer), filling the empty right column the same way the project cards do. Project detail's five highlight cards now lead with a two-column "内核分层" card instead of widening the last orphan (2 + 3 editorial grid). The preview stage gets a hover/focus ↗ chip and owns `view-transition-name: project-preview`, so a Showcase card's screenshot morphs into the detail preview (the click handler assigns it to `.showcase-preview` and clears it on `pageshow`). A faint lit top edge is applied to the main card family, and mobile footer links get a 40px tap height. Bumps styles v197, about v15, app v136 and SW cache `mysite-v271`

### Changed

- **Site-wide visual refresh: an editorial "signal" layer over the existing dark-glass system.** The canvas gains a top-centre aurora and a two-level grid; section heads become two-column blocks with numbered indices (`01 / SELECTED WORK` on the left, CTA top-right and summary bottom-right, stacked again below 981px); index heroes get an outlined folio (`01` projects / `02` showcase / `03` essays) with a tick rule; the projects index cards carry a ghost code (`A1`…`H8`) and the essay hero a ghost code (`N13`…) sourced from a new `data-folio` attribute mirrored in `gen-seo`'s `noteHero` and `app.js`; the home console, featured essay lead and about identity card get small corner ticks, and the home hero gets a masked radar sweep behind the console. The home Lens band is rebuilt as an editorial triptych with oversized outlined numerals and new one-line descriptions (`home.focus{1,2,3}Desc`, static pairs + `I18N` in lockstep); the footer is now an open hairline footer with a faint `JW` watermark, mono meta line and cleaner link sizing. The note detail lens became a padded pull quote with a quote glyph, essay headings get a leading accent rule, key points gain a connecting rail, and the about timeline/entry links get hover arrows. The 404 hero gets a radar behind "signal lost". `app.js` adds a `.topbar.scrolled` state (toggled in the existing rAF scroll handler, no extra layout reads) and a click-time `view-transition-name` handoff so the clicked card title morphs into the detail h1 (detail → detail clears the current heading first; reduced-motion disables all view-transition groups). Topbar social icons are borderless at rest, buttons use a softer cyan→mint→lime gradient, and the mobile menu toggle moves to the far right. No hero widths, type sizes or font-face metrics changed: fallback-vs-loaded parity is unchanged (home and note heroes remain at parity; the pre-existing 1px projects hero and 22.4px EN note-subtitle deltas are unchanged from HEAD). Bumps styles v196, home v29, about v14, app v135 and SW cache `mysite-v270`

### Changed

- **The notes section is now 随笔 / Essays, and both writing pages were rebuilt.** Nav, topbar status, detail kicker, footer, the six secondary pages' copy, `llms*` / feed / archive and the three affected social cards all say 随笔 (`Essays` in English); the URLs stay `notes.html` / `note.html?slug=` so existing links and search results keep working. `app.js` I18N and the 185 static `data-lang` pairs were renamed in lockstep, and `scripts/gen-seo.mjs` regenerated the derived files and `p/` shells. Bumped styles v184, app v126, data v60, data-list v17, boot-guard v5 and SW cache `mysite-v252`
- **The essays index (`notes.html`) is an editorial index instead of a 13-card grid.** The newest essay opens as a two-column lead panel (copy left, lens pull quote right), the rest read as newest-first dated rows with code, title, two-line summary and a right-hand meta column, and a sticky rail carries the RSS entry, an about block and side doors. New roles `--essay-lead-title` / `--essay-row-title` / `--essay-measure` / `--essay-rail-width` are scoped to `body[data-page="notes"]`
- **The essay detail reads as one continuous column.** The hero keeps breadcrumb, code pill, title, standfirst and one meta strip (the old "返回 / 相关项目" buttons are gone); the lens is a pull quote, the overview opens the reading column at a larger step, key points are numbered paragraphs, linked builds are rows instead of cards, and a sticky rail carries the essay's own facts (主题 / 状态 / 时间尺度) plus a back link. `gen-seo`'s `noteHero` mirrors the new markup exactly — measured on `p/<slug>.html`, hydration leaves hero/title/meta geometry unchanged (CLS 0.000)
- `data-list.js` keeps `lens` / `lensZh` and now ships a computed `readMin` per note: the index lead quotes the lens and each row shows a read time, neither derivable from the pruned copy. Detail pages still measure from the full entry, and the count is taken from the Chinese copy in both locales so the prerendered hero, the index rows and the hydrated page agree (the detail page used to recount the English copy and flipped two essays from `1 MIN` to `2 MIN`)
- The essay hero is **uncapped** (title and subtitle) with a `56rem` standfirst. Capping those lines puts the wrap boundary inside the fallback-vs-loaded font-metric difference, so the hero changes height on webfont swap: measured across 13 essays × zh/en, rem caps moved the hero in 8/26 cases (37–107 px), and 44rem still moved EN *Quantity Becomes Quality* by 38 px on the live throttled path (CLS 0.015). The now-shipped uncapped hero + 56rem standfirst measures **0/26 flips at 1440 and 1024, 0 at 390** in direct fallback-vs-loaded comparisons; on the live throttled path that essay went from CLS 0.015 to **0.005**, and the residue is the article's first paragraph re-wrapping one line below the fold edge, not the hero. The unscoped `body[data-page="notes"] .page-title` cap also won over the detail title rule and had been silently capping every note hero at 14ch — it is now scoped to the listing. Throttled cold-load CLS with the fonts swapping in: notes 0.001, essay detail 0.000 at 1440
- Dead CSS from the old note-detail layout (lens callout box, overview card, numbered points grid) is removed, and `boot-guard.js` now recognises `.essay-lead` / `.essay-row` / `.essay-point` / `.essay-build` as rendered content

### Changed

- The essays index is **prerendered into `notes.html`**: `gen-seo` now writes the newest-first lead panel + 12 dated rows (bilingual pairs, static note count, and deliberately no `.reveal`) between `<!-- gen:essay-index start/end -->` markers. The listing's LCP element (the lead summary) now paints with the HTML instead of after `data-list.js` + `app.js`, and JS-off visitors can read the whole index. `npm run check` fails when the block drifts from `data.js`, loses a slug, ships one language, carries `.reveal` or shows a stale count; `npm run qa:live` asserts both the static block and that hydration does not move it (1440 zh: index 2264/2264 px, lead 399/399 px)
- The projects listing gets the same treatment: `gen-seo` writes its six cards into `projects.html` between `<!-- gen:project-index start/end -->` markers (bilingual pairs, static project count, no `.reveal`), so the page is readable without JS and its cards no longer wait on `app.js`. `verify-site` and `npm run qa:live` assert the block and that hydration does not move it (1440 zh grid 1398/1398 px, 390 zh grid 2527/2527 px); the page's noscript copy now says the index is static while search / language / theme need JavaScript
- The showcase page is prerendered as well: `gen-seo` writes its three demo cards into `showcase.html` between `<!-- gen:showcase-index start/end -->` markers (bilingual pairs, demo + detail links, no `.reveal`). `verify-site` and `npm run qa:live` assert the block and that hydration does not move it (1440 zh grid 403/403 px); the page's noscript copy now says the cards are static while search / language / theme need JavaScript
- The home page is prerendered end to end: `gen-seo` writes its four JS-filled regions — the hero signal log (2 rows), selected work (3 cards), live demos (3 screenshot cards) and latest essays (4 cards) — into `index.html` between `gen:home-*` markers (bilingual pairs, the same lazy screenshot attributes, no `.reveal`). `styles-home.css` drops the measured height reservations that existed only because app.js filled those regions after first paint. Measured CLS on the throttled profile (300 ms / 800 KB/s): **0.001–0.002** at 1440/1024/1920/390 in both languages (documented baseline was 0.062 zh / 0.030 en), and every case now has LCP == FCP. `verify-site` and `qa:live` assert all four blocks and that hydration does not move them; the page's noscript copy says the content is static while search / language / theme need JS
- The about page's last JS-rendered regions are prerendered too: `gen-seo` writes the focus chips and the two "now" rows (bilingual pairs, same links, no `.reveal`) plus the 6/13 project/note counts into `about.html`. With this the site has no content left that only exists after JS runs — every page's main content is in the HTML and app.js only re-renders it on boot. `npm run check` and `qa:live` assert the blocks and that hydration does not move them
- Note detail bodies are now part of the prerendered `p/<slug>.html`: the lens, standfirst, numbered points, linked-build rows, prev/next pager and the facts rail all ship in the HTML (bilingual pairs, no `.reveal`), so no-JS readers get the whole essay instead of just the hero. `verify-site` checks each note's point/build counts against `data.js`, and `qa:live` adds a detail-body hydration-parity check. Fixing the static markup exposed a CSS bug: `.essay-build-copy span` was a descendant selector, so it turned the bilingual pair spans into `-webkit-box` elements and made every build row 5 px taller pre-hydration — scoped to `.essay-build-copy > span`. Bumps styles v188 and SW cache `mysite-v258`
- Project detail bodies are prerendered too: `p/<slug>.html` now ships the highlights grid, related-note cards and prev/next pager (bilingual pairs, no `.reveal`), so `project.html?slug=` is readable without JS. The `prerender-hero` marker moved from a wrapper `<div>` onto the hero `<section>` — the wrapper had broken the `.page-hero + .section` sibling selector, leaving the first body section 12 px taller pre-hydration. `verify-site` checks per-project highlight/related/pager counts; `qa:live` adds a project-detail hydration-parity check. With this every page and both detail bodies are HTML-first
- Boot no longer re-renders prerendered pages: `app.js` adopts the static DOM (`adoptStatic`) instead of replacing it with `innerHTML`, keeping the bilingual pairs so the language toggle no longer re-renders either, and only adds `.reveal` to adopted cards so the scroll entrance still runs (demo image `alt` is synced on language switch). Detail pages keep their head/JSON-LD work but skip the body rewrite. Also removed the one-off ICU `localeCompare` init from the boot date sorts (plain ISO string comparison) and deferred the home particle canvas until after `load`/idle or the first pointer/scroll. Verified by DOM-mutation count: home boot used to remove 12 element nodes and insert 12 replacements (the four containers), notes 13/13; it now inserts and removes 0. CPU profiles at 4× CPU show the one-off `localeCompare` ICU init and the boot-time particle canvas allocation gone from the startup path (the canvas is still the default 300 px at `DOMContentLoaded`, sized only after load/idle). Wall-clock numbers on this shared machine are noisy; interleaved local 4× CPU runs put home ScriptDuration around 0.37s → 0.22s and notes 0.25s → 0.13s. Bumps `app.js` v131 and SW cache `mysite-v266`
- Reveal setup no longer forces a layout at boot: adopted cards ship visible (`[data-reveal]`) and only get `.reveal` when the IntersectionObserver reports them below the fold; the static chrome `.reveal` nodes are revealed by the same observer, and the initial `updateScrollUI()` call is skipped when the page is at the top (reading `scrollHeight` forced a layout before first paint). Marks at 4× CPU put the reveal block at **5–6 ms** (it was 135–200 ms when it scanned every reveal node with `getBoundingClientRect`); interleaved 5-run medians show home long-task total 823 → 735 ms, notes 509 → 321 ms, project detail 584 → 484 ms, and throttled LCP is still FCP on home, notes and both detail bodies with CLS 0.001–0.002. Bumps `app.js` v132 and SW cache `mysite-v267`
- Project detail LCP: the preview screenshot (`.detail-preview-stage` img) became the LCP element when the preview stage shipped and landed 300–700 ms after FCP under the throttled profile. `gen-seo` now emits `<link rel="preload" as="image">` for `project.preview` in the detail head, and the preview `<img>` gets `fetchpriority="high"` (static + app.js). Production throttled runs: LCP == FCP on all three preview projects (xhs was +704 ms, quant +328 ms before). Bumps `app.js` v133 and SW cache `mysite-v268`
- The boot no longer pushes the first layout into the JS task at all: the `window.scrollY > 0` guard still flushed layout (80–140 ms at 4× CPU on home), so the scroll UI is refreshed after `load` / on bfcache restore instead; the about page's local clock computes `HH:mm` from UTC+8 instead of paying an `Intl.DateTimeFormat` ICU init. Marks at 4× CPU: home boot JS ~246 → ~70 ms, about ~107 → ~28 ms; interleaved median ScriptDuration home 0.120 → 0.105 s, about 0.124 → 0.045 s. Also labels the palette combobox (`aria-label` + `aria.paletteInput` zh/en key), the only unlabeled input an automated scan found; palette open/search/focus-return and EN switching verified. Bumps `app.js` v134 and SW cache `mysite-v269`
- JS-disabled visitors now see `.reveal` blocks (the footer among them): all seven app pages carry a `<noscript>` style that forces `.reveal` visible, and the essays page tells no-JS readers that the index is static while search / language / theme need JavaScript

### Fixed

- The essays index hero no longer re-wraps on the font swap at phone widths: the hero meta line dropped the topic list (it now shows only the live count, and the topics moved into the rail's about copy) because at 390 px it wrapped to two lines with the fallback face and collapsed to one when Space Grotesk landed, and the lead-panel date chip always owns its line on ≤760 px. Together those two moves took the live throttled mobile CLS from **0.147 to 0.001** (listing 1440 0.001, essay detail 390 0.000), with the LCP element being the lead summary at ~3.9 s under the same 300 ms / 800 KB/s profile
- Light-theme essay accents use `--cyan-text` instead of the pale `--cyan`, and muted meta copy got one step more ink: measured against the real pale panels the row codes / lens label / point numbers went from 3.0–3.1:1 to ≥5:1 and the small meta labels from 4.07–4.45:1 to ≥4.8:1 (AA for normal text)
- The old notes index rendered thirteen identical cards from `data-list.js`; when the lead/rows were added, `noteReadMinutes()` spread `noteBullets()`, which the pruned file does not ship, so `app.js` threw and the listing stayed empty. The listing now reads `readMin` from `data-list.js` and the detail page falls back to measuring the full entry.

### Added

- New note: **上下文就是一切 / Context Is All You Need** (N13, 2026-11-29) — the model is a fixed function and context is the variable; selection, ordering, compaction and state are where products diverge. Full bilingual entry in `data.js`, featured on the home notes band, its own 1200×630 card at `og/note-context-is-all-you-need.jpg`, and regenerated `data-list.js` / `llms*` / feed / archive / sitemap / `p/context-is-all-you-need.html`. Shipped with data.js v59, data-list.js v16 and SW cache `mysite-v249`
- Touch layouts have a search entry now: a 40 px palette button in the topbar (≤980 px, where the desktop hint sits inside the collapsed `.topbar-meta`). It opens the same dialog, and Escape returns focus to it; its aria-label drops the `⌘K` suffix that only makes sense with a keyboard. `app.js` binds every `[data-palette-trigger]` and the close handler prefers whichever trigger is actually on-screen

### Fixed

- `boot-guard.js` used to stop watching for rendered cards after ~12.5 s: if `app.js` landed later than that on a slow connection, the "内容未能加载 / Content failed to load" notice stayed on screen even after the page had rendered. The guard now watches the DOM until the first card appears (`MutationObserver`, with a back-off poll for engines that lack it) and removes the notice the moment content lands. Bumped boot-guard.js v4 and SW cache `mysite-v251`

### Changed

- Home and notes rename: **工作笔记 → 思考随笔** (EN `Working Notes` → `Thinking Notes`). The `section.notes` / `notes.topbarStatus` pairs, the home meta description, the notes.html OG/Twitter descriptions and the generated llms/feed copy change together; `data-i18n` pairs and the `I18N` dictionary stay in lockstep. Bumped app.js v125 and SW cache `mysite-v250`
- Social previews are per page now: 26 committed 1200×630 cards under `public/og/` (home / projects / notes / showcase / about / archive / project shell / note shell + one per project and note slug), and every page's `og:image` / `twitter:image` points at its own card instead of the single site image. `verify-site` fails on a missing or non-1200×630 card, a `twitter:image` that differs, duplicate detail cards, or an orphaned file
- Home layout shift removed: the home sections are filled from `data-list.js` after first paint, so the work list / demo grid / hero console grew and pushed #demos and #notes down. `styles-home.css` now reserves the measured rendered height of `[data-home-projects]`, `[data-home-demos]` and `.hero-console` per breakpoint behind `@media (scripting: enabled)` (no-JS pages keep flowing naturally). Measured CLS: 1440 0.063→0.000, 1024 0.232→0.001, 1920 0.103→0.000, 390/768 0.000→0.000

### Changed

- Showcase page says "three" now: the lead still claimed "两个可直接打开的运行面" while three projects ship a `demoUrl` (XhsGrowthAgent, QuantAgent, UltimateCoders). The static pairs and the `showcase.lead` I18N entry are updated, and `.showcase-grid` uses `repeat(auto-fit, minmax(340px, 1fr))` so the three cards sit in one balanced row at desktop widths instead of leaving an orphan half-row
- Archive intro lead widened to `46rem`: the shared 42ch cap resolves to ~500px in the archive's system font (narrower than the site faces) and wrapped the intro awkwardly
- ≤360px topbar tightened (wordmark 0.72rem, 36px menu button, 34px search, denser language toggle) so brand, menu, search and language fit on one 58px row on 320px-class phones instead of wrapping to two rows

### Changed

- Typography is now one explicit system: `:root` carries the `--type-*` role tokens (display / hero / h2 / h3 / lead / body / label / micro + line heights) and the "Type system" block at the end of `styles.css` applies them. Detail reading copy moves from 18px to 20.3px (project highlights, note points, lens), all card titles share the 1.95rem cap (35.1px), `.title-en` uses `max(0.5em, 0.86rem)` so a mobile card caption is 15.5px instead of 12.6px, and every uppercase label (stack labels, card toplines, statuses, inline links, eyebrow, kickers, note meta) sits at 0.86rem (15.5px). Mobile keeps a 1.04rem reading step for detail body

### Changed

- Finished the reading scale: home work-card summaries and home note summaries now match the library cards at 1.13rem (20.3px; home note summaries were 0.98rem), home note titles use the 1.95rem cap, section summaries and the home hero tagline move to 1.13rem, the about lead to 1.14rem (20.5px), and demo badges/labels lift to 0.76-0.8rem. Mobile keeps its own step (work summary 20.3px, note summary 18.7px, tagline 18.4px) so the phone layout does not turn into a wall of text

### Changed

- Type scale raised to 18px: `html { font-size: 112.5% }` scales the whole rem-based system (the stylesheets ship zero px font sizes) so body copy, cards, labels, archive and footer all read one step larger without touching individual rules. The home hero title's clamp caps at `3.1rem` (55.8px at the new root) because 3.5rem wrapped the one-line title at 1440 and reintroduced the 60px shift; verified 0 horizontal overflow on all pages at 320/360/390/768/1024/1440/1920 in zh/en, and the detail prerender/hydration hero heights still match (CLS 0.000)

### Changed

- Detail pages now ship an entry-specific head in the prerendered HTML: `/p/<slug>.html` (served for `project.html?slug=` / `note.html?slug=`) carries the entry's own `<title>`, description, canonical (`?slug=`), OG/Twitter tags, zh/en hreflang alternates and CreativeWork / BlogPosting JSON-LD. Before this all 18 URLs served the shell's generic "Project — Jamery Wang" title and a canonical without the slug, so no-JS crawlers (and the sitemap/canonical check that exempted `?slug=`) could not tell them apart
- The prerendered detail hero ships both languages and CSS picks one from `[data-lang]`, so English visitors get an English hero (breadcrumb, lead, buttons, meta) before `data.js`/`app.js` land instead of an empty `<main>`; the old `[data-lang="en"] .prerender-hero { display: none }` is gone. Hydration geometry is unchanged in both languages (hero/lead heights match; measured CLS 0.000)

### Changed

- Session replay (`recorder.js`) is now also skipped on low-RAM Chromium devices (`navigator.deviceMemory < 4`, i.e. 2 GB Android phones), which pay its measured ~0.2–0.4 s main-thread parse/exec at 4× CPU for a replay nobody scrubs. No `effectiveType === "3g"` clause was added on purpose: Chrome classifies this site's own 300 ms-RTT cross-border link as 3g, so that would have dropped replay for nearly every real visitor
- Static copy is bilingual in the HTML itself: every `data-i18n` node now carries `<span data-lang-zh>` / `<span data-lang-en>` and CSS shows one from `[data-lang]`, which the head boot script sets before first paint. English visitors get an English nav and hero immediately instead of Chinese that swaps when `app.js` lands, and the swap no longer reflows the page. Cost is 0.2–0.5 KB gzip per page; `npm run check` now fails if the markup drifts from the `I18N` dictionary
- Static text was a hybrid before this: the nav shipped English while the body shipped Chinese, so every visitor saw the wrong language somewhere and then a layout shift when `app.js` replaced all of it
- Home hero is now a two-column stage: the identity copy on the left and a live `signal.log` console on the right carrying the `profile.now` rows, so the 1200px frame is no longer two-thirds empty above the fold. It stacks under the copy below 1080px; between 761–1080px the rows go back to a single line for the full-bleed panel
- Home work list gives the first build a full-width featured row (CTA pill pinned right) with the other two sharing a row beneath it; list height 718px → 398px, page 2910px → 2517px
- Lens is one ruled strip instead of three floating cells; section links are pills; note cards are equal height with the action pinned to the bottom edge
- Home orbs are larger and softer (blur 26 → 46px) and the light theme drops them to 0.3 opacity, so they stop reading as a milky smudge behind the headline
- Footer nav and socials sit in one row on desktop instead of two vertical stacks (desktop footer 285px → 163px, mobile unchanged at the two-column stack)
- The editorial frame widens progressively on large displays (1200px → 1320 from 1600px → 1400 from 1920px), which used to leave ~38% of a 1920 screen as margin. Body copy keeps its own `max-width`, so line length does not grow with the frame

### Fixed

- Listing page titles on projects / notes / showcase were rendering at 0.42em and hollow: the listing subtitle selectors (`body[data-page="..."] .page-title span:not(.page-title-main)`) and the `h1 span` outline rule also matched the bilingual pair spans nested inside `.page-title-main`, so the 93.6px solid line was replaced by a 39.3px outlined one — the real reason those pages read small. The line rules now target direct children only, and the pair spans inherit the title ink instead of the outlined secondary-line treatment (also fixes the no-JS note detail title, which rendered at 0.42em)
- The three listing pages got their reading surface raised to match: card body 1.13rem (20.3px, notes summary was 0.96rem), card titles up a step, the hero eyebrow/meta/lead lifted (20.5px lead), kickers demoted to a real label size, and tags/links/meta raised to 15.5-16.5px

### Fixed

- `archive.html` no longer loads the webfonts: as a no-JS fallback page it now uses the system stack, which removes its 57 KB font download and the font-swap CLS the 18px type scale exposed (0.161 → 0.000 measured under the cold profile; the fallback lead wrapped to three lines and two for Space Grotesk, and the nav buttons changed width)

### Fixed

- The English hero title changed line count when the Syne webfont landed: the metric-override fallback face was tuned from an average advance width and rendered ~25% narrower than Syne for real display strings, so the one-line fallback title became two lines and moved the page 60px (CLS 0.178 on English home visits, measured when the font arrives after first paint — the normal case on the cross-border path). `Syne Fallback` now uses the measured `size-adjust: 121%`; fallback and loaded geometry are identical at 1440 and 390, and English home CLS is 0.030 with the JS-mounted cards as the only residue. Chinese copy never used that face, which is why the drift was invisible before the English static copy shipped
- Light-theme command-palette labels on the active row were still 4.28:1 (the row tints its own background); they use #356000 now (~5.0:1)
- `about.html` rendered its profile title (`data-profile-title`) in hard-coded Chinese even for English visitors before `app.js` landed; it is a static zh/en pair now
- `boot-guard.js` printed the Chinese failure notice first even in the English view; it leads with the visitor's language now (reads `data-lang`)

### Fixed

- English visits reflowed the hero when `app.js` swapped the static Chinese copy into English. Under the cold CDP profile (300 ms RTT / 200 KB/s / 4× CPU) CLS was 0.209 on home and 0.128 on about; with the bilingual markup it is 0.030 and 0.013 (the remainder is the JS-mounted cards), and with `app.js` blocked the English page is readable immediately instead of staying Chinese
- Cold-load layout shift on the home page, 0.247 → 0.057 (`#notes` being pushed by the JS-mounted work cards is the remainder, below the fold and under the "good" threshold). Two causes: `max-width: min(20ch, 100%)` on the h1 resolved against the fallback font and capped the title at 603px until Syne arrived (a 60px reflow across the page), and the vertically centred signal console moved its own top by 83px when `app.js` injected its rows — it is now top-aligned
- WebKit-prefixed aliases for the decorative masks and the mobile-menu blur: Safari before 15.4 rendered the `body::before` grid edge-to-edge instead of fading out, and before 18 lost the mobile menu's backdrop blur
- Three hover states painted on touch and stayed painted after a tap: the "all" pill, the featured CTA pill, and the light-theme signal-row title

## [1.2.4] - 2026-11-01

### Added

- Prerendered detail pages: `public/p/<slug>.html` carries the hero in HTML and nginx serves it for the same `?slug=` URL, so the LCP element paints before the JS bundle and the content is visible without JavaScript (hidden for the English view to avoid a language flash)
- Language-aware URLs: `?lang=en` renders the English view (boot script reads it first), canonical/`og:url`/`hreflang` follow the active language, and the address bar is updated on toggle so a copied link keeps its language
- Hover/focus-intent prefetch of same-origin HTML shells (skips Save-Data, external and new-tab links)
- Service-worker navigation preload and cross-document view transitions (progressive, Chrome 126+)

### Fixed

- Service worker failed to install on the VPS because `./404.html` (an internal nginx location that returns 404) was in the precache list; removed it and documented the 200-only rule. Offline unknown URLs now fall back to the cached index.
- Offline project/note detail URLs (`?slug=`) now fall back to their cached HTML shell so the client router still renders the entry instead of the home page.
- GitHub Pages mirror via Actions (`https://jameryw.github.io/MySite/`), canonical URLs stay on the VPS
- Print stylesheet for project/note detail pages (chrome hidden, external URLs expanded, A4-friendly)
- Author meta, IndieWeb `rel="me"` links, `twitter:site`/`twitter:creator`, `og:image:type` on every page
- `sourcePrivate` handling: private-repo projects link to the public repos tab instead of a 404

- i18n zh/en dictionaries now verified for key parity and reference resolution in `npm run check` / CI; 24 dead keys removed (201 remain, all referenced)
- Session replay (186 KB) is skipped for `Save-Data` and 2g/slow-2g visitors

### Changed

- Font preloads removed entirely (they competed with the render-blocking CSS): cold FCP/LCP 2588 → 1944 ms on the live cross-border path, CLS 0.0002 → 0.016 (still "good")
- `data.js` split for delivery: listings load the generated `data-list.js` (5.5 KB gzip instead of 21.9 KB, −75%), detail shells keep the full file
- `styles.css` split into shared + `styles-home.css` + `styles-about.css`: the six pages that need neither now ship 21.6 KB gzip of blocking CSS instead of 26.5 KB (−18%), home 24.2 KB, about 26.0 KB (computed styles verified identical on all 9 pages)
- HTML is served with `Cache-Control: max-age=60` (repeat navigations ~2× faster; `sw.js` stays no-cache)
- Skip link is visible on focus and now moves focus to `<main>`; detail pages no longer steal the first Tab
- Command palette is a proper dialog (role/aria-modal/combobox/listbox/aria-activedescendant) with focus return
- About ID-card reserves its chip rows, dropping CLS from 0.0593 to ≤0.0147
- Print CSS no longer prints internal URLs or navigation sections
- Cache bump: `app.js?v=90`, `data.js?v=44`, `styles.css?v=131`, SW `mysite-v164`

## [1.2.3] - 2026-11-01

### Added

- `/.well-known/security.txt` (contact + expiry) served as `text/plain`
- Response-level `Content-Security-Policy` header that mirrors each page's meta policy and adds `frame-ancestors 'none'`, `base-uri`, `form-action`, `object-src`
- Runtime `ItemList` JSON-LD on the projects / notes / showcase listings

### Changed

- Harden HTTPS server blocks with HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`
- Re-sync `deploy/nginx.conf` with the running VPS (log format, legacy route cleanup)
- Preload `data.js` + `app.js` and mark them `fetchpriority="high"`

## [1.2.2] - 2026-11-01

### Added

- Real `date` / `updated` fields for all projects and notes, feeding RSS `pubDate`, JSON-LD dates and sitemap `lastmod`
- 404 page gains Notes/About actions and a proper footer nav; archive is linked from every footer
- Skip links on the 404 and static archive pages

### Changed

- Compact prev/next pager with direction cues, capped at 760px for single-sibling pagers
- Metadata separators render on the following item so wrapped rows never end with a dangling `·`
- Showcase heading uses the shared `page-title-main` structure
- Home outline subtitle scales to 0.7em (EN one line at every desktop width); home summaries cap at 78ch
- Removed 67 dead CSS rules (~7.5 KB) and the dead `fitProjectHeroTitle` fitter

## [1.2.1] - 2026-11-01

### Added

- SEO/GEO surface generated from `data.js`: `llms.txt`, `llms-full.txt`, `feed.xml`, JS-free `archive.html`, `sitemap.xml` (with lastmod)
- `robots.txt` explicitly allows major AI crawlers; RSS discovery links on every page
- Per-page titles/descriptions, `og:locale` alternates, and richer JSON-LD (`WebSite`/`Person`, `ProfilePage`, `CollectionPage` + `BreadcrumbList`, runtime `CreativeWork`/`BlogPosting` + breadcrumbs)
- Visible breadcrumbs on detail pages; soft-404 `noindex` for invalid slugs; `noindex` on 404
- `npm run gen:seo` + CI freshness check so generated assets can never go stale

## [1.2.0] - 2026-11-01

### Added

- Production deploy pipeline for the VPS (`npm run deploy`, `npm run deploy:nginx`) with backups and version verification
- CI `Checks` workflow for CSP hashes, cache versions, SW keys, refs and sitemap coverage

### Changed

- Rebuild the About page as a two-column hero with an ID card, Now Building timeline, and working profile
- Site-wide polish: light-theme contrast tokens and neon CTA, sticky topbar, mobile gutter/typography, section-head alignment, filter tap targets + live result counts, footer grouping
- Above-the-fold reveals paint instantly (note-detail LCP 1092ms → 252ms locally)
- Fix mobile right-edge overflow at 421–488px and 320–430px
- Move production from GitHub Pages to the VPS nginx host; CSP hash recomputed for the boot script

## [1.1.2] - 2026-10-17

### Changed

- Refresh XhsGrowthAgent and UltimateCoders project copy to match current Kernel / DAG / memory progress
- Rebuild About page as a brand-first single-column hero with a Now Building section
- Remove redundant Profile Pulse / dual taglines; align home copy away from prompt-native conflict
- Tighten projects / showcase section wording and Now Building card hierarchy
- Deduplicate About working profile, shorten home focus copy, and make note-card meta less repetitive
- Tighten nav gap, section-head view-all grouping, and hero-to-section rhythm
- Localize notes/project detail chrome, shorten highlight titles, and color note status pills by kind
- Improve hero text wrapping and detail-page section rhythm
- Ship site-wide ZH/EN bilingual switching (`site-lang`); keep product keywords in English
- Add project `summaryEn` / `overviewEn` / `highlightsEn` mirrors and chrome `data-i18n` coverage
- Keep language toggle outside the mobile hamburger; translate footers; search both locales in ⌘K
- Drop duplicate in-page lang toggles; bilingualize ⌘K group labels and projects indexed count
- Fix ZH card chrome (`查看详情` / `打开演示`); bilingual 404 with shared site-lang
- Platform-aware palette shortcut (Ctrl+K / ⌘K); cluster mobile lang+socials; unify EN CTA casing
- Align project/note `outputs[]` 1:1 with highlights/bullets so detail highlight footers stay on-topic
- Localize project detail signal panel + section kickers; capitalize EN highlight bodies after colon split
- Normalize highlight titles to labeled splits; bilingualize About signal strip and detail not-found titles
- Keep project detail titles wrapping inside the hero column so they no longer cover the signal panel
- Scale long detail titles and soft-break CamelCase at token boundaries instead of mid-word wraps
- Fit long detail titles to one line beside the signal panel; use muted subtitle instead of outline stroke
- Raise hamburger topbar to 980px and keep nav/brand/status on one line to stop Chinese labels stacking
- Rebalance desktop topbar so nav sits after the brand; keep home/about name on one line
- Keep note-card `N# / Label` on one line; bilingualize listing signal chrome; ease Notes/Showcase hero wraps
- Localize footer nav links, topbar status pills, footer meta lines, and back-to-top label
- Grid-align project highlight cards; soft-break arrow/path copy; even About Now cards; bilingual 404 chrome
- Align N12 `outputs[]` 1:1 with bullets; use localized note titles in document meta; ease signal-panel wraps and topbar-end spacing
- Soften light-theme label glow; harden note-card `N# / Label` ellipsis
- Clean note-facts borders at 2-col / 1-col breakpoints; horizontal-scroll filter pills on narrow screens
- Light-theme hamburger drawer, filter-pill active, and palette hover/kbd contrast
- Drop detail pager empty spacer; flex-align related/pager footers; About Now stays 2-col until 760
- Replace dead listing “view source” chrome with open-detail; localize palette GitHub row
- Fix light-theme detail subtitles, scroll-progress track, panel/footer/back-to-top borders
- Scope pager hover to dual-column desktop; auto-fill highlight grid; relax mobile highlight min-heights
- Showcase/related status as meta (not fake CTA); unclip home focus to 3 lines; hide EN tagline duplicate
- Wire topbar/section aria labels through site-lang; drop mobile focus max-height clip
- Drop duplicate detail reading-progress bar; compact signal panels site-wide on mobile
- Soften About Now / related light borders; fix About contact overflow; tighten note overview rhythm
- Compact project listing cards on mobile; palette uses safe-area + dvh on narrow screens
- 404 gains theme toggle + aria i18n via notfound.js
- Cache bump: `styles.css?v=111`, `app.js?v=71`, `data.js?v=42`, Service Worker `mysite-v138`

## [1.0.0] - 2026-05-31

### Added

- Homepage with hero, about, work, notes, activity, and contact sections
- Data-driven rendering from `data.js` — projects and notes render automatically
- Project and note detail pages via `?slug=` query parameters
- Dark and light theme toggle with CSS custom properties
- Command palette (`⌘K`) for global search
- Scroll-reveal animations with IntersectionObserver
- Parallax orb movement on pointer move
- Terminal typing animation on homepage
- PWA support with service worker and web app manifest
- Responsive design (980px / 760px breakpoints)
- Custom 404 page
- SEO: sitemap.xml, robots.txt, structured data (JSON-LD), Open Graph tags
- Featured projects: XhsGrowthAgent, QuantAgent
- Notes: Why Agents Matter, Prototype First, Interface as Signal, Prompt Engineering Is Evolving, Build In Public
