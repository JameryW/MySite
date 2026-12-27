#!/usr/bin/env node
/**
 * Generate the machine-readable SEO / GEO surface from data.js:
 *
 *   public/llms.txt        compact index for LLM crawlers (llmstxt.org)
 *   public/llms-full.txt   the whole site content as plain markdown
 *   public/feed.xml        RSS 2.0 feed for the notes
 *   public/archive.html    static, JS-free index of every project & note
 *   public/sitemap.xml     canonical URLs derived from data.js + static pages
 *
 * Content lives only in data.js — these files are derived artifacts. Re-run:
 *   npm run gen:seo          (rewrite)
 *   npm run gen:seo -- --check   (CI: fail when stale)
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const SITE = "https://www.jameryw.dev";
const CHECK = process.argv.includes("--check");

/* ── Load content (data.js writes window.siteData) ── */
const sandbox = { window: {} };
runInNewContext(readFileSync(join(PUBLIC, "data.js"), "utf8"), sandbox, { filename: "data.js" });
const data = sandbox.window.siteData;
const profile = data.profile || {};
const projects = data.projects || [];
const notes = data.notes || [];

const esc = (value) =>
  String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
const oneLine = (value) => String(value || "").replace(/\s+/g, " ").trim();

/* Reuse the exact cache-busted asset URLs the pages ship with. */
const indexHtml = readFileSync(join(PUBLIC, "index.html"), "utf8");
const stylesHref = `./styles.css${(indexHtml.match(/styles\.css(\?v=\d+)/) || [])[1] || ""}`;

const projectUrl = (project) => `${SITE}/project.html?slug=${project.slug}`;
const noteUrl = (note) => `${SITE}/note.html?slug=${note.slug}`;

const focus = Array.isArray(profile.focus) ? profile.focus : [];
const socials = [
  ["GitHub", profile.github].filter(Boolean),
  ["X", "https://x.com/JameryWang"],
  ["小红书 / Xiaohongshu", "https://xhslink.com/m/5WfdZrtFi4K"],
  ["Email", "mailto:jameryw@gmail.com"]
];

const siteSummary =
  "Jamery Wang is an AI-native builder based in Hangzhou, building agent kernels, layered memory, and observable execution surfaces (Kernel runtime, LangGraph, DAG, hy-memory). The site collects project case studies, essays, and live demos in Chinese with an English toggle.";

/* ── llms.txt ── */
const llms = [
  "# Jamery Wang — Personal Site",
  "",
  `> ${siteSummary}`,
  "",
  `Canonical: ${SITE}`,
  "Languages: Chinese (primary), English (site-wide toggle via localStorage `site-lang`)",
  `Machine-readable: ${SITE}/llms-full.txt (full text) · ${SITE}/feed.xml (essays RSS) · ${SITE}/archive.html (static index) · ${SITE}/sitemap.xml`,
  "",
  "## Profile",
  "",
  `- Name: ${profile.name}`,
  `- Title: ${profile.title} / ${profile.titleEn}`,
  `- Base: ${profile.base}`,
  `- Status: ${profile.status}`,
  `- Focus: ${focus.join(", ")}`,
  ...socials.map(([label, url]) => `- ${label}: ${url}`),
  "",
  "## Now building",
  "",
  ...(profile.now || []).map((item) => `- ${item.title} (${item.when}): ${oneLine(item.beatEn || item.beat)}`),
  "",
  "## Pages",
  "",
  `- [Home](${SITE}/) — featured projects and essays`,
  `- [Projects](${SITE}/projects.html) — all ${projects.length} projects`,
  `- [Essays](${SITE}/notes.html) — ${notes.length} essays on agent engineering and build-in-public`,
  `- [Showcase](${SITE}/showcase.html) — runnable demos`,
  `- [About](${SITE}/about.html) — profile, latest progress, entry points`,
  `- [Archive](${SITE}/archive.html) — static text index of everything`,
  "",
  "## Projects",
  "",
  ...projects.map(
    (project) =>
      `- [${project.title}](${projectUrl(project)}) — ${project.label} · ${project.status}${project.date ? ` · ${project.date}` : ""}. ${oneLine(
        project.summaryEn || project.summary
      )}`
  ),
  "",
  "## Essays",
  "",
  ...notes.map(
    (note) =>
      `- [${note.titleEn || note.title}](${noteUrl(note)}) — ${note.label} · ${note.timeframe}${note.date ? ` · ${note.date}` : ""}. ${oneLine(
        note.summaryEn || note.summary
      )}`
  ),
  ""
].join("\n");

/* ── llms-full.txt ── */
const mdList = (items, fallback) =>
  items && items.length ? items.map((item) => `- ${oneLine(item)}`).join("\n") : `- ${fallback}`;

const llmsFull = [
  "# Jamery Wang — full site content",
  "",
  `> ${siteSummary}`,
  "",
  `Canonical: ${SITE} · Languages: zh (primary) + en · Generated from public/data.js`,
  "",
  "## Profile",
  "",
  `- Name: ${profile.name}`,
  `- Title: ${profile.title}`,
  `- Title (EN): ${profile.titleEn}`,
  `- Base: ${profile.base}`,
  `- Status: ${profile.status}`,
  `- Focus: ${focus.join(", ")}`,
  ...socials.map(([label, url]) => `- ${label}: ${url}`),
  "",
  "## Now building",
  "",
  ...(profile.now || []).map(
    (item) => `- **${item.title}** (${item.when}): ${oneLine(item.beat)}\n  EN: ${oneLine(item.beatEn)}`
  ),
  "",
  "## Projects",
  "",
  ...projects.map((project) =>
    [
      `### ${project.title} (${project.code} / ${project.label})`,
      "",
      `URL: ${projectUrl(project)}`,
      `Status: ${project.status} · Timeframe: ${project.timeframe} · Role: ${project.role}`,
      project.date ? `Published: ${project.date} · Updated: ${project.updated || project.date}` : "",
      `Stack: ${(project.stack || []).join(", ")}`,
      "",
      `Summary: ${oneLine(project.summary)}`,
      `Summary (EN): ${oneLine(project.summaryEn)}`,
      "",
      `Overview: ${oneLine(project.overview)}`,
      "",
      `Overview (EN): ${oneLine(project.overviewEn)}`,
      "",
      "Highlights:",
      mdList(project.highlights || [], "(none)"),
      "",
      "Highlights (EN):",
      mdList(project.highlightsEn || [], "(none)"),
      "",
      "Outputs:",
      mdList(project.outputs || [], "(none)"),
      ""
    ].join("\n")
  ),
  "## Essays",
  "",
  ...notes.map((note) =>
    [
      `### ${note.code} / ${note.label} — ${note.title}`,
      "",
      `URL: ${noteUrl(note)}`,
      `Title (EN): ${note.titleEn} · Detail: ${note.detailTitle} / ${note.detailTitleEn}`,
      `Status: ${note.status} · Timeframe: ${note.timeframe} · Meta: ${oneLine(note.meta)}`,
      note.date ? `Published: ${note.date} · Updated: ${note.updated || note.date}` : "",
      "",
      `Summary: ${oneLine(note.summary)}`,
      `Summary (EN): ${oneLine(note.summaryEn)}`,
      "",
      `Overview: ${oneLine(note.overview)}`,
      "",
      `Overview (EN): ${oneLine(note.overviewEn)}`,
      "",
      "Bullets:",
      mdList(note.bullets || [], "(none)"),
      "",
      "Bullets (EN):",
      mdList(note.bulletsEn || [], "(none)"),
      "",
      `Lens: ${note.lens} / ${note.lensZh}`,
      "",
      "Related projects:",
      mdList(
        (note.relatedProjects || []).map((slug) => {
          const related = projects.find((project) => project.slug === slug);
          return related ? `${related.title} — ${projectUrl(related)}` : slug;
        }),
        "(none)"
      ),
      ""
    ].join("\n")
  )
].join("\n");

/* ── feed.xml (essays, newest first by updated/date) ── */
const rfc822 = (isoDate) => new Date(`${isoDate}T00:00:00Z`).toUTCString();
const maxUpdated = [...projects, ...notes]
  .map((entry) => entry.updated || entry.date)
  .filter(Boolean)
  .sort()
  .pop();

const sortedFeedNotes = [...notes].sort((a, b) =>
  String(b.updated || b.date || "").localeCompare(String(a.updated || a.date || ""))
);

const feedItems = sortedFeedNotes.map((note) => {
  const link = noteUrl(note);
  return [
    "    <item>",
    `      <title>${esc(`${note.code} / ${note.label} — ${note.title}`)}</title>`,
    `      <link>${esc(link)}</link>`,
    `      <guid isPermaLink="true">${esc(link)}</guid>`,
    (note.updated || note.date) ? `      <pubDate>${rfc822(note.updated || note.date)}</pubDate>` : "",
    `      <description>${esc(oneLine(note.summaryEn || note.summary))}</description>`,
    `      <category>${esc(note.label)}</category>`,
    "    </item>"
  ].filter(Boolean).join("\n");
});

const feed = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
  "  <channel>",
  "    <title>Jamery Wang — Essays</title>",
  `    <link>${SITE}/notes.html</link>`,
  "    <description>Essays on Agent engineering, kernels, memory, and build-in-public.</description>",
  "    <language>zh-cn</language>",
  maxUpdated ? `    <lastBuildDate>${rfc822(maxUpdated)}</lastBuildDate>` : "",
  `    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />`,
  ...feedItems,
  "  </channel>",
  "</rss>",
  ""
].join("\n");

/* ── archive.html (static, no JS) ──
   The page is genuinely bilingual: static text carries data-lang pairs, and
   the head boot script already sets [data-lang] before first paint, so
   ?lang=en shows English rather than flipping html lang while the copy stays
   Chinese. It also gives the page the landmarks it lacked (header / main /
   footer were all inside one <main>). */
const bi = (zh, en) => `<span data-lang-zh>${esc(zh)}</span><span data-lang-en>${esc(en)}</span>`;
const stamp = (entry) => entry.updated || entry.date || "";

const projectItems = projects
  .map(
    (project) => `        <li class="archive-item">
          <p class="archive-kicker">${esc(project.code)} / ${esc(project.label)} · ${esc(project.status)}${stamp(project) ? ` · ${esc(stamp(project))}` : ""}</p>
          <h3><a href="./project.html?slug=${esc(project.slug)}">${esc(project.title)}</a></h3>
          <p>${bi(oneLine(project.summary), oneLine(project.summaryEn))}</p>
        </li>`
  )
  .join("\n");

const noteItems = notes
  .map(
    (note) => `        <li class="archive-item">
          <p class="archive-kicker">${esc(note.code)} / ${esc(note.label)} · ${esc(note.timeframe)}${stamp(note) ? ` · ${esc(stamp(note))}` : ""}</p>
          <h3><a href="./note.html?slug=${esc(note.slug)}">${bi(note.title, note.titleEn || note.title)}</a></h3>
          <p>${bi(oneLine(note.summary), oneLine(note.summaryEn))}</p>
        </li>`
  )
  .join("\n");

const demoItems = projects
  .filter((project) => project.demoUrl)
  .map(
    (project) =>
      `        <li class="archive-item"><h3><a href="${esc(project.demoUrl)}" target="_blank" rel="noreferrer">${
        esc(project.title)
      }</a></h3><p>${esc(project.demoUrl)}</p></li>`
  )
  .join("\n");

const archiveIntroZh =
  '无需 JavaScript 的静态索引：全部项目、随笔和在线演示。机器可读版本见 ' +
  '<a href="./llms.txt">llms.txt</a>、<a href="./llms-full.txt">llms-full.txt</a> 与 ' +
  '<a href="./feed.xml">feed.xml</a>。';
const archiveIntroEn =
  'A JavaScript-free static index of every project, essay, and live demo. ' +
  'Machine-readable versions: <a href="./llms.txt">llms.txt</a>, ' +
  '<a href="./llms-full.txt">llms-full.txt</a>, and <a href="./feed.xml">feed.xml</a>.';

const archive = `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>站点索引 / Site Archive — Jamery Wang</title>
    <meta name="description" content="Jamery Wang 站点的静态纯文本索引：全部项目、随笔与在线演示，无需 JavaScript 即可阅读。" />
    <meta name="author" content="Jamery Wang" />
    <link rel="icon" type="image/svg+xml" href="./favicon-v2.svg" />
    <link rel="canonical" href="${SITE}/archive.html" />
    <link rel="alternate" hreflang="zh-CN" href="${SITE}/archive.html" />
    <link rel="alternate" hreflang="en" href="${SITE}/archive.html?lang=en" />
    <link rel="alternate" hreflang="x-default" href="${SITE}/archive.html" />
    <meta property="og:title" content="站点索引 / Site Archive — Jamery Wang" />
    <meta property="og:description" content="Static text index of every project, essay, and live demo on jameryw.dev." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${SITE}/archive.html" />
    <meta property="og:site_name" content="Jamery Wang" />
    <meta property="og:image" content="${SITE}/og/archive.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="站点索引 / Site Archive — Jamery Wang" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@JameryWang" />
    <meta name="twitter:creator" content="@JameryWang" />
    <meta name="twitter:title" content="站点索引 / Site Archive — Jamery Wang" />
    <meta name="twitter:description" content="Static text index of every project, essay, and live demo on jameryw.dev." />
    <meta name="twitter:image" content="${SITE}/og/archive.jpg" />
    <meta name="twitter:image:alt" content="站点索引 / Site Archive — Jamery Wang" />
    <meta name="theme-color" content="#070b12" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'sha256-yZaHdyosb50gv0P/kkM/t/eQ2NQTVs2sLCZenzcMU7s='; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:;" />
    <script>try{if(localStorage.getItem("theme")==="light"){document.documentElement.setAttribute("data-theme","light");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#f5f1e9")}}catch(e){}try{var Q=new URLSearchParams(location.search).get("lang");var L=(Q==="en"||Q==="zh")?Q:(localStorage.getItem("site-lang")||localStorage.getItem("notes-lang"));if(L==="en"||L==="zh"){document.documentElement.setAttribute("data-lang",L);document.documentElement.lang=L==="en"?"en":"zh-CN";if(Q==="en"||Q==="zh"){localStorage.setItem("site-lang",Q)}}}catch(e){}setTimeout(function(){var el=document.querySelector(".page-loader");if(el&&!el.classList.contains("loaded"))el.classList.add("is-slow")},480);setTimeout(function(){var el=document.querySelector(".page-loader");if(el)el.classList.add("loaded")},2400);</script>
    <link rel="stylesheet" href="${stylesHref}" />
    <link rel="alternate" type="application/rss+xml" title="Jamery Wang — Essays" href="./feed.xml" />
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Site Archive — Jamery Wang",
      "url": "${SITE}/archive.html",
      "isPartOf": { "@type": "WebSite", "name": "Jamery Wang", "url": "${SITE}" },
      "description": "Static text index of every project, essay, and live demo on jameryw.dev."
    }
    </script>
  </head>
  <body data-page="archive">
    <a class="skip-link" href="#main-content">${bi("跳到主要内容", "Skip to content")}</a>
    <div class="site-frame archive-page">
      <header class="archive-head">
        <p class="eyebrow">${bi("索引 / Index", "Index / Site archive")}</p>
        <h1>Site Archive</h1>
        <p class="page-lead"><span data-lang-zh>${archiveIntroZh}</span><span data-lang-en>${archiveIntroEn}</span></p>
        <nav class="archive-actions" aria-label="站点导航">
          <a class="button secondary" href="./index.html">${bi("首页", "Home")}</a>
          <a class="button secondary" href="./projects.html">${bi("项目", "Projects")}</a>
          <a class="button secondary" href="./showcase.html">${bi("Showcase", "Showcase")}</a>
          <a class="button secondary" href="./notes.html">${bi("随笔", "Essays")}</a>
          <a class="button secondary" href="./about.html">${bi("关于", "About")}</a>
        </nav>
      </header>
      <main id="main-content" tabindex="-1">
        <section class="section archive-section" aria-labelledby="archive-projects">
          <h2 id="archive-projects">${bi("项目", "Projects")}</h2>
          <ul class="archive-list">
${projectItems}
          </ul>
        </section>
        <section class="section archive-section" aria-labelledby="archive-notes">
          <h2 id="archive-notes">${bi("随笔", "Essays")}</h2>
          <ul class="archive-list">
${noteItems}
          </ul>
        </section>
        <section class="section archive-section" aria-labelledby="archive-demos">
          <h2 id="archive-demos">${bi("在线演示", "Live demos")}</h2>
          <ul class="archive-list">
${demoItems}
          </ul>
        </section>
      </main>
      <footer class="archive-footer">
        <p>Jamery Wang · ${esc(profile.base)} · <a href="./index.html">jameryw.dev</a></p>
        <p><a href="./feed.xml">RSS</a> · <a href="./llms.txt">llms.txt</a> · <a href="./llms-full.txt">llms-full.txt</a> · <a href="./sitemap.xml">sitemap.xml</a></p>
      </footer>
    </div>
  </body>
</html>
`;

/* ── sitemap.xml (deterministic: no volatile lastmod) ── */
const entry = (loc, changefreq, priority, lastmod) =>
  `  <url>\n    <loc>${SITE}/${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  entry("", "weekly", "1.0"),
  entry("projects.html", "weekly", "0.8"),
  entry("notes.html", "weekly", "0.8"),
  entry("showcase.html", "weekly", "0.7"),
  entry("about.html", "monthly", "0.6"),
  entry("archive.html", "monthly", "0.5"),
  ...projects.map((project) =>
    entry(`project.html?slug=${project.slug}`, "monthly", "0.6", project.updated || project.date)
  ),
  ...notes.map((note) => entry(`note.html?slug=${note.slug}`, "monthly", "0.6", note.updated || note.date)),
  "</urlset>",
  ""
].join("\n");

/* ── Prerendered detail pages (LCP + crawlable head) ──
   Both detail pages are JS-rendered shells, so the largest contentful paint
   waits for data.js + app.js. For every slug we emit a copy of the shell with
   the hero already in the HTML; nginx serves it via try_files for the same
   /project.html?slug= URL, so the URL space does not change. app.js still
   renders the full page on top of it.

   The copy also carries the entry's own <title>, description, canonical,
   OG/Twitter tags, hreflang alternates and JSON-LD: before this the shell's
   generic "Project — Jamery Wang" head was served for all 18 URLs, and the
   canonical pointed at project.html without the slug. The hero text ships in
   both languages and CSS picks one from [data-lang], exactly like the static
   pages, so English visitors get an English hero before app.js lands instead
   of an empty <main>. */
const softBreak = (title) => esc(title).replace(/([a-z0-9])([A-Z])/g, "$1<wbr>$2");
const heroTitleClass = (title) => {
  const len = String(title || "").length;
  if (len > 18) return "page-title is-long";
  if (len > 12) return "page-title is-medium";
  return "page-title";
};

const githubIcon =
  '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style="vertical-align:-3px;margin-right:6px;" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>';

/* The chrome strings come from app.js's I18N block (single source of truth),
   so the prerendered hero cannot drift from what app.js renders on hydration. */
const appSource = readFileSync(join(PUBLIC, "app.js"), "utf8");
const i18nBlock = (name) => {
  const start = appSource.indexOf(`${name}: {`);
  const from = appSource.indexOf("{", start);
  let depth = 0;
  let end = -1;
  let inString = false;
  let escaped = false;
  for (let i = from; i < appSource.length; i += 1) {
    const ch = appSource[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  const dict = {};
  const body = appSource.slice(from, end + 1);
  for (const match of body.matchAll(/"((?:[^"\\]|\\.)+)"\s*:\s*("(?:[^"\\]|\\.)*")/g)) {
    dict[JSON.parse(`"${match[1]}"`)] = JSON.parse(match[2]);
  }
  return dict;
};
const I18N = { zh: i18nBlock("zh"), en: i18nBlock("en") };
const pair = (zh, en) => `<span data-lang-zh>${esc(zh)}</span><span data-lang-en>${esc(en)}</span>`;
const pairKey = (key) => pair(I18N.zh[key], I18N.en[key]);

const personRef = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: "Jamery Wang",
  url: `${SITE}/`
};
const breadcrumbJsonLd = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, item], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item
  }))
});

const projectHero = (project) => {
  const overview = oneLine(project.overview);
  const sourceHref = project.sourcePrivate
    ? "https://github.com/jameryw?tab=repositories"
    : project.href;
  const sourceLabel = pairKey(project.sourcePrivate ? "cta.viewPrivateSource" : "cta.viewSource");
  const sourceButton = `<a class="button ${project.demoUrl ? "secondary" : "primary"}" href="${esc(sourceHref)}" target="_blank" rel="noreferrer">${githubIcon}${sourceLabel}</a>`;
  const actionBits = project.demoUrl
    ? [
        `    <a class="button primary" href="${esc(project.demoUrl)}" target="_blank" rel="noreferrer">${pairKey("cta.tryDemo")}</a>`,
        `    ${sourceButton}`
      ]
    : [`    ${sourceButton}`];
  actionBits.push(`    <a class="button secondary" href="./projects.html">${pairKey("cta.backProjects")}</a>`);
  const stackLine = Array.isArray(project.stack) && project.stack.length
    ? `  <div class="detail-stack">${staticTagList(project.stack, 6)}</div>`
    : null;
  const hasPreview = Boolean(project.preview && project.demoUrl);
  const copyLines = [
    `  <nav class="detail-breadcrumb" aria-label="${esc(I18N.zh["aria.breadcrumb"])}">`,
    `    <a href="./index.html">${pairKey("nav.home")}</a><span aria-hidden="true">/</span>`,
    `    <a href="./projects.html">${pairKey("nav.projects")}</a><span aria-hidden="true">/</span>`,
    `    <span aria-current="page">${esc(project.title)}</span>`,
    '  </nav>',
    `  <p class="eyebrow">${esc(project.label)} / ${esc(project.status)}</p>`,
    `  <h1 class="${heroTitleClass(project.title)}">${softBreak(project.title)}<span>${esc(project.detailTitle)}</span></h1>`,
    `  <p class="page-lead">${pair(overview, oneLine(project.overviewEn) || overview)}</p>`,
    `  <p class="listing-hero-meta detail-hero-meta" aria-label="${esc(I18N.zh["detail.signal"])}">`,
    `    <span>${esc(project.role)}</span>`,
    project.updated
      ? `    <span>${pair(`${I18N.zh["meta.updated"]} ${project.updated}`, `${I18N.en["meta.updated"]} ${project.updated}`)}</span>`
      : null,
    '  </p>',
    stackLine,
    '  <div class="page-actions">',
    ...actionBits,
    '  </div>'
  ].filter((line) => line != null);
  const previewStage = hasPreview
    ? [
        `  <a class="detail-preview-stage" href="${esc(project.demoUrl)}" target="_blank" rel="noreferrer" aria-label="${esc(project.title)} — ${esc(I18N.zh["demo.shotAlt"])}">`,
        `    <span class="demo-bar" aria-hidden="true"><i></i><i></i><i></i><span class="demo-host">${esc(demoHost(project.demoUrl))}</span></span>`,
        ...previewShotLines(project, { alt: `${project.title} — ${I18N.zh["demo.shotAlt"]}`, priority: true }).map((line) => `    ${line}`),
        '  </a>'
      ]
    : [];
  if (hasPreview) {
    return [
      '<section class="page-hero has-preview">',
      '  <div class="detail-hero-copy">',
      ...copyLines.map((line) => `  ${line}`),
      '  </div>',
      ...previewStage,
      '</section>'
    ].join("\n      ");
  }
  return ['<section class="page-hero">', ...copyLines, '</section>'].join("\n      ");
};

/* Mirror public/app.js noteReadMinutes so the prerendered hero doesn't
   jump when app.js hydrates the meta strip. */
const noteReadMinutes = (note) => {
  const text = [note.overview, note.lensZh || note.lens, ...(note.bullets || [])].join(" ");
  const cjk = (text.match(/[\u4e00-\u9fff\uf900-\ufaff]/g) || []).length;
  const words = (text.match(/[A-Za-z0-9']+/g) || []).length;
  return Math.max(1, Math.ceil(cjk / 400 + words / 200));
};

/* ── notes.html: prerendered essays index ──
   The index used to be rendered only by app.js, which made the lead panel the
   listing's LCP element but delayed it until data-list.js + app.js had
   downloaded. The generator now writes the same markup the client renders
   between two markers, with bilingual pairs and WITHOUT `.reveal` so pre-JS
   and no-JS visitors see the whole index; app.js re-renders the block with
   `.reveal` on boot. `npm run check` fails when the block drifts from data.js. */
const notesIndexStart = "<!-- gen:essay-index start -->";
const notesIndexEnd = "<!-- gen:essay-index end -->";
const notesIndexIndent = " ".repeat(12);

const noteIndexHref = (note) => `./note.html?slug=${note.slug}`;
const noteIndexCodeLine = (note) =>
  [note.code || "Essay", note.label].filter(Boolean).map((part) => esc(part)).join(" / ");

const staticEssayLead = (note) => {
  const summary = oneLine(note.summary);
  const summaryEn = oneLine(note.summaryEn) || summary;
  const stamp = note.updated || note.date || "";
  const titleEn = note.titleEn || note.title;
  const lensZh = note.lensZh || note.lens || "";
  const lensEn = note.lens || lensZh;
  return [
    `<a class="essay-lead" href="${noteIndexHref(note)}">`,
    `  <div class="essay-lead-main">`,
    `    <p class="essay-lead-top">`,
    `      <span class="essay-lead-flag">${pairKey("essays.featured")}</span>`,
    `      <span class="essay-lead-code stack-label">${noteIndexCodeLine(note)}</span>`,
    stamp ? `      <span class="essay-lead-date">${esc(stamp)}</span>` : null,
    `    </p>`,
    `    <h2 class="essay-lead-title">${pair(note.title, titleEn)}${
      note.titleEn ? `<span class="title-en">${esc(note.titleEn)}</span>` : ""
    }</h2>`,
    `    <p class="essay-lead-summary">${pair(summary, summaryEn)}</p>`,
    `  </div>`,
    lensZh
      ? `  <blockquote class="essay-lead-lens"><span class="essay-lead-lens-label">${pairKey("detail.lens")}</span><p>${pair(
          lensZh,
          lensEn
        )}</p></blockquote>`
      : null,
    `  <span class="essay-lead-cta">${pairKey("cta.readNote")} <span aria-hidden="true">→</span></span>`,
    `</a>`
  ]
    .filter((line) => line != null)
    .join("\n");
};

const staticEssayRow = (note) => {
  const summary = oneLine(note.summary);
  const summaryEn = oneLine(note.summaryEn) || summary;
  const stamp = note.updated || note.date || "";
  const titleEn = note.titleEn || note.title;
  const builds = Array.isArray(note.relatedProjects) ? note.relatedProjects.length : 0;
  const read = noteReadMinutes(note);
  return [
    `<a class="essay-row" href="${noteIndexHref(note)}">`,
    `  <p class="essay-row-code">${esc(note.code || "")}</p>`,
    `  <div class="essay-row-main">`,
    `    <h3>${pair(note.title, titleEn)}${
      note.titleEn ? `<span class="title-en">${esc(note.titleEn)}</span>` : ""
    }</h3>`,
    `    <p class="essay-row-summary">${pair(summary, summaryEn)}</p>`,
    `  </div>`,
    `  <p class="essay-row-meta">${
      note.label ? `<span class="essay-row-label stack-label">${esc(note.label)}</span>` : ""
    }${stamp ? `<span>${esc(stamp)}</span>` : ""}<span>${pair(`${read} 分钟`, `${read} min`)}</span>${
      builds
        ? `<span>${pair(`${builds} 关联`, `${builds} ${builds === 1 ? "build" : "Builds"}`)}</span>`
        : ""
    }</p>`,
    `  <span class="essay-row-arrow" aria-hidden="true">→</span>`,
    `</a>`
  ].join("\n");
};

const staticEssayIndex = () =>
  [...notes]
    .sort((a, b) => String(b.updated || b.date || "").localeCompare(String(a.updated || a.date || "")))
    .map((note, index) => (index === 0 ? staticEssayLead(note) : staticEssayRow(note)))
    .join("\n")
    .split("\n")
    .map((line) => notesIndexIndent + line)
    .join("\n");

const applyNotesPrerender = (html) => {
  const pattern = new RegExp(`${notesIndexStart}[\\s\\S]*?${notesIndexEnd}`);
  if (!pattern.test(html)) throw new Error("notes.html: gen:essay-index markers not found");
  let out = html.replace(pattern, `${notesIndexStart}\n${staticEssayIndex()}\n${notesIndexIndent}${notesIndexEnd}`);
  if (!/<strong data-note-count>[^<]*<\/strong>/.test(out)) {
    throw new Error("notes.html: data-note-count node not found");
  }
  out = out.replace(/<strong data-note-count>[^<]*<\/strong>/, `<strong data-note-count>${notes.length}</strong>`);
  return out;
};

/* ── projects.html: prerendered project listing ──
   Same contract as the essays index: the cards ship in the HTML (bilingual
   pairs, no `.reveal`, static count) so the listing is readable without JS and
   its largest block is not gated on downloading app.js. */
const projectsIndexStart = "<!-- gen:project-index start -->";
const projectsIndexEnd = "<!-- gen:project-index end -->";
const projectsIndexIndent = " ".repeat(12);

const projectIndexHref = (project) => `./project.html?slug=${project.slug}`;
const projectStatusDot = (status) => {
  const value = String(status || "").trim().toLowerCase();
  if (value === "active" || value === "live" || value.includes("production")) return "live";
  if (value === "archive") return "archive";
  return "dev";
};
const staticTagList = (items, limit = 3) =>
  (Array.isArray(items) ? items : [])
    .slice(0, limit)
    .map((item) => `<span>${esc(item)}</span>`)
    .join("");

const staticProjectCard = (project) => {
  const summary = oneLine(project.summary);
  const summaryEn = oneLine(project.summaryEn) || summary;
  return [
    `<a class="repo-card project-entry-card" href="${projectIndexHref(project)}">`,
    `  <span class="project-entry-code" aria-hidden="true">${esc(project.code)}</span>`,
    `  <div class="project-entry-head">`,
    `    <p class="stack-label">${esc(project.label)}</p>`,
    project.demoUrl ? `    <span class="showcase-demo-badge">${pairKey("showcase.badge")}</span>` : null,
    `  </div>`,
    `  <h3>${softBreak(project.title)}</h3>`,
    `  <p>${pair(summary, summaryEn)}</p>`,
    `  <div class="project-entry-meta">`,
    `    <span class="project-entry-status"><span class="card-status-dot ${projectStatusDot(
      project.status
    )}" aria-hidden="true"></span>${esc(project.status)}</span>`,
    `    <div class="card-tags">${staticTagList(project.stack)}</div>`,
    `  </div>`,
    `  <div class="card-actions">`,
    `    <span class="card-inline-link">${pairKey("card.openDetail")} <span aria-hidden="true">→</span></span>`,
    `  </div>`,
    `</a>`
  ]
    .filter((line) => line != null)
    .join("\n");
};

const staticProjectIndex = () =>
  projects
    .map(staticProjectCard)
    .join("\n")
    .split("\n")
    .map((line) => projectsIndexIndent + line)
    .join("\n");

const applyProjectsPrerender = (html) => {
  const pattern = new RegExp(`${projectsIndexStart}[\\s\\S]*?${projectsIndexEnd}`);
  if (!pattern.test(html)) throw new Error("projects.html: gen:project-index markers not found");
  let out = html.replace(
    pattern,
    `${projectsIndexStart}\n${staticProjectIndex()}\n${projectsIndexIndent}${projectsIndexEnd}`
  );
  if (!/<strong data-project-count>[^<]*<\/strong>/.test(out)) {
    throw new Error("projects.html: data-project-count node not found");
  }
  out = out.replace(
    /<strong data-project-count>[^<]*<\/strong>/,
    `<strong data-project-count>${projects.length}</strong>`
  );
  return out;
};

/* ── showcase.html: prerendered demo cards ── */
const showcaseIndexStart = "<!-- gen:showcase-index start -->";
const showcaseIndexEnd = "<!-- gen:showcase-index end -->";
const showcaseIndexIndent = " ".repeat(12);
const demoProjects = projects.filter((project) => project.demoUrl);
const demoHost = (url) => String(url || "").replace(/^https?:\/\//, "").replace(/\/.*$/, "");
const previewShotLines = (project, { alt = "", priority = false } = {}) => {
  const hasLight = Boolean(project.previewLight || project.previewLightEn);
  const hasEn = Boolean(project.previewEn || project.previewLightEn);
  const themes = hasLight ? ["dark", "light"] : [null];
  const langs = hasEn ? ["zh", "en"] : [null];
  const altAttr = alt ? ` alt="${esc(alt)}"` : ' alt=""';
  const images = [];
  for (const theme of themes) {
    for (const lang of langs) {
      const src =
        theme === "light"
          ? lang === "en"
            ? project.previewLightEn || project.previewLight || project.previewEn || project.preview
            : project.previewLight || project.preview
          : lang === "en"
            ? project.previewEn || project.preview
            : project.preview;
      const classes = `theme-shot${theme ? ` theme-shot-${theme}` : ""}${lang ? ` lang-shot lang-shot-${lang}` : ""}`;
      const loadingAttrs = images.length === 0 ? (priority ? 'fetchpriority="high"' : 'loading="lazy"') : 'loading="lazy"';
      images.push(`<img class="${classes}" src="${esc(src)}"${altAttr} width="1920" height="1200" ${loadingAttrs} decoding="async" />`);
    }
  }
  return images;
};

const staticShowcaseCard = (project) => {
  const summary = oneLine(project.summary);
  const summaryEn = oneLine(project.summaryEn) || summary;
  const preview = project.preview
    ? [
        `  <a class="showcase-preview" href="${esc(project.demoUrl)}" target="_blank" rel="noreferrer" tabindex="-1" aria-hidden="true">`,
        `    <span class="demo-bar"><i></i><i></i><i></i><span class="demo-host">${esc(demoHost(project.demoUrl))}</span></span>`,
        ...previewShotLines(project).map((line) => `    ${line}`),
        `  </a>`
      ].join("\n")
    : null;
  return [
    `<article class="showcase-card">`,
    preview,
    `  <div class="showcase-card-header">`,
    `    <p class="card-topline">`,
    `      ${esc(project.label)}`,
    `      <span class="card-status-dot ${projectStatusDot(project.status)}" aria-hidden="true"></span>`,
    `    </p>`,
    `    <div class="showcase-demo-badge">${pairKey("showcase.badge")}</div>`,
    `  </div>`,
    `  <h3><a href="${esc(project.demoUrl)}" target="_blank" rel="noreferrer">${esc(project.title)}</a></h3>`,
    `  <p>${pair(summary, summaryEn)}</p>`,
    `  <div class="card-tags">${staticTagList(project.stack)}</div>`,
    `  <div class="card-actions">`,
    `    <a class="work-link" href="${esc(project.demoUrl)}" target="_blank" rel="noreferrer">${pairKey(
      "cta.tryDemo"
    )} <span aria-hidden="true">→</span></a>`,
    `    <a class="card-inline-link" href="${projectIndexHref(project)}">${pairKey("cta.openDetail")}</a>`,
    `  </div>`,
    `</article>`
  ]
    .filter((line) => line != null)
    .join("\n");
};

const staticShowcaseIndex = () =>
  demoProjects
    .map(staticShowcaseCard)
    .join("\n")
    .split("\n")
    .map((line) => showcaseIndexIndent + line)
    .join("\n");

const applyShowcasePrerender = (html) => {
  const pattern = new RegExp(`${showcaseIndexStart}[\\s\\S]*?${showcaseIndexEnd}`);
  if (!pattern.test(html)) throw new Error("showcase.html: gen:showcase-index markers not found");
  return html.replace(
    pattern,
    `${showcaseIndexStart}\n${staticShowcaseIndex()}\n${showcaseIndexIndent}${showcaseIndexEnd}`
  );
};

/* ── index.html: prerendered home bands ──
   The hero signal log and the three listing bands used to be filled by app.js,
   which is what styles-home.css reserved their heights for. Prerendering them
   removes the JS dependency (no-JS visitors get the whole page) and the
   reservations: the markup is identical apart from bilingual pairs and the
   missing `.reveal`, and app.js re-renders the same thing on boot. */
const homeRegionIndent = {
  "home-signals": 18,
  "home-stats": 16,
  "home-reel": 12,
  "home-projects": 12,
  "home-demos": 12,
  "home-notes": 12
};

const staticHomeSignal = (item) => {
  const project = projects.find((entry) => entry.slug === item.slug);
  const href = project ? projectIndexHref(project) : "./projects.html";
  const code = item.code || (project && project.code) || "";
  const beat = item.beat || "";
  const beatEn = item.beatEn || beat;
  return [
    `<li>`,
    `  <a class="home-signal-row" href="${href}">`,
    `    <span class="home-signal-code">${esc(code)}</span>`,
    `    <strong class="home-signal-title">${esc(item.title)}</strong>`,
    `    <span class="home-signal-beat">${pair(beat, beatEn)}</span>`,
    project && project.demoUrl ? `    <span class="home-signal-live">${pairKey("home.signalLive")}</span>` : null,
    `  </a>`,
    `</li>`
  ]
    .filter((line) => line != null)
    .join("\n");
};

const staticHomeSignals = () =>
  (profile.now || [])
    .map(staticHomeSignal)
    .join("\n");

const staticHomeStat = (href, attr, value, key) => [
  `<a class="hero-stat" href="${href}">`,
  `  <strong ${attr}>${value}</strong>`,
  `  <span data-i18n="${key}">${pairKey(key)}</span>`,
  `</a>`
].join("\n");

const staticHomeStats = () => {
  const demos = projects.filter((project) => project.demoUrl && project.preview).length;
  return [
    staticHomeStat("#work", "data-project-count", projects.length, "home.statBuilds"),
    staticHomeStat("#notes", "data-note-count", notes.length, "home.statEssays"),
    staticHomeStat("#demos", "data-demo-count", demos, "home.statDemos")
  ].join("\n");
};

const staticHeroReel = () => {
  const demos = projects.filter((project) => project.demoUrl && project.preview);
  if (!demos.length) return "";
  const first = demos[0];
  const slides = demos
    .map((project, index) => {
      const visual = previewShotLines(project, { alt: `${project.title} — ${I18N.zh["demo.shotAlt"]}`, priority: index === 0 }).join("\n");
      return [
        `<a class="hero-reel-slide${index === 0 ? " is-active" : ""}" href="${esc(project.demoUrl)}" target="_blank" rel="noreferrer" aria-label="${esc(project.title)} — live demo" data-title="${esc(project.title)}" data-host="${esc(demoHost(project.demoUrl))}"${
          index === 0 ? "" : ' aria-hidden="true" tabindex="-1"'
        }>`,
        `  <span class="hero-preview-frame">`,
        visual
          .split("\n")
          .map((line) => `    ${line}`)
          .join("\n"),
        `    <span class="hero-reel-progress" aria-hidden="true"><i></i></span>`,
        `  </span>`,
        `</a>`
      ].join("\n");
    })
    .join("\n");
  const dots = demos
    .map(
      (project, index) =>
        `<button class="hero-reel-dot${index === 0 ? " is-active" : ""}" type="button" data-hero-reel-dot="${index}" aria-label="${esc(project.title)}"${
          index === 0 ? ' aria-current="true"' : ""
        }></button>`
    )
    .join("\n");
  return [
    `<span class="demo-bar">`,
    `  <i></i><i></i><i></i>`,
    `  <span class="demo-host" data-hero-reel-host>${esc(demoHost(first.demoUrl))}</span>`,
    `  <span class="hero-reel-controls">`,
    dots
      .split("\n")
      .map((line) => `    ${line}`)
      .join("\n"),
    `    <button class="hero-reel-toggle" type="button" aria-label="${esc(I18N.zh["home.reelPause"])}" data-i18n-aria="home.reelPause"><span class="hero-reel-toggle-icon" aria-hidden="true"></span></button>`,
    `  </span>`,
    `</span>`,
    `<span class="hero-reel-viewport">`,
    `  <span class="hero-reel-track">`,
    slides
      .split("\n")
      .map((line) => `    ${line}`)
      .join("\n"),
    `  </span>`,
    `</span>`,
    `<span class="hero-preview-meta">`,
    `  <span class="hero-preview-name" data-hero-reel-name>${esc(first.title)}</span>`,
    `  <a class="hero-preview-open" data-hero-reel-open href="${esc(first.demoUrl)}" target="_blank" rel="noreferrer">${pairKey("demo.open")} <span aria-hidden="true">↗</span></a>`,
    `</span>`
  ].join("\n");
};

const staticHomeWorkCard = (project) => {
  const summary = oneLine(project.summary);
  const summaryEn = oneLine(project.summaryEn) || summary;
  return [
    `<a class="work-card" href="${projectIndexHref(project)}">`,
    `  <div class="work-index">${esc(project.code)}</div>`,
    `  <div class="work-copy">`,
    `    <p class="card-topline">`,
    `      ${esc(project.label)}`,
    `      <span class="card-status-dot ${projectStatusDot(project.status)}" aria-hidden="true"></span>`,
    `    </p>`,
    `    <h3>${esc(project.title)}</h3>`,
    `    <p class="work-summary">${pair(summary, summaryEn)}</p>`,
    `    <div class="card-tags work-tags">${staticTagList(project.stack, 4)}</div>`,
    `    <div class="card-actions">`,
    project.demoUrl ? `      <span class="showcase-demo-badge work-demo">${pairKey("showcase.badge")}</span>` : null,
    `      <span class="work-link">${pairKey("card.openDetail")} <span class="work-arrow" aria-hidden="true">→</span></span>`,
    `    </div>`,
    `  </div>`,
    `</a>`
  ]
    .filter((line) => line != null)
    .join("\n");
};

const staticHomeProjects = () => projects.filter((project) => project.featured).map(staticHomeWorkCard).join("\n");

const staticHomeDemo = (project) => [
  `<a class="demo-card" href="${esc(project.demoUrl)}" target="_blank" rel="noreferrer">`,
  `  <span class="demo-frame">`,
  `    <span class="demo-bar" aria-hidden="true"><i></i><i></i><i></i><span class="demo-host">${esc(demoHost(project.demoUrl))}</span></span>`,
  ...previewShotLines(project, { alt: `${project.title} — ${I18N.zh["demo.shotAlt"]}` }).map((line) => `    ${line}`),
  `  </span>`,
  `  <span class="demo-meta">`,
  `    <span class="demo-title">${esc(project.title)}</span>`,
  `    <span class="demo-label">${esc(project.label)}</span>`,
  `  </span>`,
  `  <span class="demo-open"><span>${pairKey("demo.open")}</span> <span aria-hidden="true">→</span></span>`,
  `</a>`
].join("\n");

const staticHomeDemos = () =>
  projects
    .filter((project) => project.demoUrl && project.preview)
    .map(staticHomeDemo)
    .join("\n");

const staticHomeNoteCard = (note) => {
  const teaser = oneLine(note.summary) || oneLine(note.overview);
  const teaserEn = oneLine(note.summaryEn) || oneLine(note.overviewEn) || teaser;
  const buildCount = Array.isArray(note.relatedProjects) ? note.relatedProjects.length : 0;
  const buildWord = pair(`${buildCount} 关联项目`, `${buildCount} ${buildCount === 1 ? "build" : "builds"}`);
  return [
    `<a class="note-card note-entry-card" href="${noteIndexHref(note)}">`,
    `  <div class="note-card-head">`,
    `    <p class="stack-label"><span class="note-code">${esc(note.code || "Note")}</span><span class="note-label-rest"> / ${esc(
      note.label || ""
    )}</span></p>`,
    `  </div>`,
    `  <h3>${pair(note.title, note.titleEn || note.title)}${
      note.titleEn ? `<span class="title-en">${esc(note.titleEn)}</span>` : ""
    }</h3>`,
    `  <p class="note-summary">${pair(teaser, teaserEn)}</p>`,
    `  <div class="card-actions">`,
    `    <span class="note-meta-inline">${
      buildCount > 0 ? `<span class="repo-meta">${buildWord}</span>` : ""
    }</span>`,
    `    <span class="card-inline-link">${pairKey("cta.readNote")} <span aria-hidden="true">→</span></span>`,
    `  </div>`,
    `</a>`
  ].join("\n");
};

const staticHomeNotes = () =>
  [...notes]
    .filter((note) => note.featured)
    .sort((a, b) => String(b.updated || b.date || "").localeCompare(String(a.updated || a.date || "")))
    .slice(0, 4)
    .map(staticHomeNoteCard)
    .join("\n");

const homeRegions = {
  "home-signals": staticHomeSignals,
  "home-stats": staticHomeStats,
  "home-reel": staticHeroReel,
  "home-projects": staticHomeProjects,
  "home-demos": staticHomeDemos,
  "home-notes": staticHomeNotes
};

const applyHomePrerender = (html) => {
  let out = html;
  for (const [name, build] of Object.entries(homeRegions)) {
    const start = `<!-- gen:${name} start -->`;
    const end = `<!-- gen:${name} end -->`;
    const pattern = new RegExp(`${start}[\\s\\S]*?${end}`);
    if (!pattern.test(out)) throw new Error(`index.html: ${start} markers not found`);
    const indent = " ".repeat(homeRegionIndent[name]);
    const markup = build()
      .split("\n")
      .map((line) => indent + line)
      .join("\n");
    out = out.replace(pattern, `${start}\n${markup}\n${indent}${end}`);
  }
  return out;
};

/* ── about.html: prerendered now rows + focus chips + counts ── */
const aboutFocusIndent = " ".repeat(16);
const aboutNowIndent = " ".repeat(12);

const staticAboutFocus = () =>
  ((profile && profile.focus) || [])
    .map((item) => `<span>${esc(item)}</span>`)
    .join("");

const staticAboutNowRow = (item, index) => {
  const project = projects.find((entry) => entry.slug === item.slug);
  const href = project ? projectIndexHref(project) : "./projects.html";
  const demoHref = (project && project.demoUrl) || "";
  const order = String(index + 1).padStart(2, "0");
  const label = (project && project.label) || item.code || "Now";
  const projectCode = (project && project.code) || "";
  const beat = item.beat || "";
  const beatEn = item.beatEn || beat;
  return [
    `<article class="about-now-row">`,
    projectCode ? `  <span class="about-now-code" aria-hidden="true">${esc(projectCode)}</span>` : null,
    `  <div class="about-now-row-meta">`,
    `    <span class="about-now-index">${order}</span>`,
    item.when ? `    <span class="about-now-when">${esc(item.when)}</span>` : null,
    `  </div>`,
    `  <div class="about-now-row-body">`,
    `    <div class="about-now-row-head">`,
    `      <p class="about-now-label">`,
    `        ${esc(label)}`,
    `        <span class="card-status-dot ${projectStatusDot(project && project.status)}" aria-hidden="true"></span>`,
    `      </p>`,
    `      <h3><a href="${href}">${esc(item.title)}</a></h3>`,
    `    </div>`,
    `    <p>${pair(beat, beatEn)}</p>`,
    `    <div class="about-now-row-actions">`,
    `      <a class="card-inline-link" href="${href}">${pairKey("cta.openDetail")} <span aria-hidden="true">→</span></a>`,
    demoHref
      ? `      <a class="card-inline-link" href="${esc(demoHref)}" target="_blank" rel="noreferrer">${pairKey("cta.tryDemo")}</a>`
      : null,
    `    </div>`,
    `  </div>`,
    `</article>`
  ]
    .filter((line) => line != null)
    .join("\n");
};

const staticAboutNow = () =>
  ((profile && profile.now) || [])
    .map((item, index) => staticAboutNowRow(item, index))
    .join("\n");

const applyAboutPrerender = (html) => {
  let out = html;
  const regions = {
    "about-focus": [staticAboutFocus(), aboutFocusIndent],
    "about-now": [staticAboutNow(), aboutNowIndent]
  };
  for (const [name, [markup, indent]] of Object.entries(regions)) {
    const start = `<!-- gen:${name} start -->`;
    const end = `<!-- gen:${name} end -->`;
    const pattern = new RegExp(`${start}[\\s\\S]*?${end}`);
    if (!pattern.test(out)) throw new Error(`about.html: ${start} markers not found`);
    const indented = markup
      .split("\n")
      .map((line) => indent + line)
      .join("\n");
    out = out.replace(pattern, `${start}\n${indented}\n${indent}${end}`);
  }
  if (!/<strong data-project-count>[^<]*<\/strong>/.test(out) || !/<strong data-note-count>[^<]*<\/strong>/.test(out)) {
    throw new Error("about.html: count nodes not found");
  }
  out = out
    .replace(/<strong data-project-count>[^<]*<\/strong>/, `<strong data-project-count>${projects.length}</strong>`)
    .replace(/<strong data-note-count>[^<]*<\/strong>/, `<strong data-note-count>${notes.length}</strong>`);
  return out;
};

/* ── Essay detail body (prerendered into p/<slug>.html) ──
   The hero already shipped; the body below it used to wait for app.js. Mirror
   the client markup exactly (bilingual pairs, no .reveal so no-JS readers see
   everything; app.js replaces it with the same thing on boot). */
const staticEssayBuild = (project) => {
  const summary = oneLine(project.summary);
  const summaryEn = oneLine(project.summaryEn) || summary;
  return [
    `<a class="essay-build" href="${projectIndexHref(project)}">`,
    `  <span class="essay-build-code">${esc(project.code || "")}</span>`,
    `  <span class="essay-build-copy">`,
    `    <strong>${esc(project.title)}</strong>`,
    `    <span>${pair(summary, summaryEn)}</span>`,
    `  </span>`,
    `  <span class="essay-build-arrow" aria-hidden="true">→</span>`,
    `</a>`
  ].join("\n");
};

const staticNotePager = (note) => {
  const index = notes.findIndex((entry) => entry.slug === note.slug);
  const previous = index > 0 ? notes[index - 1] : null;
  const next = index >= 0 ? notes[index + 1] || null : null;
  if (!previous && !next) return "";
  const mode = previous && next ? "" : previous ? " is-single-prev" : " is-single-next";
  const card = (entry, direction) =>
    [
      `<a class="track-card related-card pager-card" href="${noteIndexHref(entry)}">`,
      `  <p class="stack-label">${
        direction === "previous"
          ? `<span class="pager-arrow" aria-hidden="true">←</span>${pairKey("essays.prev")}`
          : `${pairKey("essays.next")}<span class="pager-arrow" aria-hidden="true">→</span>`
      }</p>`,
      `  <h3>${pair(entry.title, entry.titleEn || entry.title)}</h3>`,
      `</a>`
    ].join("\n");
  return [
    `<section class="section">`,
    `  <div class="detail-pager${mode}">`,
    previous ? card(previous, "previous") : null,
    next ? card(next, "next") : null,
    `  </div>`,
    `</section>`
  ]
    .filter((line) => line != null)
    .join("\n");
};

/* ── Project detail body (prerendered into p/<slug>.html) ── */
const capitalizeSentenceStartLocal = (text) => {
  if (!text) return text;
  if (/^(hy-|oh-|xai |\$|`|\.|\/)/i.test(text)) return text;
  return text.replace(/^([a-z])/, (ch) => ch.toUpperCase());
};

const detailItemPartsLocal = (item, fallbackTitle) => {
  const text = item.trim();
  const labeled = text.match(/^(.{2,42}?)(?:\s+[—-]\s+|[:：]\s*)(.+)$/);
  if (labeled) {
    return { title: labeled[1].trim(), body: capitalizeSentenceStartLocal(labeled[2].trim()) };
  }
  const sentence = text.match(/^(.{6,64}?)[，。,.]\s*(.+)$/);
  if (sentence) {
    return { title: sentence[1].trim(), body: capitalizeSentenceStartLocal(sentence[2].trim()) };
  }
  return {
    title: fallbackTitle || (text.length > 24 ? `${text.slice(0, 24)}...` : text),
    body: text
  };
};

const flowText = (text) => esc(text).replace(/→/g, "<wbr>→").replace(/\//g, "/<wbr>");

const staticProjectHighlight = (item, index, itemEn) => {
  const zh = detailItemPartsLocal(item, `Point ${index + 1}`);
  const en = detailItemPartsLocal(itemEn || item, zh.title);
  return [
    `<article class="track-card">`,
    `  <p class="stack-label">${pairKey("detail.highlightLabel")} 0${index + 1}</p>`,
    `  <h3>${pair(zh.title, en.title)}</h3>`,
    `  <p><span data-lang-zh>${flowText(zh.body)}</span><span data-lang-en>${flowText(en.body)}</span></p>`,
    `</article>`
  ].join("\n");
};

const staticRelatedNote = (note) => [
  `<a class="track-card related-card related-note-card" href="${noteIndexHref(note)}">`,
  `  <p class="stack-label">${note.code ? `${esc(note.code)} / ` : ""}${esc(note.label)}</p>`,
  `  <h3>${pair(note.title, note.titleEn || note.title)}</h3>`,
  `  <p>${pair(oneLine(note.summary), oneLine(note.summaryEn) || oneLine(note.summary))}</p>`,
  `  <div class="card-actions">`,
  `    <span class="card-inline-link">${pairKey("cta.readNote")} <span aria-hidden="true">→</span></span>`,
  `  </div>`,
  `</a>`
].join("\n");

const staticProjectPager = (project) => {
  const index = projects.findIndex((entry) => entry.slug === project.slug);
  const previous = index > 0 ? projects[index - 1] : null;
  const next = index >= 0 ? projects[index + 1] || null : null;
  if (!previous && !next) return "";
  const mode = previous && next ? "" : previous ? " is-single-prev" : " is-single-next";
  const card = (entry, direction) =>
    [
      `<a class="track-card related-card pager-card" href="${projectIndexHref(entry)}">`,
      `  <p class="stack-label">${
        direction === "previous"
          ? `<span class="pager-arrow" aria-hidden="true">←</span>${pairKey("detail.prev")}`
          : `${pairKey("detail.next")}<span class="pager-arrow" aria-hidden="true">→</span>`
      }</p>`,
      `  <h3>${pair(entry.title, entry.titleEn || entry.title)}</h3>`,
      `</a>`
    ].join("\n");
  return [
    `<section class="section">`,
    `  <div class="detail-pager${mode}">`,
    previous ? card(previous, "previous") : null,
    next ? card(next, "next") : null,
    `  </div>`,
    `</section>`
  ]
    .filter((line) => line != null)
    .join("\n");
};

const projectBody = (project) => {
  const highlights = Array.isArray(project.highlights) ? project.highlights : [];
  const highlightsEn = Array.isArray(project.highlightsEn) ? project.highlightsEn : [];
  const relatedNotes = (project.relatedNotes || [])
    .map((slug) => notes.find((entry) => entry.slug === slug))
    .filter(Boolean);
  const lines = [
    `<section class="section">`,
    `  <div class="section-head"><h2>${pairKey("detail.highlights")}</h2></div>`,
    `  <div class="build-track-grid">`,
    ...highlights.map((item, index) =>
      staticProjectHighlight(item, index, highlightsEn[index])
        .split("\n")
        .map((line) => `    ${line}`)
        .join("\n")
    ),
    `  </div>`,
    `</section>`
  ];
  if (relatedNotes.length > 0) {
    lines.push(
      `<section class="section">`,
      `  <div class="section-head"><h2>${pairKey("detail.relatedNotes")}</h2></div>`,
      `  <div class="build-track-grid related-track-grid">`,
      ...relatedNotes.map((note) =>
        staticRelatedNote(note)
          .split("\n")
          .map((line) => `    ${line}`)
          .join("\n")
      ),
      `  </div>`,
      `</section>`
    );
  }
  const pager = staticProjectPager(project);
  if (pager) lines.push(pager);
  return lines.join("\n");
};

const noteBody = (note) => {
  const relatedProjects = (note.relatedProjects || [])
    .map((slug) => projects.find((entry) => entry.slug === slug))
    .filter(Boolean);
  const facts = [
    note.label ? [pairKey("essays.topics"), note.label] : null,
    note.status ? [pairKey("essays.status"), note.status] : null,
    note.timeframe ? [pairKey("essays.timeframe"), note.timeframe] : null
  ].filter(Boolean);
  const lensZh = note.lensZh || note.lens || "";
  const lensEn = note.lens || lensZh;
  const overview = oneLine(note.overview);
  const overviewEn = oneLine(note.overviewEn) || overview;
  const bullets = Array.isArray(note.bullets) ? note.bullets : [];
  const bulletsEn = Array.isArray(note.bulletsEn) ? note.bulletsEn : [];

  const lines = [
    `<div class="essay-layout">`,
    `  <div class="essay-body">`,
    `    <blockquote class="essay-lens">`,
    `      <span class="note-lens-label">${pairKey("detail.lens")}</span>`,
    `      <p>${pair(lensZh, lensEn)}</p>`,
    `    </blockquote>`,
    `    <p class="essay-lede-text">${pair(overview, overviewEn)}</p>`,
    `    <section class="essay-points-section" aria-label="${esc(I18N.zh["detail.keyPoints"])}">`,
    `      <h2 class="essay-h2">${pairKey("detail.keyPoints")}</h2>`,
    `      <ol class="essay-points">`,
    ...bullets.map(
      (item, index) =>
        `        <li class="essay-point" id="essay-point-${String(index + 1).padStart(
          2,
          "0"
        )}"><span class="essay-point-index" aria-hidden="true">${String(index + 1).padStart(
          2,
          "0"
        )}</span><p>${pair(item, bulletsEn[index] || item)}</p></li>`
    ),
    `      </ol>`,
    `    </section>`
  ];
  if (relatedProjects.length > 0) {
    lines.push(
      `    <section class="essay-builds-section" id="linked-builds">`,
      `      <h2 class="essay-h2">${pairKey("detail.relatedProjects")}</h2>`,
      `      <div class="essay-builds">`,
      ...relatedProjects.map((project) =>
        staticEssayBuild(project)
          .split("\n")
          .map((line) => `        ${line}`)
          .join("\n")
      ),
      `      </div>`,
      `    </section>`
    );
  }
  const pager = staticNotePager(note);
  if (pager) {
    lines.push(
      ...pager
        .split("\n")
        .map((line) => `    ${line}`)
    );
  }
  lines.push(
    `  </div>`,
    `  <aside class="essay-rail" aria-label="${esc(I18N.zh["essays.info"])}">`,
    `    <div class="essay-rail-block">`,
    `      <p class="essay-rail-kicker">${pairKey("essays.info")}</p>`,
    `      <dl class="essay-rail-facts">`,
    ...facts.map(([term, value]) => `        <div><dt>${term}</dt><dd>${esc(value)}</dd></div>`),
    `      </dl>`,
    `    </div>`,
    `    <a class="essay-rail-back" href="./notes.html"><span aria-hidden="true">←</span> ${pairKey("cta.backNotes")}</a>`,
    `  </aside>`,
    `</div>`
  );
  return lines.join("\n");
};

const noteHero = (note) => {
  /* Mirrors the essay hero that public/app.js renders for a note detail page:
     same classes, same order, no buttons (the reading page drops them and the
     rail carries "back to essays"). Any drift here shows up as a jump when
     app.js hydrates the shell. */
  const summary = oneLine(note.summary);
  const relatedCount = Array.isArray(note.relatedProjects) ? note.relatedProjects.length : 0;
  const stamp = note.updated || note.date;
  const metaBits = [
    `<span>${noteReadMinutes(note)} ${pairKey("meta.min")}</span>`,
    stamp
      ? `<span>${pair(`${I18N.zh["meta.updated"]} ${stamp}`, `${I18N.en["meta.updated"]} ${stamp}`)}</span>`
      : null,
    relatedCount ? `<span>${relatedCount} ${pairKey("meta.builds")}</span>` : null
  ].filter(Boolean);
  return [
    `<section class="page-hero note-detail-hero essay-hero" data-folio="${esc(note.code || "")}">`,
    `  <nav class="detail-breadcrumb" aria-label="${esc(I18N.zh["aria.breadcrumb"])}">`,
    `    <a href="./index.html">${pairKey("nav.home")}</a><span aria-hidden="true">/</span>`,
    `    <a href="./notes.html">${pairKey("nav.notes")}</a><span aria-hidden="true">/</span>`,
    `    <span aria-current="page">${pair(note.title, note.titleEn || note.title)}</span>`,
    '  </nav>',
    `  <p class="eyebrow">${note.code ? `${esc(note.code)} / ` : ""}${esc(note.label)}</p>`,
    `  <h1 class="page-title essay-title">${pair(note.title, note.titleEn || note.title)}<span>${pair(note.detailTitle, note.detailTitleEn || note.detailTitle)}</span></h1>`,
    `  <p class="page-lead">${pair(summary, oneLine(note.summaryEn) || summary)}</p>`,
    `  <p class="listing-hero-meta detail-hero-meta note-detail-meta" aria-label="${esc(I18N.zh["detail.noteSignal"])}">`,
    `    ${metaBits.join("\n    ")}`,
    '  </p>',
    '</section>'
  ].join("\n      ");
};

const projectHeadMeta = (project) => {
  const canonical = `${SITE}/project.html?slug=${encodeURIComponent(project.slug)}`;
  const description = oneLine(project.overview);
  return {
    canonical,
    title: project.title,
    description,
    ogImage: `${SITE}/og/project-${project.slug}.jpg`,
    preloadImages: project.preview && project.demoUrl ? [project.preview, ...(project.previewLight ? [project.previewLight] : [])] : [],
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": `${canonical}#work`,
          name: project.title,
          headline: project.detailTitle,
          description,
          image: `${SITE}/og/project-${project.slug}.jpg`,
          url: canonical,
          author: personRef,
          keywords: (project.stack || []).join(", "),
          about: project.label,
          datePublished: project.date,
          dateModified: project.updated || project.date,
          isPartOf: { "@type": "WebSite", name: "Jamery Wang", url: `${SITE}/` },
          inLanguage: "zh-CN"
        },
        breadcrumbJsonLd([
          [I18N.zh["nav.home"], `${SITE}/`],
          [I18N.zh["nav.projects"], `${SITE}/projects.html`],
          [project.title, canonical]
        ])
      ]
    }
  };
};

const noteHeadMeta = (note) => {
  const canonical = `${SITE}/note.html?slug=${encodeURIComponent(note.slug)}`;
  const description = oneLine(note.overview);
  return {
    canonical,
    title: note.title,
    description,
    ogImage: `${SITE}/og/note-${note.slug}.jpg`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          "@id": `${canonical}#article`,
          headline: note.title,
          description: oneLine(note.summary),
          url: canonical,
          image: `${SITE}/og/note-${note.slug}.jpg`,
          author: personRef,
          keywords: [note.label, note.lens].filter(Boolean).join(", "),
          articleSection: note.label,
          datePublished: note.date,
          dateModified: note.updated || note.date,
          isPartOf: { "@type": "WebSite", name: "Jamery Wang", url: `${SITE}/` },
          inLanguage: "zh-CN"
        },
        breadcrumbJsonLd([
          [I18N.zh["nav.home"], `${SITE}/`],
          [I18N.zh["nav.notes"], `${SITE}/notes.html`],
          [note.title, canonical]
        ])
      ]
    }
  };
};

/* Rewrite the shell's generic head with the entry's own metadata. */
const withDetailHead = (html, meta) => {
  const title = `Jamery Wang | ${meta.title}`;
  const enUrl = `${meta.canonical}&lang=en`;
  const alternates =
    `    <link rel="alternate" hreflang="zh-CN" href="${meta.canonical}" />\n` +
    `    <link rel="alternate" hreflang="en" href="${esc(enUrl)}" />\n` +
    `    <link rel="alternate" hreflang="x-default" href="${meta.canonical}" />`;
  const rules = [
    [/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`],
    [/(<meta name="description" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${esc(meta.description)}${b}`],
    [/(<meta property="og:title" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${esc(title)}${b}`],
    [/(<meta property="og:description" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${esc(meta.description)}${b}`],
    [/(<meta property="og:url" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${meta.canonical}${b}`],
    [/(<meta property="og:image" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${meta.ogImage}${b}`],
    [/(<meta property="og:image:type" content=")[^"]*(" \/>)/, () => '<meta property="og:image:type" content="image/jpeg" />'],
    [/(<meta property="og:image:alt" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${esc(title)}${b}`],
    [/(<meta name="twitter:image" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${meta.ogImage}${b}`],
    [/(<meta name="twitter:image:alt" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${esc(title)}${b}`],
    [/(<meta name="twitter:title" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${esc(title)}${b}`],
    [/(<meta name="twitter:description" content=")[^"]*(" \/>)/, (m, a, b) => `${a}${esc(meta.description)}${b}`],
    [
      /(<link rel="canonical" href=")[^"]*(" \/>)/,
      (m, a, b) =>
        `${a}${meta.canonical}${b}\n${alternates}${
          (meta.preloadImages || []).map((src) => `\n    <link rel="preload" as="image" href="${esc(src)}" />`).join("")
        }`
    ],
    [
      /<script type="application\/ld\+json" data-seo-jsonld>[\s\S]*?<\/script>/,
      () => `<script type="application/ld+json" data-seo-jsonld>\n${JSON.stringify(meta.jsonLd, null, 2)}\n    </script>`
    ]
  ];
  let out = html;
  for (const [pattern, replacer] of rules) {
    if (!pattern.test(out)) throw new Error(`prerender: head pattern not found: ${pattern}`);
    out = out.replace(pattern, replacer);
  }
  return out;
};

const prerenderDetail = (shellFile, containerAttr, heroHtml, headMeta, bodyHtml = "") => {
  const shell = readFileSync(join(PUBLIC, shellFile), "utf8");
  const marker = `<main id="main-content" ${containerAttr} tabindex="-1"></main>`;
  if (!shell.includes(marker)) throw new Error(`prerender: container not found in ${shellFile}`);
  /* Put the marker class on the hero section itself instead of wrapping it in
     a div: a wrapper breaks sibling selectors like `.page-hero + .section`
     (the first body section then keeps 48px top padding pre-hydration instead
     of the 36px it gets once app.js inserts the hero as a direct sibling). */
  const heroWithMarker = heroHtml.replace(/^<section class="/, `<section class="prerender-hero `);
  const withHero = shell.replace(
    marker,
    `<main id="main-content" ${containerAttr} tabindex="-1">\n      ${heroWithMarker}${
      bodyHtml ? `\n${bodyHtml}` : ""
    }\n    </main>`
  );
  return withDetailHead(withHero, headMeta);
};

const detailFiles = {};
for (const project of projects) {
  detailFiles[`p/${project.slug}.html`] = prerenderDetail(
    "project.html",
    "data-project-detail",
    projectHero(project),
    projectHeadMeta(project),
    projectBody(project)
  );
}
for (const note of notes) {
  detailFiles[`p/${note.slug}.html`] = prerenderDetail(
    "note.html",
    "data-note-detail",
    noteHero(note),
    noteHeadMeta(note),
    noteBody(note)
  );
}

/* ── data-list.js ──
   ~74% of data.js is detail-only copy (overviews, highlight bullets) that the
   listing pages never touch. Ship a pruned copy for them and keep the full
   file for the two detail shells, which are the only pages that render it. */
const DETAIL_ONLY = {
  projects: ["detailTitle", "role", "overview", "overviewEn", "highlights", "highlightsEn", "outputs", "relatedNotes", "href", "sourcePrivate", "timeframe", "date", "updated"],
  /* The essays index leads with the newest entry and quotes its lens, so the
     lens survives the prune; bullets/overview remain detail-only. */
  notes: ["detailTitle", "detailTitleEn", "overview", "overviewEn", "bullets", "bulletsEn", "outputs", "meta", "status", "timeframe"]
};
const pruneEntry = (entry, dropList) => {
  const copy = {};
  for (const key of Object.keys(entry)) {
    if (!dropList.includes(key)) copy[key] = entry[key];
  }
  return copy;
};
const listData = {
  profile,
  projects: projects.map((project) => pruneEntry(project, DETAIL_ONLY.projects)),
  /* readMin rides along so index rows can show a read time without shipping
     the bullet copy the detail page counts (same formula as app.js). */
  notes: notes.map((note) => ({ ...pruneEntry(note, DETAIL_ONLY.notes), readMin: noteReadMinutes(note) }))
};
const dataList = `/* Generated by scripts/gen-seo.mjs from data.js — do not edit.
   Listing pages (home / projects / notes / showcase / about) load this pruned
   copy; the detail shells load the full data.js. */
window.siteData = ${JSON.stringify(listData, null, 2)};
`;

/* ── write / check ── */
const outputs = {
  "data-list.js": dataList,
  "llms.txt": llms,
  "llms-full.txt": llmsFull,
  "feed.xml": feed,
  "archive.html": archive,
  "sitemap.xml": sitemap
};

// nested detail files live under public/p/
const nestedDir = join(PUBLIC, "p");
if (!CHECK && !existsSync(nestedDir)) mkdirSync(nestedDir, { recursive: true });

let stale = 0;
for (const [name, content] of Object.entries(outputs)) {
  const target = join(PUBLIC, name);
  if (CHECK) {
    const current = existsSync(target) ? readFileSync(target, "utf8") : "";
    if (current !== content) {
      stale += 1;
      console.error(`stale: public/${name}`);
    }
  } else {
    writeFileSync(target, content, "utf8");
    console.log(`wrote public/${name} (${Buffer.byteLength(content)} bytes)`);
  }
}

/* notes.html / projects.html are hand-authored around one generated region
   each; converge them in place (idempotent, so --check can detect drift). */
const notesHtmlPath = join(PUBLIC, "notes.html");
if (existsSync(notesHtmlPath)) {
  const current = readFileSync(notesHtmlPath, "utf8");
  const next = applyNotesPrerender(current);
  if (current !== next) {
    if (CHECK) {
      stale += 1;
      console.error("stale: public/notes.html (essays index)");
    } else {
      writeFileSync(notesHtmlPath, next, "utf8");
      console.log("wrote public/notes.html (essays index)");
    }
  }
}

const aboutHtmlPath = join(PUBLIC, "about.html");
if (existsSync(aboutHtmlPath)) {
  const current = readFileSync(aboutHtmlPath, "utf8");
  const next = applyAboutPrerender(current);
  if (current !== next) {
    if (CHECK) {
      stale += 1;
      console.error("stale: public/about.html (now rows)");
    } else {
      writeFileSync(aboutHtmlPath, next, "utf8");
      console.log("wrote public/about.html (now rows)");
    }
  }
}

const indexHtmlPath = join(PUBLIC, "index.html");
if (existsSync(indexHtmlPath)) {
  const current = readFileSync(indexHtmlPath, "utf8");
  const next = applyHomePrerender(current);
  if (current !== next) {
    if (CHECK) {
      stale += 1;
      console.error("stale: public/index.html (home bands)");
    } else {
      writeFileSync(indexHtmlPath, next, "utf8");
      console.log("wrote public/index.html (home bands)");
    }
  }
}

const showcaseHtmlPath = join(PUBLIC, "showcase.html");
if (existsSync(showcaseHtmlPath)) {
  const current = readFileSync(showcaseHtmlPath, "utf8");
  const next = applyShowcasePrerender(current);
  if (current !== next) {
    if (CHECK) {
      stale += 1;
      console.error("stale: public/showcase.html (showcase cards)");
    } else {
      writeFileSync(showcaseHtmlPath, next, "utf8");
      console.log("wrote public/showcase.html (showcase cards)");
    }
  }
}

const projectsHtmlPath = join(PUBLIC, "projects.html");
if (existsSync(projectsHtmlPath)) {
  const current = readFileSync(projectsHtmlPath, "utf8");
  const next = applyProjectsPrerender(current);
  if (current !== next) {
    if (CHECK) {
      stale += 1;
      console.error("stale: public/projects.html (projects index)");
    } else {
      writeFileSync(projectsHtmlPath, next, "utf8");
      console.log("wrote public/projects.html (projects index)");
    }
  }
}

for (const [name, content] of Object.entries(detailFiles)) {
  const target = join(PUBLIC, name);
  if (CHECK) {
    const current = existsSync(target) ? readFileSync(target, "utf8") : "";
    if (current !== content) {
      stale += 1;
      console.error(`stale: public/${name}`);
    }
  } else {
    writeFileSync(target, content, "utf8");
  }
}
if (!CHECK) console.log(`wrote ${Object.keys(detailFiles).length} prerendered detail pages under public/p/`);

/* Pruned slugs: a renamed or deleted entry would otherwise keep serving its old
   prerendered hero from public/p/ forever. Remove anything not in data.js. */
if (existsSync(nestedDir)) {
  const expected = new Set(Object.keys(detailFiles).map((name) => name.replace(/^p\//, "")));
  const orphans = readdirSync(nestedDir).filter((file) => file.endsWith(".html") && !expected.has(file));
  if (orphans.length) {
    if (CHECK) {
      stale += orphans.length;
      console.error(`orphaned prerender file(s): ${orphans.slice(0, 5).join(", ")}`);
    } else {
      for (const file of orphans) {
        unlinkSync(join(nestedDir, file));
        console.log(`removed orphaned public/p/${file}`);
      }
    }
  }
}

if (CHECK) {
  if (stale > 0) {
    console.error(`\n${stale} SEO asset(s) out of date — run: npm run gen:seo`);
    process.exit(1);
  }
  console.log("SEO assets are up to date");
}
