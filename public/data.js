window.siteData = {
  profile: {
    name: "Jamery Wang",
    title: "AI 时代原住民",
    titleEn: "AI-Native Builder",
    base: "Hangzhou / Online",
    status: "Building memory-aware agent systems",
    github: "https://github.com/jameryw",
    focus: ["Agents", "Memory", "Kernel Runtime", "DAG Coding", "Quant"],
    now: [
      {
        slug: "xhs-growth-agent",
        code: "A1",
        title: "Personal Growth OS",
        beat: "已升级为多平台多渠道的个人增长 OS：一份母本原生适配 11 个渠道，六大增长平面、四维计分卡与可携带数据主权。",
        beatEn: "Upgraded to a multi-platform, multi-channel personal growth OS: one idea across 11 native channels, six growth planes, a 4D scorecard, and portable data sovereignty.",
        when: "2026-12"
      },
      {
        slug: "ultimate-coders",
        code: "E5",
        title: "UltimateAgents",
        beat: "已公开部署在 agents.jameryw.dev；通用智能体运行时，多种模式与实时决策可观测。",
        beatEn: "Publicly deployed at agents.jameryw.dev; a general-purpose agent runtime with observable modes and realtime decisions.",
        when: "2026-12"
      }
    ]
  },
  projects: [
    {
      slug: "xhs-growth-agent",
      date: "2026-05-31",
      updated: "2026-12-29",
      code: "A1",
      label: "Multi-Channel OS",
      title: "Personal Growth OS",
      featured: true,
      summary: "多平台多渠道的个人增长操作系统：把一份思想母本原生适配到 11 个渠道，跨端经营读者关系，并用四维计分卡衡量复利。",
      summaryEn: "A multi-platform, multi-channel personal growth OS: adapt one idea natively across 11 channels, grow reader trust, and compound on a 4D scorecard.",
      href: "https://github.com/JameryW/PersonalGrowthOS",
      demoUrl: "https://pgos.jameryw.dev",
      preview: "./shots/personal-growth-os-v2.webp",
      previewLight: "./shots/personal-growth-os-light-v2.webp",
      previewEn: "./shots/personal-growth-os-en-v2.webp",
      previewLightEn: "./shots/personal-growth-os-light-en-v2.webp",
      status: "Active",
      stack: ["Python", "LangGraph", "MCP", "Vue 3", "FastAPI"],
      timeframe: "2026–now",
      role: "Architect / Builder",
      detailTitle: "The Multi-Channel Personal Growth OS",
      overview:
        "多平台多渠道的个人增长操作系统：从单平台内容工作流升级而来，把一份思想母本原生适配到 11 个渠道，跨端经营读者关系，并用四维计分卡复利；确定性内核、人工审批与可携带数据主权贯穿全链路。",
      overviewEn:
        "A multi-platform, multi-channel personal growth OS: adapt one canonical idea natively across 11 channels, grow trusted reader relationships cross-platform, and compound what matters on a 4D scorecard — with a deterministic kernel, human approval, and portable data sovereignty.",
      highlights: [
        "多平台多渠道：一份思想母本通过 11 个渠道插件原生适配；公开渠道矩阵覆盖小红书、公众号、抖音、B站、知乎、微博、X、红果短剧 8 个主流渠道，各自保留原生结构。",
        "六级增长平面：个人主权认知核、多渠道工坊、受众与数字分身、可信执行内核、复利学习、开放生态。",
        "人工边界：PersonalModel 只经批准证据演进；发布、外发与调度都停在人工确认前，副作用写入共享 EffectLedger。",
        "数字分身与计分卡：RelationshipMemory 支撑有据回答或诚实拒答；四维计分卡把跨端触达、认知复利、关系信任与杠杆 ROI 量化。",
        "数据主权：SHA-256 Portable Archive 可导出与幂等恢复；9 工具 MCP Server、pgos CLI 与 TUI 共用同一确定性内核。"
      ],
      highlightsEn: [
        "Multi-platform, multi-channel: one canonical idea adapts natively through 11 channel plugins; the public matrix spans 8 major channels — Xiaohongshu, WeChat Official Accounts, Douyin, Bilibili, Zhihu, Weibo, X, and Hongguo Short Drama — each in its native structure.",
        "Six growth planes: sovereign personal core, multi-channel studio, audience & digital twin, trusted execution kernel, compounding learning, and open ecosystem.",
        "Human boundaries: PersonalModel evolves only from approved evidence; publishing, outreach, and scheduling stop at explicit human approval, with side effects receipted in a shared EffectLedger.",
        "Digital twin & 4D scorecard: RelationshipMemory grounds answers or refuses honestly; the scorecard weighs cross-channel reach, cognitive compounding, relationship trust, and leverage ROI.",
        "Data sovereignty: SHA-256 Portable Archive export and idempotent restore; a 9-tool MCP server, pgos CLI, and TUI all share the same deterministic kernel."
      ],
      outputs: ["Multi-platform, multi-channel", "Six growth planes", "Human-gated kernel", "Digital twin & 4D scorecard", "Data sovereignty & MCP"],
      relatedNotes: ["why-agents-matter", "prompt-engineering-evolution", "evolve-in-loop"]
    },
    {
      slug: "quant-agent",
      date: "2026-05-31",
      updated: "2026-12-27",
      code: "B2",
      label: "Quant Agent",
      title: "QuantAgent",
      featured: true,
      summary: "代码即策略的启发式代理框架 — 用可执行代码替代神经网络权重作为策略载体，迭代即学习，测试即记忆。",
      summaryEn: "A heuristic agent framework where executable code is the policy — not neural weights — so iteration is learning and tests are memory.",
      href: "https://github.com/JameryW/QuantAgent",
      sourcePrivate: true,
      demoUrl: "https://quant.jameryw.dev",
      preview: "./shots/quant-agent-zh-v2.webp",
      previewLight: "./shots/quant-agent-zh-light-v2.webp",
      previewEn: "./shots/quant-agent-en-v2.webp",
      previewLightEn: "./shots/quant-agent-en-light-v2.webp",
      status: "Active research",
      stack: ["Python", "LLM", "Code-as-Policy", "SQLite", "Bandit"],
      timeframe: "2026–now",
      role: "Architect / Builder",
      detailTitle: "Code as Policy, Not Weights as Policy",
      overview:
        "用可执行代码代替神经网络权重来表达策略：策略可读、可验证、可调试，每次有效更新直接跳到新策略。",
      overviewEn:
        "A heuristic agent framework that stores policy as executable code instead of neural weights — readable, testable, and debuggable, with each valid update jumping straight to a new strategy.",
      highlights: [
        "代码即策略：策略是可读代码，不是黑盒权重。",
        "迭代即学习：一次有效更新直接切换新策略。",
        "测试即记忆：旧能力固化为回归测试，防止遗忘。",
        "三层管线：生成 → 验证 → shadow 晋升，含 Bandit 统计与健康检查。"
      ],
      highlightsEn: [
        "Code as policy: strategies are readable code, not black-box weights.",
        "Iteration as learning: one valid update jumps straight to a new strategy.",
        "Tests as memory: old capability hardens into regression tests so updates don't erase it.",
        "Three-stage pipeline: generate → validate → shadow promote, with Bandit stats and health checks."
      ],
      outputs: ["Code-as-policy", "Iteration as learning", "Tests as memory", "Bandit pipeline"],
      relatedNotes: ["why-agents-matter", "prototype-first"]
    },
    {
      slug: "real-quant-engine",
      date: "2026-05-31",
      updated: "2026-10-21",
      code: "C3",
      label: "Quant Engine",
      title: "RealQuantEngine",
      summary: "模块化量化策略库 — 多策略编排、券商适配和风控管理的交易引擎，支持 Futu 实盘与 dry-run。",
      summaryEn: "A modular quant strategy library — multi-strategy orchestration, broker adapters, and risk controls, with Futu live trading and dry-run.",
      href: "https://github.com/JameryW/RealQuantEngine",
      sourcePrivate: true,
      status: "Active",
      stack: ["Python", "Trading", "Futu", "Risk Management", "Modular Strategy"],
      timeframe: "2026–now",
      role: "Architect / Builder",
      detailTitle: "Modular Quant Trading Engine",
      overview:
        "模块化量化交易引擎：主策略、辅助信号、市场状态与过滤器自由组合，通过券商适配器支持 Futu 实盘与 dry-run。",
      overviewEn:
        "A modular quant trading engine combining primary strategies, auxiliary signals, regime detectors, and filters, with Futu live and dry-run broker adapters.",
      highlights: [
        "模块化架构：Primary 产生信号，Auxiliary 补充参考，Regime 判断状态，Filter 决定执行。",
        "MRP v3：Trend、MeanRevert、VolBreakout、Defensive 四个子策略自适应参与。",
        "Futu 适配器：支持 dry-run 与实盘，含风控管理和守护进程。",
        "完整工具链：交易安全检查、指标计算、凭证管理与服务监控。"
      ],
      highlightsEn: [
        "Modular stack: Primary emits signals, Auxiliary adds context, Regime reads state, Filter decides execution.",
        "MRP v3: four sub-strategies — Trend, MeanRevert, VolBreakout, Defensive — with adaptive participation.",
        "Futu adapter: dry-run and live modes with risk controls and daemon operation.",
        "Toolchain: trade safety checks, indicator math, credential handling, and service monitoring."
      ],
      outputs: ["Modular strategy stack", "MRP v3 primary", "Futu broker adapter", "Trading toolchain"],
      relatedNotes: ["why-agents-matter", "prototype-first"]
    },
    {
      slug: "ultimate-coders",
      date: "2026-06-11",
      updated: "2026-12-27",
      code: "E5",
      label: "Agent Runtime",
      title: "UltimateAgents",
      featured: true,
      summary: "通用分布式智能体运行时：一套 Gateway、Worker、分层记忆与混合检索，承载 coding / personal / research / automation 多种模式。",
      summaryEn: "A general-purpose distributed agent runtime: one Gateway, Worker pool, layered memory and hybrid retrieval across coding, personal, research and automation modes.",
      href: "https://github.com/JameryW/UltimateAgents",
      demoUrl: "https://agents.jameryw.dev",
      preview: "./shots/ultimate-agents-v4.webp",
      previewLight: "./shots/ultimate-agents-light-v2.webp",
      previewEn: "./shots/ultimate-agents-en-v3.webp",
      previewLightEn: "./shots/ultimate-agents-light-en-v2.webp",
      status: "Active",
      stack: ["Rust", "Python", "DAG", "NATS", "gRPC", "Qdrant", "WebRTC"],
      timeframe: "2026–now",
      role: "Architect / Builder",
      detailTitle: "Observable Agent Runtime",
      overview:
        "通用分布式智能体运行时：一个入口连接 Gateway、Worker、检索、记忆与实时决策，把编码、研究、助理和自动化任务变成可调度、可恢复的 DAG 执行链。",
      overviewEn:
        "A general-purpose distributed agent runtime: one entry point connects Gateway, Workers, retrieval, memory, and realtime decisions, turning coding, research, assistant, and automation tasks into schedulable, recoverable DAG execution chains.",
      highlights: [
        "多智能体模式：coding、personal、research、automation 共享 Gateway、Worker 与记忆。",
        "DAG 编排：Rust Gateway 按依赖派发，Dashboard 展示任务、Worker、事件与调度。",
        "实时媒体：uc-media 协商 WebRTC，Valen CUA 从画面定位点击目标。",
        "跨仓库混合检索：一次查询组合 Text、Semantic 与 AST，覆盖多个 Git 仓库。",
        "推理与部署：支持 MetaInfer、本机 OMP、Docker 或多 Worker 集群；已上线 agents.jameryw.dev。"
      ],
      highlightsEn: [
        "Multiple agent modes: coding, personal, research, and automation share one Gateway, Worker pool, and memory.",
        "DAG orchestration: the Rust Gateway dispatches ready nodes; Dashboard shows tasks, Workers, events, and scheduling.",
        "Realtime media gateway: the uc-media gateway negotiates WebRTC; Valen CUA grounds click targets from frames.",
        "Cross-repository hybrid retrieval: one query mixes Text, Semantic, and AST across indexed Git repos.",
        "Inference & deployment: MetaInfer, local OMP, Docker, or multi-Worker clusters — live at agents.jameryw.dev."
      ],
      outputs: ["Agent modes", "DAG orchestration", "Ops dashboard", "Realtime media gateway", "Hybrid retrieval", "Layered memory", "Public deploy (agents.jameryw.dev)"],
      relatedNotes: ["why-agents-matter", "prompt-engineering-evolution", "skills-devoured-tools-fortified"]
    },
    {
      slug: "awesome-workflows",
      date: "2026-09-03",
      updated: "2026-09-03",
      code: "H8",
      label: "Agent Workflows",
      title: "AwesomeWorkflows",
      featured: false,
      summary: "可在 Codex / Claude Code / Grok Build / DeepSeek Harness 复用的 Issue 驱动交付工作流 — 整合 Matt Pocock 工程技能与 Trellis 任务生命周期。",
      summaryEn: "Issue-driven delivery workflows reusable across Codex / Claude Code / Grok Build / DeepSeek Harness — Matt Pocock engineering skills plus the Trellis task lifecycle.",
      href: "https://github.com/JameryW/AwesomeWorkflows",
      sourcePrivate: true,
      status: "Lab",
      stack: ["Agent Skills", "Trellis", "Codex", "Claude Code", "GitHub Issues"],
      timeframe: "2026-09",
      role: "Architect / Builder",
      detailTitle: "Reusable Issue-Driven Delivery Workflow for AI Agents",
      overview:
        "以 Issue 为中心的 AI 交付工作流：从需求澄清、原型、规格到垂直切片 Tickets，再进入实现、验证与提交；Codex、Claude Code、Grok Build 与 DeepSeek Harness 共用一套约定。",
      overviewEn:
        "An Issue-centered delivery workflow for AI agents: from clarification, prototype, and spec to vertically sliced tickets, then implement, verify, and commit — shared across Codex, Claude Code, Grok Build, and DeepSeek Harness.",
      highlights: [
        "完整交付链：idea → 规格 → Tickets → TDD → 实现 → code-review → commit。",
        "多平台共享：四个平台通过各自入口共用 .agents/skills/ 技能主体。",
        "Matt Pocock 技能集：内置 14+ 个工程技能，MIT 许可并附来源。",
        "Trellis 集成：一张实现 ticket 对应一个新的 Codex task 与 Trellis task。",
        "Issue Tracker：优先 GitHub Issues，未认证时降级为 .scratch/ 本地 Markdown。"
      ],
      highlightsEn: [
        "Full delivery chain: idea → spec → tickets → TDD → implement → code-review → commit.",
        "Shared across platforms: four tools use their own entrypoints over one .agents/skills/ skill core.",
        "Matt Pocock skill set: 14+ engineering skills, MIT-licensed with attribution.",
        "Trellis integration: one implement ticket maps to a new Codex task plus Trellis task.",
        "Issue tracker: prefers GitHub Issues; without auth it falls back to local Markdown tickets under .scratch/."
      ],
      outputs: ["Delivery chain", "Multi-platform skills", "Matt Pocock skill set", "Trellis integration", "Issue tracker fallback"],
      relatedNotes: ["skills-devoured-tools-fortified", "evolve-in-loop"]
    },
    {
      slug: "model-gauntlet",
      date: "2026-09-12",
      updated: "2026-12-20",
      code: "I9",
      label: "Model Eval",
      title: "ModelGauntlet",
      featured: false,
      summary: "本机模型统一评测场：242 个自动判分 case、37 个分类，统一运行器支持重复、缓存、续跑与 LLM 评审，并用 Wilson 区间和 McNemar 检验支撑选型与回归对比。",
      summaryEn: "A local model evaluation arena: 242 auto-graded cases across 37 categories, a unified runner with repeats, cache, resume, and LLM judging, plus Wilson intervals and McNemar tests for selection and regression comparisons.",
      href: "https://github.com/JameryW/ModelGauntlet",
      sourcePrivate: true,
      status: "Active",
      stack: ["Python", "Ollama", "YAML", "LM Studio", "Evaluation"],
      timeframe: "2026-09–now",
      role: "Architect / Builder",
      detailTitle: "A Local Model Arena with Reproducible Evidence",
      overview:
        "针对本机模型生态的统一评测场：242 个自动判分 case、37 个分类，统一运行器支持筛选、重复、缓存、续跑与 LLM 评审；单次报告与多次对比页用 Wilson 95% CI 和 McNemar 检验，把选型与回归变成可复核的证据。",
      overviewEn:
        "A unified evaluation arena for local models: 242 auto-graded cases across 37 categories, with one runner for filtering, repeats, caching, resume, and LLM judging; self-contained reports and a cross-run compare page use Wilson 95% CI and McNemar tests to make selection and regression evidence reviewable.",
      highlights: [
        "评测规模：242 个自动判分 case、37 个分类、39 个 YAML 文件，覆盖 chat / math / reasoning / coding / agent / RAG 等场景与两组嵌入评测。",
        "统一运行器：一套 CLI 完成筛选、重复采样、缓存、断点续跑与 LLM 评审；每次运行写入 schema 2 的 results.json 与可追溯 run_meta。",
        "统计对比：单次运行生成自包含 HTML 报告，多次运行生成统一对比页，带 Wilson 95% CI 与 McNemar 检验，另可生成逐题稳定性报告。",
        "工作流与多模态：按 AwesomeWorkflows 契约做六维工作流评测，另有流式 TTFT 基准、TTS → faster-whisper 语音闭环与生成类人工 rubric。",
        "可复现治理：结果自洽性校验、运行索引、claims ledger 与 CI 门禁；Ubuntu + Windows 双平台跑 pytest / ruff / cases / results / 工作流工具。"
      ],
      highlightsEn: [
        "Evaluation scale: 242 auto-graded cases across 37 categories in 39 YAML files — chat, math, reasoning, coding, agent, RAG, and two embedding suites.",
        "One runner: a single CLI handles filtering, repeat sampling, caching, resume, and LLM judging; each run writes schema-2 results.json with traceable run_meta.",
        "Statistical comparison: self-contained HTML reports for one run and a unified compare page across runs with Wilson 95% CI and McNemar tests, plus a per-case stability report for repeats.",
        "Workflow & multimodal: six-dimension workflow evaluation from AwesomeWorkflows contracts, a streaming TTFT benchmark, a TTS → faster-whisper speech loop, and manual rubrics for generative models.",
        "Reproducible governance: results consistency checks, run indexing, a claims ledger, and CI gates across Ubuntu and Windows for pytest, ruff, cases, results, and workflow tooling."
      ],
      outputs: ["242 auto-graded cases", "37 evaluation categories", "Schema-2 runner", "Wilson CI + McNemar compare", "Workflow & multimodal evals"],
      relatedNotes: ["quantity-to-quality", "evolve-in-loop"]
    },
    {
      slug: "dsh-hindsight-tuner",
      date: "2026-11-14",
      updated: "2026-12-28",
      code: "J10",
      label: "Agent Memory",
      title: "dsh-hindsight-tuner",
      featured: false,
      summary: "DeepSeek Harness 的 Hindsight 项目记忆插件：内置独立记忆引擎与 11 个原生 Agent 工具，按 token 预算治理注入，并提供可验证的诊断与调优。",
      summaryEn: "A Hindsight project-memory plugin for DeepSeek Harness: a standalone memory engine with 11 native agent tools, token-budgeted injection governance, and verifiable diagnostics and tuning.",
      href: "https://github.com/JameryW/dsh-hindsight-tuner",
      status: "Active",
      stack: ["DeepSeek Harness", "Hindsight", "JavaScript", "Python", "Plugin"],
      timeframe: "2026-11–now",
      role: "Architect / Builder",
      detailTitle: "Token-Budgeted Memory Governance for DeepSeek Harness",
      overview:
        "DeepSeek Harness 的 Hindsight 项目记忆引擎与治理层：单插件即可直连 Hindsight v1 HTTP API，在回合进入时注入 pages / recall / reflect 上下文；注入前以硬性 token 预算做结构化裁剪、注水分配与去重，并用可验证的诊断说明记忆为何出现或缺失。",
      overviewEn:
        "A Hindsight project-memory engine and governance layer for DeepSeek Harness: one plugin drives the Hindsight v1 HTTP API directly and injects pages, recall, or reflect context on turn entry; before injection, a hard token budget enforces structure-aware trimming, water-filling, and duplicate skipping, while diagnostics explain why memory did or didn't appear.",
      highlights: [
        "预算治理：作为最外层 pre-step 监听器统一执行每回合注入上限；按段落、代码围栏与列表项结构化裁剪，用注水式分配把预算留给更相关的记忆，并跳过重复召回。",
        "独立记忆引擎：不依赖外部 bundle，单插件即可直连 Hindsight v1 HTTP API；通过 pages / recall / reflect 注入回合上下文，并注册 11 个原生 Agent 工具。",
        "可验证诊断：区分无 token、服务离线、bank 未初始化与其它 hook 抢预算；报告每回合注入 token、节省量与配置来源，status --json 与诊断工具共享同一份数据。",
        "证据门控的配置调优：首次会话补齐共享配置，已有值优先，写入前自动备份；/hindsight tune 与 revert 只改插件添加的键，Agent 侧写入默认关闭。",
        "可复现的证据链：A/B 评测、可选 utility / hierarchy 记忆视图、决策轨迹到结果回收与冻结 bank 指纹；配套测试和离线自检让记忆治理的效果可被检验。"
      ],
      highlightsEn: [
        "Budget governance: as the outermost pre-step listener it enforces one shared per-turn injection ceiling; structure-aware trimming cuts at paragraphs, fences, and list items, water-filling keeps the budget on the most relevant memories, and duplicate recalls are skipped.",
        "Standalone memory engine: one plugin drives the Hindsight v1 HTTP API directly with no external bundle; it injects pages, recall, or reflect context on turn entry and registers 11 native agent tools.",
        "Verifiable diagnostics: distinguishes no token, server down, an unseeded bank, and another hook wrapping the budget; per-turn injected tokens, savings, and config provenance come from the same data as status --json.",
        "Evidence-gated tuning: fills the shared profile on first session with existing values winning, backs up before writing, and lets /hindsight tune and revert touch only keys the plugin added; agent-side writes stay off by default.",
        "Reproducible evidence: A/B evaluation, optional utility / hierarchy memory views, decision-trace to outcome capture, and frozen bank fingerprints, backed by tests and an offline harness check."
      ],
      outputs: ["Per-turn token budget", "Standalone Hindsight engine", "11 native agent tools", "Verifiable diagnostics", "A/B evidence harness"],
      relatedNotes: ["context-is-all-you-need", "why-agents-matter", "evolve-in-loop"]
    }
  ],
  notes: [
    {
      slug: "why-agents-matter",
      date: "2026-05-31",
      updated: "2026-09-14",
      code: "N1",
      label: "Agents",
      title: "为什么 Agent 重要",
      titleEn: "Why Agents Matter",
      featured: true,
      summary: "我更关心连续执行、记忆和工具协作，而不是单轮问答的漂亮程度。",
      summaryEn: "I care more about continuous execution, memory, and tool collaboration than about polished single-turn answers.",
      meta: "Focus: execution loop",
      status: "Research note",
      timeframe: "Current lens",
      detailTitle: "执行循环胜过单轮演示",
      detailTitleEn: "Execution Loop Over Single Turn Demos",
      overview:
        "我看重 Agent 的原因，不在于把聊天体验包装得更复杂，而在于它能不能把多个动作串成一个连续执行的过程。单轮回答再漂亮，也只是在解释世界；连续执行是在改变世界。",
      overviewEn:
        "What I value in agents isn't a more elaborate chat experience, but whether they can chain multiple actions into one continuous execution loop. A brilliant single-turn answer only explains the world; continuous execution changes it.",
      lens: "Agent systems are valuable when they coordinate memory, tools, and multi-step execution — not just when they talk better.",
      lensZh: "Agent 的价值在于协调记忆、工具和多步执行，而不只是更会说话。",
      bullets: [
        "连续执行比单轮回答更接近真实任务。用户要的不是一段解释，而是一个结果。",
        "工具调用能力决定了系统能否真正做事，而不只是生成文本。没有工具的 Agent 本质上还是聊天机器人。",
        "记忆和上下文管理是把体验从 demo 推向 workflow 的关键。每次对话都从零开始，等于每次都在重做。",
        "好的 Agent 框架应该让失败变得可见和可恢复，而不是把错误吞掉假装什么都没发生。"
      ],
      bulletsEn: [
        "Continuous execution is closer to real tasks than single-turn answers. Users don't want an explanation; they want an outcome.",
        "Tool-calling ability determines whether a system can actually do things rather than just generate text. An agent without tools is still essentially a chatbot.",
        "Memory and context management are what push an experience from demo to workflow. Starting from zero each time means redoing everything.",
        "A good agent framework should make failure visible and recoverable, instead of swallowing errors and pretending nothing happened.",
      ],
      outputs: ["Agent workflow lens", "Execution bias", "Tool-use perspective", "Failure recovery insight"],
      relatedProjects: ["xhs-growth-agent", "quant-agent", "real-quant-engine", "dsh-hindsight-tuner"]
    },
    {
      slug: "prototype-first",
      date: "2026-05-31",
      updated: "2026-05-31",
      code: "N2",
      label: "Build",
      title: "先做原型",
      titleEn: "Prototype First",
      summary: "先跑起来，再暴露真正的问题。很多判断只有在界面和脚本一起工作时才成立。",
      summaryEn: "Get it running first, then let the real problems surface. Many judgments only hold once the interface and the scripts work together.",
      meta: "Focus: fast validation",
      status: "Build note",
      timeframe: "Working rule",
      detailTitle: "先发一版，别过度解释",
      detailTitleEn: "Ship A First Version Before Over-Explaining",
      overview:
        "很多问题在抽象讨论里并不会出现，只有当脚本、界面和真实流程接起来之后，问题才会被准确暴露。先做一版不是粗糙的借口，而是更高效的判断工具。",
      overviewEn:
        "Many problems never appear in abstract discussion; they surface accurately only after scripts, interfaces, and real workflows are wired together. Shipping a first version isn't an excuse for roughness — it's a more efficient decision-making tool.",
      lens: "A runnable prototype is often a better decision tool than extended speculation — it surfaces the real constraints.",
      lensZh: "可运行的原型往往是比长篇推演更好的决策工具，它暴露的是真实约束。",
      bullets: [
        "真实交互能更快揭露结构问题和信息缺口，纸面讨论无法模拟真实路径。",
        "先做一版可以让后续优化有明确的基准，而不是对着虚无的完美方案去修改。",
        "原型不是粗糙的借口，而是更高效的判断工具。重要的是从结果里学习，而不是从概念里推演。",
        "这个站点本身就是 prototype-first 的产物：先上线，再从使用中迭代。"
      ],
      bulletsEn: [
        "Real interaction exposes structural problems and information gaps faster; whiteboard discussion can't simulate real paths.",
        "A first version gives later optimization a concrete baseline, instead of revising against an imaginary perfect plan.",
        "Prototypes aren't an excuse for sloppiness but a sharper judgment tool. What matters is learning from results, not deducing from concepts.",
        "This site is itself the product of prototype-first thinking: ship first, then iterate from real usage.",
      ],
      outputs: ["Prototype bias", "Faster decisions", "Concrete iteration loop", "Site as prototype"],
      relatedProjects: ["xhs-growth-agent", "quant-agent", "real-quant-engine"]
    },
    {
      slug: "interface-as-signal",
      date: "2026-05-31",
      updated: "2026-05-31",
      code: "N3",
      label: "Interface",
      title: "界面即信号",
      titleEn: "Interface as Signal",
      summary: "界面选择会暴露技术理解和产品判断，所以站点本身也应该是作品的一部分。",
      summaryEn: "Interface choices reveal technical understanding and product judgment, so the site itself should be part of the work.",
      meta: "Focus: visible taste",
      status: "Interface note",
      timeframe: "Ongoing principle",
      detailTitle: "界面也在解释构建者",
      detailTitleEn: "The Interface Also Explains The Builder",
      overview:
        "界面不只是承载内容的容器，它本身会透露技术理解、信息组织方式和审美判断，所以它应该参与表达，而不是退到背景。一个没有界面态度的个人站，很难形成记忆点。",
      overviewEn:
        "An interface isn't just a container for content — it reveals technical understanding, information architecture, and aesthetic judgment. It should carry meaning, not fade into the background. A personal site with no interface attitude is hard to remember.",
      lens: "The page itself is part of the message, not just a neutral wrapper around it — design choices are statements.",
      lensZh: "页面本身就是信息的一部分，而不只是中性容器，设计选择即表态。",
      bullets: [
        "视觉层级会暴露对内容优先级的判断。用户扫一眼就知道你认为什么最重要。",
        "交互细节能传达系统感、速度感和完成度。慢半拍的动画比没有动画更糟糕。",
        "个人站如果没有界面态度，就很难形成记忆点。模板网站的问题是它什么都没说。",
        "暗色控制台美学不是装饰，它是在几秒内传达'这个人做技术实验'的信号。"
      ],
      bulletsEn: [
        "Visual hierarchy exposes your judgment of content priority. One glance tells users what you consider most important.",
        "Interaction details convey a sense of system, speed, and polish. A laggy animation is worse than no animation.",
        "A personal site without an interface attitude leaves no impression. The problem with template sites is they say nothing.",
        "The dark-console aesthetic isn't decoration — it's a signal delivered in seconds: this person runs technical experiments.",
      ],
      outputs: ["Visible taste", "UI intent", "Signal-driven presentation", "Console aesthetic signal"],
      relatedProjects: ["xhs-growth-agent"]
    },
    {
      slug: "prompt-engineering-evolution",
      date: "2026-05-31",
      updated: "2026-09-14",
      code: "N4",
      label: "Prompt",
      title: "提示工程正在演进",
      titleEn: "Prompt Engineering Is Evolving",
      summary: "提示工程正在从手工技巧转向结构化接口，从写 prompt 变成设计工具和编排流程。",
      summaryEn: "Prompt engineering is shifting from handcrafted tricks to structured interfaces — from writing prompts to designing tools and orchestrating flows.",
      meta: "Focus: structural shift",
      status: "Observation note",
      timeframe: "2026 observation",
      detailTitle: "从巧妙提示到结构化接口",
      detailTitleEn: "From Clever Prompts To Structured Interfaces",
      overview:
        "当模型能力越来越强、工具调用越来越成熟的时候，手工写一段精心设计的 prompt 的价值在下降。真正有价值的是设计好工具接口、编排好执行流程、管理好上下文。",
      overviewEn:
        "As models grow stronger and tool calling matures, the value of a handcrafted, carefully worded prompt declines. What really matters is designing good tool interfaces, orchestrating execution flows, and managing context.",
      lens: "The future of prompt engineering is less about clever phrasing and more about system design — tool interfaces, execution flows, and context management.",
      lensZh: "提示工程的未来不在巧妙措辞，而在系统设计：工具接口、执行流和上下文管理。",
      bullets: [
        "Function calling 和结构化输出正在替代手工提示技巧。模型不需要被巧妙地引导，它需要被正确地接入。",
        "好的 Agent 设计更像系统工程：定义工具、管理状态、处理边界，而不是写一段完美的指令。",
        "上下文窗口扩大和记忆机制增强意味着单次提示的精细度不再是瓶颈。",
        "仍然需要理解模型能力的边界，但重点从'怎么说'转向'做什么和怎么做'。"
      ],
      bulletsEn: [
        "Function calling and structured output are replacing handcrafted prompting tricks. Models don't need clever coaxing; they need correct wiring.",
        "Good agent design is closer to systems engineering: define tools, manage state, and handle edge cases instead of perfecting a single instruction.",
        "Larger context windows and better memory mean the finesse of a single prompt is no longer the bottleneck.",
        "You still need to understand model limits, but the focus shifts from how to say it to what to do and how to do it.",
      ],
      outputs: ["Prompt evolution thesis", "System design lens", "Tool-first perspective", "What-to-do focus"],
      relatedProjects: ["xhs-growth-agent", "quant-agent", "real-quant-engine"]
    },
    {
      slug: "build-in-public",
      date: "2026-05-31",
      updated: "2026-09-14",
      code: "N5",
      label: "Philosophy",
      title: "公开构建",
      titleEn: "Build In Public",
      featured: true,
      summary: "公开构建不是表演，是让迭代过程本身成为信号，让能力、判断和执行力可直接验证。",
      summaryEn: "Building in public isn't performance — it turns the iteration process itself into signal, making ability, judgment, and execution directly verifiable.",
      meta: "Focus: visible process",
      status: "Philosophy note",
      timeframe: "Ongoing practice",
      detailTitle: "过程也是产品",
      detailTitleEn: "The Process Is Part Of The Product",
      overview:
        "公开构建的核心不是为了展示勤奋，而是让迭代过程本身成为可验证的信号。别人能从提交记录、项目演进和决策轨迹里直接读到你的能力、判断和执行力。",
      overviewEn:
        "The point of building in public isn't showing diligence, but making the iteration process itself verifiable signal. Others can read your ability, judgment, and execution directly from commit history, project evolution, and decision trails.",
      lens: "Public building makes your process verifiable — it turns claims into evidence and intentions into track records.",
      lensZh: "公开构建让过程可验证，把宣称变成证据，把意图变成记录。",
      bullets: [
        "公开迭代比一份精美简历更有说服力。提交记录不会撒谎，但简历可以。",
        "失败记录比成功展示更有信息量。知道什么行不通比知道什么行得通更有价值。",
        "这个站点本身就是 build in public 的实践：公开构建门户持续更新真实项目、演示与随笔。",
        "公开不是目的，可验证才是。如果你不能让别人直接看到你的工作轨迹，你就还在靠声明。"
      ],
      bulletsEn: [
        "Public iteration is more convincing than a polished resume. Commit history doesn't lie; resumes can.",
        "Failure logs carry more information than success showcases. Knowing what doesn't work is more valuable than knowing what does.",
        "This site is itself an exercise in building in public: an open build portal that keeps shipping real projects, demos, and essays.",
        "Publicness isn't the goal — verifiability is. If others can't directly see your trail of work, you're still relying on claims.",
      ],
      outputs: ["Build-in-public thesis", "Verifiable signal", "Process as evidence", "Verifiable trail"],
      relatedProjects: ["xhs-growth-agent", "quant-agent", "real-quant-engine"]
    },
    {
      slug: "productivity-and-relations",
      date: "2026-06-09",
      updated: "2026-06-09",
      code: "N6",
      label: "Org",
      title: "生产力与生产关系",
      titleEn: "Productivity & Production Relations",
      featured: false,
      summary: "生产力决定生产关系，用旧的组织形态匹配新生产力，终将被效率更极致的新形态替代。",
      summaryEn: "Productive forces determine production relations: organizations that match new productive forces with old forms will ultimately be replaced by a more radically efficient form.",
      meta: "Focus: organizational evolution",
      status: "Observation note",
      timeframe: "2026 observation",
      detailTitle: "当生产力超越组织外壳",
      detailTitleEn: "When Productivity Outgrows Its Organizational Shell",
      overview:
        "生产力决定生产关系，这是一个被历史反复验证的基本规律。如果一个组织还是想着用现有生产关系去匹配现有生产力，那么它就像之前资本主义代替封建主义，被另外一种效率更加极致的组织形态所代替。",
      overviewEn:
        "That productive forces determine production relations is a basic law repeatedly verified by history. If an organization still tries to fit existing productive forces into existing relations, it will — just as capitalism replaced feudalism — be displaced by a fundamentally more efficient organizational form.",
      lens: "Organizations that cling to outdated structures in the face of new productive forces will be displaced — not by worse competitors, but by fundamentally more efficient organizational forms.",
      lensZh: "抱着过时结构的组织将被取代，不是被更差的对手，而是被根本更高效的组织形态。",
      bullets: [
        "生产力决定生产关系，生产关系反作用于生产力。当生产力已经跃迁而生产关系不变，就形成制度性瓶颈。",
        "资本主义代替封建主义的本质不是技术升级，而是组织形态的跃迁 — 新的生产关系释放了新生产力的全部潜力。",
        "AI 时代最大的组织风险不是技术落后，而是用工业时代的科层制去管理信息时代的生产力。效率差距不是线性的，是结构性的。",
        "真正被淘汰的组织往往不是做错了什么，而是在新生产力面前，旧的组织形态本身就失去了存在的合理性。"
      ],
      bulletsEn: [
        "Productive forces determine production relations, and relations in turn react upon those forces. When productive forces leap while relations stay fixed, you get an institutional bottleneck.",
        "Capitalism replacing feudalism wasn't essentially a technology upgrade but an organizational leap — new relations unleashed the full potential of new productive forces.",
        "The biggest organizational risk of the AI era isn't lagging technology, but managing information-age productive forces with industrial-era bureaucracy. The efficiency gap isn't linear — it's structural.",
        "Organizations that get eliminated often did nothing wrong — in the face of new productive forces, the old organizational form simply lost its reason to exist.",
      ],
      outputs: ["Productivity-relations thesis", "Organizational evolution lens", "Structural disruption insight", "Org form obsolescence"],
      relatedProjects: ["xhs-growth-agent", "quant-agent"]
    },
    {
      slug: "evolve-in-loop",
      date: "2026-06-10",
      updated: "2026-10-18",
      code: "N7",
      label: "Loop",
      title: "在loop中进化",
      titleEn: "Evolve In Loop",
      featured: true,
      summary: "进化的本质不是一次性跃迁，而是无数次闭环反馈的累积。每一次 loop 都是一次校准：行动→反馈→调整→再行动。",
      summaryEn: "Evolution isn't a one-time leap but the accumulation of countless closed feedback loops. Each loop is a calibration: act, feedback, adjust, act again.",
      meta: "Focus: feedback-driven growth",
      status: "Philosophy note",
      timeframe: "Ongoing practice",
      detailTitle: "闭环即进化",
      detailTitleEn: "Closing The Loop Is Evolving",
      overview:
        "进化的本质不是一次性跃迁，而是无数次闭环反馈的累积。每一次 loop 都是一次校准：行动→反馈→调整→再行动。真正的成长不发生在思考中，而发生在闭环完成的瞬间。",
      overviewEn:
        "Evolution isn't a one-time leap but the accumulation of countless closed feedback loops. Each loop is a calibration: act, feedback, adjust, act again. Real growth doesn't happen in thinking — it happens the moment a loop closes.",
      lens: "Growth isn't a leap but a loop — each cycle of action, feedback, and adjustment compounds into real evolution.",
      lensZh: "成长不是跳跃而是循环，行动、反馈、调整的每一次复合都沉淀为真正的进化。",
      bullets: [
        "闭环比完美更重要。完成一次 loop 的价值远大于在脑中推演十次。",
        "反馈是进化的燃料。没有反馈的行动是盲目的，没有行动的反馈是空洞的。",
        "每次 loop 不需要很大，但必须完整。微小的闭环积累起来就是质的跃升。",
        "拒绝闭环就是在拒绝进化。停在半路的 loop 等于没有发生。"
      ],
      bulletsEn: [
        "Closing the loop matters more than perfection. Completing one loop beats ten mental simulations.",
        "Feedback is the fuel of evolution. Action without feedback is blind; feedback without action is hollow.",
        "Each loop doesn't need to be big, but it must be complete. Tiny closed loops accumulate into qualitative leaps.",
        "Refusing to close loops is refusing to evolve. A loop abandoned halfway might as well never have happened.",
      ],
      outputs: ["Loop evolution thesis", "Feedback-driven growth", "Compound improvement insight", "Refuse half-loops"],
      relatedProjects: ["xhs-growth-agent", "quant-agent", "real-quant-engine", "dsh-hindsight-tuner", "model-gauntlet"]
    },
    {
      slug: "quantity-to-quality",
      date: "2026-06-26",
      updated: "2026-06-26",
      code: "N8",
      label: "Alpha",
      title: "量变引起质变",
      titleEn: "Quantity Becomes Quality",
      featured: false,
      summary: "持续高质量的数据产生高质量的策略，高质量策略催生新的 alpha。这是一个自增强的飞轮，不是线性积累。",
      summaryEn: "Sustained high-quality data produces high-quality strategies, and high-quality strategies spawn new alpha. It's a self-reinforcing flywheel, not linear accumulation.",
      meta: "Focus: data-strategy flywheel",
      status: "Research note",
      timeframe: "2026 observation",
      detailTitle: "数据飞轮催生 alpha",
      detailTitleEn: "The Data Flywheel Generates Alpha",
      overview:
        "量变引起质变，这不只是一句哲学判断，而是量化策略迭代的底层机制。持续高质量的数据产生高质量的策略，高质量的策略又反过来筛选和生成更高质量的数据，形成自增强的飞轮。新的 alpha 不是灵光一现，而是飞轮转出来的。",
      overviewEn:
        "Quantity turning into quality isn't just a philosophical claim — it's the underlying mechanism of quant strategy iteration. Sustained high-quality data produces high-quality strategies, which in turn filter and generate even higher-quality data: a self-reinforcing flywheel. New alpha isn't a flash of insight; it's what the flywheel spins out.",
      lens: "Alpha isn't discovered in a single insight — it emerges from a compounding flywheel where quality data and quality strategies reinforce each other.",
      lensZh: "Alpha 不是在某次灵光一现中被发现的，它从优质数据与优质策略互相增强的复利飞轮中涌现。",
      bullets: [
        "数据质量决定策略质量，策略质量决定数据筛选标准。两者互为输入，形成正反馈回路。",
        "alpha 的半衰期在缩短，但飞轮效应在增强。单个 alpha 会衰减，但生产 alpha 的能力在累积。",
        "量变不是简单地堆数量，而是高密度、高信噪比的持续输出。垃圾数据的量变只会产生垃圾策略。",
        "真正的壁垒不是某个策略，而是持续生产策略的能力 — 即飞轮本身的转速和稳定性。"
      ],
      bulletsEn: [
        "Data quality determines strategy quality, and strategy quality determines data filtering standards. Each feeds the other, forming a positive feedback loop.",
        "Alpha's half-life is shrinking, but the flywheel effect is strengthening. Individual alphas decay; the capacity to produce alpha compounds.",
        "Accumulation isn't piling up volume, but sustained high-density, high-signal output. Accumulating garbage data only produces garbage strategies.",
        "The real moat isn't any single strategy but the capacity to keep producing strategies — the flywheel's own speed and stability.",
      ],
      outputs: ["Data-strategy flywheel thesis", "Alpha compounding insight", "Quality reinforcement loop", "Flywheel as moat"],
      relatedProjects: ["quant-agent", "real-quant-engine", "model-gauntlet"]
    },
    {
      slug: "knowledge-depreciates-experience-appreciates",
      date: "2026-07-02",
      updated: "2026-07-02",
      code: "N9",
      label: "Judgment",
      title: "知识贬值，经验升值",
      titleEn: "Knowledge Depreciates, Experience Appreciates",
      featured: false,
      summary: "AI 让可检索的知识快速贬值，却让从踩坑里长出来的工程经验升值。设计能扛亿级并发的分布式架构，靠的不是教科书上的基本知识。",
      summaryEn: "AI rapidly depreciates retrievable knowledge while appreciating engineering experience earned from real failures. Designing distributed architectures that survive hundred-million-scale concurrency takes more than textbook basics.",
      meta: "Focus: AI-era value shift",
      status: "Judgment note",
      timeframe: "2026 observation",
      detailTitle: "AI 时代的价值迁移",
      detailTitleEn: "The Value Shift In The AI Era",
      overview:
        "一个反直觉的判断：AI 时代让知识贬值，但让经验升值。知识是被检索的，AI 把检索成本压到趋近于零；而经验是被踩出来的，它包含失败、权衡和那些只在特定规模下才显形的边界条件。设计一个能承受亿级并发流量的分布式架构，绝不是拥有基本知识就足够的。",
      overviewEn:
        "A counterintuitive call: the AI era depreciates knowledge but appreciates experience. Knowledge is retrieved, and AI drives retrieval cost toward zero; experience is earned through failures — it contains the failures, trade-offs, and boundary conditions that only reveal themselves at specific scales. Designing a distributed architecture that withstands hundred-million-scale traffic takes far more than basic knowledge.",
      lens: "Knowledge is retrievable and AI drives its cost toward zero; experience is earned through failure and scale — and that's what becomes scarce and valuable.",
      lensZh: "知识可检索，AI 把它的成本压向零；经验靠失败和规模挣来，这才是稀缺和值钱的部分。",
      bullets: [
        "知识贬值不是因为知识没用，而是因为获取成本被 AI 拉平了。人人都能查到的，就不再是壁垒。",
        "经验升值是因为它无法被检索。亿级并发下的雪崩、热点 key、级联故障，这些只能在真实规模里学到。",
        "基本知识能让你画出架构图，但撑不住亿级流量。能撑住的是判断：哪里该冗余、哪里该降级、哪里该牺牲一致性。",
        "AI 时代最值钱的能力，是用经验去问对的问题、验证 AI 给的答案。知识免费了，但知道哪个答案靠谱，反而更贵了。"
      ],
      bulletsEn: [
        "Knowledge depreciates not because it's useless, but because AI flattened its acquisition cost. What everyone can look up is no longer a moat.",
        "Experience appreciates because it can't be retrieved. Traffic avalanches, hot keys, and cascading failures at hundred-million-scale concurrency can only be learned at real scale.",
        "Basics let you draw architecture diagrams, but they won't survive that scale of traffic. What survives is judgment: where to add redundancy, where to degrade, where to sacrifice consistency.",
        "The most valuable AI-era skill is using experience to ask the right questions and verify AI's answers. Knowledge is free — but knowing which answer to trust costs more than ever.",
      ],
      outputs: ["AI-era value shift thesis", "Experience-as-scarcity insight", "Judgment over knowledge argument", "Ask-and-verify skill"],
      relatedProjects: ["real-quant-engine", "quant-agent"]
    },
    {
      slug: "skills-devoured-tools-fortified",
      date: "2026-07-13",
      updated: "2026-10-18",
      code: "N10",
      label: "Moat",
      title: "技能被吞，工具成护城河",
      titleEn: "Skills Devoured, Tools Fortified",
      featured: false,
      summary: "模型能力越强，纯软件技能越像免费 API 一样被吞噬。真正难复刻的是连接物理世界的 tools——传感器、执行器、私有协议、真实环境的反馈闭环。",
      summaryEn: "The stronger models get, the more pure-software skills get devoured like free APIs. Truly hard to replicate are tools that touch the physical world — sensors, actuators, private protocols, real-environment feedback loops.",
      meta: "Focus: AI-era moat shift",
      status: "Moat note",
      timeframe: "2026 observation",
      detailTitle: "技能被吞噬，工具成护城河",
      detailTitleEn: "Skills Devoured, Tools Fortified",
      overview:
        "一个判断：大模型会让纯软件技能快速贬值。写文案、做表格、调 prompt——这些是模型的 API，一旦模型够强就免费可得，门槛归零。真正无法被吞噬的，是连接物理世界的 tools：硬件接口、私有协议、传感器与执行器、真实环境的反馈闭环。这些需要长期积累、实物调试和现场踩坑，模型再强也替代不了那段物理世界的摩擦。",
      overviewEn:
        "One call: large models will rapidly depreciate pure-software skills. Copywriting, spreadsheets, prompt tuning — these are the model's APIs; once models are strong enough they're free, and the barrier drops to zero. What can't be devoured is the layer connected to the physical world: hardware interfaces, private protocols, sensors and actuators, real-environment feedback loops. These demand long accumulation, physical debugging, and on-site failures — friction no model, however strong, can shortcut.",
      lens: "Skills are LLM-callable and trend toward free; tools that bridge the physical world carry friction — hardware, private protocols, real feedback loops — that models can't shortcut.",
      lensZh: "技能可被模型调用并趋向免费；连接物理世界的工具自带摩擦，硬件、私有协议、真实反馈闭环，模型无法抄近道。",
      bullets: [
        "纯软件技能是模型的输入：能力越强，这些技能越像免费 API，可被一次性吞掉。prompt 工程、文案生成、表格自动化都属于这一类。",
        "物理世界的 tools 有不可压缩的摩擦：硬件驱动、私有协议、传感器标定、执行器时序，都需要实物调试和长期踩坑，无法靠 token 生成。",
        "护城河在反馈闭环里：连接真实环境的 tools 能拿到模型拿不到的数据——物理状态、故障现场、边缘 case——这才是难复刻的部分。",
        "结论：技能层会持续贬值，工具层会持续升值。把精力投在连接物理世界的 tools 上，比优化可被吞掉的技能更抗通胀。"
      ],
      bulletsEn: [
        "Pure-software skills are model inputs: the stronger the model, the more these skills behave like free APIs to be swallowed whole — prompt engineering, copywriting, and spreadsheet automation all belong here.",
        "Physical-world tools carry incompressible friction: hardware drivers, private protocols, sensor calibration, and actuator timing all demand physical debugging and long-term trial and error — none of it can be generated by tokens.",
        "The moat lives in the feedback loop: tools wired to real environments capture data models can't get — physical states, failure scenes, edge cases. That's the hard-to-replicate part.",
        "Conclusion: the skills layer keeps depreciating while the tools layer keeps appreciating. Investing in tools that touch the physical world is more inflation-proof than optimizing skills that can be devoured.",
      ],
      outputs: ["Skills-as-LLM-API thesis", "Physical-friction moat insight", "Tools-over-skills argument", "Tools over skills"],
      relatedProjects: ["real-quant-engine", "quant-agent"]
    },
    {
      slug: "pure-software-devalued-physical-premium",
      date: "2026-09-22",
      updated: "2026-09-22",
      code: "N11",
      label: "Value",
      title: "纯软件贬值，软硬一体升值",
      titleEn: "Pure Software Devalued, Physical Integration Premium",
      featured: false,
      summary: "大模型把纯软件能力不断内化为免费基础设施，与物理世界相连的软硬一体技术反而因真实数据闭环而升值。",
      summaryEn: "Large models keep internalizing pure-software capability into free infrastructure, while software-hardware integration tied to the physical world appreciates on the back of real-world data loops.",
      meta: "Focus: physical-connected premium",
      status: "Value note",
      timeframe: "2026 observation",
      detailTitle: "纯软件被内化，物理连接成溢价",
      detailTitleEn: "Pure Software Internalized, Physical Connection Commands A Premium",
      overview:
        "大模型正在把纯软件能力逐层内化：推理、代码生成、知识工作一旦被模型学会，就从收费功能变成免费基础设施，价格趋近于零。与之相对，与物理世界相连的软硬一体技术——传感器、执行器、具身终端、边缘实时闭环——每一次交付都要经过物理摩擦的检验，无法被 token 一次性生成。谁拥有真实世界的数据闭环，谁就拥有模型拿不到的稀缺输入，这部分价值会显著提升。",
      overviewEn:
        "Large models are internalizing pure-software capability layer by layer: once reasoning, code generation, and knowledge work are learned by models, they flip from paid features to free infrastructure, with price trending to zero. In contrast, software-hardware technology tied to the physical world — sensors, actuators, embodied terminals, edge real-time loops — must pass the test of physical friction on every delivery; it can't be generated by tokens in one shot. Whoever owns the real-world data loop owns scarce inputs no model can reach — and that value rises significantly.",
      lens: "Pure software is internalized by models toward zero marginal cost; software-hardware systems that close the loop with the physical world earn a premium from friction and real-world data no model can synthesize.",
      lensZh: "纯软件被模型内化到边际成本归零；与物理世界闭环的软硬一体系统，凭摩擦和模型合成不出的真实数据拿到溢价。",
      bullets: [
        "纯软件贬值是因为被内化：推理、代码、知识工作一旦进入模型能力圈，就从产品变成基础设施，调用成本趋近于零。",
        "软硬一体升值是因为有物理摩擦：传感器标定、执行器时序、边缘实时性、具身调试，每一步都不可压缩、不可跳过。",
        "溢价来自真实数据闭环：物理状态、故障现场、边缘 case 是模型合成不出来的稀缺输入，拥有闭环即拥有定价权。",
        "结论：少押注可被内化的纯软件层，多押注连接物理的软硬一体层——价值从代码本身转向真实世界的闭环。"
      ],
      bulletsEn: [
        "Pure software depreciates because it's internalized: once reasoning, code, and knowledge work enter the model's capability circle, they flip from product to infrastructure, and call cost trends to zero.",
        "Software-hardware integration appreciates because of physical friction: sensor calibration, actuator timing, edge real-time behavior, and embodied debugging — every step incompressible and unskippable.",
        "The premium comes from real data loops: physical states, failure scenes, and edge cases are scarce inputs models can't synthesize. Own the loop, own the pricing power.",
        "Conclusion: bet less on the internalizable pure-software layer, more on the physically connected software-hardware layer — value migrates from code itself to real-world loops.",
      ],
      outputs: ["Pure-software devaluation thesis", "Physical-connected premium insight", "Software-hardware integration argument", "Physical-connected premium"],
      relatedProjects: ["real-quant-engine", "quant-agent"]
    },
    {
      slug: "ai-k-shaped-divergence",
      date: "2026-10-21",
      updated: "2026-10-21",
      code: "N12",
      label: "Divergence",
      title: "AI 时代的 K 型分化",
      titleEn: "K-Shaped Divergence In The AI Era",
      featured: true,
      summary: "AI 把世界撕成两极：应用侧越来越文科化，审美与品格决定胜负；技术侧越来越硬核，绑定物理世界的硬件、真实环境的感知—行动—反馈，以及自我进化。",
      summaryEn: "AI splits the world into a K: apps go liberal-arts — taste and character decide who wins; tech goes hardcore — hardware bound to the physical world, perception–action–feedback in real environments, and self-evolution.",
      meta: "Focus: AI-era dual track",
      status: "Divergence note",
      timeframe: "2026 observation",
      detailTitle: "应用文科化，技术硬核化",
      detailTitleEn: "Apps Go Soft, Tech Goes Hard",
      overview:
        "AI 时代正在发生一场 K 型分化。上臂是应用：能力被模型抹平之后，差异不再来自功能清单，而来自审美、叙事、品味和品格——产品越来越像文科作品，用户为感觉和信任买单。下臂是技术：真正的壁垒下沉到物理世界——硬件接口、传感器与执行器、真实环境里的感知—行动—反馈闭环，以及能在现场里自我进化的系统。中间被掏空的，是那些既不够有品味、又不触碰物理摩擦的纯软件中间层。",
      overviewEn:
        "The AI era is splitting into a K. The upper arm is apps: once models flatten capability, differentiation stops coming from feature lists and starts coming from aesthetics, narrative, taste, and character — products read more like liberal-arts work, and users pay for feeling and trust. The lower arm is tech: the real moat sinks into the physical world — hardware interfaces, sensors and actuators, perception–action–feedback loops in real environments, and systems that can self-evolve on site. What's hollowed out in the middle is the pure-software layer that's neither tasteful enough nor physically frictional enough.",
      lens: "Apps win on taste and character; tech wins on physical binding, real-environment feedback, and self-evolution — the soft middle gets squeezed.",
      lensZh: "应用靠审美与品格取胜；技术靠绑定物理、真实反馈与自我进化取胜——中间的软层被挤空。",
      bullets: [
        "应用侧文科化：模型把「能做」拉平之后，胜负改由审美、叙事和品格决定。功能可复制，感觉和信任难复制。",
        "用户为品味买单：界面气质、语气、价值观一致性，比多一个按钮更值钱。产品越像作品，越不像工具说明书。",
        "技术侧硬核化：壁垒下沉到硬件、传感器、执行器，以及真实环境里的感知—行动—反馈。纸上闭环不算闭环。",
        "自我进化才是终点：能在现场吃反馈、改策略、长能力的系统，才配得上「硬核」——静态交付会贬值，活的闭环会升值。",
        "结论：站队要清晰——要么把应用做成有品格的文科作品，要么把技术钉进物理世界的进化闭环；卡在中间最危险。"
      ],
      bulletsEn: [
        "Apps go liberal-arts: once models flatten \"can do,\" winning shifts to aesthetics, narrative, and character. Features copy easily; feeling and trust don't.",
        "Users pay for taste: interface temperament, voice, and value consistency beat one more button. Products that feel like works outcompete products that read like tool manuals.",
        "Tech goes hardcore: the moat sinks into hardware, sensors, actuators, and perception–action–feedback in real environments. A loop on paper isn't a loop.",
        "Self-evolution is the endgame: systems that eat feedback, revise strategy, and grow capability on site earn the \"hardcore\" label — static deliveries depreciate; living loops appreciate.",
        "Conclusion: pick a side clearly — either craft apps as liberal-arts works with character, or pin tech into physical-world evolution loops. The soft middle is the riskiest place to stand.",
      ],
      outputs: [
        "K-shaped divergence thesis",
        "Apps-as-liberal-arts insight",
        "Hardcore physical-tech argument",
        "Self-evolution endgame",
        "Pick a side — avoid the soft middle"
      ],
      relatedProjects: ["xhs-growth-agent", "real-quant-engine", "ultimate-coders"]
    },
    {
      slug: "context-is-all-you-need",
      date: "2026-11-29",
      updated: "2026-11-29",
      code: "N13",
      label: "Context",
      title: "上下文就是一切",
      titleEn: "Context Is All You Need",
      featured: true,
      summary: "把模型当作固定函数，上下文才是变量。同一个模型换一套上下文，表现可以差出一个产品代差。",
      summaryEn: "Treat the model as a fixed function and context as the variable. The same model with a different context can land a product generation apart.",
      meta: "Focus: context engineering",
      status: "Judgment note",
      timeframe: "2026 observation",
      detailTitle: "模型趋同，上下文分胜负",
      detailTitleEn: "When Models Converge, Context Decides",
      overview:
        "「Attention is all you need」讲的是模型内部的机制；到了产品层，真正决定表现的是上下文——哪些信息进入窗口、以什么顺序进入、什么时候压缩、什么时候丢弃。模型权重你改不了，上下文是你唯一能直接控制的变量。同一个模型吃进不同的上下文，输出的质量、稳定性和边界感完全是两回事。",
      overviewEn:
        "“Attention is all you need” describes the mechanism inside the model; at the product level, what decides behavior is context — which information enters the window, in what order, when it compacts, when it's dropped. You can't change the weights; context is the one variable you directly control. The same model fed different context is a different product in quality, stability, and edge awareness.",
      lens: "The model is a fixed function; context is the variable. Selection, ordering, compaction, and state are where products diverge.",
      lensZh: "模型是固定函数，上下文才是变量；选择、排序、压缩与状态，才是产品拉开差距的地方。",
      bullets: [
        "模型能力在趋同，上下文成了新的变量。同一个模型，喂不同的上下文，响应质量能差出一个产品代差。",
        "上下文窗口大不等于上下文质量高。塞满窗口只会让信号被噪声稀释，检索、裁剪和排序比堆积更重要。",
        "上下文工程是产品工程：什么进、什么出、以什么顺序、何时压缩、何时失效，都要像设计 API 一样设计。",
        "上下文是活的。任务状态、记忆、工具返回、用户历史一起构成它，需要持续维护，而不是一次性拼接。",
        "结论：别把赌注只押在更长的 prompt 或更强的模型上，押在上下文流水线上——它才是可积累、可复利的部分。"
      ],
      bulletsEn: [
        "Model capability is converging; context is the new variable. The same model fed different context can land a product generation apart.",
        "A bigger context window isn't better context. Filling it just dilutes signal with noise — retrieval, pruning, and ordering matter more than piling it on.",
        "Context engineering is product engineering: what goes in, what stays out, in what order, when it compacts, when it expires — all designed like an API.",
        "Context is alive. Task state, memory, tool returns, and user history make it up, and it takes continuous maintenance, not one-shot assembly.",
        "Conclusion: don't bet only on longer prompts or stronger models. Bet on the context pipeline — the part that compounds."
      ],
      outputs: ["Context-over-model thesis", "Context engineering lens", "Signal-over-volume insight", "Context pipeline as moat"],
      relatedProjects: ["xhs-growth-agent", "quant-agent", "ultimate-coders", "dsh-hindsight-tuner"]
    }
  ]
};
