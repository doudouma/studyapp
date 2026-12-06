---
slug: ai-game-studio-stack
name: 20 Repos, One Free AI Game Studio
summary: Leo's 20-repo AI game stack, re-sorted by the step that is actually failing: the five I would install today, the four that cost more context than they return, and the two that change the output most.
category: resource
tags: [AI Games, Open Source, Claude Code, MCP, Indie Games, Three.js]
publishedAt: 2026-12-04
updatedAt: 2026-12-06
author: Leo (@double_burger_2)
externalUrl: https://x.com/double_burger_2/status/2128762823241277481
facts:
  - key: repos
    value: 20 repos · 4 stages
  - key: shortlist
    value: 5 I would actually install today
    highlight: true
  - key: stars
    value: ~581k combined on Dec 6 (engines included)
  - key: licenses
    value: MIT and Apache-2.0, plus one GPL-3.0
  - key: agent
    value: Claude Code · Codex · Antigravity
  - key: author
    value: Leo (@double_burger_2)
  - key: reach
    value: 4.7k likes · 397 reposts · 329k views in two days
sources:
  - title: Leo on X — the original 20-repo post
    url: https://x.com/double_burger_2/status/2128762823241277481
    publisher: X
    date: 2026-12-04
  - title: Donchitos/Claude-Code-Game-Studios — 49 agents, 75 skills (MIT)
    url: https://github.com/Donchitos/Claude-Code-Game-Studios
    publisher: GitHub
  - title: microsoft/playwright — browser automation (Apache-2.0)
    url: https://github.com/microsoft/playwright
    publisher: GitHub
  - title: ahujasid/mcp-for-blender — the Blender bridge (GPL-3.0)
    url: https://github.com/ahujasid/mcp-for-blender
    publisher: GitHub
  - title: majidmanzarpour/threejs-game-skills — 10 browser-game skills (MIT)
    url: https://github.com/majidmanzarpour/threejs-game-skills
    publisher: GitHub
  - title: patch-gg/pixelfx — 244 code-drawn effects (MIT)
    url: https://github.com/patch-gg/pixelfx
    publisher: GitHub
  - title: ACE-Music/ACE-Step-1.5 — local music generation (MIT)
    url: https://github.com/ACE-Music/ACE-Step-1.5
    publisher: GitHub
  - title: microsoft/TRELLIS.2 — 4B-parameter image-to-3D (MIT)
    url: https://github.com/microsoft/TRELLIS.2
    publisher: GitHub
  - title: rehan-remade/universal-modder — agent-driven game modding (MIT)
    url: https://github.com/rehan-remade/universal-modder
    publisher: GitHub
cover:
  src: /showcase/ai-game-studio-stack.jpg
---

## The list is a menu, not a studio

Leo's post is a good menu. It is a bad install plan.

I know because I have made that mistake. Every MCP server and skill folder I add makes the agent a little slower, and every repo I starred because its README was better than my current problem now sits in a folder I no longer open. Twenty repositories installed in one afternoon is a very expensive way to feel prepared.

So I re-sorted the list by the question I actually ask mid-build: which step is failing right now? Everyone already has an engine. The failures are narrower. The agent can read the code but not the viewport. The game launches, and nobody can prove it still launches after the next change. The art is grey primitives. The music is a twelve-second loop. The mod idea needs a machine you don't mind breaking.

That reordering turns twenty repos into five decisions.

## Sort by failure, not by star count

| What is failing | Reach for | Why this one |
| --- | --- | --- |
| The agent can't touch the editor | the MCP bridge for your engine | It changes what the model can see and do, not just what it knows |
| You can't prove a build still works | Playwright | Screenshots and console errors turn "looks fine" into evidence |
| Everything is a grey box | Blender MCP, then Blender Skills | The bridge gives the agent hands; the skills give it a workflow |
| No music, no impact | ACE-Step 1.5 and pixelfx | Both run locally and free; both are the steps solo builds skip |
| The agent writes generic game code | one engine-specific skill pack | Six packs with routers compete for the same context window |
| You want to mod a shipped PC game | Universal Modder | The only item that touches software you didn't build |

## The five I would install today

### Playwright is the most valuable thing on the list, and it is not a game tool

The Cinderwatch case on this site is the argument. Its repo ships a headless-Chrome driver — wait, shot, eval, click, move, key, plus phone emulation — and a fixed 1/60 s recorder keyed to a seed, with URL flags for seed, biome, level, speed and frame rate. That is not testing for its own sake. It is how a single-file game gets iterated without a human replaying the first three minutes after every change.

Most weekend builds end at "it ran on my machine." Playwright is the cheapest way to move that finish line: load the build, wait, screenshot, fail on a console error, compare two frames. You don't need a test framework religion. You need one script that tells you the canvas is not black.

It is also the item most likely to survive a model upgrade. Screenshots don't rot.

### Blender MCP, and only then Blender Skills

Thirty-seven thousand stars, GPL-3.0, the most-used bridge in the 3D corner of this list. It lets the agent build scenes, set materials and lights, and export assets instead of writing a Blender script and hoping.

The 94 Blender Skills only make sense after the bridge works. Before that, they are a vocabulary list for a conversation the agent cannot have.

One license note: GPL-3.0 is fine for using the tool, and worth a second look if you plan to redistribute a bundle that includes it.

### Three.js Game Skills, because this site ships links

Ten skills for browser 3D, a weapon-and-magic effects starter pack, autoplay scripts, and native support for Claude Code, Codex and Antigravity. This is the closest match to the single-file builds we cover, and the effects starter is the part that saves actual days.

If your target is a WeChat mini game, look at DSH Game Studio instead. Its "under 4 MB" export limit is a real distribution constraint, not a footnote — that number shapes what art you can use.

### pixelfx is the sleeper

244 effects, every one a small piece of code, exportable as animation frames. In a single-file build, code effects are deterministic, tiny and easy to tune. A texture atlas of explosions is none of those things. The bundled Claude Code skill lets the agent draw, look at the frame and adjust — a small feedback loop inside the asset step.

If the twenty had to become one, this is the repo I would keep.

### ACE-Step 1.5 is the step everyone skips

Under 4 GB of VRAM, local, free, unlimited, Mac supported. Music and loops are where a solo build stalls, not where it starts. This one turns "I'll add audio later" into a ten-minute task.

That is the whole install: a skill pack for the engine, a bridge for the assets, an effects library, a music model and a browser driver that runs the build every night. Five repos, one job each. The other fifteen stay bookmarked.

## The four I am not installing today

**Claude Code Game Studios** (42k stars, MIT). Forty-nine role agents and seventy-five workflow skills. When I work alone I need three roles: someone to argue with the design, someone to write the code, someone to break the build. Forty-nine job titles is a prompt menu I will open once.

**Awesome GameDev Agent Skills** (13.5k stars, 79 skills, 12 engines). Breadth is the opposite of leverage. A router that picks the skill for you solves a problem you don't have; you already know which engine you're using. Install the pack for that engine.

**TRELLIS.2** (13.4k stars, MIT, 4B parameters). Image-to-3D is genuinely useful for props. It is the wrong tool for a rigged character, and it is a GPU commitment. The repo's last push was July 2026, which is old in this corner of the world.

**Universal Modder** (10k stars). Point an agent at an installed PC game, read its code, write a mod, test it in the real game. It is the coolest item and the one with the largest blast radius: anti-cheat, save files, software you didn't build. Use a spare machine, or don't use it.

## Where the diagnosis is right

Leo's framing is better than most "AI game dev" threads: the gap is process, engine control, art and playtesting. That is correct, and the list is organized around it.

The engine section is also right for a less obvious reason: plain-text project files are what make an engine agent-friendly. Godot stores scenes and scripts as text. Three.js is one file. Unity and Unreal are binary projects with a text layer on top. If you want the agent to read the project, choose the engine that lets it.

The cases on this site sit at both ends of the list. Cinderwatch puts a 1.11 MB single file, zero external assets and a fixed-seed recorder in the same build — proof that automated acceptance is not a nice-to-have. AI Fishing Game took the other road with Blender MCP and Godot, and paid for it with a Claude Max plan that hit its ceiling in days, forcing Codex to take over. Both end at the same place: connect the step first, count installs later.

## What the list leaves out

- **Stars measure distribution, not fit.** A 121k engine is not better than a 3k skill pack for your problem. The counts also move: OhMyGame went from 4.9k in the post to 5.5k in two days, pixelfx from 10.7k to 11.4k.
- **Skill packs rot fastest.** They encode how a model behaves, and model updates break them. Pin a commit and keep a working copy.
- **Every MCP tool is context tax.** Fifty tools across four servers can crowd out your actual code. Install one bridge at a time and check that the agent still writes code well.
- **No repo tells you whether the game is fun.** Playwright can prove the build is not broken. It cannot prove it is worth playing.
- **The design document is still yours.** Twenty repos improve execution. None of them decide what the player does in the first thirty seconds.
- **The bill is not the software.** All twenty are free. The GPU, the agent subscription and the hours spent wiring MCP servers are not.

## A 90-minute way in

1. **Ten minutes:** pick the distribution target, then the engine. A link means three.js or Phaser; a Steam build means Godot or Unity.
2. **Twenty minutes:** install that engine's MCP and prove the loop. The agent creates a cube, moves it, takes a screenshot. If it can't do that, nothing else on the list matters.
3. **Twenty minutes:** install Playwright and write one script — load the build, wait three seconds, screenshot, fail on a console error.
4. **Twenty minutes:** build the smallest complete loop: one input, one fail state, one win state. No art.
5. **Twenty minutes:** only now add a skill pack, pixelfx and ACE-Step. Adding them before step four is how the folder fills up and the game never ships.

## The verdict

> **One line**
> The list is worth bookmarking; the order is worth ignoring. Install the feedback loops first and the studio second.

> **The deduction**
> The diagnosis is right and the menu is generous. But twenty repos is a catalogue of parts, and a studio is an order of operations. The two items that will change your output are the least game-specific ones: a browser driver that proves the build still runs, and a bridge that lets the agent see the editor.

## Reception

The post picked up 4.7k likes, 397 reposts and 329k views in two days, with 102 replies. It is the game-dev sequel to Leo's November 30 UI/UX list — seventeen frontend repos, same format: a number, a star count, one line on the limit, and a link.

The format is easy to copy. The hard question comes after it: do I install all twenty? The post doesn't answer that. This piece is an attempt to.
