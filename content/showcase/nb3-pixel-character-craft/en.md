---
slug: nb3-pixel-character-craft
name: Nano Banana 3 Pixel Character Craft
summary: An open-source Nano Banana 3 Agent Skill that restyles 12 pixel starters onto CC0 IK mannequins and exports game-ready sprite sheets.
category: tools
tags: [Agent Skill, Pixel Art, Game Dev, Nano Banana 3, CC0, Sprite Sheet]
author: cayden970207 · Pixel Barista
externalUrl: https://github.com/cayden970207/nb3-pixel-character-craft
publishedAt: 2026-12-18
updatedAt: 2026-12-18
facts:
  - key: author
    value: cayden970207 · Pixel Barista
  - key: version
    value: V2 (v2.0.1) · released Dec 14–16, 2026
  - key: license
    value: CC0 1.0 for art and mannequins · MIT for code and docs
  - key: assets
    value: 12 Style Starters · 5 body archetypes · 14 NPC action skeletons
  - key: frames
    value: 28 mannequin sheets · 1,184 frames · author reports zero clipping
  - key: calls
    value: 1 NB3 call for side2 · 3 for topdown4 · 5 for iso8
    highlight: true
  - key: tools
    value: 5 Python CLIs (uv + Pillow + NumPy) + a local WASD viewer
  - key: stars
    value: 1,088 stars · 126 forks · 5 days after launch (2026-12-18)
sources:
  - title: cayden970207/nb3-pixel-character-craft — repository
    url: https://github.com/cayden970207/nb3-pixel-character-craft
    publisher: GitHub
  - title: Pixel Barista — curated pixel-art game craft collection
    url: https://github.com/cayden970207/pixel-barista
    publisher: GitHub
  - title: nb3-pixel-scene-craft — companion isometric scene skill
    url: https://github.com/cayden970207/nb3-pixel-scene-craft
    publisher: GitHub
  - title: pixel-water-and-25d-layers — companion water and 2.5D layers
    url: https://github.com/cayden970207/pixel-water-and-25d-layers
    publisher: GitHub
  - title: Issue #2 — using the cozy_48 starter in an SRPG prototype
    url: https://github.com/cayden970207/nb3-pixel-character-craft/issues/2
    publisher: GitHub
  - title: PR #1 — fix missing-frame crashes and head drift in sprite sheet QC
    url: https://github.com/cayden970207/nb3-pixel-character-craft/pull/1
    publisher: GitHub
cover:
  src: /showcase/nb3-pixel-character-craft.jpg
---

## The first image is a 3 × 4 test sheet, not a trailer

The repository appeared at 03:00 UTC on December 13, 2026. Five days later it had 1,088 stars and 126 forks. Its README opens with a plain 3-style × 4-archetype matrix: twelve cells, each showing one extracted frame from an eight-frame walk strip, labelled with the measured character height and a "leak" percentage — the share of the original magenta background left behind after keying.

`nb3-pixel-character-craft` is an Agent Skill for Nano Banana 3. It does not try to persuade the model to "draw pixel art". It splits the job into a pipeline: pick a bundled Style Starter, ask NB3 to restyle it into your character, stamp that character onto a CC0 two-bone IK mannequin, then extract pixels losslessly, auto-mirror the remaining directions and assemble an engine-ready sprite sheet.

![Twelve cells: 3 art styles × 4 body archetypes, each measured from an 8-frame walk strip](/showcase/nb3-pixel-matrix.png)

## What it actually sells: mannequins and a ruler

The real constraint an image model fails at is consistency. Ask for eight walking frames and you get eight different heads, eight resolutions and a soft blur where pixel edges should be. The skill works around that by giving NB3 almost nothing to invent at animation time.

The mannequins are procedural greyscale figures driven by an analytic IK gait engine, with four-tone limb coding so the model can tell left from right. The character is styled once in a `1:1` reference image, then stamped onto those pre-built poses. The rules in `SKILL.md` are numerical: at 2K, at least 10 real pixels per virtual pixel block; single-shot `4:3 2×4` cards for `iso8` and `topdown4`; a `16:9 1×4` card for the side-scroller; and a separate face-detail budget per tier instead of blindly scaling one skeleton.

Five body sizes cover the usual indie references: `chibi_32` (Pokémon GBA/DS, Minish Cap), `cozy_48` (Stardew Valley, Eastward), `studio_64` (Sea of Stars, Witchbrook), `heroic_128` (Fire Emblem, Octopath HD) and the new `side_chibi_64` (MapleStory-style side-scroller). Twelve Style Starters — Japanese Urban, Chinese Xianxia and Western Fantasy across four tiers — give you a clean starting point instead of fighting raw text prompts.

![Four body archetypes walking on their CC0 mannequins](/showcase/nb3-pixel-archetypes.gif)

All art assets and mannequins are released under CC0 1.0; the five Python scripts, the local viewer and the docs are MIT. The scripts run with zero setup via `uv run --with pillow --with numpy`. The viewer is just `python3 -m http.server 8899` — a local page with integer pixel zoom, a compass inspector for the eight isometric directions and a small WASD courtyard sandbox.

![The 12 bundled Style Starters: four archetypes × three art styles](/showcase/nb3-pixel-starters.png)

## V2's main bet: draw a side-scroller once

The biggest change in V2 is `side2`, a 2D side-scroller perspective. It decouples the head and body: a 24° three-quarter face with two visible glossy eyes sits on a flat 72° side-scroller body with shoes pinned on `y = 58–59`. Passing frames lift the body by one integer pixel and push both hands outside the hair and clothes, so long hair or dark hoodies do not swallow the front fist. The recommended playback speed is `180ms` per frame.

More important for the budget: a complete left + right walk cycle needs **one** NB3 `16:9 1×4` call. The right-facing strip is generated and the left-facing strip is mirrored automatically. One reference call for the character design plus one cycle call is the whole cost.

The extractor was rewritten for this. `--auto-pitch` uses gradient autocorrelation to detect the exact virtual-pixel block size rendered by NB3 (the README lists 6.99×, 7.15× and 8.39× as real observations), then applies per-slot clamping to stop a wide curly hairstyle from bleeding into the next frame, keys enclosed magenta holes, and despills JPEG fringing on the outer outline. The author's published metrics for three very different hairstyles are 0.00% leak and under 1% head-pixel boil at 180ms/frame.

![Three side2 characters — wavy hair, hoodie, curly halo — sharing one style master](/showcase/nb3-pixel-side2-trio.gif)

![Frame breakdown of the same three side2 characters: all four frames stay on the same ground line](/showcase/nb3-pixel-side2-frames.png)

## From schoolgirl starter to cyberpunk hacker in one prompt

The repository's end-to-end proof is easy to read because the intermediate files are all committed. Start with the `studio_64` Japanese Urban starter (a 59px schoolgirl with a cardigan and burgundy scarf), restyle it into a cyan-grid cyberpunk hacker with one prompt (`ref1`, 0.10% leak), stamp it onto the `iso8` mannequin and extract eight walking frames (0.04% leak). `CASE_META.json` records the whole run as three NB3 calls.

The isometric suite only generates five canonical directions (`S, SE, E, NE, N`); `assemble_sheet.py` produces `NW`, `W` and `SW` by mirroring, cutting generation cost by 37.5%. Top-down 4-direction work is even cheaper: three canonical directions (`S, E, N`) and left is mirrored from right. The trade-off is implicit — anything asymmetric on the character (a sword hand, a hair parting, text on a shirt) will flip in the mirrored rows.

![Starter → single-prompt cyberpunk restyle → IK mannequin → 8-frame walk](/showcase/nb3-pixel-cyberpunk-story.png)

![The cyberpunk hacker walking cycle extracted from the same pipeline](/showcase/nb3-pixel-cyberpunk.gif)

![Eight isometric directions assembled from five generated and three mirrored strips](/showcase/nb3-pixel-iso8.gif)

![Complete top-down 4-direction suite with a playable WASD courtyard demo](/showcase/nb3-pixel-topdown.gif)

## Fourteen everyday actions, with the furniture left out

There is a second library for NPC life: fourteen universal action skeletons for the `studio_64` tier — sleeping in bed, napping at a desk, chatting, arguing, cheering, toasting tea, eating from a bowl, snacking, being startled, sighing, bowing, waving, stretching and clapping. Each is 2-dir or 4-dir and four frames, costing one to two NB3 calls.

The detail that makes them useful is a `propScope` rule. Actions marked `none` must contain zero baked-in furniture; `handheld` actions may draw only the tiny cup or bowl, never the table or stool. That keeps sprites compatible with the game's own Y-sorted tables and chairs instead of forcing you to draw the whole teahouse around one animation.

![Xianxia studio_64 benchmark and three universal actions on se / sw / ne / nw directions](/showcase/nb3-pixel-actions.png)

## The most interesting part of the repo is its commit log

Everything happened in under five days, and the version numbers are noisy in the way real projects are. On December 13 alone: v1.0 at 03:00, a `studio_64` scale fix at 04:06, a rigid head/hat stabilizer at 04:49, the `2×4` single-shot card format at 12:49, a 1:1 scale-parity fix at 14:13. On December 14 came natural arm swing, then the whole V2 `side2` suite and the auto-pitch extractor. On December 16, v2.0.1 tightened the head to "zero horizontal wobble" and added symmetric `S/N` arm and inner-thigh seams.

The tracked issues are small and specific. PR #1 from LeCod101, "Fix missing-frame crashes and incorrect head drift in sprite sheet QC", is open. Issue #2 is a thank-you from someone already using the `cozy_48` starter in an SRPG prototype. Issue #3 asks simply for pixel game characters. For a five-day-old repo with over a thousand stars, three open issues and one open PR is a quiet queue — the momentum is not yet matched by a visible crowd of contributors.

## Where not to trust the headline numbers

- The sheet itself admits the outlier. In `MATRIX_META.json`, the two `heroic_128` Xianxia / Western Fantasy samples record 3.66% and 3.75% leak, while most other cells sit between 0.00% and 0.42%. The "0.00% leak" headline is true for its named side2 cases, not for every asset in the repo.
- "100% clean-room, zero clipping" is the author's own audit. The CC0/MIT split is clear and useful, but the frame counts and leak percentages are self-reported, not checked by an external benchmark.
- It still needs Nano Banana 3. Mode B ("zero-API web relay") lets you drive Gemini / Flow / AI Studio by hand and drop images into `raw/`, but that is more manual work than the auto mode.
- Auto-mirroring is a budget trick, not a universal truth. Asymmetric designs flip cleanly; gesture-specific characters may need both sides generated.
- It exports sprites, not a game. The engine guide gives Godot 4, Unity, Phaser 3 and RPG Maker pivot and FPS settings, but scenes, water and gameplay layers live in separate companion repositories.

## Conclusion

> **Best for** indie developers who already use Nano Banana 3 and want a repeatable sprite pipeline with real numbers: one style reference, CC0 IK mannequins, lossless extraction and honest QC fields. The `side2` 1-call cycle and the 14 action skeletons are the most directly reusable pieces.
>
> **Don't expect** a finished character system. The repo gives you a strong ruler and a careful library, but you still choose the character, approve the pilot direction, and live with mirrored asymmetries. And verify the leak numbers on your own tier before trusting the banner.

Try it with `git clone` into `.agents/skills/`, open `viewer/index.html` through `python3 -m http.server`, and run one pilot direction before paying for the full eight-direction sheet.
