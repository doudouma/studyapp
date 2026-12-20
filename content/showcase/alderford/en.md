---
slug: alderford
name: Alderford
summary: Meng To's 7-day isometric ARPG with GPT-6.3 Astra, Muse Video 2 and Tripo3D, and the three skill files where the real lessons live.
category: experiment
tags: [GPT-6.3 Astra, Three.js, Tripo3D, Muse Video 2, Agent Skills, Browser Game]
author: Meng To (@MengTo)
externalUrl: https://x.com/MengTo/status/2134258391199690925
publishedAt: 2026-12-20
updatedAt: 2026-12-20
facts:
  - key: author
    value: Meng To (@MengTo) · founder of Design+Code and aura.build
  - key: models
    value: GPT-6.3 Astra · Muse Video 2 · Tripo3D
  - key: build time
    value: 7 days · solo · one 90-second clip
    highlight: true
  - key: stack
    value: Three.js on HTML5 canvas (per Dec 18 post)
  - key: skills
    value: 3 new Alderford skills · game-vfx · character-rig · aaa-realism-persistence
  - key: license
    value: MIT · MengTo/Skills repo (11.3K stars)
  - key: local test
    value: game-vfx Node checks · 7/7 pass (2026-12-20)
  - key: playable
    value: No play link in the post · no Alderford models or game source in repo
  - key: reach
    value: 115K views · 2.3K likes · 1.7K bookmarks (2026-12-20)
sources:
  - title: Meng To on X — the Alderford post (7 days, Astra 6.3, Muse Video 2, Tripo3D)
    url: https://x.com/MengTo/status/2134258391199690925
    publisher: X
    date: 2026-12-19
  - title: Meng To on X — rigging Tripo3D characters, including the Spider Queen's eight legs
    url: https://x.com/MengTo/status/2133991809546346559
    publisher: X
    date: 2026-12-18
  - title: MengTo/Skills — Alderford game skills
    url: https://github.com/MengTo/Skills#alderford-game-skills
    publisher: GitHub
  - title: game-vfx SKILL.md — video-to-Three.js spell workflow and water conductivity test
    url: https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/game-vfx/SKILL.md
    publisher: GitHub
  - title: Developers Codex — a hands-on read of the Alderford game skills
    url: https://developerscodex.com/alderford-game-skills/
    publisher: Developers Codex
    date: 2026-12-19
cover:
  src: /showcase/alderford.jpg
---

## The tweet is three lines; the build notes are in the repo

On December 19, 2026, Meng To — founder of Design+Code and aura.build — posted a 90-second 4K video with three sentences: he spent 7 days building this isometric ARPG with Astra 6.3, took the spell VFX from Muse Video 2 to Three.js, made every character in Tripo3D, and open-sourced the skills at `github.com/MengTo/Skills#alderford-game-skills`.

The README names the game Alderford. The post does not link a playable build, a game repository or a price. What it does link is a commit: three new agent skills landed in MengTo/Skills at 11:37 UTC on December 19, 26 minutes before the tweet went up.

At the time of writing the post had about 115K views, 2,262 likes, 1,732 bookmarks and 129 replies; the repository had 11,297 stars and 1,259 forks. Those repository numbers are for the whole Skills collection — landing pages, films and several games — not Alderford alone. Keep that straight.

![Ashwyrm, level 1, stands on a rain-soaked wooden bridge near a stream and a rowboat, with the Alderford HUD along the bottom](/showcase/alderford.jpg)

## The frame shows a specific ARPG HUD; 90 seconds still don't make it playable

The frame is dense with things a player would recognize: rain streaks over a forested stream, a wooden bridge, a moored rowboat, a hero labelled Ashwyrm at Lv. 1, 100/100 red and blue bars, an XP bar at 0/100, seven round menu icons across the top right, six hotbar slots plus dodge and utility prompts along the bottom, and one interaction prompt — "Inspect the crossing". That is a readable game interface, not a mood board. A December 18 post adds that both bosses run in Three.js on an HTML5 canvas, and that the rigging system built with Tripo3D and Blender animates each part separately, down to the Spider Queen's eight legs.

I could not play it. No public link appears in the post or the README as of December 20, so I cannot speak to controls, combat feel, frame rate, camera, saves or whether the full loop exists. The 90-second clip proves the look; a playable build would be needed to prove the game. Until one appears, treat Alderford as a well-lit showcase of the author's build, not a released demo.

## What Meng To actually learned is written down in the three skills

The README puts it plainly: "I spent 7 days building Alderford, an isometric ARPG. These are the three skills behind the spells, the characters and the work it took to make the world feel real." Read them and the build stops sounding like a magic trick. Each file is a list of specific failures to catch.

- `game-vfx` starts with a concrete rule: "In Alderford you can put water under a pack, wait for the last wolf to step in and shock them with one cast. A moth over the same patch stays free." The skill is about making that difference survive muted audio, reduced effects and the normal game camera — not just making lightning look bright.
- `character-rig` opens by warning that "a monster called a goblin in feedback might be the large hammer carrier in a cave", then gives a diagnostic table of symptoms: chest plate floats on a turn, sword crosses the palm, toes sink only on stairs, spider drags all eight feet, big enemy hits before the club arrives, second enemy freezes with the first. Those are notes from a build, not a generic prompt.
- `aaa-realism-persistence` is the most quotable: "If the hero disappears behind a troll, reproduce that overlap before polishing the waterfall." And on stopping: "A build finishing, a timer expiring on a tool, a beautiful still, a line count and a self-awarded score are all inadequate completion tests." That is a direct answer to the way coding agents declare victory too early.

This is the strongest part of the release. The tweet sells a seven-day game; the repo hands over the failure list from those seven days.

## "From Muse Video 2 to three.js" is a measured study, not an export button

The phrase sounds like a conversion pipeline. `references/video.md` describes something slower: pick one subject and a fixed view that matches the game camera, generate a clip with a still interval before and after, then measure timestamps with `ffprobe` and map landmarks — last attached filament, first flash, broadest spread, decay, last residue — to live parameters in the shader. It says to treat the clip as a motion study, and if only a description is available, build and test against the description. It also warns to reject references where the floor swims or a hand changes shape, and to keep the original clip and game assets out of what you publish.

So the real workflow is reference video → measured timing and shape notes → hand-built Three.js geometry, materials and light, with agent help. That is more credible than "video to code", and more work than the caption suggests. The commit adds no Muse clip, no texture sequence and no automatic video-to-shader converter.

## The only part I could run myself

I downloaded the `game-vfx` folder and ran the two commands its SKILL.md gives, on Node 24.22.2:

```
node scripts/water.mjs
node --test scripts/check.test.mjs
```

`water.mjs` returned a `spring-7` cast that hits `wolf-1` directly and reaches `wolf-2` through a water path. The test file ran 7 tests; all 7 passed in about 49 ms. The cases cover a live hit respecting a bend and layer, walls, height steps, range and expiry blocking a path, a dry cast finding no targets, and bad data failing loudly instead of silently truncating targets.

That verifies the sample rule and its test harness — a real, if small, piece of the release. It is not Alderford's combat system: the fixtures are a toy puddle layout. `character-rig` and `aaa-realism-persistence` are prose checklists with no runnable tests in the commit. The repo ships no Alderford models, skins or game source. Developers Codex, which also ran the helper, reached the same split: the published logic runs, while the build time and model attribution could not be independently confirmed.

## Where the evidence stops

| Claim | Where it comes from | What would settle it |
| --- | --- | --- |
| 7 days to build | Meng To's post and README | Commit history, session logs or a time-lapse |
| Code written with Astra 6.3 | Meng To's post | Prompt and session transcripts |
| Every character made in Tripo3D | Meng To's post | The actual models and asset pipeline |
| Spell VFX went from Muse Video 2 to three.js | Meng To's post plus `video.md` | A source clip paired with the live effect and build notes |
| Reaches "AAA realism" | Name of the `aaa-realism-persistence` skill | A playable build tested across scenes, lighting and devices |
| Skills carry real production lessons | Three SKILL.md files in an MIT repo | Independent use beyond one author's fixture |

- "AAA realism" is the skill's goal, not a certified quality bar.
- The 90-second 4K clip is a promo cut; it cannot show frame pacing, input latency, load times or behaviour on a mid-range laptop.
- No cost, token usage or hardware details were shared, so the seven-day number has no budget attached.
- The MIT license covers the skill text and scripts; it does not make Tripo3D models or Muse clips free to reuse.

## Verdict

> **Read the three skill files; treat the clip as a trailer.** If you build Three.js games with a coding agent, `game-vfx`, `character-rig` and `aaa-realism-persistence` are unusually specific field notes. The puddle-and-moth rule, the rig symptom table and the refusal to accept a pretty still as done are all worth stealing today.
>
> **Don't call it a shipped game.** There is no playable link, no game source and no models in the release, so the seven-day claim and the "AAA" label stay author-reported until someone can open it in a browser and play it.
