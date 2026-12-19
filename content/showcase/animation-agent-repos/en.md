---
slug: animation-agent-repos
name: 14 Repos That Make Your AI Agent Better at Animation
summary: "A 14-repo animation stack for coding agents: agent skills, web motion, Lottie, code-rendered video, canvas editors and GIF export."
category: resource
tags: [Animation, AI Agents, Open Source, Motion Design, Video]
publishedAt: 2026-12-19
updatedAt: 2026-12-19
facts:
  - key: repos
    value: 14 repositories · 5 layers
  - key: stars
    value: ~258.8K combined stars (2026-12-19)
    highlight: true
  - key: agent-ready
    value: 3 ship skills or MCP · Remotion Skills · Motion · affectUI
  - key: licenses
    value: 13 MIT · remotion-dev/skills has no LICENSE file
  - key: languages
    value: TypeScript · JavaScript · Python
  - key: outputs
    value: Web UI motion · Lottie JSON · MP4 video · 2D canvas · GIF
  - key: snapshot
    value: GitHub API · 2026-12-19
sources:
  - title: flohoeller/affectui — UI for AI agents (MIT)
    url: https://github.com/flohoeller/affectui
    publisher: GitHub
  - title: remotion-dev/skills — Remotion Agent Skills
    url: https://github.com/remotion-dev/skills
    publisher: GitHub
  - title: motiondivision/motion — Motion animation library (MIT)
    url: https://github.com/motiondivision/motion
    publisher: GitHub
  - title: airbnb/lottie-web — render After Effects animations on the web (MIT)
    url: https://github.com/airbnb/lottie-web
    publisher: GitHub
  - title: juliangarnier/anime — JavaScript animation engine (MIT)
    url: https://github.com/juliangarnier/anime
    publisher: GitHub
  - title: motion-canvas/motion-canvas — code-driven motion graphics (MIT)
    url: https://github.com/motion-canvas/motion-canvas
    publisher: GitHub
  - title: ManimCommunity/manim — Python math animation engine (MIT)
    url: https://github.com/ManimCommunity/manim
    publisher: GitHub
  - title: jonobr1/two.js — renderer-agnostic 2D drawing API (MIT)
    url: https://github.com/jonobr1/two.js
    publisher: GitHub
  - title: konvajs/konva — 2D canvas scene graph for interactive graphics (MIT)
    url: https://github.com/konvajs/konva
    publisher: GitHub
  - title: CreateJS/TweenJS — JavaScript tweening library (MIT)
    url: https://github.com/CreateJS/TweenJS
    publisher: GitHub
  - title: lume/lume — GPU-powered 3D HTML elements (MIT)
    url: https://github.com/lume/lume
    publisher: GitHub
  - title: mattdesl/gifenc — fast GIF encoding in JavaScript (MIT)
    url: https://github.com/mattdesl/gifenc
    publisher: GitHub
  - title: jeremyckahn/shifty — TypeScript tweening engine (MIT)
    url: https://github.com/jeremyckahn/shifty
    publisher: GitHub
  - title: franciscop/ola — smooth interpolation for numbers (MIT)
    url: https://github.com/franciscop/ola
    publisher: GitHub
cover:
  src: /showcase/animation-agent-repos.jpg
---

## 14 repos, five different jobs

"Make your AI agent better at animation" is a useful shopping list, not one stack. The 14 repositories below land on five different layers: agent skills that feed a model current docs, web motion engines, designer-file players, code-rendered video tools, interactive canvas frameworks, and small numeric or export utilities. Installing all of them into one agent session mostly adds context noise.

Sort them by the output you need first. If the task is a React landing page, a designer's Lottie JSON, a rendered MP4 or an editable canvas, the right shortlist is different each time.

![Use-case map: five output types and the repos that fit each one](/showcase/animation-agent-repos-map.jpg)

| If the output is | Start with | Add when needed |
| --- | --- | --- |
| Web UI or React motion | Motion, Anime.js | affectUI for agent-facing UI pieces |
| Designer animation files | Lottie-web | Anime.js for code-only micro-interactions |
| Programmatic video | Remotion Skills, Motion Canvas, Manim | gifenc for a lightweight animated preview |
| Interactive 2D canvas | Konva, Two.js | Lume for declarative 3D HTML |
| Custom timing or export | Shifty, Ola, TweenJS, gifenc | — |

## First, give the agent the current docs

Three of the 14 are not animation engines at all. They are the interface between the agent and an existing one, and they are the most "agent-native" items in the list.

### remotion-dev/skills — the official Remotion playbook (9.8K stars)

A collection of Agent Skills maintained by Remotion, covering best practices for React video projects: `/remotion-create`, `/remotion-markup`, `/remotion-studio`, `/remotion-render`, `/remotion-maps`, `/remotion-elements`, `/remotion-captions`, `/remotion-saas`, `/remotion-interactivity`, `/remotion-docs`, `/remotion-license`, `/remotion-upgrade` and `/remotion-multimedia`. Install with `npx remotion skills add` inside a Remotion project, or `npx skills add remotion-dev/skills` / `gh skill install remotion-dev/skills` elsewhere.

- **Best-fit scenarios:** promo videos, captioned social clips, animated maps and routes, editable video compositions, SaaS video features.
- **Watch out:** this repository has no LICENSE file of its own. Remotion itself has its own license terms, so check those before commercial use.

### motiondivision/motion — production web motion, with an official skill (37.0K stars)

Motion, formerly Framer Motion, is the mainstream animation library for React, JavaScript and Vue. The agent angle is unusually complete: `npx motion-ai` installs the MIT-licensed `/motion` skill and configures Motion's MCP servers for Claude Code, Cursor, OpenCode, Gemini CLI and Copilot. The hosted MCP at `https://mcp.motion.dev` searches current docs and examples; `motion.dev/llms.txt` indexes every docs page.

- **Best-fit scenarios:** React/Vue product UI, gestures, layout transitions, scroll-linked effects, springs and orchestrated page motion.
- **Watch out:** Motion+ (paid) holds extra examples, premium APIs and Motion Studio agent features. The library itself is MIT.

### flohoeller/affectui — agent UI plus motion components (1.9K stars)

affectUI ships React components for both sides of an agent product: agent-specific pieces such as Agent Tree, Tool Call Card, Trace Waterfall and Decision Inbox, plus inputs, menus, charts, screens, illustrations and motion. Every item is a single `.tsx` file with styles included — no Tailwind, CSS setup or animation library required. Install through the shadcn CLI or let Claude Code, Cursor or Codex add it through the MCP server. README says 75 free items, with additional Pro components outside the repo.

- **Best-fit scenarios:** building an AI agent dashboard, chat or observability UI quickly; adding ready-made illustrations and motion to a React app without wiring a motion stack.
- **Watch out:** it is an app UI kit first, an animation engine never. The repo metadata puts it under animation because it includes motion components and illustrations.

## Web motion: Motion, Anime.js, Lottie-web

These three solve different problems. The easiest mistake is picking by star count.

### Motion — React-first, gestures and layout included (MIT)

Motion's hybrid engine combines JavaScript with native browser APIs for GPU-accelerated animation, with first-class support for gestures, springs, layout transitions, scroll-linked effects and timelines. It has 450+ official examples.

- **Best-fit scenarios:** React/Vue interfaces where buttons, cards, modals, lists and route transitions need to feel alive; interaction-heavy components; teams that want a well-maintained TypeScript library.

### Anime.js — one API across CSS, SVG, Canvas and WebGL (76.2K stars)

Anime.js is the most-starred library in the list for a reason: a small, expressive API that works with CSS properties, SVG, HTML, DOM attributes, Canvas2D, WebGL and WebGPU objects. Version 5 adds a visual editor and built-in stagger utilities.

- **Best-fit scenarios:** landing-page hero motion, SVG line drawing and morphing, staggered lists and grids, lightweight animations on plain HTML pages without React.
- **Watch out:** the API changed noticeably across major versions; tell the agent which version you are on, and do not let it mix old v3/v4 examples with v5 docs.

### Lottie-web — play what designers made (33.2K stars)

Lottie-web renders After Effects animations exported as JSON via Bodymovin on the web, with sibling players for Android, iOS and React Native. It is a player, not an authoring API.

- **Best-fit scenarios:** using a designer's existing vector animation for splash screens, empty states, success/error feedback or onboarding illustrations; keeping rich motion without hiring an animator for code.
- **Watch out:** hand-authoring Lottie JSON is tedious for a model. The project had 863 open issues and its last push was September 2025 at the snapshot; for agent-coded motion from scratch, Anime.js or Motion is usually the better fit.

![14 repos at a glance: best-fit scenario, layer and stars for each](/showcase/animation-agent-repos-table.jpg)

## Code-rendered video: Remotion Skills, Motion Canvas, Manim

When the deliverable is a video file rather than a live page, the choice is mostly about the language and the style of the final frame.

### Remotion Skills — React compositions to MP4 (paired with Remotion)

Use the skills above when the project already uses Remotion. The agent gets current guidance for building compositions, adding captions and audio, rendering stills or videos, and exporting an editable OpenTimelineIO timeline.

- **Best-fit scenario:** marketing promos, changelog videos, captioned product clips and data-driven video that should live in a React codebase.

### Motion Canvas — TypeScript generators for explainer motion (21.4K stars)

Motion Canvas is a TypeScript library for programmatic vector animation plus a real-time editor. Animations are written as generator functions, which lets code define sequences step by step, and the editor previews the result and syncs it with voice-over.

- **Best-fit scenarios:** technical explainer videos, architecture diagrams, pipeline animations and motion-graphic sequences where timing follows narration.
- **Watch out:** it is specialized for informative animations, not general web UI. Last push was July 2026 with 182 open issues at the snapshot.

### Manim — Python for math and CS explanations (44.5K stars)

Manim Community Edition is the framework behind 3Blue1Brown-style mathematical videos. Scenes are Python classes with geometric objects, LaTeX text and transformations.

- **Best-fit scenarios:** mathematical proofs, algorithm and data-structure visualizations, ML/neural-network explanations and any animated lesson with formulas.
- **Watch out:** it needs a LaTeX and rendering toolchain (FFmpeg, Cairo, Pango) and renders offline; it is not a browser animation library and renders take real CPU time.

## Interactive 2D and declarative 3D: Konva, Two.js, Lume

These are for things the user drags, clicks or edits, not for pre-rendered video.

### Konva — canvas scene graph for editors and whiteboards (15.4K stars)

Konva gives HTML5 Canvas a scene graph: every shape gets its own events, drag behavior, transforms, animation, caching and export controls. React, Vue, Svelte and Angular bindings exist (`react-konva`, `vue-konva`, `svelte-konva`, `ng2-konva`). The project describes itself as a framework for design editors, whiteboards, diagrams, annotations and maps.

- **Best-fit scenarios:** drag-and-drop canvas editors, image crop/resize tools, whiteboards, node diagrams, annotation tools and interactive maps.
- **Watch out:** it is a canvas framework, not a video renderer or a physics engine. Large scenes need manual performance discipline.

### Two.js — one 2D scene graph across SVG, Canvas and WebGL (9.1K stars)

Two.js is a renderer-agnostic 2D API: the same scene can render to SVG, Canvas2D or WebGL, which is its main differentiator. It also handles SVG import with explicit sanitization semantics (`two.load()` sanitizes, `two.interpret()` trusts existing DOM).

- **Best-fit scenarios:** 2D games and prototypes, generative art, vector animation that may need to switch renderers, lightweight 2D scenes without a full game engine.
- **Watch out:** it is smaller than the browser game-engine ecosystem, and you will still add physics, input systems or UI tooling yourself.

### Lume — 2D/3D HTML elements (1.9K stars)

Lume is a toolkit of HTML custom elements for interactive 2D and 3D experiences powered by CSS3D, WebGL or both. Scenes are declared as HTML, e.g. `<lume-box size="1 2 3">`, with element-behavior composition behind it.

- **Best-fit scenarios:** declarative 3D scenes embedded in HTML, 2.5D interfaces, product or story experiments, developers who prefer HTML/CSS over imperative Three.js.
- **Watch out:** the community is small and parts are marked work in progress. Treat it as an experiment, not the default choice for a production 3D app.

## Low-level timing and export: Shifty, Ola, TweenJS, gifenc

The last group does the jobs that sit underneath everything else: scheduling values over time and turning frames into a shareable file.

### Shifty — a fast TypeScript tween engine (1.9K stars)

Shifty is a performance-focused tweening engine meant to be wrapped by higher-level tools. It offers playback control, lifecycle hooks, promises/async support and very low overhead.

- **Best-fit scenarios:** building your own timeline or animation engine, numeric animation in custom Canvas/WebGL code, projects needing precise tween control with few dependencies.
- **Watch out:** it does not animate DOM or CSS for you; expect to write the render callback.

### Ola — smooth interpolation for plain numbers (2.2K stars)

Ola is a tiny library that smoothly interpolates numbers, arrays and objects in real time: create `const pos = Ola({ y: 0 })`, call `pos.set({ y: 100 })`, then read the evolving value each frame. It handles thousands of instances independently.

- **Best-fit scenarios:** smoothing pointer, camera, scroll or physics values; data-visualization transitions; game-state numbers that should chase a target instead of snapping.
- **Watch out:** it has no timeline, easing editor or DOM awareness; it is purely numeric interpolation.

### CreateJS/TweenJS — the legacy tween library (3.8K stars)

TweenJS is the simple chainable tweening library from the CreateJS suite: `.to(...).wait(...).call(...)`, timelines and CSS property tweening. It is stable and widely known, but its last push at the snapshot was December 2023.

- **Best-fit scenarios:** maintaining an existing CreateJS/EaselJS project or writing a very simple chained tween.
- **Watch out:** for new projects, Motion, Anime.js or Shifty are more actively developed and better supported by current docs.

### mattdesl/gifenc — fast GIF encoding in JS (663 stars)

gifenc is a low-level GIF encoder for browsers and Node.js. It includes a fast quantizer and palette mapping, supports per-frame palettes and Web Workers, and its README reports about 2.1 seconds for 150 frames at 1024×1024 in Chrome with workers. It is optimized for simple flat-style graphics rather than photographic video, and it has no dithering.

- **Best-fit scenarios:** turning a canvas animation or agent-generated frame sequence into a GIF for docs, social previews or PR demos; browser-side export without a server.
- **Watch out:** it only encodes; pair it with whichever renderer draws your frames, and test color banding on photos.

## Three install recipes

1. **React landing page or product UI:** start with Motion plus the `/motion` skill via `npx motion-ai`; add Anime.js only for a specific SVG or stagger effect; pull Lottie-web only when a designer supplies a JSON file; add affectUI if you also need agent-specific dashboard components.
2. **Video or explainer:** Remotion plus `npx remotion skills add` for React promos; Motion Canvas for voice-over technical explainers; Manim when formulas or math objects are central; gifenc for a small looping preview.
3. **Interactive canvas editor:** Konva (plus `react-konva` in React) for drag, resize, selection and export; Two.js if you need SVG/Canvas/WebGL renderer flexibility; gifenc to ship a quick animated preview.

## Where the 258K stars stop being meaningful

- **Stars measure reach, not fit.** Anime.js (76.2K) and Manim (44.5K) dominate the total. A 663-star encoder like gifenc may be the exact missing piece for one task.
- **Only three repos ship an agent-native surface.** Remotion Skills has Agent Skills, Motion has `motion-ai` plus an MCP server, and affectUI is installable through shadcn or MCP. The other 11 are conventional libraries: give the agent their docs or an `llms.txt` rather than assuming it knows the current API.
- **Licenses are mostly clean, with one gap.** 13 repos are MIT; `remotion-dev/skills` has no LICENSE file, and Remotion's own license governs Remotion usage.
- **Maintenance varies.** Lottie-web (last push September 2025, 863 open issues), TweenJS (December 2023) and gifenc (September 2024) are slower-moving than the 2026-active repos.
- **No benchmarks here.** Star counts and descriptions come from the GitHub API snapshot on 2026-12-19; this article did not run the libraries head-to-head.

## Verdict

> **If you only install three:** Motion with the `/motion` skill for web interfaces, Remotion Skills for video work and Konva for interactive canvas. Add gifenc when you need to ship a preview GIF.
>
> **Don't** install all 14 into one agent context and call it an animation stack. Match the repo to the deliverable, give the agent the current docs, and keep the low-level tools (Shifty, Ola, TweenJS) for when you are building the animation engine yourself.
