---
slug: animation-agent-repos
name: 14 Repos That Make Your AI Agent Better at Animation
summary: 让 AI Agent 更会做动画的 14 个开源仓库：Agent Skills、网页动效、Lottie、代码渲染视频、交互画布与 GIF 导出，按产出选型。
category: resource
tags: [动画, AI Agent, 开源, 动效设计, 视频]
publishedAt: 2026-12-19
updatedAt: 2026-12-19
facts:
  - key: repos
    value: 14 个仓库 · 5 个层次
  - key: stars
    value: 合计约 25.9 万 star（2026-12-19）
    highlight: true
  - key: agent-ready
    value: 3 个自带 Skill 或 MCP · Remotion Skills · Motion · affectUI
  - key: licenses
    value: 13 个 MIT · remotion-dev/skills 没有 LICENSE 文件
  - key: languages
    value: TypeScript · JavaScript · Python
  - key: outputs
    value: 网页交互动效 · Lottie JSON · MP4 视频 · 2D 画布 · GIF
  - key: snapshot
    value: GitHub API · 2026-12-19
sources:
  - title: flohoeller/affectui — 面向 AI Agent 的 UI 组件（MIT）
    url: https://github.com/flohoeller/affectui
    publisher: GitHub
  - title: remotion-dev/skills — Remotion Agent Skills
    url: https://github.com/remotion-dev/skills
    publisher: GitHub
  - title: motiondivision/motion — Motion 动画库（MIT）
    url: https://github.com/motiondivision/motion
    publisher: GitHub
  - title: airbnb/lottie-web — 在网页上播放 After Effects 动画（MIT）
    url: https://github.com/airbnb/lottie-web
    publisher: GitHub
  - title: juliangarnier/anime — JavaScript 动画引擎（MIT）
    url: https://github.com/juliangarnier/anime
    publisher: GitHub
  - title: motion-canvas/motion-canvas — 代码驱动的动态图形（MIT）
    url: https://github.com/motion-canvas/motion-canvas
    publisher: GitHub
  - title: ManimCommunity/manim — Python 数学动画引擎（MIT）
    url: https://github.com/ManimCommunity/manim
    publisher: GitHub
  - title: jonobr1/two.js — 渲染器无关的 2D 绘图 API（MIT）
    url: https://github.com/jonobr1/two.js
    publisher: GitHub
  - title: konvajs/konva — 交互式 2D 画布场景图（MIT）
    url: https://github.com/konvajs/konva
    publisher: GitHub
  - title: CreateJS/TweenJS — JavaScript 补间动画库（MIT）
    url: https://github.com/CreateJS/TweenJS
    publisher: GitHub
  - title: lume/lume — GPU 驱动的 3D HTML 元素（MIT）
    url: https://github.com/lume/lume
    publisher: GitHub
  - title: mattdesl/gifenc — JavaScript 快速 GIF 编码（MIT）
    url: https://github.com/mattdesl/gifenc
    publisher: GitHub
  - title: jeremyckahn/shifty — TypeScript 补间引擎（MIT）
    url: https://github.com/jeremyckahn/shifty
    publisher: GitHub
  - title: franciscop/ola — 数字平滑插值库（MIT）
    url: https://github.com/franciscop/ola
    publisher: GitHub
cover:
  src: /showcase/animation-agent-repos.jpg
---

## 14 个仓库，干的是五种不同的活

「让 AI Agent 更会做动画」是一份好菜单，但不是一套该整体安装的技术栈。下面 14 个仓库分布在五个不同层次：给模型喂最新文档的 Agent Skills、网页动效引擎、设计师动画文件播放器、代码渲染视频工具、交互画布框架，以及底层的数值插值和导出工具。把它们一次性塞进同一个 Agent 会话，多半只会增加上下文噪音。

先按「要产出什么」分类。任务是 React 落地页、设计师给的 Lottie JSON、一段导出的 MP4，还是可拖拽的画布编辑器？答案不同，该装的仓库也完全不同。

![使用场景地图：五种产出类型和各自适配的仓库](/showcase/animation-agent-repos-map.jpg)

| 要产出的东西 | 先装 | 按需再加 |
| --- | --- | --- |
| 网页 UI 或 React 动效 | Motion、Anime.js | 需要 Agent 界面组件时加 affectUI |
| 设计师动画文件 | Lottie-web | 纯代码微交互用 Anime.js |
| 代码渲染视频 | Remotion Skills、Motion Canvas、Manim | 轻量动图预览用 gifenc |
| 交互式 2D 画布 | Konva、Two.js | 声明式 3D HTML 用 Lume |
| 自定义计时或导出 | Shifty、Ola、TweenJS、gifenc | — |

## 先给 Agent 补上最新文档

14 个里有 3 个根本不是动画引擎，而是 Agent 和引擎之间的接口，也是整份清单里最「Agent 原生」的部分。

### remotion-dev/skills — Remotion 官方 Agent 手册（9.8K star）

Remotion 官方维护的 Agent Skills 合集，覆盖 React 视频项目的最佳实践：`/remotion-create`、`/remotion-markup`、`/remotion-studio`、`/remotion-render`、`/remotion-maps`、`/remotion-elements`、`/remotion-captions`、`/remotion-saas`、`/remotion-interactivity`、`/remotion-docs`、`/remotion-license`、`/remotion-upgrade` 和 `/remotion-multimedia`。在 Remotion 项目里运行 `npx remotion skills add`；其他环境用 `npx skills add remotion-dev/skills` 或 `gh skill install remotion-dev/skills`。

- **适合场景：** 宣传片、带字幕的社交短视频、地图路线动画、可编辑的视频合成、SaaS 产品内嵌视频功能。
- **注意：** 这个仓库本身没有 LICENSE 文件；Remotion 本体有自己的授权条款，商用前需要核对。

### motiondivision/motion — 生产级网页动效，自带官方 Skill（37.0K star）

Motion（前 Framer Motion）是 React、JavaScript 和 Vue 的主流动画库。它的 Agent 配套相当完整：`npx motion-ai` 会安装 MIT 协议的 `/motion` skill，并为 Claude Code、Cursor、OpenCode、Gemini CLI 和 Copilot 配置 Motion 的 MCP 服务。托管 MCP `https://mcp.motion.dev` 可以检索最新文档和示例，`motion.dev/llms.txt` 索引了所有文档页。

- **适合场景：** React/Vue 产品界面、手势交互、布局过渡、滚动联动、弹簧动画和整页编排动效。
- **注意：** Motion+ 付费版包含更多示例、高级 API 和 Motion Studio 相关能力；库本身是 MIT。

### flohoeller/affectui — Agent 界面组件加动效（1.9K star）

affectUI 同时提供 AI 产品里两端的 React 组件：Agent 专属的 Agent Tree、Tool Call Card、Trace Waterfall、Decision Inbox，以及输入框、菜单、图表、页面、插画和动效组件。每个组件就是一个 `.tsx` 文件，样式内联，不依赖 Tailwind、额外 CSS 或动画库。可以用 shadcn CLI 安装，也可以让 Claude Code、Cursor 或 Codex 通过 MCP 直接添加。README 写明仓库内有 75 个免费组件，Pro 组件不在此仓库。

- **适合场景：** 快速搭建 AI Agent 仪表盘、聊天界面或可观测性面板；给 React 应用直接加上现成的插画和动效，而不用自己接一整套动画栈。
- **注意：** 它首先是应用 UI 套件，不是动画引擎。GitHub 把它归到动画相关，是因为里面包含动效和插画组件。

## 网页动效：Motion、Anime.js、Lottie-web

这三者解决的是不同问题，最容易犯的错就是按 star 数选。

### Motion — React 优先，自带手势和布局动画（MIT）

Motion 的混合引擎把 JavaScript 和浏览器原生 API 结合起来做 GPU 加速动画，原生支持手势、弹簧、布局过渡、滚动联动和时间线，官方提供 450+ 示例。

- **适合场景：** React/Vue 界面里按钮、卡片、弹窗、列表和路由切换需要细腻动态；交互密集的组件；希望用维护活跃的 TypeScript 库。

### Anime.js — 一套 API 覆盖 CSS、SVG、Canvas 和 WebGL（76.2K star）

Anime.js 是清单里 star 最多的项目，原因很直接：API 小巧顺手，同时支持 CSS 属性、SVG、HTML、DOM 属性、Canvas2D、WebGL 和 WebGPU 对象。第 5 版加入了可视化编辑器和内置的 stagger 工具。

- **适合场景：** 落地页首屏动效、SVG 描边与变形、错落出现的列表和网格、无 React 的纯 HTML 页面轻量动画。
- **注意：** 跨大版本 API 变化明显；告诉 Agent 你用的是哪个版本，别让模型把 v3/v4 旧示例和 v5 文档混在一起。

### Lottie-web — 播放设计师做好的动画（33.2K star）

Lottie-web 用来在网页上渲染设计师用 After Effects + Bodymovin 导出的 JSON 动画，Android、iOS、React Native 也有对应播放器。它是播放器，不是创作 API。

- **适合场景：** 直接使用设计师现成的矢量动画做开屏、空状态、成功/报错反馈或引导插画；不想为代码动画专门配动画师。
- **注意：** 让模型从零手写 Lottie JSON 很痛苦。快照时它有 863 个未关闭 issue，最后一次推送停在 2025 年 9 月；如果要从零写代码动画，Anime.js 或 Motion 通常更合适。

![14 个仓库速览：各自最适合的场景、层次和 star 数](/showcase/animation-agent-repos-table.jpg)

## 代码渲染视频：Remotion Skills、Motion Canvas、Manim

当最终产物是视频文件而不是实时页面时，选择主要看语言和画面风格。

### Remotion Skills — React 合成导出 MP4（配合 Remotion）

项目已经在用 Remotion 时，直接装上面的 skills。Agent 能拿到最新指引，完成合成、字幕、音频、渲染静帧或视频，以及导出可编辑的 OpenTimelineIO 时间线。

- **适合场景：** 营销宣传片、更新日志视频、带字幕的产品短片，以及数据驱动、需要长期留在 React 代码库里的视频。

### Motion Canvas — TypeScript 生成器写讲解动画（21.4K star）

Motion Canvas 是一个用 TypeScript 生成器函数编写矢量动画的库，配一个实时预览编辑器。动画按生成器一步步执行，适合把时序写成代码，编辑器还能和旁白对齐。

- **适合场景：** 技术讲解视频、架构图、流程动画，以及节奏跟着旁白走的动态图形。
- **注意：** 它专为信息型动画设计，不是通用网页 UI 动画库。快照时最后一次推送为 2026 年 7 月，有 182 个未关闭 issue。

### Manim — 用 Python 做数学和计算机科普（44.5K star）

Manim Community Edition 是 3Blue1Brown 风格数学视频背后的框架。每个场景就是一个 Python 类，里面有几何对象、LaTeX 公式和变换。

- **适合场景：** 数学证明、算法和数据结构可视化、机器学习/神经网络讲解，以及任何带公式的教学动画。
- **注意：** 需要 LaTeX 和渲染工具链（FFmpeg、Cairo、Pango），离线渲染；它不是浏览器动画库，渲染也确实要吃 CPU 时间。

## 交互式 2D 与声明式 3D：Konva、Two.js、Lume

这些是给用户拖拽、点击和编辑用的，不是预渲染视频。

### Konva — 给编辑器和白板用的画布场景图（15.4K star）

Konva 给 HTML5 Canvas 加上了场景图：每个图形都有独立事件、拖拽行为、变换、动画、缓存和导出控制。它有 React、Vue、Svelte、Angular 绑定（`react-konva`、`vue-konva`、`svelte-konva`、`ng2-konva`）。项目把自己定位为设计编辑器、白板、图表、标注和地图的框架。

- **适合场景：** 拖拽式画布编辑器、图片裁剪缩放工具、白板、节点图、标注工具和交互式地图。
- **注意：** 它是画布框架，不是视频渲染器或物理引擎；复杂大场景需要自己做好性能管理。

### Two.js — 同一套 2D 场景图覆盖 SVG、Canvas 和 WebGL（9.1K star）

Two.js 是渲染器无关的 2D API：同一个场景可以渲染到 SVG、Canvas2D 或 WebGL，这是它最大的差异点。它也支持 SVG 导入，并明确区分安全语义（`two.load()` 会清洗内容，`two.interpret()` 信任已有 DOM）。

- **适合场景：** 2D 游戏和原型、生成艺术、可能需要切换渲染器的矢量动画，以及不想上完整游戏引擎的轻量 2D 场景。
- **注意：** 生态规模小于主流浏览器游戏引擎，物理、输入和 UI 工具仍要自己补。

### Lume — 2D/3D HTML 元素（1.9K star）

Lume 是一套用 HTML 自定义元素写交互式 2D/3D 体验的工具包，底层由 CSS3D、WebGL 或两者共同驱动。场景直接用 HTML 声明，比如 `<lume-box size="1 2 3">`，背后是 element-behavior 组合机制。

- **适合场景：** 嵌在 HTML 里的声明式 3D 场景、2.5D 界面、产品展示或故事型实验，以及更喜欢 HTML/CSS 而不是命令式 Three.js 的开发者。
- **注意：** 社区较小，部分模块仍标注 WIP。适合作为实验选项，不建议当生产级 3D 应用的默认选择。

## 底层计时与导出：Shifty、Ola、TweenJS、gifenc

最后一组负责垫在下面的活：按时间推进数值，以及把帧序列变成能分享的文件。

### Shifty — 高性能 TypeScript 补间引擎（1.9K star）

Shifty 是一个主打性能的补间引擎，定位是被上层工具封装。它提供播放控制、生命周期钩子、Promise/async 支持，开销很低。

- **适合场景：** 自己实现时间线或动画引擎；在自定义 Canvas/WebGL 代码里做数值动画；需要精确补间控制且依赖很少的项目。
- **注意：** 它不会帮你操作 DOM 或 CSS，渲染回调要自己写。

### Ola — 给普通数字做平滑插值（2.2K star）

Ola 是一个很小的数字/数组/对象插值库：`const pos = Ola({ y: 0 })`，调用 `pos.set({ y: 100 })`，之后每帧读取逐渐逼近目标的值。它可以独立驱动上千个实例。

- **适合场景：** 平滑指针、相机、滚动或物理参数；数据可视化过渡；游戏里需要追随目标而不是瞬间跳变的状态值。
- **注意：** 它没有时间线、缓动编辑器，也不感知 DOM，只做纯数值插值。

### CreateJS/TweenJS — 经典补间库（3.8K star）

TweenJS 是 CreateJS 套件里的链式补间库：`.to(...).wait(...).call(...)`、时间线和 CSS 属性补间。它稳定且广为人知，但快照时最后一次推送是 2023 年 12 月。

- **适合场景：** 维护现有 CreateJS/EaselJS 老项目，或者写非常简单的链式补间。
- **注意：** 新项目更适合用 Motion、Anime.js 或 Shifty，维护更活跃，文档也更贴近现在的模型知识。

### mattdesl/gifenc — JavaScript 快速 GIF 编码（663 star）

gifenc 是浏览器和 Node.js 都能用的底层 GIF 编码器，内置快速量化和调色板映射，支持逐帧调色板和 Web Worker。README 给出的数据是：Chrome 里用 worker 编码 150 帧 1024×1024 约 2.1 秒。它更适合扁平风格图形，而不是照片级视频，并且暂不支持抖动。

- **适合场景：** 把 Canvas 动画或 Agent 生成的帧序列压成 GIF，用于文档、社交预览或 PR 演示；浏览器端直接导出，不用服务器。
- **注意：** 它只负责编码，要搭配负责画帧的渲染方案；照片类内容要检查色带。

## 三套安装配方

1. **React 落地页或产品界面：** 先装 Motion 并用 `npx motion-ai` 配上 `/motion` skill；只在特定 SVG 或错落动效时加 Anime.js；有设计师提供 JSON 时才上 Lottie-web；如果还需要 Agent 仪表盘组件，再加 affectUI。
2. **视频或讲解片：** React 宣传片用 Remotion 加 `npx remotion skills add`；带旁白的技术讲解用 Motion Canvas；以公式和数学对象为主时用 Manim；要小体积循环预览图用 gifenc。
3. **交互式画布编辑器：** 用 Konva（React 里配 `react-konva`）做拖拽、缩放、选中和导出；需要 SVG/Canvas/WebGL 切换时加 Two.js；要快速发一张动态预览图时加 gifenc。

## 25.9 万 star 之外，真正该看的东西

- **star 数代表传播度，不代表适配度。** Anime.js（76.2K）和 Manim（44.5K）占了大头；像只有 663 star 的 gifenc，可能正好补上你某个任务的缺口。
- **只有 3 个仓库提供 Agent 原生接口。** Remotion Skills 提供 Agent Skills，Motion 有 `motion-ai` 和 MCP，affectUI 能通过 shadcn 或 MCP 安装。其余 11 个都是常规库：记得把它们的文档或 `llms.txt` 喂给 Agent，别默认模型知道最新 API。
- **授权基本干净，但有一个缺口。** 13 个仓库是 MIT；`remotion-dev/skills` 没有 LICENSE 文件，且使用 Remotion 还要遵守 Remotion 自己的授权条款。
- **维护节奏差异很大。** Lottie-web（最后推送 2025 年 9 月，863 个未关闭 issue）、TweenJS（2023 年 12 月）和 gifenc（2024 年 9 月）明显比 2026 年仍活跃的项目慢。
- **本文没有做横向跑分。** star 数和描述来自 2026-12-19 的 GitHub API 快照，没有逐个仓库实测效果。

## 结论

> **只装三个的话：** 网页界面选 Motion 加 `/motion` skill，视频选 Remotion Skills，交互画布选 Konva。需要发预览动图时再加 gifenc。
>
> **别把 14 个一股脑塞进同一个 Agent 上下文**然后称之为动画栈。先看要交付什么，再把对应仓库的当前文档交给 Agent；Shifty、Ola、TweenJS 这类底层工具，留到你自己要写动画引擎时再用。
