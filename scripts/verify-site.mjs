#!/usr/bin/env node
/**
 * Zero-dependency release checks for the static site.
 *
 * Verifies the invariants that are easy to break by hand:
 *   1. The inline boot script hash in every page matches its CSP meta.
 *   2. styles.css / app.js / data.js cache versions are identical site-wide.
 *   3. public/sw.js precache keys match those versions and every file exists.
 *   4. Every local href/src and @font-face asset referenced by the pages exists.
 *   5. No external scripts/stylesheets are loaded.
 *   6. sitemap.xml URLs map to real files.
 *   7. No literal "undefined" leaked into titles/descriptions.
 *
 * Run: node scripts/verify-site.mjs   (also used by the GitHub Actions checks)
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const SITE = "https://www.jameryw.dev";

const results = [];
let failures = 0;
const pass = (msg) => results.push(`  ok  ${msg}`);
const fail = (msg) => {
  failures += 1;
  results.push(`FAIL  ${msg}`);
};

const htmlNames = readdirSync(PUBLIC).filter((name) => name.endsWith(".html")).sort();
const pages = htmlNames.map((name) => ({
  name,
  html: readFileSync(join(PUBLIC, name), "utf8"),
}));

/* 1. CSP inline boot-script hash */
for (const { name, html } of pages) {
  const csp = html.match(/script-src[^"]*?sha256-([A-Za-z0-9+/=]+)/);
  const boot = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!boot) {
    // Static pages (archive.html) ship no inline boot script, so no hash is needed.
    if (csp) fail(`${name}: CSP hash declared but page has no inline boot script`);
    continue;
  }
  if (!csp) {
    fail(`${name}: missing script-src sha256 in CSP`);
    continue;
  }
  const actual = createHash("sha256").update(boot[1], "utf8").digest("base64");
  if (actual !== csp[1]) {
    fail(`${name}: CSP hash mismatch (meta ${csp[1]}, actual ${actual})`);
  }
}
if (failures === 0) pass(`${pages.length} pages: CSP hash matches the inline boot script`);

/* 2. Cache versions consistent across pages (checks every reference, including preloads) */
const versionedAssets = [
  { key: "styles", file: "styles.css", required: true },
  { key: "stylesHome", file: "styles-home.css", required: false },
  { key: "stylesAbout", file: "styles-about.css", required: false },
  { key: "app", file: "app.js", required: false },
  { key: "data", file: "data.js", required: false },
  { key: "dataList", file: "data-list.js", required: false },
  { key: "bootGuard", file: "boot-guard.js", required: false },
];
const versions = Object.fromEntries(versionedAssets.map((a) => [a.key, null]));
for (const { name, html } of pages) {
  for (const { key, file, required } of versionedAssets) {
    const escaped = file.replace(/\./g, "\\.");
    const matches = [...html.matchAll(new RegExp(`${escaped}\\?v=(\\d+)`, "g"))];
    if (matches.length === 0) {
      if (required) fail(`${name}: missing ${file}?v= reference`);
      continue;
    }
    for (const match of matches) {
      if (versions[key] === null) versions[key] = match[1];
      else if (versions[key] !== match[1]) {
        fail(`${name}: ${file} version v=${match[1]} != v=${versions[key]}`);
      }
    }
  }
}
if (versions.styles && versions.app) {
  pass(
    `cache versions: styles v${versions.styles}, home v${versions.stylesHome}, about v${versions.stylesAbout}, app v${versions.app}, data v${versions.data}, data-list v${versions.dataList}, boot-guard v${versions.bootGuard}`
  );
}

/* 3. Service worker cache name + precache list */
const sw = readFileSync(join(PUBLIC, "sw.js"), "utf8");
const cacheName = sw.match(/const CACHE = '([^']+)'/);
if (!cacheName) fail("sw.js: CACHE name not found");
const shellBlock = sw.match(/const SHELL = \[([\s\S]*?)\];/);
if (!shellBlock) {
  fail("sw.js: SHELL list not found");
} else {
  const shellPaths = [...shellBlock[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const seenBase = new Map();
  for (const entry of shellPaths) {
    if (entry === "./") continue;
    const base = entry.split("?")[0];
    if (seenBase.has(base)) {
      fail(`sw.js: duplicate SHELL entry for ${base}: ${seenBase.get(base)} and ${entry}`);
    }
    seenBase.set(base, entry);
    const local = join(PUBLIC, base.replace(/^\.\//, ""));
    if (!existsSync(local)) fail(`sw.js: precache target missing: ${entry}`);
  }
  for (const { key, file } of versionedAssets) {
    if (versions[key] && !shellPaths.includes(`./${file}?v=${versions[key]}`)) {
      fail(`sw.js: ${file}?v=${versions[key]} missing from SHELL`);
    }
  }
  pass(`sw.js: ${cacheName[1]}, ${shellPaths.length} precache entries`);
}

/* 4. Local asset references exist */
const localRef = /(?:src|href)="\.\/([^"#?]+)/g;
let refCount = 0;
for (const { name, html } of pages) {
  for (const match of html.matchAll(localRef)) {
    const target = match[1];
    if (!target || target.endsWith("/")) continue;
    refCount += 1;
    if (!existsSync(join(PUBLIC, target))) fail(`${name}: broken local reference ./${target}`);
  }
}
const fontUrls = [...readFileSync(join(PUBLIC, "styles.css"), "utf8").matchAll(/url\("\.\/([^"]+)"\)/g)];
for (const match of fontUrls) {
  if (!existsSync(join(PUBLIC, match[1]))) fail(`styles.css: missing font ./${match[1]}`);
}
pass(`${refCount} local page references + ${fontUrls.length} font files resolve`);

/* 5. No external scripts / stylesheets */
for (const { name, html } of pages) {
  if (/<script[^>]+src="https?:\/\//.test(html)) fail(`${name}: external <script> found`);
  if (/<link[^>]+rel="stylesheet"[^>]+href="https?:\/\//.test(html)) fail(`${name}: external stylesheet found`);
}
pass("no external scripts or stylesheets");

/* 6. sitemap URLs map to real files */
const sitemap = readFileSync(join(PUBLIC, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
let sitemapCount = 0;
let sitemapFailures = 0;
for (const loc of locs) {
  if (!loc.startsWith(`${SITE}/`) && loc !== `${SITE}/` && loc !== SITE) {
    fail(`sitemap.xml: URL outside the canonical host: ${loc}`);
    sitemapFailures += 1;
    continue;
  }
  // Detail pages are query-param views of project.html / note.html.
  const rawPath = loc.replace(`${SITE}/`, "").replace(SITE, "");
  const path = rawPath.split("?")[0].split("#")[0] || "index.html";
  const file = path.endsWith("/") ? `${path}index.html` : path;
  sitemapCount += 1;
  if (!existsSync(join(PUBLIC, file))) {
    fail(`sitemap.xml: no file for ${loc}`);
    sitemapFailures += 1;
  }
}
if (sitemapFailures === 0) pass(`sitemap.xml: ${sitemapCount} URLs resolve to files`);

/* 7. No literal "undefined" in document metadata */
for (const { name, html } of pages) {
  const title = html.match(/<title>([^<]*)<\/title>/);
  if (title && /undefined/i.test(title[1])) fail(`${name}: "undefined" in <title>`);
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/);
  if (desc && /undefined/i.test(desc[1])) fail(`${name}: "undefined" in description`);
}
pass("document metadata clean");

/* 8. SEO / GEO surface */
const dataSandbox = { window: {} };
runInNewContext(readFileSync(join(PUBLIC, "data.js"), "utf8"), dataSandbox, { filename: "data.js" });
const siteData = dataSandbox.window.siteData || { projects: [], notes: [] };
const projectSlugs = (siteData.projects || []).map((project) => project.slug);
const noteSlugs = (siteData.notes || []).map((note) => note.slug);

const entryDates = [...(siteData.projects || []), ...(siteData.notes || [])];
for (const entry of entryDates) {
  for (const field of ["date", "updated"]) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry[field] || "")) {
      fail(`data.js: ${entry.slug} is missing a valid ISO ${field}`);
    }
  }
}
if (existsSync(join(PUBLIC, "feed.xml"))) {
  const feed = readFileSync(join(PUBLIC, "feed.xml"), "utf8");
  for (const note of siteData.notes || []) {
    if (!feed.includes(`note.html?slug=${note.slug}`)) fail(`feed.xml: missing ${note.slug}`);
  }
  if ((feed.match(/<pubDate>/g) || []).length !== (siteData.notes || []).length) {
    fail("feed.xml: every note needs a <pubDate>");
  }
}
if (existsSync(join(PUBLIC, "sitemap.xml"))) {
  const map = readFileSync(join(PUBLIC, "sitemap.xml"), "utf8");
  for (const entry of entryDates) {
    if (!map.includes(`slug=${entry.slug}</loc>`)) fail(`sitemap.xml: missing ${entry.slug}`);
    if (!map.includes(`<lastmod>${entry.updated || entry.date}</lastmod>`)) {
      fail(`sitemap.xml: missing lastmod for ${entry.slug}`);
    }
  }
}
pass(`content dates: ${entryDates.length} entries carry date/updated (feed pubDate + sitemap lastmod)`);

const securityTxt = join(PUBLIC, ".well-known/security.txt");
if (!existsSync(securityTxt)) fail("missing public/.well-known/security.txt");
else if (!/Expires: \d{4}-\d{2}-\d{2}T/.test(readFileSync(securityTxt, "utf8"))) {
  fail("security.txt: missing RFC3339 Expires field");
}

const seoFiles = ["llms.txt", "llms-full.txt", "feed.xml", "archive.html", "robots.txt"];
for (const file of seoFiles) {
  if (!existsSync(join(PUBLIC, file))) fail(`missing SEO asset public/${file}`);
}

const robots = existsSync(join(PUBLIC, "robots.txt")) ? readFileSync(join(PUBLIC, "robots.txt"), "utf8") : "";
for (const bot of ["GPTBot", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Google-Extended", "Sitemap:"]) {
  if (!robots.includes(bot)) fail(`robots.txt: missing ${bot}`);
}

const archiveHtml = existsSync(join(PUBLIC, "archive.html")) ? readFileSync(join(PUBLIC, "archive.html"), "utf8") : "";
const feedXml = existsSync(join(PUBLIC, "feed.xml")) ? readFileSync(join(PUBLIC, "feed.xml"), "utf8") : "";
const llmsTxt = existsSync(join(PUBLIC, "llms-full.txt")) ? readFileSync(join(PUBLIC, "llms-full.txt"), "utf8") : "";
for (const slug of projectSlugs) {
  if (!archiveHtml.includes(`project.html?slug=${slug}`)) fail(`archive.html: missing project slug ${slug}`);
  if (!sitemap.includes(`project.html?slug=${slug}`)) fail(`sitemap.xml: missing project slug ${slug}`);
}
for (const slug of noteSlugs) {
  if (!archiveHtml.includes(`note.html?slug=${slug}`)) fail(`archive.html: missing note slug ${slug}`);
  if (!sitemap.includes(`note.html?slug=${slug}`)) fail(`sitemap.xml: missing note slug ${slug}`);
  if (!feedXml.includes(`note.html?slug=${slug}`)) fail(`feed.xml: missing note slug ${slug}`);
}
for (const entry of [...(siteData.projects || []), ...(siteData.notes || [])]) {
  if (!llmsTxt.includes(entry.title)) fail(`llms-full.txt: missing entry ${entry.title}`);
}
if (!sitemap.includes("archive.html")) fail("sitemap.xml: missing archive.html");

/* Every <loc> must match a canonical URL: a sitemap entry that disagrees with
   the page's canonical sends search engines two different preferred URLs. */
const canonicalSet = new Set();
for (const { html } of pages) {
  const match = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (match) canonicalSet.add(match[1]);
}
/* The /p/<slug>.html copies are what nginx serves for the ?slug= URLs, so
   their canonical has to match the sitemap entry exactly (it used to point at
   the bare project.html/note.html shell). */
const canonicalPrerenderDir = join(PUBLIC, "p");
if (existsSync(canonicalPrerenderDir)) {
  for (const file of readdirSync(canonicalPrerenderDir).filter((name) => name.endsWith(".html"))) {
    const html = readFileSync(join(canonicalPrerenderDir, file), "utf8");
    const match = html.match(/<link rel="canonical" href="([^"]+)"/);
    if (match) canonicalSet.add(match[1]);
  }
}
const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const mismatched = sitemapLocs.filter((loc) => !canonicalSet.has(loc));
if (mismatched.length) fail(`sitemap.xml <loc> without a matching canonical: ${mismatched.slice(0, 3).join(", ")}`);
pass(`sitemap/canonical alignment: ${sitemapLocs.length} URLs, ${mismatched.length} mismatched`);

/* hreflang pairs: a page that advertises translations must list zh-CN, en and
   x-default, and the en target must be the `?lang=en` view of its canonical. */
for (const { name, html } of pages) {
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
    .map((m) => [m[1], m[2]]);
  if (!alternates.length) {
    // Static pages without app.js must not advertise language alternates they can't honour.
    if (name !== "404.html" && name !== "archive.html" && !name.includes("project.html") && !name.includes("note.html")) {
      fail(`${name}: missing hreflang alternates`);
    }
    continue;
  }
  const langs = alternates.map(([lang]) => lang);
  for (const required of ["zh-CN", "en", "x-default"]) {
    if (!langs.includes(required)) fail(`${name}: hreflang missing ${required}`);
  }
  const enHref = (alternates.find(([lang]) => lang === "en") || [])[1] || "";
  if (canonical && !enHref.startsWith(canonical.split("?")[0])) {
    fail(`${name}: hreflang en target does not match the canonical path`);
  }
  if (canonical && !enHref.includes("lang=en")) fail(`${name}: hreflang en target must carry ?lang=en`);
}
pass(`hreflang: ${pages.filter(({ html }) => html.includes("hreflang=")).length} pages advertise zh-CN / en / x-default`);

/* The nginx response-level CSP pins the same inline-script hash as the page
   meta tags; if they drift, browsers enforce both and block the boot script. */
const nginxConf = existsSync(join(ROOT, "deploy/nginx.conf"))
  ? readFileSync(join(ROOT, "deploy/nginx.conf"), "utf8")
  : "";
const nginxHashes = [...new Set([...nginxConf.matchAll(/sha256-([A-Za-z0-9+/=]+)/g)].map((m) => m[1]))];
const pageHashes = [...new Set(pages.map(({ html }) => (html.match(/sha256-([A-Za-z0-9+/=]+)/) || [])[1]).filter(Boolean))];
for (const hash of nginxHashes) {
  if (!pageHashes.includes(hash)) {
    fail(`deploy/nginx.conf CSP pins a stale inline-script hash (${hash.slice(0, 12)}…) — run deploy:nginx after recomputing`);
  }
}
if (nginxHashes.length) pass(`CSP header parity: nginx pins the same inline-script hash as the pages`);

for (const { name, html } of pages) {
  if (!/<link rel="canonical"/.test(html)) fail(`${name}: missing canonical link`);
  if (!/<meta name="description"/.test(html)) fail(`${name}: missing meta description`);
  if (!/<meta property="og:title"/.test(html)) fail(`${name}: missing og:title`);
  if (!/<link rel="alternate" type="application\/rss\+xml"/.test(html)) fail(`${name}: missing RSS discovery link`);
  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  for (const block of jsonLdBlocks) {
    try {
      JSON.parse(block[1]);
    } catch (error) {
      fail(`${name}: invalid JSON-LD block (${error.message})`);
    }
  }
  if (name === "404.html") {
    if (!/<meta name="robots" content="noindex/.test(html)) fail("404.html: missing noindex robots meta");
  } else if (jsonLdBlocks.length === 0) {
    fail(`${name}: missing JSON-LD structured data`);
  }
}
pass(`SEO/GEO surface: ${projectSlugs.length} projects + ${noteSlugs.length} notes wired into llms/feed/archive/sitemap`);

/* 9. i18n parity: both locales expose the same keys, and every referenced
      key resolves (a missing key silently renders an empty string). */
const appSrc = readFileSync(join(PUBLIC, "app.js"), "utf8");
const dictStart = appSrc.indexOf("const I18N = {");
if (dictStart === -1) {
  fail("app.js: I18N dictionary not found");
} else {
  let depth = 0;
  let dictEnd = dictStart;
  for (let i = appSrc.indexOf("{", dictStart); i < appSrc.length; i += 1) {
    if (appSrc[i] === "{") depth += 1;
    else if (appSrc[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        dictEnd = i + 1;
        break;
      }
    }
  }
  const dict = appSrc.slice(dictStart, dictEnd);
  const enIndex = dict.indexOf("\n  en:");
  const keyOf = (segment) => [...segment.matchAll(/^\s+"([^"]+)":/gm)].map((m) => m[1]);
  const zhKeys = keyOf(dict.slice(0, enIndex));
  const enKeys = keyOf(dict.slice(enIndex, dict.lastIndexOf("\n}")));
  const missingEn = zhKeys.filter((key) => !enKeys.includes(key));
  const missingZh = enKeys.filter((key) => !zhKeys.includes(key));
  if (missingEn.length) fail(`i18n: keys missing in en: ${missingEn.slice(0, 5).join(", ")}`);
  if (missingZh.length) fail(`i18n: keys missing in zh: ${missingZh.slice(0, 5).join(", ")}`);

  /* Pages that never load app.js cannot translate data-i18n text, so any
     such attribute there would stay in the hard-coded language. */
  for (const { name, html } of pages) {
    if (html.includes("app.js?")) continue;
    const stray = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
    if (stray.length) fail(`${name}: uses data-i18n text without app.js (${stray.slice(0, 3).join(", ")})`);
  }

  const referenced = new Set();
  for (const { html } of pages) {
    for (const match of html.matchAll(/data-i18n(?:-aria|-placeholder)?="([^"]+)"/g)) referenced.add(match[1]);
  }
  for (const match of appSrc.matchAll(/\bt\("([^"]+)"\)/g)) referenced.add(match[1]);
  const allKeys = new Set([...zhKeys, ...enKeys]);
  const unresolved = [...referenced].filter((key) => !allKeys.has(key));
  if (unresolved.length) fail(`i18n: referenced keys missing from the dictionary: ${unresolved.slice(0, 5).join(", ")}`);

  /* Static copy ships both languages in the HTML (<span data-lang-zh> /
     <span data-lang-en>) and CSS picks one from [data-lang], which the boot
     script sets before first paint. That is what keeps English visits free of
     a Chinese flash and of the post-JS reflow, so the markup has to stay in
     lockstep with the dictionary — app.js no longer rewrites these nodes. */
  const valuesOf = (segment) => {
    const map = new Map();
    for (const match of segment.matchAll(/^\s+"([^"]+)": ("(?:[^"\\]|\\.)*")/gm)) {
      map.set(match[1], JSON.parse(match[2]));
    }
    return map;
  };
  const zhValues = valuesOf(dict.slice(0, enIndex));
  const enValues = valuesOf(dict.slice(enIndex, dict.lastIndexOf("\n}")));
  const decodeEntities = (text) =>
    text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const pairProblems = [];
  let pairs = 0;
  let pairSlots = 0;
  const pairRe =
    /<([a-zA-Z][a-zA-Z0-9]*)([^>]*?)\sdata-i18n="([^"]+)"[^>]*>\s*<span data-lang-zh>([\s\S]*?)<\/span><span data-lang-en>([\s\S]*?)<\/span>\s*<\/\1>/g;
  for (const { name, html } of pages) {
    if (!html.includes("app.js?")) continue;
    pairSlots += [...html.matchAll(/\sdata-i18n="/g)].length;
    for (const match of html.matchAll(pairRe)) {
      const key = match[3];
      pairs += 1;
      if (decodeEntities(match[4]).trim() !== String(zhValues.get(key)).trim()) {
        pairProblems.push(`${name}: ${key} zh text drifted from app.js`);
      }
      if (decodeEntities(match[5]).trim() !== String(enValues.get(key)).trim()) {
        pairProblems.push(`${name}: ${key} en text drifted from app.js`);
      }
    }
  }
  if (pairs !== pairSlots) {
    pairProblems.unshift(`${pairSlots - pairs} data-i18n node(s) are not a clean zh/en pair`);
  }
  if (pairProblems.length) fail(`i18n static pairs: ${pairProblems.slice(0, 5).join(" | ")}`);
  pass(
    `i18n: ${zhKeys.length} keys with zh/en parity, ${referenced.size} references resolve, ${pairs} static zh/en pairs match`
  );
}

/* 10. Dead code: a top-level declaration that is never referenced again. */
const jsFiles = ["app.js", "sw.js", "notfound.js"].filter((file) => existsSync(join(PUBLIC, file)));
for (const file of jsFiles) {
  const src = readFileSync(join(PUBLIC, file), "utf8");
  const declared = [...src.matchAll(/^(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/gm)].map((m) => m[1]);
  const orphans = declared.filter((name) => {
    const hits = src.match(new RegExp(`\\b${name.replace(/\$/g, "\\$")}\\b`, "g"));
    return (hits ? hits.length : 0) <= 1;
  });
  if (orphans.length) fail(`${file}: unreferenced declaration(s): ${orphans.slice(0, 5).join(", ")}`);
}

/* 11. CSS: balanced comments/braces, no stray selector commas, and no duplicated property inside a rule. */
const cssFiles = ["styles.css", "styles-home.css", "styles-about.css"].filter((file) =>
  existsSync(join(PUBLIC, file))
);
const cssSrc = readFileSync(join(PUBLIC, "styles.css"), "utf8");
for (const file of cssFiles) {
  const src = file === "styles.css" ? cssSrc : readFileSync(join(PUBLIC, file), "utf8");
  let clean = "";
  let inComment = false;
  let quote = null;
  let depth = 0;
  const syntaxProblems = [];
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    const next = src[i + 1];
    if (inComment) {
      if (ch === "*" && next === "/") {
        inComment = false;
        clean += "  ";
        i += 1;
      } else {
        clean += ch === "\n" ? "\n" : " ";
      }
      continue;
    }
    if (quote) {
      clean += ch;
      if (ch === "\\" && next) {
        clean += next;
        i += 1;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      clean += ch;
      continue;
    }
    if (ch === "/" && next === "*") {
      inComment = true;
      clean += "  ";
      i += 1;
      continue;
    }
    if (ch === "*" && next === "/") {
      syntaxProblems.push("stray comment closer */");
      clean += "  ";
      i += 1;
      continue;
    }
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth < 0) syntaxProblems.push("unmatched closing brace }");
    }
    clean += ch;
  }
  if (inComment) syntaxProblems.push("unclosed comment /*");
  if (depth !== 0) syntaxProblems.push(`unbalanced braces (depth ${depth})`);

  const repeatedProps = [];
  const badSelectors = [];
  for (const rule of clean.matchAll(/([^{};]+)\{([^{}]*)\}/g)) {
    const selector = rule[1].trim().replace(/\s+/g, " ");
    if (!selector || selector.startsWith("@")) continue;
    if (selector.startsWith(",") || selector.endsWith(",") || /,\s*,/.test(selector)) {
      badSelectors.push(selector.slice(0, 50));
    }
    const bodyNoStrings = rule[2].replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
    const props = [...bodyNoStrings.matchAll(/(?:^|;)\s*([a-z-]+)\s*:/g)].map((m) => m[1]);
    const dupes = props.filter((prop, index) => props.indexOf(prop) !== index);
    if (dupes.length) repeatedProps.push(`${selector.slice(0, 40)} → ${[...new Set(dupes)].join(", ")}`);
  }
  if (syntaxProblems.length) fail(`${file}: CSS syntax error: ${[...new Set(syntaxProblems)].join("; ")}`);
  if (badSelectors.length) fail(`${file}: stray comma in selector: ${badSelectors.slice(0, 3).join(" | ")}`);
  if (repeatedProps.length) fail(`${file}: duplicated property in rule: ${repeatedProps.slice(0, 3).join(" | ")}`);
}
pass(`dead code & CSS lint: ${jsFiles.length} scripts and ${cssFiles.length} stylesheets clean`);

/* 12. CSS split invariant: a rule whose selectors are all page-scoped must
       live in that page's stylesheet, so pages that don't load it stay slim. */
const splitFiles = {
  home: "styles-home.css",
  about: "styles-about.css"
};
for (const [page, file] of Object.entries(splitFiles)) {
  const target = join(PUBLIC, file);
  if (!existsSync(target)) {
    fail(`missing ${file} — the ${page}-page CSS split was removed without updating the pages`);
    continue;
  }
  const own = readFileSync(target, "utf8");
  const strayInShared = [];
  for (const rule of cssSrc.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = rule[1].trim().replace(/\s+/g, " ");
    if (selector.startsWith("@")) continue;
    const sels = selector.split(",").map((x) => x.trim()).filter(Boolean);
    if (!sels.length) continue;
    if (sels.every((sel) => sel.includes(`data-page="${page}"`))) {
      strayInShared.push(selector.slice(0, 40));
      break;
    }
  }
  if (strayInShared.length) {
    fail(`styles.css still carries ${page}-only rules (move them to ${file}): ${strayInShared[0]}`);
  }
  const loadedOn = pages.filter(({ html }) => html.includes(file));
  if (!loadedOn.length) fail(`${file} is generated but no page loads it`);
}
pass("CSS split: page-scoped rules live in their own stylesheet (home / about)");

/* 13. Prerendered detail pages: one file per slug, carrying the hero, and
       never added to the sitemap (they are served under the ?slug= URL). */
const prerenderDir = join(PUBLIC, "p");
const prerenderSlugs = [...projectSlugs, ...noteSlugs];
if (!existsSync(prerenderDir)) {
  fail("prerender: missing public/p directory — run npm run gen:seo");
} else {
  for (const slug of prerenderSlugs) {
    const file = join(prerenderDir, `${slug}.html`);
    if (!existsSync(file)) {
      fail(`prerender: missing public/p/${slug}.html`);
      continue;
    }
    const html = readFileSync(file, "utf8");
    const projectEntry = (siteData.projects || []).find((entry) => entry.slug === slug);
    const noteEntry = (siteData.notes || []).find((entry) => entry.slug === slug);
    const entryTitle = projectEntry ? projectEntry.title : noteEntry.title;
    const expectedCanonical = `${SITE}/${projectEntry ? "project" : "note"}.html?slug=${slug}`;
    if (!/class="[^"]*\bprerender-hero\b/.test(html)) fail(`prerender: public/p/${slug}.html has no hero block`);
    if (!/<h1[^>]*>/.test(html)) fail(`prerender: public/p/${slug}.html has no h1`);
    if (/<link rel="canonical" href="[^"]*\/p\//.test(html)) fail(`prerender: public/p/${slug}.html must keep the ?slug= canonical`);
    const title = html.match(/<title>([^<]*)<\/title>/);
    if (!title || !title[1].includes(entryTitle)) fail(`prerender: public/p/${slug}.html <title> is not entry-specific`);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
    if (!canonical || canonical[1] !== expectedCanonical) {
      fail(`prerender: public/p/${slug}.html canonical is not ${expectedCanonical}`);
    }
    if (!html.includes(`hreflang="en" href="${expectedCanonical}&amp;lang=en"`)) {
      fail(`prerender: public/p/${slug}.html has no en hreflang alternate`);
    }
    if (!html.includes('"url": "' + expectedCanonical + '"')) {
      fail(`prerender: public/p/${slug}.html JSON-LD does not carry the entry URL`);
    }
    if (!html.includes("data-lang-en")) fail(`prerender: public/p/${slug}.html hero is not bilingual`);
    if (projectEntry) {
      const highlights = Array.isArray(projectEntry.highlights) ? projectEntry.highlights.length : 0;
      const related = Array.isArray(projectEntry.relatedNotes) ? projectEntry.relatedNotes.length : 0;
      const projectIndex = projectSlugs.indexOf(slug);
      const expectedPager = (projectIndex > 0 ? 1 : 0) + (projectIndex < projectSlugs.length - 1 ? 1 : 0);
      const highlightCards = (html.match(/class="track-card"/g) || []).length;
      const relatedCards = (html.match(/class="track-card related-card related-note-card"/g) || []).length;
      const pagerCards = (html.match(/class="track-card related-card pager-card"/g) || []).length;
      if (!html.includes('class="build-track-grid"')) fail(`prerender: public/p/${slug}.html has no project body`);
      if (highlightCards !== highlights) fail(`prerender: public/p/${slug}.html ships ${highlightCards} highlights for ${highlights}`);
      if (relatedCards !== related) fail(`prerender: public/p/${slug}.html ships ${relatedCards} related notes for ${related}`);
      if (pagerCards !== expectedPager) fail(`prerender: public/p/${slug}.html ships ${pagerCards} pager cards, expected ${expectedPager}`);
      const bodyStart = html.indexOf('<section class="section">');
      const mainEnd = html.indexOf("</main>", bodyStart);
      const bodyHtml = bodyStart >= 0 && mainEnd > bodyStart ? html.slice(bodyStart, mainEnd) : "";
      if (/class="[^"]*\breveal\b/.test(bodyHtml)) {
        fail(`prerender: public/p/${slug}.html body must not carry .reveal`);
      }
    }
    if (noteEntry) {
      const bullets = Array.isArray(noteEntry.bullets) ? noteEntry.bullets.length : 0;
      const builds = Array.isArray(noteEntry.relatedProjects) ? noteEntry.relatedProjects.length : 0;
      const points = (html.match(/class="essay-point"/g) || []).length;
      const buildRows = (html.match(/class="essay-build"/g) || []).length;
      if (!html.includes('class="essay-layout"')) fail(`prerender: public/p/${slug}.html has no essay body`);
      if (points !== bullets) fail(`prerender: public/p/${slug}.html ships ${points} points for ${bullets}`);
      if (buildRows !== builds) fail(`prerender: public/p/${slug}.html ships ${buildRows} builds for ${builds}`);
      if (!html.includes('class="essay-rail"')) fail(`prerender: public/p/${slug}.html has no essay rail`);
      const bodyStart = html.indexOf('<div class="essay-layout">');
      const mainEnd = html.indexOf("</main>", bodyStart);
      const bodyHtml = bodyStart >= 0 && mainEnd > bodyStart ? html.slice(bodyStart, mainEnd) : "";
      if (/class="[^"]*\breveal\b/.test(bodyHtml)) {
        fail(`prerender: public/p/${slug}.html body must not carry .reveal`);
      }
    }
  }
  for (const loc of sitemapLocs) {
    if (loc.includes("/p/")) fail(`sitemap.xml must not list prerendered file ${loc}`);
  }
  const orphanFiles = readdirSync(prerenderDir)
    .filter((file) => file.endsWith(".html") && !prerenderSlugs.includes(file.replace(/\.html$/, "")));
  if (orphanFiles.length) fail(`prerender: orphaned file(s) for removed slugs: ${orphanFiles.slice(0, 5).join(", ")}`);
  pass(`prerender: ${prerenderSlugs.length} detail pages carry a bilingual hero and entry-specific head (not in the sitemap, no orphans)`);
}

/* 14. Data split: listing pages must not ship the detail-only copy. */
const dataListPath = join(PUBLIC, "data-list.js");
if (!existsSync(dataListPath)) {
  fail("missing public/data-list.js — run npm run gen:seo");
} else {
  const listSrc = readFileSync(dataListPath, "utf8");
  const listFileSize = listSrc.length;
  const fullSize = readFileSync(join(PUBLIC, "data.js"), "utf8").length;
  if (listFileSize >= fullSize) fail("data-list.js is not smaller than data.js");
  const listSandbox = { window: {} };
  runInNewContext(listSrc, listSandbox, { filename: "data-list.js" });
  const listNotes = (listSandbox.window.siteData && listSandbox.window.siteData.notes) || [];
  const fullWithBuilds = (siteData.notes || []).filter((n) => Array.isArray(n.relatedProjects) && n.relatedProjects.length > 0).length;
  const listWithBuilds = listNotes.filter((n) => Array.isArray(n.relatedProjects) && n.relatedProjects.length > 0).length;
  if (fullWithBuilds > 0 && listWithBuilds !== fullWithBuilds) {
    fail(`data-list.js: stripped relatedProjects from notes (${listWithBuilds}/${fullWithBuilds} preserved)`);
  }
  /* The essays index leads with the newest entry and quotes its lens, and every
     row prints a read time: those fields survive the prune on purpose, and a
     later prune that drops them would silently empty the lead/rows instead of
     failing here. */
  const pruneRequirements = ["lens", "lensZh", "readMin", "titleEn", "summaryEn", "relatedProjects"];
  const prunedMissing = [];
  for (const note of listNotes) {
    for (const field of pruneRequirements) {
      if (note[field] === undefined) prunedMissing.push(`${note.slug || "?"}: ${field}`);
    }
  }
  if (prunedMissing.length) {
    fail(`data-list.js: the essays index needs ${pruneRequirements.join(" / ")} — missing ${prunedMissing.slice(0, 3).join(", ")}`);
  }
  for (const { name, html } of pages) {
    const detailShell = name === "project.html" || name === "note.html";
    if (detailShell && !html.includes("data.js?")) fail(`${name}: detail shell must load the full data.js`);
    if (!detailShell && html.includes("data.js?")) fail(`${name}: listings must load the pruned data-list.js`);
  }
  pass(`data split: listing pages use data-list.js (${Math.round(listFileSize / 1024)} KB) instead of data.js (${Math.round(fullSize / 1024)} KB), essay fields preserved`);
}

/* 15. Essays index prerender: the listing ships its lead + rows in the HTML
       (no-JS readers and the LCP element both depend on it), the block must
       match data.js, keep both languages, and stay free of `.reveal` — with
       JS disabled the reveal classes would leave every entry invisible. */
const notesPageHtml = (pages.find(({ name }) => name === "notes.html") || {}).html || "";
const indexStartTag = "<!-- gen:essay-index start -->";
const indexEndTag = "<!-- gen:essay-index end -->";
const indexStart = notesPageHtml.indexOf(indexStartTag);
const indexEnd = notesPageHtml.indexOf(indexEndTag);
if (indexStart === -1 || indexEnd === -1 || indexEnd < indexStart) {
  fail("notes.html: generated essays-index markers are missing");
} else {
  const block = notesPageHtml.slice(indexStart + indexStartTag.length, indexEnd);
  const leadCount = (block.match(/class="essay-lead"/g) || []).length;
  const rowCount = (block.match(/class="essay-row"/g) || []).length;
  if (leadCount !== 1) fail(`notes.html: essays index must ship exactly one lead panel (found ${leadCount})`);
  if (rowCount !== Math.max(0, noteSlugs.length - 1)) {
    fail(`notes.html: essays index ships ${rowCount} rows for ${noteSlugs.length} notes`);
  }
  const missingSlug = noteSlugs.filter((slug) => !block.includes(`note.html?slug=${slug}`));
  if (missingSlug.length) fail(`notes.html: essays index is missing ${missingSlug.slice(0, 3).join(", ")}`);
  if (!block.includes('data-lang-zh') || !block.includes('data-lang-en')) {
    fail("notes.html: prerendered essays index is not bilingual");
  }
  if (/class="[^"]*\breveal\b/.test(block)) {
    fail("notes.html: prerendered essays index must not carry .reveal (no-JS visitors would see nothing)");
  }
  const countNode = notesPageHtml.match(/<strong data-note-count>(\d+)<\/strong>/);
  if (!countNode || Number(countNode[1]) !== noteSlugs.length) {
    fail(`notes.html: static note count is ${countNode ? countNode[1] : "missing"}, expected ${noteSlugs.length}`);
  }
  pass(`essays index prerender: 1 lead + ${rowCount} rows in notes.html, bilingual, no .reveal`);
}

const projectsPageHtml = (pages.find(({ name }) => name === "projects.html") || {}).html || "";
const projectStartTag = "<!-- gen:project-index start -->";
const projectEndTag = "<!-- gen:project-index end -->";
const projectStart = projectsPageHtml.indexOf(projectStartTag);
const projectEnd = projectsPageHtml.indexOf(projectEndTag);
if (projectStart === -1 || projectEnd === -1 || projectEnd < projectStart) {
  fail("projects.html: generated projects-index markers are missing");
} else {
  const block = projectsPageHtml.slice(projectStart + projectStartTag.length, projectEnd);
  const cards = (block.match(/class="repo-card project-entry-card"/g) || []).length;
  if (cards !== projectSlugs.length) {
    fail(`projects.html: projects index ships ${cards} cards for ${projectSlugs.length} projects`);
  }
  const missingSlug = projectSlugs.filter((slug) => !block.includes(`project.html?slug=${slug}`));
  if (missingSlug.length) fail(`projects.html: projects index is missing ${missingSlug.slice(0, 3).join(", ")}`);
  if (!block.includes("data-lang-zh") || !block.includes("data-lang-en")) {
    fail("projects.html: prerendered projects index is not bilingual");
  }
  if (/class="[^"]*\breveal\b/.test(block)) {
    fail("projects.html: prerendered projects index must not carry .reveal (no-JS visitors would see nothing)");
  }
  const projectCountNode = projectsPageHtml.match(/<strong data-project-count>(\d+)<\/strong>/);
  if (!projectCountNode || Number(projectCountNode[1]) !== projectSlugs.length) {
    fail(`projects.html: static project count is ${projectCountNode ? projectCountNode[1] : "missing"}, expected ${projectSlugs.length}`);
  }
  pass(`projects index prerender: ${cards} cards in projects.html, bilingual, no .reveal`);
}

const showcasePageHtml = (pages.find(({ name }) => name === "showcase.html") || {}).html || "";
const showcaseStartTag = "<!-- gen:showcase-index start -->";
const showcaseEndTag = "<!-- gen:showcase-index end -->";
const showcaseStart = showcasePageHtml.indexOf(showcaseStartTag);
const showcaseEnd = showcasePageHtml.indexOf(showcaseEndTag);
const demoProjects = (siteData.projects || []).filter((project) => project.demoUrl);
if (showcaseStart === -1 || showcaseEnd === -1 || showcaseEnd < showcaseStart) {
  fail("showcase.html: generated showcase-index markers are missing");
} else {
  const block = showcasePageHtml.slice(showcaseStart + showcaseStartTag.length, showcaseEnd);
  const cards = (block.match(/class="showcase-card"/g) || []).length;
  if (cards !== demoProjects.length) {
    fail(`showcase.html: showcase ships ${cards} cards for ${demoProjects.length} demo projects`);
  }
  const missingDemo = demoProjects.filter((project) => !block.includes(project.demoUrl));
  if (missingDemo.length) {
    fail(`showcase.html: showcase is missing demo URL(s): ${missingDemo.map((project) => project.slug).slice(0, 3).join(", ")}`);
  }
  const missingDetail = demoProjects.filter((project) => !block.includes(`project.html?slug=${project.slug}`));
  if (missingDetail.length) {
    fail(`showcase.html: showcase is missing detail link(s): ${missingDetail.map((project) => project.slug).slice(0, 3).join(", ")}`);
  }
  if (!block.includes("data-lang-zh") || !block.includes("data-lang-en")) {
    fail("showcase.html: prerendered showcase cards are not bilingual");
  }
  if (/class="[^"]*\breveal\b/.test(block)) {
    fail("showcase.html: prerendered showcase cards must not carry .reveal (no-JS visitors would see nothing)");
  }
  pass(`showcase prerender: ${cards} bilingual cards in showcase.html, no .reveal`);
}

const indexPageHtml = (pages.find(({ name }) => name === "index.html") || {}).html || "";
const homeProblem = [];
const homeBlock = (name) => {
  const startTag = `<!-- gen:${name} start -->`;
  const endTag = `<!-- gen:${name} end -->`;
  const start = indexPageHtml.indexOf(startTag);
  const end = indexPageHtml.indexOf(endTag);
  if (start === -1 || end === -1 || end < start) {
    homeProblem.push(`index.html: ${startTag} markers missing`);
    return "";
  }
  return indexPageHtml.slice(start + startTag.length, end);
};
const featuredProjects = (siteData.projects || []).filter((project) => project.featured);
const demoProjectsWithPreview = (siteData.projects || []).filter((project) => project.demoUrl && project.preview);
const featuredNotes = [...(siteData.notes || [])]
  .filter((note) => note.featured)
  .sort((a, b) => String(b.updated || b.date || "").localeCompare(String(a.updated || a.date || "")))
  .slice(0, 4);
const homeRegions = [
  ["home-signals", (siteData.profile && siteData.profile.now) || [], "home-signal-row"],
  ["home-stats", [1, 2, 3], "hero-stat"],
  ["home-reel", demoProjectsWithPreview, "hero-reel-slide"],
  ["home-projects", featuredProjects, "work-card"],
  ["home-demos", demoProjectsWithPreview, "demo-card"],
  ["home-notes", featuredNotes, "note-card"]
];
for (const [name, entries, className] of homeRegions) {
  const block = homeBlock(name);
  if (!block) continue;
  const count = (block.match(new RegExp(`class="${className}(?: |")`, "g")) || []).length;
  if (count !== entries.length) homeProblem.push(`index.html: ${name} ships ${count} entries, expected ${entries.length}`);
  if (!block.includes("data-lang-zh") || !block.includes("data-lang-en")) {
    homeProblem.push(`index.html: ${name} is not bilingual`);
  }
  if (/class="[^"]*\breveal\b/.test(block)) {
    homeProblem.push(`index.html: ${name} must not carry .reveal (no-JS visitors would see nothing)`);
  }
}
const homeStatsBlock = homeBlock("home-stats");
for (const [attr, expected] of [
  ["data-project-count", (siteData.projects || []).length],
  ["data-note-count", (siteData.notes || []).length],
  ["data-demo-count", demoProjectsWithPreview.length]
]) {
  const found = homeStatsBlock.match(new RegExp(`<strong ${attr}>([^<]*)</strong>`));
  if (!found || Number(found[1]) !== expected) {
    homeProblem.push(`index.html: home-stats ${attr} is ${found ? found[1] : "missing"}, expected ${expected}`);
  }
}
const homeReelBlock = homeBlock("home-reel");
const reelDots = (homeReelBlock.match(/class="hero-reel-dot(?: |")/g) || []).length;
if (reelDots !== demoProjectsWithPreview.length) {
  homeProblem.push(`index.html: home-reel ships ${reelDots} dots, expected ${demoProjectsWithPreview.length}`);
}
const activeReelSlides = (homeReelBlock.match(/class="hero-reel-slide is-active"/g) || []).length;
if (activeReelSlides !== 1) {
  homeProblem.push(`index.html: home-reel ships ${activeReelSlides} active slides, expected 1`);
}
const expectedReelImages = demoProjectsWithPreview.reduce((count, project) => {
  const hasLight = Boolean(project.previewLight || project.previewLightEn);
  const hasEn = Boolean(project.previewEn || project.previewLightEn);
  return count + (hasLight ? 2 : 1) * (hasEn ? 2 : 1);
}, 0);
const reelImages = (homeReelBlock.match(/<img class="theme-shot/g) || []).length;
if (reelImages !== expectedReelImages) {
  homeProblem.push(`index.html: home-reel ships ${reelImages} real screenshot images, expected ${expectedReelImages}`);
}
if (/hero-reel-scene/.test(homeReelBlock)) {
  homeProblem.push("index.html: home-reel still ships a scene overlay instead of the demo screenshot");
}
for (const project of featuredProjects) {
  if (!indexPageHtml.includes(`project.html?slug=${project.slug}`)) homeProblem.push(`index.html: missing featured project ${project.slug}`);
}
for (const note of featuredNotes) {
  if (!indexPageHtml.includes(`note.html?slug=${note.slug}`)) homeProblem.push(`index.html: missing featured note ${note.slug}`);
}
if (homeProblem.length) fail(`home prerender: ${homeProblem.slice(0, 3).join(" | ")}`);
else {
  pass(
    `home prerender: ${(siteData.profile.now || []).length} signal rows + 3 stat cells + ${demoProjectsWithPreview.length} reel slides + ${featuredProjects.length} work cards + ${
      demoProjectsWithPreview.length
    } demo cards + ${featuredNotes.length} note cards in index.html`
  );
}

const aboutPageHtml = (pages.find(({ name }) => name === "about.html") || {}).html || "";
const aboutProblem = [];
const aboutBlock = (name) => {
  const startTag = `<!-- gen:${name} start -->`;
  const endTag = `<!-- gen:${name} end -->`;
  const start = aboutPageHtml.indexOf(startTag);
  const end = aboutPageHtml.indexOf(endTag);
  if (start === -1 || end === -1 || end < start) {
    aboutProblem.push(`about.html: ${startTag} markers missing`);
    return "";
  }
  return aboutPageHtml.slice(start + startTag.length, end);
};
const focusItems = (siteData.profile && siteData.profile.focus) || [];
const nowItems = (siteData.profile && siteData.profile.now) || [];
const focusBlock = aboutBlock("about-focus");
if (focusBlock) {
  const chips = (focusBlock.match(/<span>/g) || []).length;
  if (chips !== focusItems.length) aboutProblem.push(`about focus ships ${chips} chips for ${focusItems.length}`);
}
const nowBlock = aboutBlock("about-now");
if (nowBlock) {
  const rows = (nowBlock.match(/class="about-now-row"/g) || []).length;
  if (rows !== nowItems.length) aboutProblem.push(`about now ships ${rows} rows for ${nowItems.length}`);
  if (!nowBlock.includes("data-lang-zh") || !nowBlock.includes("data-lang-en")) {
    aboutProblem.push("about now rows are not bilingual");
  }
  if (/class="[^"]*\breveal\b/.test(nowBlock)) aboutProblem.push("about now rows must not carry .reveal");
  for (const item of nowItems) {
    const project = (siteData.projects || []).find((entry) => entry.slug === item.slug);
    const href = project ? `project.html?slug=${project.slug}` : "./projects.html";
    if (!nowBlock.includes(href)) aboutProblem.push(`about now is missing ${item.slug}`);
  }
}
const aboutProjectCount = aboutPageHtml.match(/<strong data-project-count>(\d+)<\/strong>/);
const aboutNoteCount = aboutPageHtml.match(/<strong data-note-count>(\d+)<\/strong>/);
if (!aboutProjectCount || Number(aboutProjectCount[1]) !== (siteData.projects || []).length) {
  aboutProblem.push(`about project count is ${aboutProjectCount ? aboutProjectCount[1] : "missing"}`);
}
if (!aboutNoteCount || Number(aboutNoteCount[1]) !== (siteData.notes || []).length) {
  aboutProblem.push(`about note count is ${aboutNoteCount ? aboutNoteCount[1] : "missing"}`);
}
if (aboutProblem.length) fail(`about prerender: ${aboutProblem.slice(0, 3).join(" | ")}`);
else {
  pass(`about prerender: ${focusItems.length} focus chips + ${nowItems.length} now rows + ${siteData.projects.length}/${siteData.notes.length} counts`);
}

/* 15. Script syntax floor: the site has to render on older phone WebViews.
       Android WebView < 80 and WeChat's X5 (before its 2020 Chromium rebase)
       cannot parse ES2020 syntax, and the failure mode is a *parse-time*
       SyntaxError — nothing in app.js runs, so the home page keeps its static
       hero and silently loses every JS-rendered section (build cards, notes,
       signal rows, lens items) instead of degrading gracefully. Optional
       chaining was in app.js until 2026-11-13 and produced exactly that on a
       phone. Keep the shipped scripts at ES2018. */
const ES2020_TOKENS = ["?.", "??", "||=", "&&=", "??=", ".at(", "flatMap(", "fromEntries(", "replaceAll(", "structuredClone("];
const syntaxHits = [];
const shippedScripts = ["app.js", "sw.js", "boot-guard.js", "notfound.js", "umami-config.js"].filter((file) =>
  existsSync(join(PUBLIC, file))
);
for (const file of shippedScripts) {
  const src = readFileSync(join(PUBLIC, file), "utf8");
  for (const token of ES2020_TOKENS) {
    if (src.includes(token)) syntaxHits.push(`${file}: ${token}`);
  }
}
if (syntaxHits.length > 0) {
  fail(`ES2020+ syntax breaks older mobile WebViews: ${syntaxHits.join(", ")}`);
} else {
  pass(`${shippedScripts.length} shipped scripts stay within ES2018 (older Android WebView / WeChat X5 can parse them)`);
}

/* 16. Demo previews: a screenshot is only rendered when `preview` exists, so a
       typo or a forgotten file silently drops the image from the home band and
       the Showcase page. Also catches a preview on a project with no demoUrl,
       superseded/orphan files, and low-resolution captures (the 16:10 cards
       must ship at 1920x1200 so they stay sharp on 2x/3x displays). */
const webpSize = (buf) => {
  if (buf.length < 30 || buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") return null;
  const fourcc = buf.toString("ascii", 12, 16);
  if (fourcc === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  if (fourcc === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  if (fourcc === "VP8L") {
    const bits = buf.readUInt32LE(21);
    return { w: 1 + (bits & 0x3fff), h: 1 + ((bits >> 14) & 0x3fff) };
  }
  return null;
};
const previewProblems = [];
const previewRefs = new Set();
const previewProjects = (siteData.projects || []).filter((project) => project.preview);
for (const project of previewProjects) {
  const rel = String(project.preview).replace(/^\.\//, "");
  const fields = [["preview", rel]];
  for (const field of ["previewLight", "previewEn", "previewLightEn"]) {
    if (project[field]) fields.push([field, String(project[field]).replace(/^\.\//, "")]);
  }
  for (const [field, fileRel] of fields) {
    previewRefs.add(fileRel);
    const fullPath = join(PUBLIC, fileRel);
    if (!existsSync(fullPath)) {
      previewProblems.push(`${project.slug}: missing ${project[field]}`);
      continue;
    }
    const dim = webpSize(readFileSync(fullPath));
    if (!dim || dim.w !== 1920 || dim.h !== 1200) {
      previewProblems.push(`${project.slug} ${field}: ${fileRel} is ${dim ? `${dim.w}x${dim.h}` : "not a WebP"}, expected 1920x1200 WebP`);
    }
  }
  if (!project.demoUrl) previewProblems.push(`${project.slug}: has preview but no demoUrl`);
}
for (const project of siteData.projects || []) {
  if (project.demoUrl && !project.preview) previewProblems.push(`${project.slug}: has demoUrl but no preview`);
}
const shotDir = join(PUBLIC, "shots");
for (const file of existsSync(shotDir) ? readdirSync(shotDir) : []) {
  if (!previewRefs.has("shots/" + file)) previewProblems.push(`orphan shot: shots/${file}`);
}
if (previewProblems.length > 0) {
  fail(`demo previews: ${previewProblems.join("; ")}`);
} else {
  const variantShots = previewProjects.reduce((count, project) => count + ["previewLight", "previewEn", "previewLightEn"].filter((field) => project[field]).length, 0);
  pass(`demo previews: ${previewProjects.length} default shot(s) + ${variantShots} theme/language variant(s), all 1920x1200 WebP and paired with demo URLs`);
}

/* 17. Social previews: every page advertises its own 1200x630 JPEG and the
       file it points at actually exists (a broken og:image degrades a shared
       link to a blank card without breaking anything the page itself shows). */
const jpegSize = (buf) => {
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i += 1; continue; }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    if (marker === 0xd8 || marker === 0xd9) { i += 2; continue; }
    const len = buf.readUInt16BE(i + 2);
    i += 2 + len;
  }
  return null;
};
const allHtml = [
  ...pages.map(({ name, html }) => ({ name, html })),
  ...(existsSync(prerenderDir)
    ? readdirSync(prerenderDir).filter((n) => n.endsWith(".html")).sort().map((n) => ({ name: "p/" + n, html: readFileSync(join(prerenderDir, n), "utf8") }))
    : [])
];
const ogProblems = [];
const ogRefs = new Set();
const detailOg = [];
for (const { name, html } of allHtml) {
  const og = (html.match(/<meta property="og:image" content="([^"]+)"/) || [])[1];
  const tw = (html.match(/<meta name="twitter:image" content="([^"]+)"/) || [])[1];
  const alt = (html.match(/<meta property="og:image:alt" content="([^"]+)"/) || [])[1];
  if (!og) { ogProblems.push(name + ": no og:image"); continue; }
  if (tw !== og) ogProblems.push(name + ": twitter:image differs from og:image");
  if (!alt) ogProblems.push(name + ": no og:image:alt");
  const rel = og.replace(SITE + "/", "");
  if (name.startsWith("p/")) detailOg.push(rel);
  if (!rel.startsWith("og/") || !rel.endsWith(".jpg")) {
    ogProblems.push(name + ": og:image must be a committed JPEG card under og/ (got " + rel + ")");
    continue;
  }
  if (!existsSync(join(PUBLIC, rel))) { ogProblems.push(name + ": missing " + rel); continue; }
  ogRefs.add(rel);
  const dim = jpegSize(readFileSync(join(PUBLIC, rel)));
  if (!dim || dim.w !== 1200 || dim.h !== 630) {
    ogProblems.push(name + ": " + rel + " is " + (dim ? dim.w + "x" + dim.h : "unparseable") + ", expected 1200x630");
  }
}
if (new Set(detailOg).size !== detailOg.length) ogProblems.push("detail og:image values are not unique per slug");
const ogFiles = readdirSync(join(PUBLIC, "og"));
for (const file of ogFiles) if (!ogRefs.has("og/" + file)) ogProblems.push("orphan og image: og/" + file);
if (ogProblems.length > 0) fail("social previews: " + ogProblems.join("; "));
else pass(`social previews: ${allHtml.length} pages own an existing 1200x630 JPEG card under og/ (${detailOg.length} detail cards unique per slug)`);

/* Summary */
console.log(results.join("\n"));
if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nAll release checks passed");
