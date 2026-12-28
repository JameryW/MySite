const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const syncPageVisibility = () => {
  document.documentElement.classList.toggle("page-hidden", document.hidden);
};
syncPageVisibility();
document.addEventListener("visibilitychange", syncPageVisibility);
const orbA = document.querySelector(".orb-a");
const orbB = document.querySelector(".orb-b");
const currentPage = document.body.dataset.page;
const isHomePage = currentPage === "home";
let orbC = document.querySelector(".orb-c");
if (!orbC && !reduceMotion && isHomePage) {
  orbC = document.createElement("div");
  orbC.className = "orb orb-c";
  orbC.setAttribute("aria-hidden", "true");
  document.body.insertBefore(orbC, document.body.firstChild);
}
const yearNodes = document.querySelectorAll("[data-year]");
const scrollProgressNode = document.querySelector("[data-scroll-progress]");
const backToTopButton = document.querySelector("[data-back-to-top]");
const topbarNode = document.querySelector(".topbar");
const homeProjectsNode = document.querySelector("[data-home-projects]");
const homeSignalsNode = document.querySelector("[data-home-signals]");
const homeNotesNode = document.querySelector("[data-home-notes]");
const homeDemosNode = document.querySelector("[data-home-demos]");
const projectLibraryNode = document.querySelector("[data-project-library]");
const noteLibraryNode = document.querySelector("[data-note-library]");
const showcaseNode = document.querySelector("[data-showcase]");
const nowBuildingNode = document.querySelector("[data-now-building]");
const profileFocusNodes = document.querySelectorAll("[data-profile-focus]");
const clockNodes = document.querySelectorAll("[data-local-clock]");
const projectCountNodes = document.querySelectorAll("[data-project-count]");
const noteCountNodes = document.querySelectorAll("[data-note-count]");
const demoCountNodes = document.querySelectorAll("[data-demo-count]");
const projectDetailNode = document.querySelector("[data-project-detail]");
const noteDetailNode = document.querySelector("[data-note-detail]");
const siteData = window.siteData || { profile: {}, projects: [], notes: [] };
const cursorGlow = document.querySelector(".cursor-glow");
if (cursorGlow && (reduceMotion || !isHomePage)) cursorGlow.style.display = "none";

/* ── Page Loader ──
   The shell stays visible. The head boot script only raises the cover
   after 480ms, and this dismisses it as soon as the script runs. */
const loader = document.querySelector(".page-loader");
if (loader) {
  const dismiss = () => loader.classList.add("loaded");
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", dismiss);
  } else {
    dismiss();
  }
}

/* ── Data Streams Background (home only — listing pages stay quieter) ── */
if (isHomePage && !reduceMotion && finePointer) {
  const dataStreams = document.createElement("div");
  dataStreams.className = "data-streams";
  dataStreams.setAttribute("aria-hidden", "true");
  dataStreams.innerHTML = "<span></span><span></span><span></span><span></span><span></span><span></span>";
  document.body.insertBefore(dataStreams, document.body.firstChild);
}

/* ── Unified Pointer Tracking (rAF-throttled) ── */
let pointerX = 0;
let pointerY = 0;
let pointerFrame = false;

let glowTarget = null;
let glowEvent = null;

if (finePointer) document.addEventListener("pointermove", (e) => {
  pointerX = e.clientX;
  pointerY = e.clientY;

  /* Card glow tracking */
  const card = e.target && e.target.closest
    ? e.target.closest(".repo-card, .note-card, .work-card, .showcase-card, .track-card, .essay-lead")
    : null;
  glowTarget = card;
  glowEvent = card ? e : null;

  if (!pointerFrame) {
    pointerFrame = true;
    requestAnimationFrame(() => {
      pointerFrame = false;
      if (cursorGlow) {
        /* transform, not left/top: transform is composited-only and never a
           layout shift; the trailing translate(-50%,-50%) keeps centering
           size-independent. cursor-breathe lives on ::after so it cannot
           fight this inline transform. */
        cursorGlow.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
      }
      if (!reduceMotion && isHomePage) {
        const x = (pointerX / window.innerWidth - 0.5) * 12;
        const y = (pointerY / window.innerHeight - 0.5) * 12;
        if (orbA) orbA.style.transform = `translate(${x * -1.4}px, ${y * -1.4}px)`;
        if (orbB) orbB.style.transform = `translate(${x * 1.05}px, ${y * 1.05}px)`;
        if (orbC) orbC.style.transform = `translate(${x * 0.7}px, ${y * -0.7}px)`;
      }
      if (glowTarget && glowEvent) {
        const rect = glowTarget.getBoundingClientRect();
        if (rect.width && rect.height) {
          glowTarget.style.setProperty("--glow-x", ((glowEvent.clientX - rect.left) / rect.width * 100) + "%");
          glowTarget.style.setProperty("--glow-y", ((glowEvent.clientY - rect.top) / rect.height * 100) + "%");
        }
      }
    });
  }
});

/* ── Theme Toggle ── */
const themeToggles = [...document.querySelectorAll(".theme-toggle")];
let themeTimer = 0;
function setTheme(theme, animate) {
  if (animate) {
    document.documentElement.classList.add("theme-transitioning");
    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => {
      document.documentElement.classList.remove("theme-transitioning");
    }, 220);
  }
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (themeSaveErr) {}
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute("content", theme === "light" ? "#f5f1e9" : "#070b12");
}
if (themeToggles.length) {
  /* Head boot script already applied a saved light theme before paint.
     Re-apply without the color transition so restore does not fade the page. */
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (themeReadErr) {}
  if (saved === "light" || saved === "dark") setTheme(saved, false);

  themeToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(current === "dark" ? "light" : "dark", true);
    });
  });
}

/* Palette hint: ⌘K on Apple platforms, Ctrl+K elsewhere (Linux/Windows). */
const isApplePlatform = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || "") ||
  (/Mac/i.test(navigator.userAgent || "") && navigator.maxTouchPoints > 0);
const paletteShortcut = isApplePlatform ? "⌘K" : "Ctrl+K";
document.querySelectorAll(".palette-hint kbd").forEach((kbd) => {
  kbd.textContent = paletteShortcut;
});

/* ── Button Ripple Effect (delegated for static + JS-rendered buttons) ── */
document.addEventListener("click", (e) => {
  if (reduceMotion || !finePointer) return;
  const button = e.target && e.target.closest ? e.target.closest(".button") : null;
  if (!button) return;
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;
  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

/* ── View-transition title morph (Chrome 126+) ──
   Tag the clicked card's title with the same view-transition-name the detail
   heading owns, so index → detail reads as one continuous title. Detail →
   detail (pager/related cards) clears the page's own heading first so the
   name stays unique; pageshow resets inline overrides after bfcache restores. */
let vtActive = null;
let vtPreview = null;
const vtOwnSelector = "[data-note-detail] .essay-title, [data-project-detail] .page-title";
const vtOwnPreviewSelector = "[data-project-detail] .detail-preview-stage";
const clearVtNames = () => {
  if (vtActive) vtActive.style.viewTransitionName = "";
  vtActive = null;
  const own = document.querySelector(vtOwnSelector);
  if (own) own.style.viewTransitionName = "";
  if (vtPreview) vtPreview.style.viewTransitionName = "";
  vtPreview = null;
  const ownPreview = document.querySelector(vtOwnPreviewSelector);
  if (ownPreview) ownPreview.style.viewTransitionName = "";
};
document.addEventListener("click", (e) => {
  if (reduceMotion || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = e.target && e.target.closest
    ? e.target.closest('a[href*="note.html?slug="], a[href*="project.html?slug="]')
    : null;
  if (!link) return;
  const href = link.getAttribute("href") || "";
  const name = href.indexOf("note.html?slug=") !== -1 ? "essay-title" : "project-title";
  const scope = link.closest(".essay-lead, .essay-row, .note-card, .work-card, .repo-card, .track-card, .showcase-card, .about-now-row") || link;
  const title = link.querySelector("h3, .essay-lead-title") || scope.querySelector("h3");
  if (!title) return;
  const own = document.querySelector(vtOwnSelector);
  if (vtActive && vtActive !== title) vtActive.style.viewTransitionName = "";
  if (own && own !== title) own.style.viewTransitionName = "none";
  title.style.viewTransitionName = name;
  vtActive = title;
  /* Showcase card → project detail: the screenshot itself flies into the
     detail preview stage. The new page owns project-preview statically; the
     clicked card's preview takes the name for the old snapshot. */
  if (href.indexOf("project.html?slug=") !== -1) {
    const card = link.closest(".showcase-card");
    const preview = card ? card.querySelector(".showcase-preview") : null;
    if (preview) {
      if (vtPreview && vtPreview !== preview) vtPreview.style.viewTransitionName = "";
      const ownPreview = document.querySelector(vtOwnPreviewSelector);
      if (ownPreview && ownPreview !== preview) ownPreview.style.viewTransitionName = "none";
      preview.style.viewTransitionName = "project-preview";
      vtPreview = preview;
    }
  }
});
window.addEventListener("pageshow", clearVtNames);

/* ── Mobile Menu Toggle ── */
const menuToggle = document.querySelector(".menu-toggle");
const topbarMeta = document.querySelector(".topbar-meta");
let closeMobileMenu = () => {};
if (menuToggle && topbarMeta) {
  const topbar = menuToggle.closest(".topbar");
  closeMobileMenu = () => {
    if (!topbarMeta.classList.contains("open") && !menuToggle.classList.contains("open")) return;
    menuToggle.classList.remove("open");
    topbarMeta.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.classList.toggle("open");
    topbarMeta.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      const firstLink = topbarMeta.querySelector(".nav a");
      if (firstLink) firstLink.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!topbarMeta.classList.contains("open")) return;
    if (topbar && !topbar.contains(event.target)) closeMobileMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && topbarMeta.classList.contains("open")) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  topbarMeta.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  const desktopNavMq = window.matchMedia("(min-width: 981px)");
  const onDesktopNav = (e) => {
    if (e.matches) closeMobileMenu();
  };
  if (typeof desktopNavMq.addEventListener === "function") {
    desktopNavMq.addEventListener("change", onDesktopNav);
  } else if (typeof desktopNavMq.addListener === "function") {
    desktopNavMq.addListener(onDesktopNav);
  }
}

/* ── Same-page Anchor Scrolling (delegated for static + JS-rendered anchors) ── */
document.addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href === "#") return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;

  e.preventDefault();
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start"
  });
  try {
    history.pushState(null, "", href);
  } catch (histErr) {}
  // Fragment navigation normally moves keyboard focus to the target; since
  // this handler prevents that default, focus the target ourselves when it is
  // focusable (skip links, anchor targets with tabindex="-1").
  if (target.hasAttribute("tabindex") || target.tabIndex >= 0) {
    target.focus({ preventScroll: true });
  }
});

const createTagList = (items, limit = 3) =>
  (Array.isArray(items) ? items : []).slice(0, limit).map((item) => `<span>${escapeHtml(item)}</span>`).join("");

/* Status dots: only exact shipping statuses get the lime "live" pulse.
   "Active research" / Lab / Archive used to match includes("active") and
   read as production — wrong signal for a honesty-first site. */
const statusDotClass = (status) => {
  const value = String(status || "").trim().toLowerCase();
  if (value === "active" || value === "live" || value.includes("production")) return "live";
  if (value === "archive") return "archive";
  return "dev";
};

/* Soft-break CamelCase product names at token boundaries
   (Awesome<wbr>Workflows) so wraps stay intentional, not mid-glyph. */
const escapeHtml = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const softBreakCamelTitle = (title) =>
  escapeHtml(title).replace(/([a-z0-9])([A-Z])/g, "$1<wbr>$2");

/* Long delivery-chain / path copy wraps at arrows and slashes instead of
   clipping mid-token inside highlight cards. */
const softBreakFlowText = (text) =>
  escapeHtml(text)
    .replace(/→/g, "<wbr>→")
    .replace(/\//g, "/<wbr>");

const projectHeroTitleClass = (title) => {
  const len = String(title || "").length;
  if (len > 18) return "page-title is-long";
  if (len > 12) return "page-title is-medium";
  return "page-title";
};

const projectDetailHref = (project) => `./project.html?slug=${project.slug}`;
const noteDetailHref = (note) => `./note.html?slug=${note.slug}`;
const detailCanonicalHref = (kind, slug) =>
  `https://www.jameryw.dev/${kind}.html?slug=${encodeURIComponent(slug)}`;

/* ── Detail-page SEO: JSON-LD + breadcrumb + soft-404 guard ── */
const SITE_ORIGIN = "https://www.jameryw.dev";

const setPageJsonLd = (payload) => {
  let node = document.querySelector("script[data-seo-jsonld]");
  if (!node) {
    node = document.createElement("script");
    node.type = "application/ld+json";
    node.setAttribute("data-seo-jsonld", "");
    document.head.appendChild(node);
  }
  node.textContent = JSON.stringify(payload);
};

const upsertJsonLd = (id, payload) => {
  let node = document.querySelector(`script[data-jsonld-id="${id}"]`);
  if (!node) {
    node = document.createElement("script");
    node.type = "application/ld+json";
    node.setAttribute("data-jsonld-id", id);
    document.head.appendChild(node);
  }
  node.textContent = JSON.stringify(payload);
};

const markNoindex = () => {
  let node = document.querySelector('meta[name="robots"]');
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute("name", "robots");
    document.head.appendChild(node);
  }
  node.setAttribute("content", "noindex, follow");
};

const personRef = {
  "@type": "Person",
  "@id": `${SITE_ORIGIN}/#person`,
  name: "Jamery Wang",
  url: `${SITE_ORIGIN}/`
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

const detailBreadcrumbMarkup = (sectionLabel, sectionHref, pageTitle) => `
        <nav class="detail-breadcrumb" aria-label="${t("aria.breadcrumb")}">
          <a href="./index.html">${t("nav.home")}</a>
          <span aria-hidden="true">/</span>
          <a href="${sectionHref}">${sectionLabel}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${escapeHtml(pageTitle)}</span>
        </nav>`;
const projectBySlug = new Map(siteData.projects.map((project) => [project.slug, project]));
const noteBySlug = new Map(siteData.notes.map((note) => [note.slug, note]));

/* ── Site bilingual (zh / en) ──
   One preference drives notes, projects, and chrome. Technical keywords
   (Agent, Kernel, DAG, Showcase, Replay, hy-memory, …) stay English in both. */
const SITE_LANG_KEY = "site-lang";
const LEGACY_NOTES_LANG_KEY = "notes-lang";
let siteLang = "zh";
try {
  const queryLang = new URLSearchParams(window.location.search).get("lang");
  if (queryLang === "en" || queryLang === "zh") {
    siteLang = queryLang;
  } else {
    let savedLang = null;
    try {
      savedLang = localStorage.getItem(SITE_LANG_KEY) || localStorage.getItem(LEGACY_NOTES_LANG_KEY);
    } catch (storageErr) {}
    const docLang = document.documentElement.getAttribute("data-lang");
    if (savedLang === "en" || savedLang === "zh") siteLang = savedLang;
    else if (docLang === "en" || docLang === "zh") siteLang = docLang;
  }
} catch (langLoadErr) {}

const I18N = {
  zh: {
    "nav.home": "首页",
    "nav.projects": "项目",
    "nav.showcase": "Showcase",
    "nav.notes": "随笔",
    "nav.about": "关于",
    "aria.search": "搜索",
    "aria.breadcrumb": "面包屑导航",
    "aria.palette": "搜索面板",
    "aria.paletteResults": "搜索结果",
    "aria.paletteInput": "搜索项目、随笔或页面",
    "aria.footerNav": "页脚导航",
    "footer.archive": "站点索引",
    "aria.theme": "切换主题",
    "aria.menu": "菜单",
    "aria.lang": "语言切换 Language",
    "aria.backTop": "回到顶部",
    "aria.primary": "主导航",
    "aria.socials": "社交主页",
    "aria.github": "GitHub 主页",
    "aria.x": "X 主页",
    "aria.xhs": "小红书",
    "aria.principles": "怎么读这些构建",
    "aria.work": "精选项目",
    "aria.latestNotes": "最新随笔",
    "aria.demos": "在线演示",
    "cta.projects": "浏览项目",
    "cta.showcase": "在线作品",
    "cta.work": "核心项目",
    "cta.demos": "进入演示",
    "cta.allProjects": "全部项目",
    "cta.viewSource": "查看源码",
    "cta.viewPrivateSource": "查看公开仓库",
    "cta.openDetail": "查看详情",
    "cta.tryDemo": "在线体验",
    "cta.backProjects": "返回项目",
    "cta.backNotes": "返回随笔",
    "cta.readNote": "阅读随笔",
    "cta.all": "全部",
    "cta.repos": "仓库列表",
    "cta.home": "首页",
    "cta.top": "顶部",
    "filter.all": "全部",
    "filter.aria": "内容筛选",
    "filter.results": "条结果",
    "home.titleSub": "Jamery's Wild Agents",
    "home.tagline": "先看构建与演示，再读判断。",
    "home.signalsAria": "当前信号",
    "home.signalLive": "Live",
    "home.statBuilds": "构建",
    "home.statEssays": "随笔",
    "home.statDemos": "演示",
    "home.reelLabel": "作品演示",
    "home.reelPause": "暂停轮播",
    "home.reelPlay": "继续轮播",
    "home.workSummary": "多平台多渠道增长 OS、智能体运行时与量化系统。",
    "home.demosSummary": "三个正在跑的系统——点进去是真实界面，不是渲染图。",
    "section.demosKicker": "Live Demos",
    "section.demos": "在线演示",
    "cta.allDemos": "全部演示",
    "demo.open": "打开演示",
    "demo.shotAlt": "在线演示界面截图",
    "home.notesSummary": "判断、失败和构建方法，沉淀成还能继续改的随笔。",
    "home.principlesKicker": "Lens",
    "home.principlesTitle": "怎么读这些构建",
    "home.principlesSummary": "执行、内核、信号——比简历声明更靠谱的判断标准。",
    "home.focus1Title": "执行优于解释",
    "home.focus2Title": "内核优于技巧",
    "home.focus3Title": "信号优于声明",
    "home.focus1Desc": "跑通的构建、公开的演示，比任何自我描述都更有说服力。",
    "home.focus2Desc": "状态、调度和决策留在确定性内核里，模型只负责它擅长的那一层。",
    "home.focus3Desc": "在线演示、Replay 和可复现实验，是判断系统有没有真的在跑的最短路径。",
    "about.lead": "终端是第二个大脑，LLM 是第三个。现在把精力放在内核、记忆和可观测执行面上——先跑通，再谈结构。",
    "about.viewBuilds": "公开构建",
    "about.nowSummary": "两条主线并行：多平台多渠道增长 OS 持续升级，编程系统可观测化。",
    "about.nowTitle": "最新进展",
    "about.entryTitle": "从这里进入",
    "about.entrySummary": "源码、社交和邮箱——公开入口集中在这里。",
    "about.idAria": "个人名片",
    "about.idFocusLabel": "聚焦",
    "about.idStatus": "构建记忆感知的 Agent 系统",
    "about.idTimeLabel": "本地时间",
    "about.ctaNow": "最新进展",
    "about.ctaEntry": "公开入口",
    "projects.eyebrow": "Portfolio / Active Builds",
    "projects.titleSub": "Multi-Channel · Agent · Memory · Eval",
    "projects.lead": "多平台多渠道增长 OS、Agent 记忆与运行时、本机模型评测，以及量化与复用型交付工作流。",
    "projects.indexed": "个项目",
    "projects.footerKicker": "Projects / Open Build Loop",
    "projects.libraryAria": "全部项目",
    "palette.page": "页面",
    "palette.external": "外部",
    "palette.github": "GitHub 主页",
    "palette.project": "项目",
    "palette.note": "随笔",
    "showcase.eyebrow": "Showcase / Live Demos",
    "showcase.lead": "三个可直接打开的运行面：多平台多渠道的 Personal Growth OS（一份母本原生适配 11 个渠道）、QuantAgent 演示，以及 UltimateAgents。",
    "showcase.badge": "在线演示",
    "showcase.footerKicker": "Showcase / Ship Then Show",
    "showcase.demosAria": "在线演示",
    "notes.eyebrow": "随笔 / ESSAYS",
    "notes.topbarStatus": "随笔",
    "notes.metaTag": "公开思考",
    "notes.metaSuffix": " / 杭州 / 在线",
    "notes.lead": "关于 Agent、构建方法和界面判断的短随笔。",
    "notes.signalPublished": "篇随笔",
    "notes.footerKicker": "Essays / Think In Public",
    "notes.libraryAria": "全部随笔",
    "cta.rss": "订阅 RSS",
    "essays.topics": "主题",
    "essays.featured": "置顶",
    "essays.info": "随笔信息",
    "essays.status": "状态",
    "essays.timeframe": "时间尺度",
    "essays.subscribe": "订阅",
    "essays.subscribeCopy": "通过 RSS 订阅新随笔。",
    "essays.aboutTitle": "关于这些随笔",
    "essays.aboutCopy": "Agent、工具、失败与界面判断，短篇记录，按时间倒序排列。",
    "essays.more": "其它入口",
    "essays.prev": "上一篇",
    "essays.next": "下一篇",
    "section.work": "核心构建",
    "section.workKicker": "Selected Work",
    "section.notes": "随笔",
    "section.notesKicker": "Latest Essays",
    "home.eyebrow": "Build Portal / Live Signal",
    "home.footerKicker": "Build Portal / Live Signal",
    "home.topbarStatus": "杭州 / 在线",
    "home.metaTag": "极客模式开启",
    "home.metaSuffix": " / 杭州 / 在线",
    "about.topbarStatus": "AI-Native 偏好",
    "about.footerKicker": "About / AI Geek Profile",
    "about.metaTag": "AI geek 画像",
    "about.metaSuffix": " / 杭州 / 在线",
    "projects.topbarStatus": "项目主线",
    "projects.metaTag": "开放构建循环",
    "projects.metaSuffix": " / 杭州 / 在线",
    "showcase.topbarStatus": "在线演示",
    "showcase.metaTag": "先交付再展示",
    "showcase.metaSuffix": " / 杭州 / 在线",
    "detail.projectTopbar": "项目详情",
    "detail.noteTopbar": "随笔详情",
    "detail.projectFooterKicker": "Project Detail",
    "detail.noteFooterKicker": "Essay Detail",
    "detail.projectMetaTag": "案例页",
    "detail.projectMetaSuffix": " / 杭州 / 在线",
    "detail.noteMetaTag": "写作层",
    "detail.noteMetaSuffix": " / 杭州 / 在线",
    "detail.highlights": "关键设计",
    "detail.highlightLabel": "要点",
    "detail.relatedNotes": "相关随笔",
    "detail.relatedProjects": "相关项目",
    "detail.keyPoints": "关键要点",
    "detail.lens": "视角",
    "detail.prev": "上一条",
    "detail.next": "下一条",
    "detail.notFoundProject": "这个项目还不存在，或者 slug 不正确。",
    "detail.notFoundNote": "这篇随笔还不存在，或者 slug 不正确。",
    "detail.notFoundProjectTitle": "未找到项目",
    "detail.notFoundNoteTitle": "未找到随笔",
    "detail.notFoundProjectEyebrow": "Error 404 / Projects",
    "detail.notFoundNoteEyebrow": "Error 404 / Essays",
    "meta.builds": "关联",
    "meta.min": "分钟",
    "meta.updated": "更新",
    "detail.signal": "项目信号",
    "detail.noteSignal": "随笔信息",
    "about.eyebrow": "About / AI-Native Profile",
    "about.nowKicker": "Now Building",
    "about.signalProjects": "项目",
    "about.signalNotes": "随笔",
    "about.nowAria": "最新进展",
    "about.entryKicker": "Entry Points",
    "card.relatedBuilds": "关联项目",
    "card.openDetail": "查看详情",
    "palette.placeholder": "搜索项目、随笔或页面...",
    "palette.empty": "没有匹配结果",
    "footer.home": "围绕 AI、自动化、原型和公开构建过程持续迭代。",
    "footer.about": "兴趣、偏好和构建方法，整理成可读的公开说明。",
    "footer.projects": "从核心项目直接进入代码、设计选择和相关随笔。",
    "footer.showcase": "从代码到可运行系统，把原型变成可验证的在线体验。",
    "footer.notes": "把观察、失败和工作流判断留在公开轨迹里，方便继续迭代。",
    "footer.projectDetail": "把外部链接转换成站内可阅读的项目说明，逐步积累成更完整的作品资料。",
    "footer.noteDetail": "把短观察扩成站内可持续阅读的随笔条目，为后续长文和项目复盘打底。",
    "aria.skip": "跳到主要内容",
  },
  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.showcase": "Showcase",
    "nav.notes": "Essays",
    "nav.about": "About",
    "aria.search": "Search",
    "aria.breadcrumb": "Breadcrumb",
    "aria.palette": "Search dialog",
    "aria.paletteResults": "Search results",
    "aria.paletteInput": "Search projects, essays and pages",
    "aria.footerNav": "Footer navigation",
    "footer.archive": "Archive",
    "aria.theme": "Toggle theme",
    "aria.menu": "Menu",
    "aria.lang": "Language",
    "aria.backTop": "Back to top",
    "aria.primary": "Primary",
    "aria.socials": "Social profiles",
    "aria.github": "GitHub Profile",
    "aria.x": "X Profile",
    "aria.xhs": "Xiaohongshu",
    "aria.principles": "How to read these builds",
    "aria.work": "Selected work",
    "aria.latestNotes": "Latest essays",
    "aria.demos": "Live demos",
    "cta.projects": "Browse projects",
    "cta.showcase": "Live work",
    "cta.work": "Core builds",
    "cta.demos": "Open demos",
    "cta.allProjects": "All projects",
    "cta.viewSource": "View source",
    "cta.viewPrivateSource": "View public repos",
    "cta.openDetail": "Open detail",
    "cta.tryDemo": "Try demo",
    "cta.backProjects": "Back to projects",
    "cta.backNotes": "Back to essays",
    "cta.readNote": "Read essay",
    "cta.all": "All",
    "cta.repos": "Repositories",
    "cta.home": "Home",
    "cta.top": "Top",
    "filter.all": "All",
    "filter.aria": "Content filters",
    "filter.results": "results",
    "home.titleSub": "Jamery's Wild Agents",
    "home.tagline": "Builds and demos first — judgment after.",
    "home.signalsAria": "Live signals",
    "home.signalLive": "Live",
    "home.statBuilds": "Builds",
    "home.statEssays": "Essays",
    "home.statDemos": "Demos",
    "home.reelLabel": "Live work showcase",
    "home.reelPause": "Pause showcase",
    "home.reelPlay": "Resume showcase",
    "home.workSummary": "A multi-platform, multi-channel growth OS, agent runtimes, and quant systems.",
    "home.demosSummary": "Three systems running in production — real interfaces, not mockups.",
    "section.demosKicker": "Live Demos",
    "section.demos": "Live demos",
    "cta.allDemos": "All demos",
    "demo.open": "Open demo",
    "demo.shotAlt": "live demo screenshot",
    "home.notesSummary": "Judgment, failure, and build method — kept as essays you can still revise.",
    "home.principlesKicker": "Lens",
    "home.principlesTitle": "How to read these builds",
    "home.principlesSummary": "Execution, kernel, signal — better judgment criteria than resume claims.",
    "home.focus1Title": "Execution Over Explanation",
    "home.focus2Title": "Kernel Over Tricks",
    "home.focus3Title": "Signal Over Claims",
    "home.focus1Desc": "Running builds and public demos make the case better than any self-description.",
    "home.focus2Desc": "State, scheduling, and decisions stay in a deterministic kernel; models handle only their layer.",
    "home.focus3Desc": "Live demos, replays, and reproducible experiments are the shortest path to whether a system really runs.",
    "about.lead": "The terminal is the second brain, the LLM the third. Focus now sits on Kernel, memory, and observable execution — ship the loop, then refine structure.",
    "about.viewBuilds": "Open builds",
    "about.nowSummary": "Two tracks in parallel: a multi-platform, multi-channel growth OS, and an observable coding system.",
    "about.nowTitle": "Latest progress",
    "about.entryTitle": "Start here",
    "about.entrySummary": "Source, socials, and email — the public doors in one place.",
    "about.idAria": "Profile card",
    "about.idFocusLabel": "Focus",
    "about.idStatus": "Building memory-aware agent systems",
    "about.idTimeLabel": "Local time",
    "about.ctaNow": "Now building",
    "about.ctaEntry": "Entry points",
    "projects.eyebrow": "Portfolio / Active Builds",
    "projects.titleSub": "Multi-Channel · Agent · Memory · Eval",
    "projects.lead": "A multi-platform, multi-channel growth OS, agent memory and runtimes, local model evaluation, quant, and reusable delivery workflows.",
    "projects.indexed": "projects indexed",
    "projects.footerKicker": "Projects / Open Build Loop",
    "projects.libraryAria": "All projects",
    "palette.page": "Page",
    "palette.external": "External",
    "palette.github": "GitHub Profile",
    "palette.project": "Project",
    "palette.note": "Essay",
    "showcase.eyebrow": "Showcase / Live Demos",
    "showcase.lead": "Three live surfaces you can open now: the multi-platform, multi-channel Personal Growth OS (one idea adapted natively across 11 channels), the QuantAgent demo, and UltimateAgents.",
    "showcase.badge": "Live demo",
    "showcase.footerKicker": "Showcase / Ship Then Show",
    "showcase.demosAria": "Live demos",
    "notes.eyebrow": "ESSAYS",
    "notes.topbarStatus": "Essays",
    "notes.metaTag": "Think in public",
    "notes.metaSuffix": " / Hangzhou / Online",
    "notes.lead": "Short essays on Agents, build method, and interface judgment.",
    "notes.signalPublished": "essays live",
    "notes.footerKicker": "Essays / Think In Public",
    "notes.libraryAria": "All essays",
    "cta.rss": "Subscribe via RSS",
    "essays.topics": "Topics",
    "essays.featured": "Featured",
    "essays.info": "About this essay",
    "essays.status": "Status",
    "essays.timeframe": "Timeframe",
    "essays.subscribe": "Subscribe",
    "essays.subscribeCopy": "Follow new essays over RSS.",
    "essays.aboutTitle": "About these essays",
    "essays.aboutCopy": "Agents, tools, failures and interface judgment — short records, newest first.",
    "essays.more": "More",
    "essays.prev": "Previous essay",
    "essays.next": "Next essay",
    "section.work": "Core Builds",
    "section.workKicker": "Selected Work",
    "section.notes": "Essays",
    "section.notesKicker": "Latest Essays",
    "home.eyebrow": "Build Portal / Live Signal",
    "home.footerKicker": "Build Portal / Live Signal",
    "home.topbarStatus": "Hangzhou / Online",
    "home.metaTag": "Geek mode enabled",
    "home.metaSuffix": " / Hangzhou / Online",
    "about.topbarStatus": "AI-Native Bias",
    "about.footerKicker": "About / AI Geek Profile",
    "about.metaTag": "AI geek profile",
    "about.metaSuffix": " / Hangzhou / Online",
    "projects.topbarStatus": "Project Surface",
    "projects.metaTag": "Open build loop",
    "projects.metaSuffix": " / Hangzhou / Online",
    "showcase.topbarStatus": "Live Demos",
    "showcase.metaTag": "Ship then show",
    "showcase.metaSuffix": " / Hangzhou / Online",
    "detail.projectTopbar": "Project Detail",
    "detail.noteTopbar": "Essay Detail",
    "detail.projectFooterKicker": "Project Detail",
    "detail.noteFooterKicker": "Essay Detail",
    "detail.projectMetaTag": "Case page",
    "detail.projectMetaSuffix": " / Hangzhou / Online",
    "detail.noteMetaTag": "Writing layer",
    "detail.noteMetaSuffix": " / Hangzhou / Online",
    "detail.highlights": "Key design",
    "detail.highlightLabel": "Point",
    "detail.relatedNotes": "Related essays",
    "detail.relatedProjects": "Related projects",
    "detail.keyPoints": "Key points",
    "detail.lens": "Lens",
    "detail.prev": "Previous",
    "detail.next": "Next",
    "detail.notFoundProject": "This project doesn't exist yet, or the slug is wrong.",
    "detail.notFoundNote": "This essay doesn't exist yet, or the slug is wrong.",
    "detail.notFoundProjectTitle": "Project Not Found",
    "detail.notFoundNoteTitle": "Essay Not Found",
    "detail.notFoundProjectEyebrow": "Error 404 / Projects",
    "detail.notFoundNoteEyebrow": "Error 404 / Essays",
    "meta.builds": "Builds",
    "meta.min": "min",
    "meta.updated": "Updated",
    "detail.signal": "Project Signal",
    "detail.noteSignal": "Essay details",
    "about.eyebrow": "About / AI-Native Profile",
    "about.nowKicker": "Now Building",
    "about.signalProjects": "Projects",
    "about.signalNotes": "Essays",
    "about.nowAria": "Now building",
    "about.entryKicker": "Entry Points",
    "card.relatedBuilds": "builds",
    "card.openDetail": "Open detail",
    "palette.placeholder": "Search projects, essays, or pages...",
    "palette.empty": "No matches",
    "footer.home": "Iterating on AI, automation, prototypes, and building in public.",
    "footer.about": "Interests, bias, and build method — kept as a readable public profile.",
    "footer.projects": "Jump from core builds into code, design choices, and related essays.",
    "footer.showcase": "From code to a running system — prototypes you can verify online.",
    "footer.notes": "Leave observations, failures, and workflow judgment in a public trail.",
    "footer.projectDetail": "Turn external repos into readable on-site case notes that compound over time.",
    "footer.noteDetail": "Expand short observations into lasting essay entries for later reviews.",
    "aria.skip": "Skip to main content",
  }
};

const t = (key) => (I18N[siteLang] && I18N[siteLang][key]) || (I18N.zh && I18N.zh[key]) || key;

const noteText = (note, base) => {
  if (siteLang === "en" && note[`${base}En`]) return note[`${base}En`];
  return note[base];
};
const noteTitle = (note) => (siteLang === "en" ? note.titleEn || note.title : note.title);
const noteTitleSub = (note) => (siteLang === "en" ? "" : note.titleEn || "");
const noteDetailTitle = (note) => (siteLang === "en" ? note.detailTitleEn || note.detailTitle : note.detailTitle);
const noteBullets = (note) => (siteLang === "en" && Array.isArray(note.bulletsEn) ? note.bulletsEn : note.bullets);
const noteLens = (note) => (siteLang === "zh" ? note.lensZh || note.lens : note.lens);
const projectText = (project, base) => {
  if (siteLang === "en" && project[`${base}En`]) return project[`${base}En`];
  return project[base];
};
const projectHighlights = (project) =>
  siteLang === "en" && Array.isArray(project.highlightsEn) ? project.highlightsEn : project.highlights;
const updateLangToggleUI = () => {
  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    const active = btn.getAttribute("data-lang-toggle") === siteLang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll(".lang-toggle").forEach((group) => {
    group.setAttribute("aria-label", t("aria.lang"));
  });
};
const applyChromeI18n = () => {
  document.documentElement.lang = siteLang === "en" ? "en" : "zh-CN";
  document.documentElement.setAttribute("data-lang", siteLang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    /* Static copy is already bilingual in the HTML and CSS picks the pair
       from [data-lang] (see the note in styles.css); touching it here would
       throw the pairs away and bring back the post-JS reflow. */
    if (el.querySelector("[data-lang-zh]")) return;
    const key = el.getAttribute("data-i18n");
    const value = t(key);
    if (value) el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    const value = t(key);
    if (value) el.setAttribute("aria-label", value);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const value = t(key);
    if (value) el.setAttribute("placeholder", value);
  });
  /* The visible shortcut text is part of the palette button's accessible
     name (WCAG 2.5.3 label-in-name); re-applied on locale changes. */
  document.querySelectorAll("[data-palette-trigger]").forEach((btn) => {
    const label = t("aria.search");
    if (!label) return;
    /* The touch button has no keyboard shortcut to advertise. */
    const suffix = btn.classList.contains("mobile-search") ? "" : ` ${paletteShortcut}`;
    btn.setAttribute("aria-label", `${label}${suffix}`);
  });
  const profileTitle = siteData.profile && (siteLang === "en" ? siteData.profile.titleEn : siteData.profile.title);
  document.querySelectorAll("[data-profile-title]").forEach((el) => {
    if (el.querySelector("[data-lang-zh]") && siteData.profile) {
      const zhSpan = el.querySelector("[data-lang-zh]");
      const enSpan = el.querySelector("[data-lang-en]");
      if (zhSpan && siteData.profile.title && zhSpan.textContent !== siteData.profile.title) {
        zhSpan.textContent = siteData.profile.title;
      }
      if (enSpan && siteData.profile.titleEn && enSpan.textContent !== siteData.profile.titleEn) {
        enSpan.textContent = siteData.profile.titleEn;
      }
      return;
    }
    if (profileTitle) el.textContent = profileTitle;
  });
  document.querySelectorAll("[data-i18n-en-hint]").forEach((el) => {
    const key = el.getAttribute("data-i18n-en-hint");
    const enValue = (I18N.en && I18N.en[key]) || "";
    if (siteLang === "en" || !enValue) {
      el.hidden = true;
      el.textContent = "";
    } else {
      el.hidden = false;
      el.textContent = enValue;
    }
  });
};
const applyStoredFilter = (container) => {
  const cards = [...container.querySelectorAll(":scope > a")];
  const activeLabel = (container.dataset.activeFilter || "").trim();
  if (!activeLabel) return cards.length;
  let visible = 0;
  cards.forEach((card) => {
    const cardLabel = card.querySelector(".stack-label, .card-topline, .note-meta");
    const shown = cardLabel && cardLabel.textContent.includes(activeLabel);
    card.style.display = shown ? "" : "none";
    if (shown) visible++;
  });
  return visible;
};
/* The listings and detail bodies are prerendered into the HTML (gen-seo), so
   on boot app.js adopts the static DOM instead of replacing it: same markup,
   no innerHTML churn, and the bilingual pairs keep switching language without
   a re-render. `.reveal` is added to adopted cards so the scroll entrance
   still runs (the observer is built after these calls). A container that was
   JS-rendered (single language, no pairs) falls through to the render path. */
/* ISO dates sort correctly with plain string comparison; localeCompare pays a
   one-off ICU collation init (~50 ms at 4x CPU) for nothing on boot. */
const byUpdatedDesc = (a, b) => {
  const left = String(b.updated || b.date || "");
  const right = String(a.updated || a.date || "");
  return left < right ? -1 : left > right ? 1 : 0;
};

const adoptStatic = (container, expectedCount, revealSelector, requirePairs = true) => {
  if (!container) return false;
  if (container.dataset.adopted === "1") return true;
  if (container.children.length !== expectedCount) return false;
  if (requirePairs && !container.querySelector("[data-lang-zh]")) return false;
  /* Flag the cards instead of adding `.reveal` here: the reveal setup reads
     every rect before it writes any class, and marking them earlier forces a
     style recalc for nothing. Below-fold adopted cards get `.reveal` there;
     above-fold ones are left visible (no fade for the first viewport). */
  if (revealSelector) {
    container.querySelectorAll(revealSelector).forEach((node) => {
      node.dataset.reveal = "1";
    });
  }
  container.dataset.adopted = "1";
  return true;
};

function renderNoteLibraries(instant = false) {
  if (homeNotesNode) {
    const homeNotes = siteData.notes
      .filter((note) => note.featured)
      .sort(byUpdatedDesc)
      .slice(0, 4);
    if (!adoptStatic(homeNotesNode, homeNotes.length, ".note-card")) {
      delete homeNotesNode.dataset.adopted;
      homeNotesNode.innerHTML = homeNotes.map(noteCardMarkup).join("");
    }
  }
  if (noteLibraryNode) {
    /* The essays index reads newest-first and leads with the latest essay,
       the way a print index opens with its featured piece. */
    const essays = [...siteData.notes].sort(byUpdatedDesc);
    if (!adoptStatic(noteLibraryNode, essays.length, ".essay-lead, .essay-row")) {
      delete noteLibraryNode.dataset.adopted;
      noteLibraryNode.innerHTML = essays
        .map((note, index) => (index === 0 ? essayLeadMarkup(note) : essayRowMarkup(note)))
        .join("");
    }
    updateNoteCount(applyStoredFilter(noteLibraryNode));
  }
  updateLangToggleUI();
  if (instant) {
    [homeNotesNode, noteLibraryNode].forEach((node) => {
      if (node) node.querySelectorAll(".reveal").forEach((card) => card.classList.add("visible"));
    });
  }
}
const updateProjectCount = (visible) => {
  projectCountNodes.forEach((node) => {
    node.textContent = visible;
  });
};
const updateNoteCount = (visible) => {
  noteCountNodes.forEach((node) => {
    node.textContent = visible;
  });
};
const noteReadMinutes = (note) => {
  /* Listing pages render from the pruned data-list.js, which has no bullets —
     gen-seo ships a precomputed readMin for those rows. The detail page keeps
     the full entry and measures the same Chinese copy that scripts/gen-seo.mjs
     counts, in both locales: the prerendered hero, the index rows and the
     hydrated page then always agree on the number (a locale-dependent count
     made two essays flip 1 min → 2 min on hydration). */
  if (Number.isFinite(note.readMin)) return note.readMin;
  const bullets = Array.isArray(note.bullets) ? note.bullets : [];
  const text = [note.overview, note.lensZh || note.lens, ...bullets].join(" ");
  const cjk = (text.match(/[\u4e00-\u9fff\uf900-\ufaff]/g) || []).length;
  const words = (text.match(/[A-Za-z0-9']+/g) || []).length;
  return Math.max(1, Math.ceil(cjk / 400 + words / 200));
};

const getSiblingEntries = (entries, currentSlug) => {
  const index = entries.findIndex((entry) => entry.slug === currentSlug);
  const safeIndex = index >= 0 ? index : 0;

  return {
    previous: entries[safeIndex - 1] || null,
    next: entries[safeIndex + 1] || null
  };
};

const capitalizeSentenceStart = (text) => {
  if (!text) return text;
  // Keep intentional lowercase product/code tokens (hy-memory, `$codex-…`, paths).
  if (/^(hy-|oh-|xai |\$|`|\.|\/)/i.test(text)) return text;
  return text.replace(/^([a-z])/, (ch) => ch.toUpperCase());
};

const detailItemParts = (item, fallbackTitle) => {
  const text = item.trim();
  const labeledMatch = text.match(/^(.{2,42}?)(?:\s+[—-]\s+|[:：]\s*)(.+)$/);
  if (labeledMatch) {
    return {
      title: labeledMatch[1].trim(),
      body: capitalizeSentenceStart(labeledMatch[2].trim())
    };
  }

  const sentenceMatch = text.match(/^(.{6,64}?)[，。,.]\s*(.+)$/);
  if (sentenceMatch) {
    return {
      title: sentenceMatch[1].trim(),
      body: capitalizeSentenceStart(sentenceMatch[2].trim())
    };
  }

  return {
    title: fallbackTitle || (text.length > 24 ? `${text.slice(0, 24)}...` : text),
    body: text
  };
};

/* Detail pages are JS-rendered shells: mirror title/description/canonical per
   slug so share cards and crawlers see the entry, not the empty shell. Canonical
   uses the clean ?slug= URL so extra params converge instead of splitting weight.
   The static head metas remain the no-slug / not-found fallback. */
const setDetailMeta = ({ title, description, canonical }) => {
  if (title) {
    document.title = `Jamery Wang | ${title}`;
    [
      document.querySelector('meta[property="og:title"]'),
      document.querySelector('meta[name="twitter:title"]')
    ].forEach((node) => {
      if (node) node.setAttribute("content", `Jamery Wang | ${title}`);
    });
  }
  if (description) {
    [
      document.querySelector('meta[name="description"]'),
      document.querySelector('meta[property="og:description"]'),
      document.querySelector('meta[name="twitter:description"]')
    ].forEach((node) => {
      if (node) node.setAttribute("content", description);
    });
  }
  if (canonical) {
    const canonicalNode = document.querySelector('link[rel="canonical"]');
    if (canonicalNode) canonicalNode.setAttribute("href", canonical);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", canonical);
  }
};

const relatedNoteMarkup = (note) => `
  <a class="track-card reveal related-card related-note-card" href="${noteDetailHref(note)}">
    <p class="stack-label">${note.code ? `${escapeHtml(note.code)} / ` : ""}${escapeHtml(note.label)}</p>
    <h3>${escapeHtml(noteTitle(note))}</h3>
    <p>${escapeHtml(noteText(note, "summary"))}</p>
    <div class="card-actions">
      <span class="card-inline-link">${t("cta.readNote")} <span aria-hidden="true">→</span></span>
    </div>
  </a>
`;

const entryDisplayTitle = (entry) => (entry && entry.titleEn ? noteTitle(entry) : (entry && entry.title) || "");

const detailPagerMarkup = (options) => {
  const { previous, next, previousHref, nextHref, previousLabel, nextLabel } = options;
  const prevText = previousLabel || t("detail.prev");
  const nextText = nextLabel || t("detail.next");

  if (!previous && !next) {
    return "";
  }

  const mode = previous && next ? "" : previous ? " is-single-prev" : " is-single-next";

  return `
    <section class="section">
      <div class="detail-pager${mode}">
        ${
          previous
            ? `
              <a class="track-card reveal related-card pager-card" href="${previousHref(previous)}">
                <p class="stack-label"><span class="pager-arrow" aria-hidden="true">←</span>${prevText}</p>
                <h3>${escapeHtml(entryDisplayTitle(previous))}</h3>
              </a>
            `
            : ""
        }
        ${
          next
            ? `
              <a class="track-card reveal related-card pager-card" href="${nextHref(next)}">
                <p class="stack-label">${nextText}<span class="pager-arrow" aria-hidden="true">→</span></p>
                <h3>${escapeHtml(entryDisplayTitle(next))}</h3>
              </a>
            `
            : ""
        }
      </div>
    </section>
  `;
};

const projectCardMarkup = (project, variant) => {
  const summary = escapeHtml(projectText(project, "summary"));
  const openDetail = t("card.openDetail");
  if (variant === "home") {
    return `
      <a class="work-card reveal" href="${projectDetailHref(project)}">
        <div class="work-index">${escapeHtml(project.code)}</div>
        <div class="work-copy">
          <p class="card-topline">
            ${escapeHtml(project.label)}
            <span class="card-status-dot ${statusDotClass(project.status)}" aria-hidden="true"></span>
          </p>
          <h3>${escapeHtml(project.title)}</h3>
          <p class="work-summary">${summary}</p>
          <div class="card-tags work-tags">${createTagList(project.stack, 4)}</div>
          <div class="card-actions">
            ${project.demoUrl ? `<span class="showcase-demo-badge work-demo">${t("showcase.badge")}</span>` : ""}
            <span class="work-link">${openDetail} <span class="work-arrow" aria-hidden="true">→</span></span>
          </div>
        </div>
      </a>
    `;
  }

  return `
    <a class="repo-card reveal project-entry-card" href="${projectDetailHref(project)}">
      <span class="project-entry-code" aria-hidden="true">${escapeHtml(project.code)}</span>
      <div class="project-entry-head">
        <p class="stack-label">${escapeHtml(project.label)}</p>
        ${project.demoUrl ? `<span class="showcase-demo-badge">${t("showcase.badge")}</span>` : ""}
      </div>
      <h3>${softBreakCamelTitle(project.title)}</h3>
      <p>${summary}</p>
      <div class="project-entry-meta">
        <span class="project-entry-status"><span class="card-status-dot ${statusDotClass(project.status)}" aria-hidden="true"></span>${escapeHtml(project.status)}</span>
        <div class="card-tags">${createTagList(project.stack)}</div>
      </div>
      <div class="card-actions">
        <span class="card-inline-link">${openDetail} <span aria-hidden="true">→</span></span>
      </div>
    </a>
  `;
};

const noteCardMarkup = (note) => {
  const buildCount = Array.isArray(note.relatedProjects) ? note.relatedProjects.length : 0;
  const teaser = escapeHtml(noteText(note, "summary") || noteText(note, "overview") || "");
  const title = escapeHtml(noteTitle(note));
  const titleSub = escapeHtml(noteTitleSub(note));
  const buildWord = siteLang === "en" ? (buildCount === 1 ? "build" : t("card.relatedBuilds")) : t("card.relatedBuilds");
  const readWord = t("cta.readNote");
  /* Skip universal bullet counts — every note ships 4 points, so the
     number is noise. Related-project counts still vary and stay useful.
     Status/timeframe stay on detail pages; library cards keep code/label only. */
  return `
  <a class="note-card reveal note-entry-card" href="${noteDetailHref(note)}">
    <div class="note-card-head">
      <p class="stack-label"><span class="note-code">${escapeHtml(note.code || "Note")}</span><span class="note-label-rest"> / ${escapeHtml(note.label || "")}</span></p>
    </div>
    <h3>${title}${titleSub ? `<span class="title-en">${titleSub}</span>` : ""}</h3>
    <p class="note-summary">${teaser}</p>
    <div class="card-actions">
      <span class="note-meta-inline">
        ${buildCount > 0 ? `<span class="repo-meta">${buildCount} ${buildWord}</span>` : ""}
      </span>
      <span class="card-inline-link">${readWord} <span aria-hidden="true">→</span></span>
    </div>
  </a>
  `;
};

/* ── Essays index (notes.html) ──
   An editorial index instead of an even card grid: the newest essay gets a
   lead block, the rest read as date-ordered rows with a right-hand meta
   column. Stays inside [data-note-library] so the count/filter helpers and
   the boot guard keep finding rendered entries. */
const essayCodeLine = (note) =>
  [note.code || "Essay", note.label].filter(Boolean).map((part) => escapeHtml(part)).join(" / ");

const essayLeadMarkup = (note) => {
  const summary = escapeHtml(noteText(note, "summary") || "");
  const lens = escapeHtml(noteLens(note) || "");
  const title = escapeHtml(noteTitle(note));
  const titleSub = escapeHtml(noteTitleSub(note));
  const stamp = note.updated || note.date || "";
  return `
  <a class="essay-lead reveal" href="${noteDetailHref(note)}">
    <div class="essay-lead-main">
      <p class="essay-lead-top">
        <span class="essay-lead-flag">${t("essays.featured")}</span>
        <span class="essay-lead-code stack-label">${essayCodeLine(note)}</span>
        ${stamp ? `<span class="essay-lead-date">${escapeHtml(stamp)}</span>` : ""}
      </p>
      <h2 class="essay-lead-title">${title}${titleSub ? `<span class="title-en">${titleSub}</span>` : ""}</h2>
      <p class="essay-lead-summary">${summary}</p>
    </div>
    ${
      lens
        ? `<blockquote class="essay-lead-lens"><span class="essay-lead-lens-label">${t("detail.lens")}</span><p>${lens}</p></blockquote>`
        : ""
    }
    <span class="essay-lead-cta">${t("cta.readNote")} <span aria-hidden="true">→</span></span>
  </a>
  `;
};

const essayRowMarkup = (note) => {
  const summary = escapeHtml(noteText(note, "summary") || "");
  const title = escapeHtml(noteTitle(note));
  const titleSub = escapeHtml(noteTitleSub(note));
  const stamp = note.updated || note.date || "";
  const builds = Array.isArray(note.relatedProjects) ? note.relatedProjects.length : 0;
  const buildWord = siteLang === "en" && builds === 1 ? "build" : t("meta.builds");
  return `
  <a class="essay-row reveal" href="${noteDetailHref(note)}">
    <p class="essay-row-code">${escapeHtml(note.code || "")}</p>
    <div class="essay-row-main">
      <h3>${title}${titleSub ? `<span class="title-en">${titleSub}</span>` : ""}</h3>
      <p class="essay-row-summary">${summary}</p>
    </div>
    <p class="essay-row-meta">
      ${note.label ? `<span class="essay-row-label stack-label">${escapeHtml(note.label)}</span>` : ""}
      ${stamp ? `<span>${escapeHtml(stamp)}</span>` : ""}
      <span>${noteReadMinutes(note)} ${t("meta.min")}</span>
      ${builds ? `<span>${builds} ${buildWord}</span>` : ""}
    </p>
    <span class="essay-row-arrow" aria-hidden="true">→</span>
  </a>
  `;
};

/* Essay detail: linked builds read as a compact stack of rows, not cards,
   so the reading column stays uninterrupted. */
const essayBuildMarkup = (project) => `
  <a class="essay-build reveal" href="${projectDetailHref(project)}">
    <span class="essay-build-code">${escapeHtml(project.code || "")}</span>
    <span class="essay-build-copy">
      <strong>${escapeHtml(project.title)}</strong>
      <span>${escapeHtml(projectText(project, "summary"))}</span>
    </span>
    <span class="essay-build-arrow" aria-hidden="true">→</span>
  </a>
`;

document.querySelectorAll(".nav a").forEach((link) => {
  const href = link.getAttribute("href");
  const pageMap = {
    "./index.html": "home",
    "./projects.html": "projects",
    "./showcase.html": "showcase",
    "./notes.html": "notes",
    "./about.html": "about"
  };

  if (href && pageMap[href] === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

const renderHomeSignals = () => {
  if (!homeSignalsNode) return;
  const nowItems = Array.isArray(siteData.profile && siteData.profile.now) ? siteData.profile.now : [];
  if (adoptStatic(homeSignalsNode, nowItems.length, null)) return;
  delete homeSignalsNode.dataset.adopted;
  homeSignalsNode.innerHTML = nowItems
    .map((item) => {
      const project = projectBySlug.get(item.slug);
      const href = project ? projectDetailHref(project) : "./projects.html";
      const beat = siteLang === "en" ? item.beatEn || item.beat : item.beat;
      const live = project && project.demoUrl
        ? `<span class="home-signal-live">${t("home.signalLive")}</span>`
        : "";
      return `
      <li>
        <a class="home-signal-row" href="${href}">
          <span class="home-signal-code">${escapeHtml(item.code || (project && project.code) || "")}</span>
          <strong class="home-signal-title">${escapeHtml(item.title)}</strong>
          <span class="home-signal-beat">${escapeHtml(beat || "")}</span>
          ${live}
        </a>
      </li>`;
    })
    .join("");
};

/* Home demos: a framed screenshot per project that has a live deployment.
   Images are 1920x1200 WebP (~80-100 KB each), lazy and dimension-declared so
   they cannot shift the layout while staying sharp on 2x/3x displays. */
const demoHost = (url) => String(url || "").replace(/^https?:\/\//, "").replace(/\/.*$/, "");
const previewShotMarkup = (project, { alt = "", priority = false } = {}) => {
  const hasLight = Boolean(project.previewLight || project.previewLightEn);
  const hasEn = Boolean(project.previewEn || project.previewLightEn);
  const themes = hasLight ? ["dark", "light"] : [null];
  const langs = hasEn ? ["zh", "en"] : [null];
  const altAttr = alt ? ` alt="${escapeHtml(alt)}"` : ' alt=""';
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
      images.push(`<img class="${classes}" src="${escapeHtml(src)}"${altAttr} width="1920" height="1200" ${loadingAttrs} decoding="async" />`);
    }
  }
  return images.join("\n");
};

const renderHomeDemos = () => {
  if (!homeDemosNode) return;
  const demos = siteData.projects.filter((project) => project.demoUrl && project.preview);
  if (adoptStatic(homeDemosNode, demos.length, ".demo-card")) {
    homeDemosNode.querySelectorAll(".demo-card").forEach((card, index) => {
      if (!demos[index]) return;
      card.querySelectorAll("img").forEach((img) => {
        img.alt = `${demos[index].title} — ${t("demo.shotAlt")}`;
      });
    });
    return;
  }
  delete homeDemosNode.dataset.adopted;
  homeDemosNode.innerHTML = demos
    .map(
      (project) => `<a class="demo-card" href="${project.demoUrl}" target="_blank" rel="noreferrer">
        <span class="demo-frame">
          <span class="demo-bar" aria-hidden="true"><i></i><i></i><i></i><span class="demo-host">${escapeHtml(demoHost(project.demoUrl))}</span></span>
          ${previewShotMarkup(project, { alt: project.title + " — " + t("demo.shotAlt") })}
        </span>
        <span class="demo-meta">
          <span class="demo-title">${escapeHtml(project.title)}</span>
          <span class="demo-label">${escapeHtml(project.label)}</span>
        </span>
        <span class="demo-open"><span>${t("demo.open")}</span> <span aria-hidden="true">→</span></span>
      </a>`
    )
    .join("");
};

renderNoteLibraries();

if (projectCountNodes.length > 0) {
  projectCountNodes.forEach((node) => {
    node.textContent = siteData.projects.length;
  });
}

if (noteCountNodes.length > 0) {
  noteCountNodes.forEach((node) => {
    node.textContent = siteData.notes.length;
  });
}

if (demoCountNodes.length > 0) {
  const demoCount = siteData.projects.filter((project) => project.demoUrl && project.preview).length;
  demoCountNodes.forEach((node) => {
    node.textContent = demoCount;
  });
}

/* ── Filter/Tag System for Library Pages ──
   Only render when at least one label is shared by 2+ items — otherwise the
   bar is a one-pill-per-card cloud with no grouping value. */
function setupFilter(container, items, onFilter) {
  if (!container) return;

  const labelCounts = new Map();
  items.forEach((item) => {
    if (!item.label) return;
    labelCounts.set(item.label, (labelCounts.get(item.label) || 0) + 1);
  });
  const sharedLabels = [...labelCounts.entries()]
    .filter(([, count]) => count >= 2)
    .map(([label]) => label)
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  if (sharedLabels.length < 1) return;

  const applyFilter = (activeLabel) => {
    container.dataset.activeFilter = activeLabel || "";
    const cards = container.querySelectorAll(":scope > a");
    let visible = 0;
    cards.forEach((card) => {
      if (!activeLabel) {
        card.style.display = "";
        visible++;
        return;
      }
      const cardLabel = card.querySelector(".stack-label, .card-topline, .note-meta");
      const shown = cardLabel && cardLabel.textContent.includes(activeLabel);
      card.style.display = shown ? "" : "none";
      if (shown) visible++;
    });
    if (typeof onFilter === "function") onFilter(activeLabel, visible, cards.length);
    if (filterStatus) {
      const resultWord = siteLang === "en" && visible === 1 ? "result" : t("filter.results");
      filterStatus.textContent = `${visible} ${resultWord}`;
    }
    return visible;
  };

  const filterBar = document.createElement("div");
  filterBar.className = "filter-bar";
  filterBar.setAttribute("role", "group");
  filterBar.setAttribute("aria-label", t("filter.aria"));

  const allPill = document.createElement("button");
  allPill.className = "filter-pill active";
  allPill.textContent = `${t("filter.all")} (${items.length})`;
  allPill.setAttribute("aria-pressed", "true");
  filterBar.appendChild(allPill);

  sharedLabels.forEach((label) => {
    const pill = document.createElement("button");
    pill.className = "filter-pill";
    pill.textContent = `${label} (${labelCounts.get(label)})`;
    pill.dataset.filterLabel = label;
    pill.setAttribute("aria-pressed", "false");
    filterBar.appendChild(pill);
  });

  container.parentNode.insertBefore(filterBar, container);

  const filterStatus = document.createElement("p");
  filterStatus.className = "visually-hidden";
  filterStatus.setAttribute("role", "status");
  filterStatus.setAttribute("aria-live", "polite");
  container.parentNode.insertBefore(filterStatus, container);

  filterBar.addEventListener("click", (e) => {
    const pill = e.target && e.target.closest ? e.target.closest(".filter-pill") : null;
    if (!pill) return;

    filterBar.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("aria-pressed", "false");
    });
    pill.classList.add("active");
    pill.setAttribute("aria-pressed", "true");

    const activeLabel = pill.dataset.filterLabel || null;
    applyFilter(activeLabel);
  });
}

if (projectLibraryNode) {
  setupFilter(projectLibraryNode, siteData.projects, (label, visible) => updateProjectCount(visible));
  upsertJsonLd("projects-itemlist", {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projects",
    numberOfItems: siteData.projects.length,
    itemListElement: siteData.projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_ORIGIN}/project.html?slug=${encodeURIComponent(project.slug)}`,
      name: project.title
    }))
  });
}

if (noteLibraryNode) {
  setupFilter(noteLibraryNode, siteData.notes, (label, visible) => updateNoteCount(visible));
  upsertJsonLd("notes-itemlist", {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Essays",
    numberOfItems: siteData.notes.length,
    itemListElement: siteData.notes.map((note, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_ORIGIN}/note.html?slug=${encodeURIComponent(note.slug)}`,
      name: note.titleEn || note.title
    }))
  });
}

const renderProjectDetail = (instant = false) => {
  if (!projectDetailNode) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const project = projectBySlug.get(slug);
  const relatedNotes = project ? (project.relatedNotes || [])
    .map((entrySlug) => noteBySlug.get(entrySlug))
    .filter(Boolean) : [];
  const siblings = project ? getSiblingEntries(siteData.projects, project.slug) : { previous: null, next: null };

  if (!project) {
    markNoindex();
    document.title = `Jamery Wang | ${t("detail.notFoundProjectTitle")}`;
    projectDetailNode.innerHTML = `
      <section class="page-hero notfound-hero">
        <p class="eyebrow">${t("detail.notFoundProjectEyebrow")}</p>
        <h1 class="page-title">
          ${t("detail.notFoundProjectTitle")}
          <span>404</span>
        </h1>
        <p class="page-lead">${t("detail.notFoundProject")}</p>
        <div class="page-actions">
          <a class="button primary" href="./projects.html">${t("cta.backProjects")}</a>
          <a class="button secondary" href="./index.html">${t("cta.home")}</a>
        </div>
      </section>
    `;
  } else {
    const overview = projectText(project, "overview");
    const highlights = projectHighlights(project) || [];
    const canonical = detailCanonicalHref("project", project.slug);
    const sourceHref = project.sourcePrivate
      ? "https://github.com/jameryw?tab=repositories"
      : project.href;
    const sourceLabel = project.sourcePrivate
      ? t("cta.viewPrivateSource")
      : t("cta.viewSource");
    setDetailMeta({
      title: project.title,
      description: overview,
      canonical
    });
    setPageJsonLd({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": `${canonical}#work`,
          name: project.title,
          headline: project.detailTitle,
          description: overview,
          image: `${SITE_ORIGIN}/og/project-${project.slug}.jpg`,
          url: canonical,
          author: personRef,
          keywords: (project.stack || []).join(", "),
          about: project.label,
          datePublished: project.date,
          dateModified: project.updated || project.date,
          isPartOf: { "@type": "WebSite", name: "Jamery Wang", url: `${SITE_ORIGIN}/` },
          inLanguage: siteLang === "en" ? "en" : "zh-CN"
        },
        breadcrumbJsonLd([
          [t("nav.home"), `${SITE_ORIGIN}/`],
          [t("nav.projects"), `${SITE_ORIGIN}/projects.html`],
          [project.title, canonical]
        ])
      ]
    });
    const hasPreview = Boolean(project.preview && project.demoUrl);
    const heroCopyMarkup = `
        ${detailBreadcrumbMarkup(t("nav.projects"), "./projects.html", project.title)}
        <p class="eyebrow">${project.label} / ${project.status}</p>
        <h1 class="${projectHeroTitleClass(project.title)}">
          ${softBreakCamelTitle(project.title)}
          <span>${escapeHtml(project.detailTitle)}</span>
        </h1>
        <p class="page-lead">${overview}</p>
        <p class="listing-hero-meta detail-hero-meta" aria-label="${t("detail.signal")}">
          <span>${escapeHtml(project.role)}</span>
          ${
            project.updated
              ? `<span>${t("meta.updated")} ${escapeHtml(project.updated)}</span>`
              : ""
          }
        </p>
        ${
          Array.isArray(project.stack) && project.stack.length
            ? `<div class="detail-stack">${createTagList(project.stack, 6)}</div>`
            : ""
        }
        <div class="page-actions">
          ${
            project.demoUrl
              ? `<a class="button primary" href="${project.demoUrl}" target="_blank" rel="noreferrer">${t("cta.tryDemo")}</a>
          <a class="button secondary" href="${sourceHref}" target="_blank" rel="noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style="vertical-align:-3px;margin-right:6px;"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            ${sourceLabel}
          </a>`
              : `<a class="button primary" href="${sourceHref}" target="_blank" rel="noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style="vertical-align:-3px;margin-right:6px;"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            ${sourceLabel}
          </a>`
          }
          <a class="button secondary" href="./projects.html">${t("cta.backProjects")}</a>
        </div>
    `;
    const previewStageMarkup = hasPreview
      ? `<a class="detail-preview-stage" href="${project.demoUrl}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(project.title)} — ${t("demo.shotAlt")}">
          <span class="demo-bar" aria-hidden="true"><i></i><i></i><i></i><span class="demo-host">${escapeHtml(demoHost(project.demoUrl))}</span></span>
          ${previewShotMarkup(project, { alt: project.title + " — " + t("demo.shotAlt"), priority: true })}
        </a>`
      : "";
    if (adoptStatic(projectDetailNode, projectDetailNode.children.length, ".page-hero, .section-head, .track-card")) {
      projectDetailNode.setAttribute("aria-busy", "false");
    } else {
      delete projectDetailNode.dataset.adopted;
      projectDetailNode.setAttribute("aria-busy", "true");
      projectDetailNode.innerHTML = `
      <section class="page-hero reveal${hasPreview ? " has-preview" : ""}">
        ${hasPreview ? `<div class="detail-hero-copy">${heroCopyMarkup}</div>${previewStageMarkup}` : heroCopyMarkup}
      </section>

      <section class="section">
        <div class="section-head reveal">
          <h2>${t("detail.highlights")}</h2>
        </div>
        <div class="build-track-grid">
          ${highlights
            .map((item, index) => {
              const highlight = detailItemParts(item);

              return `
                <article class="track-card reveal">
                  <p class="stack-label">${t("detail.highlightLabel")} 0${index + 1}</p>
                  <h3>${escapeHtml(highlight.title)}</h3>
                  <p>${softBreakFlowText(highlight.body)}</p>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>

      ${relatedNotes.length > 0 ? `
      <section class="section">
        <div class="section-head reveal">
          <h2>${t("detail.relatedNotes")}</h2>
        </div>
        <div class="build-track-grid related-track-grid">
          ${relatedNotes.map((note) => relatedNoteMarkup(note)).join("")}
        </div>
      </section>
      ` : ''}

      ${detailPagerMarkup({
        previous: siblings.previous,
        next: siblings.next,
        previousHref: projectDetailHref,
        nextHref: projectDetailHref
       })}
      `;
      projectDetailNode.setAttribute("aria-busy", "false");
    }
    syncLangSeo();
  }
  updateLangToggleUI();
  if (instant) {
    projectDetailNode.querySelectorAll(".reveal").forEach((node) => node.classList.add("visible"));
  }
};
renderProjectDetail();

const renderNoteDetail = (instant = false) => {
  if (!noteDetailNode) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const note = noteBySlug.get(slug);
  const relatedProjects = note ? (note.relatedProjects || [])
    .map((entrySlug) => projectBySlug.get(entrySlug))
    .filter(Boolean) : [];
  const siblings = note ? getSiblingEntries(siteData.notes, note.slug) : { previous: null, next: null };

  if (!note) {
    markNoindex();
    document.title = `Jamery Wang | ${t("detail.notFoundNoteTitle")}`;
    noteDetailNode.innerHTML = `
      <section class="page-hero notfound-hero">
        <p class="eyebrow">${t("detail.notFoundNoteEyebrow")}</p>
        <h1 class="page-title">
          ${t("detail.notFoundNoteTitle")}
          <span>404</span>
        </h1>
        <p class="page-lead">${t("detail.notFoundNote")}</p>
        <div class="page-actions">
          <a class="button primary" href="./notes.html">${t("cta.backNotes")}</a>
          <a class="button secondary" href="./index.html">${t("cta.home")}</a>
        </div>
      </section>
    `;
  } else {
    const canonical = detailCanonicalHref("note", note.slug);
    setDetailMeta({
      title: noteTitle(note),
      description: noteText(note, "overview"),
      canonical
    });
    setPageJsonLd({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          "@id": `${canonical}#article`,
          headline: noteTitle(note),
          description: noteText(note, "summary"),
          image: `${SITE_ORIGIN}/og/note-${note.slug}.jpg`,
          url: canonical,
          author: personRef,
          keywords: [note.label, note.lens].filter(Boolean).join(", "),
          articleSection: note.label,
          datePublished: note.date,
          dateModified: note.updated || note.date,
          isPartOf: { "@type": "WebSite", name: "Jamery Wang", url: `${SITE_ORIGIN}/` },
          inLanguage: siteLang === "en" ? "en" : "zh-CN"
        },
        breadcrumbJsonLd([
          [t("nav.home"), `${SITE_ORIGIN}/`],
          [t("nav.notes"), `${SITE_ORIGIN}/notes.html`],
          [noteTitle(note), canonical]
        ])
      ]
    });
    if (adoptStatic(noteDetailNode, noteDetailNode.children.length, ".page-hero, .note-detail-meta, .essay-lens, .essay-lede-text, .essay-h2, .essay-point, .essay-build, .essay-rail, .pager-card")) {
      noteDetailNode.setAttribute("aria-busy", "false");
    } else {
      delete noteDetailNode.dataset.adopted;
      noteDetailNode.setAttribute("aria-busy", "true");
      const essayFacts = [
      note.label ? [t("essays.topics"), note.label] : null,
      note.status ? [t("essays.status"), note.status] : null,
      note.timeframe ? [t("essays.timeframe"), note.timeframe] : null
    ].filter(Boolean);
    noteDetailNode.innerHTML = `
      <article class="essay-page">
      <header class="page-hero note-detail-hero essay-hero reveal" data-folio="${escapeHtml(String(note.code || ""))}">${detailBreadcrumbMarkup(t("nav.notes"), "./notes.html", noteTitle(note))}
        <p class="eyebrow">${note.code ? `${note.code} / ` : ""}${note.label}</p>
        <h1 class="page-title essay-title">
          ${noteTitle(note)}
          <span>${noteDetailTitle(note)}</span>
        </h1>
        <p class="page-lead">${escapeHtml(String(noteText(note, "summary") || ""))}</p>
        <p class="listing-hero-meta detail-hero-meta note-detail-meta reveal" aria-label="${t("detail.noteSignal")}">
          ${[
            `${noteReadMinutes(note)} ${t("meta.min")}`,
            note.updated || note.date
              ? `${t("meta.updated")} ${note.updated || note.date}`
              : "",
            relatedProjects.length ? `${relatedProjects.length} ${t("meta.builds")}` : ""
          ]
            .filter(Boolean)
            .map((value) => `<span>${escapeHtml(String(value))}</span>`)
            .join("")}
        </p>
      </header>

      <div class="essay-layout">
        <div class="essay-body">
          <blockquote class="essay-lens reveal">
            <span class="note-lens-label">${t("detail.lens")}</span>
            <p>${noteLens(note)}</p>
          </blockquote>

          <p class="essay-lede-text reveal">${noteText(note, "overview")}</p>

          <section class="essay-points-section" aria-label="${t("detail.keyPoints")}">
            <h2 class="essay-h2 reveal">${t("detail.keyPoints")}</h2>
            <ol class="essay-points">
              ${noteBullets(note)
                .map((item, index) => `
                  <li class="essay-point reveal" id="essay-point-${String(index + 1).padStart(2, "0")}">
                    <span class="essay-point-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                    <p>${item}</p>
                  </li>
                `)
                .join("")}
            </ol>
          </section>

          ${
            relatedProjects.length > 0
              ? `
          <section class="essay-builds-section" id="linked-builds">
            <h2 class="essay-h2 reveal">${t("detail.relatedProjects")}</h2>
            <div class="essay-builds">
              ${relatedProjects.map((project) => essayBuildMarkup(project)).join("")}
            </div>
          </section>
          `
              : ""
          }

          ${detailPagerMarkup({
            previous: siblings.previous,
            next: siblings.next,
            previousHref: noteDetailHref,
            nextHref: noteDetailHref,
            previousLabel: t("essays.prev"),
            nextLabel: t("essays.next")
          })}
        </div>

        <aside class="essay-rail reveal" aria-label="${t("essays.info")}">
          <div class="essay-rail-block">
            <p class="essay-rail-kicker">${t("essays.info")}</p>
            <dl class="essay-rail-facts">
              ${essayFacts
                .map(([term, value]) => `<div><dt>${escapeHtml(String(term))}</dt><dd>${escapeHtml(String(value))}</dd></div>`)
                .join("")}
            </dl>
          </div>
          <a class="essay-rail-back" href="./notes.html"><span aria-hidden="true">←</span> ${t("cta.backNotes")}</a>
        </aside>
      </div>
      </article>
      `;
      noteDetailNode.setAttribute("aria-busy", "false");
    }
    syncLangSeo();
  }
  updateLangToggleUI();
  if (instant) {
    noteDetailNode.querySelectorAll(".reveal").forEach((node) => node.classList.add("visible"));
  }
};
renderNoteDetail();

const renderProjectSurfaces = (instant = false) => {
  if (homeProjectsNode) {
    const featuredProjects = siteData.projects.filter((project) => project.featured);
    if (!adoptStatic(homeProjectsNode, featuredProjects.length, ".work-card")) {
      delete homeProjectsNode.dataset.adopted;
      homeProjectsNode.innerHTML = featuredProjects.map((project) => projectCardMarkup(project, "home")).join("");
    }
  }
  renderHomeSignals();
  renderHomeDemos();
  if (projectLibraryNode) {
    if (!adoptStatic(projectLibraryNode, siteData.projects.length, ".repo-card")) {
      delete projectLibraryNode.dataset.adopted;
      projectLibraryNode.innerHTML = siteData.projects.map((project) => projectCardMarkup(project, "library")).join("");
    }
  }
  if (showcaseNode) {
    const demoProjects = siteData.projects.filter((project) => project.demoUrl);
    upsertJsonLd("showcase-itemlist", {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Showcase",
      numberOfItems: demoProjects.length,
      itemListElement: demoProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: project.demoUrl,
        name: project.title
      }))
    });
    if (!adoptStatic(showcaseNode, demoProjects.length, ".showcase-card")) {
      delete showcaseNode.dataset.adopted;
      showcaseNode.innerHTML = demoProjects.map((project) => {
      const previewMarkup = project.preview
        ? `<a class="showcase-preview" href="${project.demoUrl}" target="_blank" rel="noreferrer" tabindex="-1" aria-hidden="true">
          <span class="demo-bar"><i></i><i></i><i></i><span class="demo-host">${escapeHtml(demoHost(project.demoUrl))}</span></span>
          ${previewShotMarkup(project)}
        </a>`
        : "";
      return `
      <article class="showcase-card reveal">
        ${previewMarkup}
        <div class="showcase-card-header">
          <p class="card-topline">
            ${escapeHtml(project.label)}
            <span class="card-status-dot ${statusDotClass(project.status)}" aria-hidden="true"></span>
          </p>
          <div class="showcase-demo-badge">${t("showcase.badge")}</div>
        </div>
        <h3><a href="${project.demoUrl}" target="_blank" rel="noreferrer">${escapeHtml(project.title)}</a></h3>
        <p>${escapeHtml(projectText(project, "summary"))}</p>
        <div class="card-tags">${createTagList(project.stack)}</div>
        <div class="card-actions">
          <a class="work-link" href="${project.demoUrl}" target="_blank" rel="noreferrer">${t("cta.tryDemo")} <span aria-hidden="true">→</span></a>
          <a class="card-inline-link" href="${projectDetailHref(project)}">${t("cta.openDetail")}</a>
        </div>
      </article>
      `;
      }).join("");
    }
  }
  if (nowBuildingNode) {
    const nowItems = Array.isArray(siteData.profile && siteData.profile.now) ? siteData.profile.now : [];
    if (!adoptStatic(nowBuildingNode, nowItems.length, ".about-now-row")) {
      delete nowBuildingNode.dataset.adopted;
      nowBuildingNode.innerHTML = nowItems
        .map((item, index) => {
        const project = projectBySlug.get(item.slug);
        const href = project ? projectDetailHref(project) : "./projects.html";
        const demoHref = (project && project.demoUrl) || "";
        const order = String(index + 1).padStart(2, "0");
        const label = (project && project.label) || item.code || "Now";
        const projectCode = (project && project.code) || "";
        const beat = siteLang === "en" ? item.beatEn || item.beat : item.beat;
        return `
        <article class="about-now-row reveal">
          ${projectCode ? `<span class="about-now-code" aria-hidden="true">${escapeHtml(projectCode)}</span>` : ""}
          <div class="about-now-row-meta">
            <span class="about-now-index">${order}</span>
            ${item.when ? `<span class="about-now-when">${escapeHtml(item.when)}</span>` : ""}
          </div>
          <div class="about-now-row-body">
            <div class="about-now-row-head">
              <p class="about-now-label">
                ${escapeHtml(label)}
                <span class="card-status-dot ${statusDotClass(project && project.status)}" aria-hidden="true"></span>
              </p>
              <h3><a href="${href}">${escapeHtml(item.title)}</a></h3>
            </div>
            <p>${escapeHtml(beat)}</p>
            <div class="about-now-row-actions">
              <a class="card-inline-link" href="${href}">${t("cta.openDetail")} <span aria-hidden="true">→</span></a>
              ${
                demoHref
                  ? `<a class="card-inline-link" href="${demoHref}" target="_blank" rel="noreferrer">${t("cta.tryDemo")}</a>`
                  : ""
              }
            </div>
          </div>
        </article>
        `;
        })
        .join("");
    }
  }
  if (projectLibraryNode) applyStoredFilter(projectLibraryNode);
  if (profileFocusNodes.length > 0) {
    const focusItems = Array.isArray(siteData.profile && siteData.profile.focus) ? siteData.profile.focus : [];
    profileFocusNodes.forEach((node) => {
      if (adoptStatic(node, focusItems.length, null, false)) return;
      delete node.dataset.adopted;
      node.innerHTML = focusItems.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
    });
  }
  if (instant) {
    [homeProjectsNode, projectLibraryNode, showcaseNode, nowBuildingNode].forEach((node) => {
      if (node) node.querySelectorAll(".reveal").forEach((card) => card.classList.add("visible"));
    });
  }
};

/* ── Language-aware URLs ──
   The site is bilingual on one URL: `?lang=en` is the English view, the clean
   URL is Chinese (x-default). hreflang alternates in the head point at both,
   so the canonical must follow whichever language is actually shown —
   otherwise the two versions compete with each other. */


function langUrls() {
  const link = document.querySelector('link[rel="canonical"]');
  if (!link) return null;
  const url = new URL(link.getAttribute("href"));
  url.searchParams.delete("lang");
  const base = url.toString();
  const en = new URL(base);
  en.searchParams.set("lang", "en");
  return { base, en: en.toString() };
}

function syncLangSeo() {
  const urls = langUrls();
  if (!urls) return;
  document.documentElement.lang = siteLang === "en" ? "en" : "zh-CN";
  const canonical = siteLang === "en" ? urls.en : urls.base;
  document.querySelector('link[rel="canonical"]').setAttribute("href", canonical);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", canonical);
  const alternates = {
    "zh-CN": urls.base,
    en: urls.en,
    "x-default": urls.base
  };
  let alternateNodes = document.querySelectorAll('link[rel="alternate"][hreflang]');
  if (!alternateNodes.length) {
    Object.keys(alternates).forEach((lang) => {
      const node = document.createElement("link");
      node.rel = "alternate";
      node.hreflang = lang;
      document.head.appendChild(node);
    });
    alternateNodes = document.querySelectorAll('link[rel="alternate"][hreflang]');
  }
  alternateNodes.forEach((node) => {
    const target = alternates[node.getAttribute("hreflang")];
    if (!target) {
      node.parentNode.removeChild(node);
      return;
    }
    node.setAttribute("href", target);
  });
  // Keep the address bar shareable: the language you are reading is the URL.
  try {
    const current = new URL(window.location.href);
    if (siteLang === "en") current.searchParams.set("lang", "en");
    else current.searchParams.delete("lang");
    const next = current.pathname + current.search + current.hash;
    if (next !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.replaceState(null, "", next);
    }
  } catch (urlErr) {}
}

const setSiteLang = (lang, instant = false) => {
  if ((lang !== "en" && lang !== "zh") || lang === siteLang) return;
  siteLang = lang;
  try {
    localStorage.setItem(SITE_LANG_KEY, lang);
    localStorage.setItem(LEGACY_NOTES_LANG_KEY, lang);
  } catch (persistErr) {}
  applyChromeI18n();
  updateLangToggleUI();
  renderNoteLibraries(instant);
  renderNoteDetail(instant);
  renderProjectSurfaces(instant);
  renderProjectDetail(instant);
  // Refresh filter bar aria-label and "全部" label if present
  document.querySelectorAll(".filter-bar").forEach((bar) => {
    bar.setAttribute("aria-label", t("filter.aria"));
  });
  document.querySelectorAll(".filter-bar .filter-pill").forEach((pill) => {
    if (!pill.dataset.filterLabel) {
      const countMatch = pill.textContent.match(/\((\d+)\)/);
      const count = countMatch ? countMatch[1] : "";
      pill.textContent = count ? `${t("filter.all")} (${count})` : t("filter.all");
    }
  });
  const paletteEmpty = document.querySelector(".palette-empty");
  if (paletteEmpty) paletteEmpty.textContent = t("palette.empty");
  syncLangSeo();
  if (typeof window.__refreshPaletteLang === "function") window.__refreshPaletteLang();
};

document.addEventListener("click", (event) => {
  const toggle = event.target && event.target.closest ? event.target.closest("[data-lang-toggle]") : null;
  if (!toggle) return;
  const lang = toggle.getAttribute("data-lang-toggle");
  setSiteLang(lang, true);
});

/* ── Home hero work reel ────────────────────────────────────────────────
   The three live demos sit on one track. The active slide's progress bar
   runs for --hero-reel-ms (CSS) and its animationend advances the track;
   that gives us autoplay without an interval timer or layout reads.
   Hover, the pause button and a hidden tab all freeze the same animation
   (CSS animation-play-state), so nothing advances while paused. Without
   JS the first slide stays put and the dots/pause are inert. */
const setupHeroReel = () => {
  const reel = document.querySelector("[data-hero-reel]");
  if (!reel) return;
  const track = reel.querySelector(".hero-reel-track");
  const slides = [...reel.querySelectorAll(".hero-reel-slide")];
  if (!track || slides.length < 2) return;
  const dots = [...reel.querySelectorAll("[data-hero-reel-dot]")];
  const nameNode = reel.querySelector("[data-hero-reel-name]");
  const hostNode = reel.querySelector("[data-hero-reel-host]");
  const openNode = reel.querySelector("[data-hero-reel-open]");
  const toggle = reel.querySelector(".hero-reel-toggle");
  const textRuns = new WeakMap();
  let current = Math.max(
    0,
    slides.findIndex((slide) => slide.classList.contains("is-active"))
  );
  let paused = reduceMotion;
  const swapText = (node, text, delay) => {
    if (!node) return;
    node.textContent = text;
    if (reduceMotion || typeof node.animate !== "function") return;
    const previous = textRuns.get(node);
    if (previous) previous.cancel();
    const run = node.animate(
      [
        { opacity: 0, transform: "translateY(5px)" },
        { opacity: 1, transform: "translateY(0)" }
      ],
      {
        duration: 360,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards"
      }
    );
    textRuns.set(node, run);
  };
  const activate = (next, animateMeta = true) => {
    current = ((next % slides.length) + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const active = index === current;
      slide.classList.toggle("is-active", active);
      if (active) {
        slide.removeAttribute("aria-hidden");
        slide.removeAttribute("tabindex");
      } else {
        slide.setAttribute("aria-hidden", "true");
        slide.setAttribute("tabindex", "-1");
      }
    });
    dots.forEach((dot, index) => {
      const active = index === current;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    const activeSlide = slides[current];
    const title = activeSlide.getAttribute("data-title") || "";
    const host = activeSlide.getAttribute("data-host") || "";
    if (animateMeta) {
      swapText(nameNode, title, 0);
      swapText(hostNode, host, 60);
    } else {
      if (nameNode) nameNode.textContent = title;
      if (hostNode) hostNode.textContent = host;
    }
    if (openNode) openNode.href = activeSlide.getAttribute("href") || "#";
    track.style.transform = `translate3d(-${current * 100}%, 0, 0)`;
  };
  const setPaused = (next) => {
    paused = next;
    reel.classList.toggle("is-paused", paused);
    /* If the visitor resumes while the pointer is still on the card, let
       the hover-pause rule stand aside until the pointer leaves; otherwise
       "play" would look dead until mouse-out. */
    reel.classList.toggle("is-forced-playing", !paused && reel.matches(":hover"));
    if (!toggle) return;
    const key = paused ? "home.reelPlay" : "home.reelPause";
    const label = t(key);
    toggle.setAttribute("data-i18n-aria", key);
    if (label) toggle.setAttribute("aria-label", label);
  };
  reel.classList.add("is-reel");
  activate(current, false);
  if (toggle) {
    if (reduceMotion) {
      toggle.disabled = true;
      toggle.removeAttribute("data-i18n-aria");
    } else {
      toggle.addEventListener("click", () => setPaused(!paused));
    }
  }
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => activate(index));
  });
  reel.addEventListener("pointerleave", () => {
    reel.classList.remove("is-forced-playing");
  });
  reel.addEventListener("animationend", (event) => {
    if (event.animationName !== "heroReelProgress" || paused) return;
    if (!event.target || !event.target.closest(".hero-reel-slide")) return;
    const active = slides[current];
    if (!active || !active.contains(event.target)) return;
    activate(current + 1);
  });
};

applyChromeI18n();
updateLangToggleUI();
syncLangSeo();
renderProjectSurfaces();
setupHeroReel();

/* Static chrome ships `.reveal` (hidden until revealed); adopted cards ship
   `[data-reveal]` and are visible from the HTML — they only get `.reveal` once
   the observer reports them below the fold, so nothing at boot forces a layout
   read and above-the-fold content never flashes. */
const revealNodes = [...document.querySelectorAll(".reveal, [data-reveal]")];
const emphasisNodes = document.querySelectorAll(".work-card");

if (reduceMotion || typeof IntersectionObserver !== "function") {
  revealNodes.forEach((node) => node.classList.add("visible"));
} else {
  /* Safety net: a `.reveal` node must never stay stranded at opacity 0.
     Registered before the observer so it still runs if the IntersectionObserver
     constructor itself throws. If the observer never fires within 4s, force-show
     everything; if it is alive, only rescue nodes currently in the viewport so
     below-fold content keeps its staggered scroll entrance. */
  let observerFired = false;
  setTimeout(() => {
    if (!observerFired) {
      revealNodes.forEach((node) => node.classList.add("visible"));
      return;
    }
    const vh = window.innerHeight;
    const toRescue = [];
    revealNodes.forEach((node) => {
      if (node.classList.contains("visible")) return;
      if (!node.classList.contains("reveal")) return;
      const rect = node.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) toRescue.push(node);
    });
    toRescue.forEach((node) => node.classList.add("visible"));
  }, 4000);

  let belowFoldIndex = 0;
  /* Stagger for the static `.reveal` chrome that ships hidden in the HTML. */
  revealNodes.forEach((node) => {
    if (!node.classList.contains("reveal") || node.classList.contains("visible")) return;
    node.style.transitionDelay = `${Math.min(belowFoldIndex * 40, 240)}ms`;
    belowFoldIndex += 1;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      observerFired = true;
      entries.forEach((entry) => {
        const node = entry.target;
        if (!node.classList.contains("reveal")) {
          /* Adopted card, visible by default: above the fold it just counts as
             visible; below the fold it is hidden now and fades in on scroll. */
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            node.classList.add("visible");
            observer.unobserve(node);
          } else {
            node.classList.add("reveal");
            node.style.transitionDelay = `${Math.min(belowFoldIndex * 40, 240)}ms`;
            belowFoldIndex += 1;
          }
          return;
        }
        if (entry.isIntersecting) {
          node.classList.add("visible");
          observer.unobserve(node);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealNodes.forEach((node) => observer.observe(node));

  emphasisNodes.forEach((node, index) => {
    if (node.classList.contains("visible")) return;
    if (!node.classList.contains("reveal")) return;
    node.style.transitionDelay = `${80 + Math.min(index * 40, 240)}ms`;
  });
}

if (yearNodes.length > 0) {
  const year = new Date().getFullYear();
  yearNodes.forEach((node) => {
    node.textContent = year;
  });
}

/* Local clock (About profile card). Compute once, then refresh when the
   tab becomes visible again — no idle interval, matching the site's
   no-background-work budget. */
if (clockNodes.length > 0) {
  const formatClock = () => {
    /* Asia/Shanghai is UTC+8 year-round (no DST), so shift the epoch and read
       the HH:mm off the ISO string. Intl.DateTimeFormat would be the obvious
       tool, but its first call pays an ICU init (~70 ms at 4x CPU) for the
       same two digits. */
    const value = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(11, 16);
    clockNodes.forEach((node) => {
      node.textContent = value;
    });
  };
  formatClock();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) formatClock();
  });
}

const updateScrollUI = () => {
  const scrollTop = window.scrollY;
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollRange > 0 ? Math.min(scrollTop / scrollRange, 1) : 0;

  if (scrollProgressNode) {
    scrollProgressNode.style.width = `${progress * 100}%`;
  }

  if (backToTopButton) {
    backToTopButton.classList.toggle("visible", scrollTop > 480);
  }

  if (topbarNode) {
    topbarNode.classList.toggle("scrolled", scrollTop > 12);
  }
};

let scrollTicking = false;
/* Nothing to update at boot, and reading window.scrollY here (like scrollHeight)
   flushes the first layout inside the JS task — even the guard's own read cost
   80–140 ms at 4x CPU on the home page. Browser scroll restoration can land us
   mid-page, so refresh the scroll UI once after load (layout exists by then)
   and on bfcache restores; the first scroll covers everything else. */
window.addEventListener("load", () => {
  if (window.scrollY > 0) updateScrollUI();
}, { once: true });
window.addEventListener("pageshow", (event) => {
  if (event.persisted) updateScrollUI();
});
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateScrollUI();
      scrollTicking = false;
    });
  }
}, { passive: true });

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  });
}

/* ── Command Palette ── */
const palette = document.querySelector("[data-palette]");
const paletteOverlay = document.querySelector("[data-palette-overlay]");
const paletteInput = document.querySelector("[data-palette-input]");
const paletteResults = document.querySelector("[data-palette-results]");

if (palette && paletteInput) {
  let activeIndex = 0;
  let currentResults = [];
  let paletteTriggerEl = null;

  const paletteStatus = document.createElement("p");
  paletteStatus.className = "visually-hidden";
  paletteStatus.setAttribute("role", "status");
  paletteStatus.setAttribute("aria-live", "polite");
  palette.appendChild(paletteStatus);

  const pageSearchTerms = (key, extra = "") =>
    [I18N.zh[key], I18N.en[key], extra].filter(Boolean).join(" ").toLowerCase();

  const pages = () => [
    { title: t("nav.home"), label: t("palette.page"), href: "./index.html", hay: pageSearchTerms("nav.home", "index portal") },
    { title: t("nav.projects"), label: t("palette.page"), href: "./projects.html", hay: pageSearchTerms("nav.projects", "builds work") },
    { title: t("nav.showcase"), label: t("palette.page"), href: "./showcase.html", hay: pageSearchTerms("nav.showcase", "live demos replay") },
    { title: t("nav.notes"), label: t("palette.page"), href: "./notes.html", hay: pageSearchTerms("nav.notes", "writing thoughts") },
    { title: t("nav.about"), label: t("palette.page"), href: "./about.html", hay: pageSearchTerms("nav.about", "profile bio contact") },
    { title: t("footer.archive"), label: t("palette.page"), href: "./archive.html", hay: pageSearchTerms("footer.archive", "index sitemap") },
    { title: t("palette.github"), label: t("palette.external"), href: "https://github.com/jameryw", hay: pageSearchTerms("palette.github", "source code repos") }
  ];

  function openPalette() {
    closeMobileMenu();
    paletteTriggerEl = document.activeElement;
    palette.classList.add("open");
    paletteOverlay.classList.add("open");
    palette.setAttribute("aria-hidden", "false");
    paletteOverlay.setAttribute("aria-hidden", "false");
    paletteInput.setAttribute("aria-expanded", "true");
    paletteInput.value = "";
    activeIndex = 0;
    paletteInput.focus();
    renderResults("");
  }

  window.__refreshPaletteLang = () => {
    if (!palette.classList.contains("open")) return;
    renderResults(paletteInput.value || "");
  };

  function closePalette() {
    /* Move focus out before marking the dialog hidden: Chrome blocks
       aria-hidden on an ancestor that still contains the focused node and
       would otherwise leave focus inside a visibility:hidden dialog. The
       fallback must be on-screen — below 980px the palette hint sits in the
       collapsed .topbar-meta, so the menu toggle takes the focus instead. */
    const isVisible = (el) =>
      !!el && typeof el.focus === "function" && el.getClientRects().length > 0;
    const fallback = [
      paletteTriggerEl && paletteTriggerEl !== document.body ? paletteTriggerEl : null,
      ...document.querySelectorAll("[data-palette-trigger]"),
      menuToggle,
      document.querySelector(".theme-toggle")
    ].find(isVisible);
    if (fallback) fallback.focus();
    else if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    palette.classList.remove("open");
    paletteOverlay.classList.remove("open");
    palette.setAttribute("aria-hidden", "true");
    paletteOverlay.setAttribute("aria-hidden", "true");
    paletteInput.setAttribute("aria-expanded", "false");
    paletteInput.removeAttribute("aria-activedescendant");
    paletteInput.value = "";
    paletteStatus.textContent = "";
    paletteTriggerEl = null;
  }

  function matchScore(titleHay, fullHay, tokens, fullQuery) {
    if (tokens.length === 0) return 1;
    if (!tokens.every((tok) => fullHay.includes(tok))) return 0;
    if (titleHay.startsWith(fullQuery)) return 4;
    if (titleHay.includes(fullQuery)) return 3;
    if (tokens.every((tok) => titleHay.includes(tok))) return 2;
    return 1;
  }

  function buildItems(query) {
    const q = query.toLowerCase().trim();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const rankGroup = (list) => (tokens.length ? list.sort((a, b) => b.score - a.score) : list);

    /* Pages — search both locales + keywords so EN queries match in ZH mode too */
    const pageMatches = [];
    pages().forEach((p) => {
      const titleHay = p.title.toLowerCase();
      const score = matchScore(titleHay, `${titleHay} ${p.hay}`, tokens, q);
      if (score > 0) pageMatches.push({ title: p.title, label: p.label, href: p.href, score });
    });

    /* Projects — tokenized search across both locales, slug, stack, and live demo tag */
    const projectMatches = [];
    siteData.projects.forEach((p) => {
      const titleHay = `${p.title || ""} ${p.slug || ""}`.toLowerCase();
      const hay = [
        p.title,
        p.slug,
        p.detailTitle,
        p.summary,
        p.summaryEn,
        p.label,
        p.demoUrl ? "demo live showcase replay" : "",
        ...(p.stack || [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const score = matchScore(titleHay, hay, tokens, q);
      if (score > 0) {
        projectMatches.push({ title: p.title, label: t("palette.project"), href: projectDetailHref(p), score });
      }
    });

    /* Notes — prefer the active-locale title in results; search both locales + lens + linked builds */
    const noteMatches = [];
    siteData.notes.forEach((n) => {
      const titleHay = `${n.title || ""} ${n.titleEn || ""} ${n.slug || ""}`.toLowerCase();
      const hay = [
        n.title,
        n.titleEn,
        n.slug,
        n.summary,
        n.summaryEn,
        n.label,
        n.lens,
        n.lensZh,
        ...(n.relatedProjects || [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const score = matchScore(titleHay, hay, tokens, q);
      if (score > 0) {
        noteMatches.push({ title: noteTitle(n), label: t("palette.note"), href: noteDetailHref(n), score });
      }
    });

    return [...rankGroup(pageMatches), ...rankGroup(projectMatches), ...rankGroup(noteMatches)];
  }

  function renderResults(query) {
    currentResults = buildItems(query);
    activeIndex = 0;
    paletteResults.scrollTop = 0;

    if (currentResults.length === 0) {
      paletteResults.textContent = "";
      /* A listbox may only contain options: render the message as a disabled
         option and make it the active descendant so it is announced instead
         of leaving aria-expanded=true with a stale aria-activedescendant. */
      const empty = document.createElement("div");
      empty.className = "palette-empty";
      empty.id = "palette-empty-option";
      empty.setAttribute("role", "option");
      empty.setAttribute("aria-disabled", "true");
      empty.setAttribute("aria-selected", "false");
      empty.textContent = t("palette.empty");
      paletteResults.appendChild(empty);
      paletteInput.setAttribute("aria-activedescendant", "palette-empty-option");
      paletteStatus.textContent = t("palette.empty");
      return;
    }

    paletteResults.textContent = "";

    const grouped = {};
    currentResults.forEach((item) => {
      if (!grouped[item.label]) grouped[item.label] = [];
      grouped[item.label].push(item);
    });

    let optionIndex = 0;
    Object.entries(grouped).forEach(([label, items]) => {
      const groupLabel = document.createElement("div");
      groupLabel.className = "palette-group-label";
      groupLabel.setAttribute("role", "presentation");
      groupLabel.textContent = label;
      paletteResults.appendChild(groupLabel);

      items.forEach((item) => {
        const el = document.createElement("div");
        el.className = "palette-item";
        el.id = `palette-option-${optionIndex}`;
        optionIndex += 1;
        el.setAttribute("role", "option");
        el.setAttribute("aria-selected", "false");
        el.setAttribute("tabindex", "-1");
        el.innerHTML = `<span class="palette-item-title">${escapeHtml(item.title)}</span><span class="palette-item-label">${escapeHtml(item.label)}</span>`;
        el.addEventListener("click", () => {
          window.location.href = item.href;
        });
        paletteResults.appendChild(el);
      });
    });

    const resultWord = siteLang === "en" && currentResults.length === 1 ? "result" : t("filter.results");
    paletteStatus.textContent = `${currentResults.length} ${resultWord}`;
    updateActiveItem();
  }

  function updateActiveItem() {
    const items = paletteResults.querySelectorAll(".palette-item");
    items.forEach((el, i) => {
      const isActive = i === activeIndex;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    if (items[activeIndex]) {
      paletteInput.setAttribute("aria-activedescendant", items[activeIndex].id);
      items[activeIndex].scrollIntoView({ block: "nearest" });
    } else {
      paletteInput.removeAttribute("aria-activedescendant");
    }
  }

  /* Open with Cmd+K or Ctrl+K */
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (palette.classList.contains("open")) {
        closePalette();
      } else {
        openPalette();
      }
    }
  });

  /* Open from any topbar trigger (desktop hint + mobile search button) */
  document.querySelectorAll("[data-palette-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openPalette();
    });
  });

  /* Focus trap, Escape close, Arrow navigation, Enter */
  palette.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const items = paletteResults.querySelectorAll(".palette-item");
      const focusable = [paletteInput, ...Array.from(items)];
      const idx = focusable.indexOf(document.activeElement);
      let next;
      if (e.shiftKey) {
        next = idx <= 0 ? focusable.length - 1 : idx - 1;
      } else {
        next = idx >= focusable.length - 1 ? 0 : idx + 1;
      }
      focusable[next].focus();
    } else if (e.key === "Escape") {
      closePalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const items = paletteResults.querySelectorAll(".palette-item");
      if (items.length === 0) return;
      activeIndex = Math.min(activeIndex + 1, items.length - 1);
      updateActiveItem();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const items = paletteResults.querySelectorAll(".palette-item");
      if (items.length === 0) return;
      activeIndex = Math.max(activeIndex - 1, 0);
      updateActiveItem();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const items = paletteResults.querySelectorAll(".palette-item");
      const target = document.activeElement && document.activeElement.classList.contains("palette-item")
        ? document.activeElement
        : items[activeIndex];
      if (target) {
        target.click();
      }
    }
  });

  paletteInput.addEventListener("input", () => {
    renderResults(paletteInput.value);
  });

  paletteOverlay.addEventListener("click", closePalette);
}

/* ── Link prefetch on hover/focus ──
   Warm the next page's HTML shell when a visitor shows intent (hover or
   keyboard focus), so navigations feel instant on slow links. Skipped on
   Save-Data connections and for external / new-tab links. */
const setupLinkPrefetch = () => {
  if (navigator.connection && navigator.connection.saveData) return;
  const seen = new Set();
  const prefetch = (href) => {
    if (!href || seen.has(href)) return;
    if (!/\.html(?:\?|$)/.test(href)) return;
    seen.add(href);
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "document";
    link.href = href;
    document.head.appendChild(link);
  };
  const onIntent = (event) => {
    const anchor = event.target && event.target.closest ? event.target.closest("a[href]") : null;
    if (!anchor || anchor.target === "_blank") return;
    let url;
    try {
      url = new URL(anchor.getAttribute("href"), window.location.href);
    } catch (error) {
      return;
    }
    if (url.origin !== window.location.origin) return;
    prefetch(url.pathname + url.search);
  };
  document.addEventListener("pointerover", onIntent, { passive: true });
  document.addEventListener("focusin", onIntent, { passive: true });
};

if (document.readyState === "complete") {
  setupLinkPrefetch();
} else {
  window.addEventListener("load", setupLinkPrefetch, { once: true });
}

/* ── Particle Background (home only) ── */
const particleCanvas = document.querySelector("[data-particles]");
const saveData = navigator.connection && navigator.connection.saveData;
if (isHomePage && particleCanvas && !reduceMotion && !saveData && finePointer) {
  const ctx = particleCanvas.getContext("2d");
  let particles = [];
  let animId = 0;
  let lastFrame = 0;
  let lastActivity = performance.now();
  const idleAfter = 2000;
  const frameInterval = 1000 / 24; // cap at 24fps
  let isLight = document.documentElement.getAttribute("data-theme") === "light";

  let particlesStarted = false;
  function wakeParticles() {
    if (!particlesStarted) return;
    lastActivity = performance.now();
    if (!animId && !document.hidden) {
      lastFrame = 0;
      animId = requestAnimationFrame(drawParticles);
    }
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    particleCanvas.width = window.innerWidth * dpr;
    particleCanvas.height = window.innerHeight * dpr;
    particleCanvas.style.width = window.innerWidth + "px";
    particleCanvas.style.height = window.innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticles() {
    const area = window.innerWidth * window.innerHeight;
    const maxCount = window.innerWidth < 760 ? 18 : 46;
    const count = Math.min(Math.floor(area / 22000), maxCount);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        baseSize: Math.random() * 1.4 + 0.6,
        size: 0,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03
      });
    }
  }

  function drawParticles(timestamp) {
    if (document.hidden || timestamp - lastActivity > idleAfter) {
      animId = 0;
      return;
    }
    animId = requestAnimationFrame(drawParticles);

    // Throttle to ~24fps
    if (timestamp - lastFrame < frameInterval) return;
    lastFrame = timestamp;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const dotColor = isLight ? "92, 86, 76" : "124, 233, 242";
    const w = window.innerWidth;
    const h = window.innerHeight;
    const maxDistSq = 14400;
    const maxDist = 120;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += p.pulseSpeed;
      p.size = p.baseSize + Math.sin(p.phase) * 0.35;

      let vx = p.vx;
      let vy = p.vy;

      // Subtle mouse interaction: particles drift away from cursor
      if (!reduceMotion) {
        const dx = p.x - pointerX;
        const dy = p.y - pointerY;
        const distSq = dx * dx + dy * dy;
        const interactRadius = 140;
        if (distSq < interactRadius * interactRadius) {
          const dist = Math.sqrt(distSq) || 1;
          const force = (1 - dist / interactRadius) * 0.12;
          vx += (dx / dist) * force;
          vy += (dy / dist) * force;
        }
      }

      p.x += vx;
      p.y += vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      const flicker = 0.42 + Math.sin(p.phase * 1.7) * 0.22;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dotColor}, ${Math.max(0.18, flicker).toFixed(3)})`;
      ctx.fill();
    }

    // Spatial grid for O(n) line drawing
    const cols = Math.ceil(w / maxDist);
    const rows = Math.ceil(h / maxDist);
    const grid = new Array(cols * rows);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const cx = Math.min(Math.floor(p.x / maxDist), cols - 1);
      const cy = Math.min(Math.floor(p.y / maxDist), rows - 1);
      const idx = cy * cols + cx;
      if (!grid[idx]) grid[idx] = [];
      grid[idx].push(i);
    }

    const lineColor = isLight ? "92, 86, 76" : "124, 233, 242";

    for (let cy = 0; cy < rows; cy++) {
      for (let cx = 0; cx < cols; cx++) {
        const cell = grid[cy * cols + cx];
        if (!cell) continue;

        // Check same cell + neighboring cells (right, bottom, bottom-right, bottom-left)
        const neighbors = [cell];
        const right = cx + 1 < cols ? grid[cy * cols + cx + 1] : null;
        const below = cy + 1 < rows ? grid[(cy + 1) * cols + cx] : null;
        const belowRight = cx + 1 < cols && cy + 1 < rows ? grid[(cy + 1) * cols + cx + 1] : null;
        const belowLeft = cx - 1 >= 0 && cy + 1 < rows ? grid[(cy + 1) * cols + cx - 1] : null;
        if (right) neighbors.push(right);
        if (below) neighbors.push(below);
        if (belowRight) neighbors.push(belowRight);
        if (belowLeft) neighbors.push(belowLeft);

        // Lines within same cell
        for (let a = 0; a < cell.length; a++) {
          for (let b = a + 1; b < cell.length; b++) {
            const pa = particles[cell[a]];
            const pb = particles[cell[b]];
            const dx = pa.x - pb.x;
            const dy = pa.y - pb.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxDistSq) {
              ctx.beginPath();
              ctx.moveTo(pa.x, pa.y);
              ctx.lineTo(pb.x, pb.y);
              ctx.strokeStyle = `rgba(${lineColor}, ${(0.22 * (1 - distSq / maxDistSq)).toFixed(3)})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }

        // Lines to neighboring cells
        for (let n = 1; n < neighbors.length; n++) {
          const neighbor = neighbors[n];
          for (let a = 0; a < cell.length; a++) {
            const pa = particles[cell[a]];
            for (let b = 0; b < neighbor.length; b++) {
              const pb = particles[neighbor[b]];
              const dx = pa.x - pb.x;
              const dy = pa.y - pb.y;
              const distSq = dx * dx + dy * dy;
              if (distSq < maxDistSq) {
                ctx.beginPath();
                ctx.moveTo(pa.x, pa.y);
                ctx.lineTo(pb.x, pb.y);
                ctx.strokeStyle = `rgba(${lineColor}, ${(0.22 * (1 - distSq / maxDistSq)).toFixed(3)})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
              }
            }
          }
        }
      }
    }
  }

  /* Start after the page is usable: allocating the DPR-scaled canvas and
     drawing the first frames during boot cost ~70 ms of main-thread time at
     4x CPU on the home page, competing with LCP. Idle after load, or the
     first pointer/scroll, starts it — whichever comes first. */
  function startParticles() {
    if (particlesStarted) return;
    particlesStarted = true;
    resizeCanvas();
    createParticles();
    lastActivity = performance.now();
    animId = requestAnimationFrame(drawParticles);
  }
  function scheduleParticles() {
    if ("requestIdleCallback" in window) requestIdleCallback(startParticles, { timeout: 1200 });
    else setTimeout(startParticles, 200);
  }
  if (document.readyState === "complete") scheduleParticles();
  else window.addEventListener("load", scheduleParticles, { once: true });

  window.addEventListener("pointermove", () => { startParticles(); wakeParticles(); }, { passive: true });
  window.addEventListener("scroll", () => { startParticles(); wakeParticles(); }, { passive: true });

  /* Pause while the tab is hidden. Coming back counts as activity. */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animId);
      animId = 0;
    } else {
      wakeParticles();
    }
  });

  /* Debounced resize */
  let resizeTimer;
  window.addEventListener("resize", () => {
    if (!particlesStarted) return;
    cancelAnimationFrame(animId);
    animId = 0;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeCanvas();
      createParticles();
      wakeParticles();
    }, 200);
  });

  /* Update theme color for particles */
  const themeObserver = new MutationObserver(() => {
    isLight = document.documentElement.getAttribute("data-theme") === "light";
    wakeParticles();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
}

/* ── Service Worker Registration + Update Reload ──
   When a NEW sw.js takes control from a previous one (post-deploy), the
   open page still shows the old shell — reload once so fresh HTML applies.
   First-ever installs have no previous controller, so they never reload.
   The flag guards against reload loops. */
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let swRefreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (swRefreshing || !hadController) return;
    swRefreshing = true;
    window.location.reload();
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

/* ── Umami Session Replay Loader (lazy, CSP-safe) ──
   recorder.js (~186KB) must not compete with first paint: inject it after
   window load once the main thread goes idle. Attributes mirror the static
   head tag this loader replaced on every page. */
const RECORDER_SRC = "https://stats.jameryw.dev/recorder.js";
const loadRecorder = () => {
  if (document.querySelector(`script[src="${RECORDER_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = RECORDER_SRC;
  script.defer = true;
  script.setAttribute("data-website-id", "9f2c6bb7-954c-4c5c-beb2-fe362b28958e");
  script.setAttribute("data-sample-rate", "0.15");
  script.setAttribute("data-mask-level", "moderate");
  script.setAttribute("data-max-duration", "300000");
  document.head.appendChild(script);
};
const idleLoadRecorder = () => {
  if ("requestIdleCallback" in window) {
    requestIdleCallback(loadRecorder, { timeout: 4000 });
  } else {
    setTimeout(loadRecorder, 2000);
  }
};
/* Session replay is the heaviest third-party payload (58.7 KB gzip / 191 KB
   raw). Skip it for visitors who asked for less data or are on a slow/metered
   connection — analytics must never cost those users their bandwidth budget.
   Do NOT also skip effectiveType "3g": a 300 ms-RTT cross-border link is
   classified as 3g by Chrome, so that clause would drop replay for nearly
   every real visitor. Low-RAM devices are the one extra case worth skipping:
   they pay the ~0.2-0.4 s main-thread parse/exec cost at 4x CPU for a replay
   nobody scrubs. deviceMemory is Chromium-only; other engines load as today. */
const shouldLoadRecorder = () => {
  if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
  const conn = navigator.connection;
  if (!conn) return true;
  if (conn.saveData) return false;
  const slow = ["slow-2g", "2g"];
  return !slow.includes(conn.effectiveType);
};
if (shouldLoadRecorder()) {
  if (document.readyState === "complete") {
    idleLoadRecorder();
  } else {
    window.addEventListener("load", idleLoadRecorder);
  }
}
