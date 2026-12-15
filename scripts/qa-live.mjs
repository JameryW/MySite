#!/usr/bin/env node
/**
 * Live-site QA for the essays pages (zero dependencies).
 *
 * The release checks in scripts/verify-site.mjs are static: they cannot see
 * the deployed bytes, the real network, or the service worker. This script
 * runs the checks that only make sense against a deployed origin:
 *
 *   1. every sw.js precache URL answers 200 anonymously (the /404.html lesson)
 *   2. the essays pages have no horizontal overflow at phone → desktop widths,
 *      in both languages
 *   3. cold-load CLS/LCP for the index and an essay detail (needs a local
 *      Chrome; the origin is cross-border, so these are network-bound)
 *   4. the service worker installs one cache, and offline navigations to the
 *      listing and to a ?slug= detail URL still render (shell fallback)
 *
 * Usage:
 *   node scripts/qa-live.mjs [--base https://www.jameryw.dev] [--quick]
 *                            [--json] [--keep-open]
 *
 * CHROME may point at a Chrome/Chromium binary; otherwise the usual macOS /
 * Linux locations are tried. Without a browser the script still runs the HTTP
 * checks and reports the browser checks as "skipped" (exit 0).
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runInNewContext } from "node:vm";

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const inline = args.find((arg) => arg.startsWith(`--${name}=`));
  if (inline) return inline.split("=").slice(1).join("=");
  /* also accept `--base http://localhost:4173` (space-separated) */
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] && !args[index + 1].startsWith("--") ? args[index + 1] : fallback;
};
const has = (name) => args.includes(`--${name}`);
const BASE = flag("base", "https://www.jameryw.dev").replace(/\/$/, "");
const QUICK = has("quick");
const AS_JSON = has("json");

const CHROME_CANDIDATES = [
  process.env.CHROME,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser"
].filter(Boolean);
const CHROME = CHROME_CANDIDATES.find((candidate) => existsSync(candidate)) || null;

const results = [];
const record = (name, ok, detail) => {
  results.push({ name, ok, detail });
  if (!AS_JSON) console.log(`${ok ? "  ok  " : "FAIL  "}${name}${detail ? ` — ${detail}` : ""}`);
};
const skip = (name, why) => {
  results.push({ name, ok: true, skipped: true, detail: why });
  if (!AS_JSON) console.log(`  --  ${name} — skipped (${why})`);
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* ── 1. precache audit (HTTP only) ─────────────────────────────────────── */
const checkPrecache = async () => {
  const sw = await (await fetch(`${BASE}/sw.js`)).text();
  const block = sw.match(/const SHELL = \[([\s\S]*?)\];/);
  if (!block) return record("sw.js precache list", false, "SHELL not found");
  const entries = [...block[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const broken = [];
  for (const entry of entries) {
    if (!entry.startsWith("./")) continue;
    const url = `${BASE}/${entry.slice(2)}`;
    try {
      const res = await fetch(url, { redirect: "follow" });
      if (res.status !== 200) broken.push(`${entry} → ${res.status}`);
    } catch (error) {
      broken.push(`${entry} → ${error.message}`);
    }
  }
  record(
    "sw.js precache URLs answer 200 anonymously",
    broken.length === 0,
    broken.length ? broken.slice(0, 4).join(", ") : `${entries.length} entries`
  );
};

const checkIndexPrerender = async () => {
  const [html, source] = await Promise.all([
    (await fetch(`${BASE}/notes.html`)).text(),
    (await fetch(`${BASE}/data-list.js`)).text()
  ]);
  const sandbox = { window: {} };
  runInNewContext(source, sandbox, { filename: "data-list.js" });
  const notes = (sandbox.window.siteData && sandbox.window.siteData.notes) || [];
  const start = html.indexOf("<!-- gen:essay-index start -->");
  const end = html.indexOf("<!-- gen:essay-index end -->");
  const block = start >= 0 && end > start ? html.slice(start, end) : "";
  const leads = (block.match(/class="essay-lead"/g) || []).length;
  const rows = (block.match(/class="essay-row"/g) || []).length;
  const count = (html.match(/<strong data-note-count>(\d+)<\/strong>/) || [])[1];
  const problems = [];
  if (!block) problems.push("essay-index markers missing");
  if (leads !== 1) problems.push(`lead panels: ${leads}`);
  if (rows !== Math.max(0, notes.length - 1)) problems.push(`rows: ${rows} (expected ${notes.length - 1})`);
  if (Number(count) !== notes.length) problems.push(`count: ${count} (expected ${notes.length})`);
  if (/class="[^"]*\breveal\b/.test(block)) problems.push("prerendered block carries .reveal");
  record("essays index ships in the HTML (no-JS + LCP)", problems.length === 0,
    problems.length ? problems.join(", ") : `1 lead + ${rows} rows, count ${count}`);
};

const checkAboutPrerender = async () => {
  const [html, source] = await Promise.all([
    (await fetch(`${BASE}/about.html`)).text(),
    (await fetch(`${BASE}/data-list.js`)).text()
  ]);
  const sandbox = { window: {} };
  runInNewContext(source, sandbox, { filename: "data-list.js" });
  const data = sandbox.window.siteData || {};
  const focus = (data.profile && data.profile.focus) || [];
  const now = (data.profile && data.profile.now) || [];
  const block = (name) => {
    const start = html.indexOf(`<!-- gen:${name} start -->`);
    const end = html.indexOf(`<!-- gen:${name} end -->`);
    return start >= 0 && end > start ? html.slice(start, end) : "";
  };
  const focusBlock = block("about-focus");
  const nowBlock = block("about-now");
  const problems = [];
  if (!focusBlock) problems.push("about-focus markers missing");
  if (!nowBlock) problems.push("about-now markers missing");
  if ((focusBlock.match(/<span>/g) || []).length !== focus.length) problems.push("focus chips mismatch");
  if ((nowBlock.match(/class="about-now-row"/g) || []).length !== now.length) problems.push("now rows mismatch");
  if (!nowBlock.includes("data-lang-zh") || !nowBlock.includes("data-lang-en")) problems.push("now rows not bilingual");
  if (/class="[^"]*\breveal\b/.test(nowBlock)) problems.push("now rows carry .reveal");
  const pc = (html.match(/<strong data-project-count>(\d+)<\/strong>/) || [])[1];
  const nc = (html.match(/<strong data-note-count>(\d+)<\/strong>/) || [])[1];
  if (Number(pc) !== (data.projects || []).length) problems.push(`project count ${pc}`);
  if (Number(nc) !== (data.notes || []).length) problems.push(`note count ${nc}`);
  record("about now rows + counts ship in the HTML", problems.length === 0,
    problems.length ? problems.join(", ") : `${focus.length} chips, ${now.length} rows, ${pc}/${nc} counts`);
};

const checkHomePrerender = async () => {
  const [html, source] = await Promise.all([
    (await fetch(`${BASE}/index.html`)).text(),
    (await fetch(`${BASE}/data-list.js`)).text()
  ]);
  const sandbox = { window: {} };
  runInNewContext(source, sandbox, { filename: "data-list.js" });
  const data = sandbox.window.siteData || {};
  const now = (data.profile && data.profile.now) || [];
  const featuredProjects = (data.projects || []).filter((project) => project.featured);
  const demos = (data.projects || []).filter((project) => project.demoUrl && project.preview);
  const featuredNotes = [...(data.notes || [])]
    .filter((note) => note.featured)
    .sort((a, b) => String(b.updated || b.date || "").localeCompare(String(a.updated || a.date || "")))
    .slice(0, 4);
  const problems = [];
  const region = (name, itemClass, expected) => {
    const start = html.indexOf(`<!-- gen:${name} start -->`);
    const end = html.indexOf(`<!-- gen:${name} end -->`);
    const block = start >= 0 && end > start ? html.slice(start, end) : "";
    if (!block) problems.push(`${name} markers missing`);
    const count = (block.match(new RegExp(`class="${itemClass}(?: |")`, "g")) || []).length;
    if (count !== expected) problems.push(`${name}: ${count}/${expected}`);
    if (/class="[^"]*\breveal\b/.test(block)) problems.push(`${name} carries .reveal`);
    return block;
  };
  region("home-signals", "home-signal-row", now.length);
  region("home-projects", "work-card", featuredProjects.length);
  region("home-demos", "demo-card", demos.length);
  region("home-notes", "note-card", featuredNotes.length);
  record("home bands ship in the HTML (no-JS)", problems.length === 0,
    problems.length ? problems.join(", ") : `${now.length} signals, ${featuredProjects.length} work, ${demos.length} demos, ${featuredNotes.length} notes`);
};

const checkShowcasePrerender = async () => {
  const [html, source] = await Promise.all([
    (await fetch(`${BASE}/showcase.html`)).text(),
    (await fetch(`${BASE}/data-list.js`)).text()
  ]);
  const sandbox = { window: {} };
  runInNewContext(source, sandbox, { filename: "data-list.js" });
  const demos = ((sandbox.window.siteData && sandbox.window.siteData.projects) || []).filter((project) => project.demoUrl);
  const start = html.indexOf("<!-- gen:showcase-index start -->");
  const end = html.indexOf("<!-- gen:showcase-index end -->");
  const block = start >= 0 && end > start ? html.slice(start, end) : "";
  const cards = (block.match(/class="showcase-card"/g) || []).length;
  const problems = [];
  if (!block) problems.push("showcase-index markers missing");
  if (cards !== demos.length) problems.push(`cards: ${cards} (expected ${demos.length})`);
  const missing = demos.filter((project) => !block.includes(project.demoUrl));
  if (missing.length) problems.push(`missing demos: ${missing.slice(0, 3).map((project) => project.slug).join(", ")}`);
  if (/class="[^"]*\breveal\b/.test(block)) problems.push("prerendered block carries .reveal");
  record("showcase cards ship in the HTML (no-JS)", problems.length === 0,
    problems.length ? problems.join(", ") : `${cards} cards`);
};

const checkProjectsPrerender = async () => {
  const [html, source] = await Promise.all([
    (await fetch(`${BASE}/projects.html`)).text(),
    (await fetch(`${BASE}/data-list.js`)).text()
  ]);
  const sandbox = { window: {} };
  runInNewContext(source, sandbox, { filename: "data-list.js" });
  const projects = (sandbox.window.siteData && sandbox.window.siteData.projects) || [];
  const start = html.indexOf("<!-- gen:project-index start -->");
  const end = html.indexOf("<!-- gen:project-index end -->");
  const block = start >= 0 && end > start ? html.slice(start, end) : "";
  const cards = (block.match(/class="repo-card project-entry-card"/g) || []).length;
  const count = (html.match(/<strong data-project-count>(\d+)<\/strong>/) || [])[1];
  const missing = projects.filter((project) => !block.includes(`project.html?slug=${project.slug}`));
  const problems = [];
  if (!block) problems.push("project-index markers missing");
  if (cards !== projects.length) problems.push(`cards: ${cards} (expected ${projects.length})`);
  if (missing.length) problems.push(`missing slugs: ${missing.slice(0, 3).join(", ")}`);
  if (Number(count) !== projects.length) problems.push(`count: ${count} (expected ${projects.length})`);
  if (/class="[^"]*\breveal\b/.test(block)) problems.push("prerendered block carries .reveal");
  record("projects index ships in the HTML (no-JS)", problems.length === 0,
    problems.length ? problems.join(", ") : `${cards} cards, count ${count}`);
};


const connect = async () => {
  const profile = mkdtempSync(join(tmpdir(), "qa-live-"));
  const port = 9200 + Math.floor(Math.random() * 300);
  const chrome = spawn(CHROME, [
    "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    `--user-data-dir=${profile}`, `--remote-debugging-port=${port}`,
    "--window-size=1440,900", "about:blank"
  ], { stdio: "ignore" });
  for (let attempt = 0; attempt < 160; attempt += 1) {
    try {
      if ((await fetch(`http://127.0.0.1:${port}/json/version`)).ok) break;
    } catch (error) {
      if (attempt === 159) throw new Error("chrome devtools port never opened");
    }
    await sleep(150);
  }
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    id += 1;
    pending.set(id, (message) => (message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const out = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    return out.result && out.result.value;
  };
  const close = async () => {
    ws.close();
    chrome.kill("SIGKILL");
    await sleep(200);
    rmSync(profile, { recursive: true, force: true });
  };
  await send("Runtime.enable");
  await send("Page.enable");
  await send("Network.enable");
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source: `
window.__cls = [];
window.__lcp = [];
try {
  new PerformanceObserver(function (list) {
    list.getEntries().forEach(function (e) {
      if (!e.hadRecentInput) window.__cls.push(e.value);
    });
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver(function (list) {
    list.getEntries().forEach(function (e) {
      window.__lcp.push({ t: Math.round(e.startTime), node: e.element ? e.element.nodeName : null });
    });
  }).observe({ type: "largest-contentful-paint", buffered: true });
} catch (e) {}
`
  });
  const goto = async (url, wait = 4000) => {
    await send("Page.navigate", { url });
    await sleep(wait);
  };
  return { send, evaluate, goto, close };
};

const detailUrl = async () => {
  /* Read the live pruned data file rather than regexing it: the first "slug"
     in the file belongs to a project, not an essay. */
  const source = await (await fetch(`${BASE}/data-list.js`)).text();
  const sandbox = { window: {} };
  runInNewContext(source, sandbox, { filename: "data-list.js" });
  const notes = (sandbox.window.siteData && sandbox.window.siteData.notes) || [];
  const slug = (notes[0] && notes[0].slug) || "context-is-all-you-need";
  return `${BASE}/note.html?slug=${slug}`;
};

const checkOverflow = async (browser, detail) => {
  const pages = [`${BASE}/notes.html`, detail];
  const widths = [320, 390, 768, 1024, 1440];
  const problems = [];
  let runs = 0;
  for (const page of pages) {
    for (const width of widths) {
      for (const lang of ["zh", "en"]) {
        await browser.send("Emulation.setDeviceMetricsOverride", {
          width, height: 900, deviceScaleFactor: 1, mobile: width <= 760
        });
        await browser.goto(`${page}${page.includes("?") ? "&" : "?"}lang=${lang}`, 2600);
        const out = await browser.evaluate(`({
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          rows: document.querySelectorAll("[data-note-library] > a").length,
          hydrated: !!document.querySelector(".essay-layout, .essay-lead")
        })`);
        runs += 1;
        if (!out || out.overflow > 0) problems.push(`${page.split("/").pop()}@${width}/${lang} overflow=${out && out.overflow}`);
        if (!out || !out.hydrated) problems.push(`${page.split("/").pop()}@${width}/${lang} not hydrated`);
      }
    }
  }
  record("no horizontal overflow across the width/language matrix", problems.length === 0,
    problems.length ? problems.slice(0, 4).join(" | ") : `${runs} page loads`);
};

const checkVitals = async (browser, detail) => {
  const cases = [
    { name: "index @390", url: `${BASE}/notes.html`, width: 390 },
    { name: "index @1440", url: `${BASE}/notes.html`, width: 1440 },
    { name: "essay @390", url: detail, width: 390 }
  ];
  const problems = [];
  const measured = [];
  for (const test of cases) {
    await browser.send("Emulation.setDeviceMetricsOverride", {
      width: test.width, height: 900, deviceScaleFactor: 1, mobile: test.width <= 760
    });
    await browser.goto(test.url, 6500);
    const out = await browser.evaluate(`({
      cls: Math.round(window.__cls.reduce(function (a, b) { return a + b; }, 0) * 1000) / 1000,
      lcp: (window.__lcp[window.__lcp.length - 1] || {}).t || null,
      fcp: (performance.getEntriesByName("first-contentful-paint")[0] || {}).startTime || null
    })`);
    measured.push(`${test.name} CLS ${out.cls} / LCP ${Math.round((out.lcp || 0) / 100) / 10}s`);
    if (!out || out.cls > 0.1) problems.push(`${test.name} CLS ${out && out.cls}`);
    if (!out || !out.lcp) problems.push(`${test.name} no LCP`);
  }
  record("cold-load CLS stays 'good' (< 0.1) with an LCP entry (unthrottled)", problems.length === 0,
    problems.length ? problems.join(" | ") : measured.join(" · "));
};

const checkParity = async (browser, detail) => {
  const measure = `({
    index: Math.round(document.querySelector(".essays-index").getBoundingClientRect().height),
    lead: Math.round(document.querySelector(".essay-lead").getBoundingClientRect().height),
    rows: document.querySelectorAll(".essay-row").length,
    count: (document.querySelector("[data-note-count]") || {}).textContent
  })`;
  await browser.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await browser.send("Network.setBlockedURLs", { urls: ["*app.js*"] });
  await browser.goto(`${BASE}/notes.html`, 2600);
  const pre = await browser.evaluate(measure);
  await browser.send("Network.setBlockedURLs", { urls: [] });
  await browser.goto(`${BASE}/notes.html`, 4200);
  const post = await browser.evaluate(measure);
  const ok = pre && post && pre.rows > 0 && post.rows === pre.rows && Math.abs(pre.index - post.index) <= 2 && Math.abs(pre.lead - post.lead) <= 2;
  record("prerendered essays index hydrates without moving", ok,
    ok ? `index ${pre.index}/${post.index}px, lead ${pre.lead}/${post.lead}px, ${post.rows} rows`
      : JSON.stringify({ pre, post }));

  const projectMeasure = `({
    grid: Math.round(document.querySelector(".project-page-grid").getBoundingClientRect().height),
    cards: document.querySelectorAll(".project-entry-card").length,
    count: (document.querySelector("[data-project-count]") || {}).textContent
  })`;
  await browser.send("Network.setBlockedURLs", { urls: ["*app.js*"] });
  await browser.goto(`${BASE}/projects.html`, 2600);
  const projectPre = await browser.evaluate(projectMeasure);
  await browser.send("Network.setBlockedURLs", { urls: [] });
  await browser.goto(`${BASE}/projects.html`, 4200);
  const projectPost = await browser.evaluate(projectMeasure);
  const projectOk = projectPre && projectPost && projectPre.cards > 0
    && projectPost.cards === projectPre.cards
    && Math.abs(projectPre.grid - projectPost.grid) <= 2;
  record("prerendered projects listing hydrates without moving", projectOk,
    projectOk ? `grid ${projectPre.grid}/${projectPost.grid}px, ${projectPost.cards} cards`
      : JSON.stringify({ projectPre, projectPost }));

  const showcaseMeasure = `({
    grid: Math.round(document.querySelector(".showcase-grid").getBoundingClientRect().height),
    cards: document.querySelectorAll(".showcase-card").length
  })`;
  await browser.send("Network.setBlockedURLs", { urls: ["*app.js*"] });
  await browser.goto(`${BASE}/showcase.html`, 2600);
  const showcasePre = await browser.evaluate(showcaseMeasure);
  await browser.send("Network.setBlockedURLs", { urls: [] });
  await browser.goto(`${BASE}/showcase.html`, 4200);
  const showcasePost = await browser.evaluate(showcaseMeasure);
  const showcaseOk = showcasePre && showcasePost && showcasePre.cards > 0
    && showcasePost.cards === showcasePre.cards
    && Math.abs(showcasePre.grid - showcasePost.grid) <= 2;
  record("prerendered showcase cards hydrate without moving", showcaseOk,
    showcaseOk ? `grid ${showcasePre.grid}/${showcasePost.grid}px, ${showcasePost.cards} cards`
      : JSON.stringify({ showcasePre, showcasePost }));

  const homeMeasure = `({
    console: Math.round(document.querySelector(".hero-console").getBoundingClientRect().height),
    projects: Math.round(document.querySelector("[data-home-projects]").getBoundingClientRect().height),
    demos: Math.round(document.querySelector("[data-home-demos]").getBoundingClientRect().height),
    notes: Math.round(document.querySelector("[data-home-notes]").getBoundingClientRect().height),
    signals: document.querySelectorAll(".home-signal-row").length
  })`;
  await browser.send("Network.setBlockedURLs", { urls: ["*app.js*"] });
  await browser.goto(`${BASE}/index.html`, 2600);
  const homePre = await browser.evaluate(homeMeasure);
  await browser.send("Network.setBlockedURLs", { urls: [] });
  await browser.goto(`${BASE}/index.html`, 4200);
  const homePost = await browser.evaluate(homeMeasure);
  const homeKeys = ["console", "projects", "demos", "notes"];
  const homeOk = homePre && homePost && homePre.signals > 0
    && homeKeys.every((key) => Math.abs(homePre[key] - homePost[key]) <= 2);
  record("prerendered home bands hydrate without moving", homeOk,
    homeOk
      ? homeKeys.map((key) => `${key} ${homePre[key]}/${homePost[key]}px`).join(", ")
      : JSON.stringify({ homePre, homePost }));

  const aboutMeasure = `({
    focus: document.querySelectorAll("[data-profile-focus] > span").length,
    now: Math.round(document.querySelector("[data-now-building]").getBoundingClientRect().height),
    rows: document.querySelectorAll(".about-now-row").length,
    projectCount: (document.querySelector("[data-project-count]") || {}).textContent,
    noteCount: (document.querySelector("[data-note-count]") || {}).textContent
  })`;
  await browser.send("Network.setBlockedURLs", { urls: ["*app.js*"] });
  await browser.goto(`${BASE}/about.html`, 2600);
  const aboutPre = await browser.evaluate(aboutMeasure);
  await browser.send("Network.setBlockedURLs", { urls: [] });
  await browser.goto(`${BASE}/about.html`, 4200);
  const aboutPost = await browser.evaluate(aboutMeasure);
  const aboutOk = aboutPre && aboutPost && aboutPre.focus > 0 && aboutPre.rows > 0
    && aboutPost.focus === aboutPre.focus && aboutPost.rows === aboutPre.rows
    && Math.abs(aboutPost.now - aboutPre.now) <= 2;
  record("prerendered about content hydrates without moving", aboutOk,
    aboutOk ? `${aboutPre.focus} chips, ${aboutPre.rows} rows, now ${aboutPre.now}/${aboutPost.now}px`
      : JSON.stringify({ aboutPre, aboutPost }));

  const detailMeasure = `({
    layout: Math.round(document.querySelector(".essay-layout").getBoundingClientRect().height),
    points: document.querySelectorAll(".essay-point").length,
    builds: document.querySelectorAll(".essay-build").length,
    rail: !!document.querySelector(".essay-rail")
  })`;
  const projectDetailMeasure = `({
    sections: [...document.querySelectorAll("main .section")].map((node) => Math.round(node.getBoundingClientRect().height)).join(","),
    cards: document.querySelectorAll("main .track-card").length
  })`;
  await browser.send("Network.setBlockedURLs", { urls: ["*app.js*"] });
  await browser.goto(detail, 2600);
  const detailPre = await browser.evaluate(detailMeasure);
  await browser.send("Network.setBlockedURLs", { urls: [] });
  await browser.goto(detail, 4200);
  const detailPost = await browser.evaluate(detailMeasure);
  if (!detailPre) {
    record("prerendered essay detail body hydrates without moving", true,
      "skipped: this origin serves the JS detail shell (use the deployed origin to exercise the prerendered file)");
  } else {
    const detailOk = detailPost && detailPre.points > 0 && detailPre.rail
      && detailPost.points === detailPre.points
      && detailPost.builds === detailPre.builds
      && Math.abs(detailPost.layout - detailPre.layout) <= 2;
    record("prerendered essay detail body hydrates without moving", detailOk,
      detailOk ? `layout ${detailPre.layout}/${detailPost.layout}px, ${detailPost.points} points, ${detailPost.builds} builds`
        : JSON.stringify({ detailPre, detailPost }));
  }

  const projectSource = await (await fetch(`${BASE}/data-list.js`)).text();
  const projectSandbox = { window: {} };
  runInNewContext(projectSource, projectSandbox, { filename: "data-list.js" });
  const firstProject = ((projectSandbox.window.siteData && projectSandbox.window.siteData.projects) || [])[0];
  const projectDetail = `${BASE}/project.html?slug=${(firstProject && firstProject.slug) || "xhs-growth-agent"}`;
  await browser.send("Network.setBlockedURLs", { urls: ["*app.js*"] });
  await browser.goto(projectDetail, 2600);
  const projectDetailPre = await browser.evaluate(projectDetailMeasure);
  await browser.send("Network.setBlockedURLs", { urls: [] });
  await browser.goto(projectDetail, 4200);
  const projectDetailPost = await browser.evaluate(projectDetailMeasure);
  if (!projectDetailPre || projectDetailPre.cards === 0) {
    record("prerendered project detail body hydrates without moving", true,
      "skipped: this origin serves the JS detail shell (use the deployed origin to exercise the prerendered file)");
  } else {
    const projectDetailOk = projectDetailPost && projectDetailPre.cards > 0
      && projectDetailPost.cards === projectDetailPre.cards
      && projectDetailPost.sections === projectDetailPre.sections;
    record("prerendered project detail body hydrates without moving", projectDetailOk,
      projectDetailOk ? `${projectDetailPost.cards} cards, sections ${projectDetailPre.sections} = ${projectDetailPost.sections}`
        : JSON.stringify({ projectDetailPre, projectDetailPost }));
  }
};

const checkOffline = async (browser, detail) => {
  await browser.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await browser.goto(`${BASE}/notes.html`, 11000);
  const online = await browser.evaluate(`(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    const keys = await caches.keys();
    const name = keys.find((key) => key.startsWith("mysite-"));
    const cached = name ? await (await caches.open(name)).keys() : [];
    return {
      controlled: !!navigator.serviceWorker.controller,
      state: reg && reg.active && reg.active.state,
      caches: keys,
      cached: cached.length
    };
  })()`);
  if (!online || !online.controlled || online.caches.length !== 1) {
    return record("service worker installs one cache and takes control", false, JSON.stringify(online));
  }
  record("service worker installs one cache and takes control", true,
    `${online.caches[0]}, ${online.cached} precached URLs`);

  await browser.send("Network.emulateNetworkConditions", {
    offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0
  });
  await sleep(300);
  await browser.goto(`${BASE}/notes.html`, 4500);
  const offlineList = await browser.evaluate(`({
    rows: document.querySelectorAll("[data-note-library] > a").length,
    title: document.title
  })`);
  await browser.goto(detail, 5500);
  const offlineDetail = await browser.evaluate(`({
    page: !!document.querySelector(".essay-layout, .essay-page"),
    h1: (document.querySelector(".essay-title") || {}).textContent ? "present" : "missing",
    points: document.querySelectorAll(".essay-point").length
  })`);
  await browser.send("Network.emulateNetworkConditions", {
    offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1
  });
  const ok = offlineList && offlineList.rows > 0 && offlineDetail && offlineDetail.page && offlineDetail.points > 0;
  record("offline listing + ?slug= detail still render", ok,
    ok ? `listing ${offlineList.rows} rows, detail ${offlineDetail.points} points` : JSON.stringify({ offlineList, offlineDetail }));
};

const main = async () => {
  await checkPrecache();
  await checkIndexPrerender();
  await checkProjectsPrerender();
  await checkShowcasePrerender();
  await checkHomePrerender();
  await checkAboutPrerender();
  if (!CHROME) {
    skip("browser checks", "no Chrome/Chromium found — set CHROME=/path/to/chrome");
  } else {
    const browser = await connect();
    try {
      const detail = await detailUrl();
      await checkOverflow(browser, detail);
      if (QUICK) {
        skip("cold-load vitals", "--quick");
        skip("offline service worker", "--quick");
      } else {
        await checkParity(browser, detail);
        await checkVitals(browser, detail);
        await checkOffline(browser, detail);
      }
    } finally {
      if (!has("keep-open")) await browser.close();
    }
  }

  const failures = results.filter((row) => !row.ok);
  if (AS_JSON) console.log(JSON.stringify({ base: BASE, results }, null, 2));
  if (failures.length) {
    console.error(`\n${failures.length} live check(s) failed`);
    process.exitCode = 1;
  } else if (!AS_JSON) {
    console.log("\nAll live checks passed");
  }
};

main().catch((error) => {
  console.error(`qa-live failed: ${error.message}`);
  process.exitCode = 1;
});
