/* Animated product vignettes for the homepage hero reel.
   Each scene is rendered inside a .hero-preview-frame; the surrounding
   browser chrome, LIVE pill, progress line and slide controls belong to
   gen-seo / app.js. A project without a scene falls back to its still. */

const quantPalette = ["#ffd34d", "#9a7bff", "#5fe8ff", "#ff5fa2", "#66f0a2", "#ff9a3c", "#45d3ff", "#cf85ff"];
const quantDots = Array.from({ length: 46 }, (_, i) => {
  const angle = (i / 46) * Math.PI * 2 + (i % 3) * 0.08;
  const rx = 232 + (i % 4 - 1.5) * 9;
  const ry = 84 + (i % 3 - 1) * 7;
  const x = (300 + Math.cos(angle) * rx).toFixed(1);
  const y = (130 + Math.sin(angle) * ry).toFixed(1);
  const radius = [1.8, 2.4, 3.2, 4.1, 2.8][i % 5];
  const color = quantPalette[i % quantPalette.length];
  const pulse = i % 5 === 0 ? " is-pulse" : "";
  return `<circle class="q-dot${pulse}" cx="${x}" cy="${y}" r="${radius}" fill="${color}" style="--d:${(i * 0.17).toFixed(2)}s"></circle>`;
}).join("");

const xhsSteps = ["趋势发现", "策略规划", "内容创作", "内容审核"]
  .map((label, index) => `<span class="xhs-step" style="--i:${index}">${label}</span>`)
  .join("");

const ucSteps = [
  ["01", "Intent", "Describe the change"],
  ["02", "Plan", "Build the execution graph"],
  ["03", "Run", "Dispatch to the right worker"],
  ["04", "Observe", "Stream every state change"],
  ["05", "Recover", "Resume with context"]
]
  .map(
    ([code, title, copy], index) =>
      `<span class="uc-step" style="--i:${index}"><i>${code}</i><b>${title}</b><em>${copy}</em></span>`
  )
  .join("");

export const heroReelScenes = {
  "xhs-growth-agent": {
    className: "scene-xhs",
    html: `
  <span class="xhs-glow xhs-glow-a"></span>
  <span class="xhs-glow xhs-glow-b"></span>
  <span class="xhs-top">
    <span class="xhs-brand"><i class="xhs-mark">✦</i><b>小红书增长引擎</b><em>案例展示</em></span>
    <span class="xhs-pill"><i></i>真实案例 · 可解释的创作过程</span>
  </span>
  <span class="xhs-copy">
    <span class="xhs-head">从一个真实案例，<br><em>看懂 AI 如何完成创作</em></span>
    <span class="xhs-sub">浏览经过授权的案例，查看从洞察、策略到成稿的关键决策和最终产出。</span>
  </span>
  <span class="xhs-card">
    <span class="xhs-card-top"><small>精选案例</small><i>趋势创作</i></span>
    <strong>vibe coding教程</strong>
    <span class="xhs-card-meta"><span>已完成</span><span>8月10日</span></span>
    <span class="xhs-card-btn">查看回放 <b>→</b></span>
  </span>
  <span class="xhs-steps">${xhsSteps}</span>`
  },
  "quant-agent": {
    className: "scene-quant",
    html: `
  <span class="q-grid"></span>
  <span class="q-top">
    <span class="q-brand"><i class="q-mark">◎</i><b>Quant Heuristic Agent</b><em>LIVE</em></span>
    <span class="q-tabs"><i>Decision</i><span>Execution</span><span>Learning</span></span>
  </span>
  <span class="q-orbit">
    <svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <ellipse class="q-ring" cx="300" cy="130" rx="236" ry="90"></ellipse>
      <ellipse class="q-ring q-ring-sm" cx="300" cy="130" rx="196" ry="70"></ellipse>
      <g class="q-dots">${quantDots}</g>
    </svg>
    <span class="q-sweep"></span>
    <span class="q-core">
      <span><small>Nominated</small><strong>5.6K</strong></span>
      <span><small>Approved</small><strong>77</strong></span>
      <span><small>Filled</small><strong>30</strong></span>
    </span>
  </span>
  <span class="q-metrics">
    <span class="q-metric"><small>Trading performance</small><strong>+1,375.24</strong><i><b></b></i></span>
    <span class="q-metric"><small>Trade pipeline</small><strong>5,569 <em>selected</em></strong><i><b></b></i></span>
    <span class="q-metric"><small>Filled</small><strong>30 <em>/ 31</em></strong><i><b></b></i></span>
  </span>`
  },
  "ultimate-coders": {
    className: "scene-uc",
    html: `
  <span class="uc-glow"></span>
  <span class="uc-top">
    <span class="uc-brand"><i>UC</i><b>UltimateCoders</b><em>DISTRIBUTED AI CODING</em></span>
    <span class="uc-nav">Overview<span>Execution flow</span>Replay</span>
  </span>
  <span class="uc-main">
    <span class="uc-copy">
      <small>ORCHESTRATE · EXECUTE · REMEMBER</small>
      <strong>From intent to<br><em>observable execution.</em></strong>
      <span class="uc-lede">一个入口连接 Gateway、Worker、Search 和 Memory，把复杂 Coding 任务变成可调度、可观察、可恢复的执行链。</span>
      <span class="uc-note">LOCAL-FIRST · CLUSTER-READY</span>
    </span>
    <span class="uc-flow">
      <span class="uc-flow-head"><small>THE EXECUTION LOOP</small><i>01 — 05</i></span>
      <span class="uc-steps">${ucSteps}</span>
      <span class="uc-flow-foot"><i></i>TaskEvent · gRPC-Web · live state stream</span>
    </span>
  </span>`
  }
};
