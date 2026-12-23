---
slug: sanguo-beyond-fate
name: Sanguo: Beyond Fate
summary: Solo HD-2D Three Kingdoms tactics built with AI coding, Godot, Blender and NB3: the four-step order, 149 checks and two bugs they caught.
category: experiment
tags: [Godot, Blender, NB3, HD-2D, AI Coding, Indie Game]
author: AI的岔路口 (WeChat)
externalUrl: https://mp.weixin.qq.com/s/Jaesee7WwbwUm5f_VurUGQ
publishedAt: 2026-12-23
updatedAt: 2026-12-23
facts:
  - key: author
    value: AI的岔路口 · WeChat article
  - key: version
    value: 0.9.8 · prologue to chapter 3 playable
  - key: scale
    value: 70 locations · 105 streets · 529 shopfronts
    highlight: true
  - key: models
    value: NB3 (Nano Banana 3) · AI coding
  - key: stack
    value: Godot · Blender (headless Python)
  - key: checks
    value: 132 gameplay scripts · 149 automated check scripts
  - key: performance
    value: 60 fps · 2,640 frames · 95% ≤ 17.1 ms
  - key: platforms
    value: macOS only during development · 2560 × 1440
  - key: caveats
    value: No public build · later chapters unbuilt
sources:
  - title: AI的岔路口 — How I made a Chinese-style HD-2D Three Kingdoms game with AI coding
    url: https://mp.weixin.qq.com/s/Jaesee7WwbwUm5f_VurUGQ
    publisher: WeChat
    date: 2026-12-23
cover:
  src: /showcase/sanguo-beyond-fate.jpg
---

## A 0.9.8 build with 529 shopfronts, reported by one developer

On December 23, 2026, the WeChat account AI的岔路口 published a first-person build log for 《三国·天命之外》 — *Sanguo: Beyond Fate*, a working title — an HD-2D Three Kingdoms tactics game made with AI coding, Godot, Blender and NB3 (Nano Banana 3). The author says the prologue through chapter 3 are playable end to end, the local build sits at 0.9.8, and the game holds 60 fps at 2560 × 1440 across 70 locations, 105 walking streets and 529 shopfronts.

There is no download link or playable build in the article — only a gameplay video and five comparison cards — so every number below is the developer's own report. I could not re-run any of it. What is verifiable is the reasoning, and that is the scarcer part.

![Nighttime bridge scene from the game with English dialogue UI: "The shoal is north of here. Cross the river and you're behind the watchtower."](/showcase/sanguo-dialogue.jpg)

## The real advice is a four-step order, not a tool list

The post is framed as "how to avoid abandoning an AI-coded game halfway." Its answer is not a model or a prompt. It is the order in which the work happened:

| Step | The obvious approach — and why it fails | What the 0.9.8 build did instead |
| --- | --- | --- |
| 1. Set the scope | AI keeps expanding features; a later presentation swap breaks the base | Prototype prologue–chapter 3 in plain 2D inside Godot; swap only the view layer last |
| 2. Produce the art | Hand-modeled 3D does not scale; unconstrained generation drifts in scale | Blender Python scripts for the town; NB3 restyling white mannequins for pixel characters |
| 3. Switch cameras | Street perspective looks great but hides grid cells in tactics | 29° perspective for exploration; 50° orthographic once units are placed |
| 4. Stop regressions | More scenes mean more breakage; manual walkthroughs never cover it | 149 Godot CLI check scripts for blocking, occlusion and frame time |

The rest of this piece follows that order, because the tools are replaceable and the sequencing is the transferable judgment.

## Step 1: cut features before AI cuts the game for you

The author's first-week warning is specific: at the start you want to add domestic politics, city building and resource gathering, and an AI coding agent will happily keep extending every one of those ideas. "If you don't call a halt," the post says, "a few days will produce a pile of half-finished systems that fight each other." (translated from Chinese)

So the slice was cut hard: no domestic politics, no city building, no resource gathering, no gacha progression. Combat keeps one iron rule — **one general occupies one tile, and troop count is the only health bar**. Ordinary soldiers never act on their own; field encounters, duels and battles all settle through the same numeric resolution.

Just as important is the split between rules and presentation. From version 0.1 through 0.8, the game ran on deliberately plain 2D art inside Godot while the author finished the flow of prologue–chapter 3, class advancement, faction ownership and old-save compatibility, plus 12 original music tracks and hit sounds that rotate by weapon type. When 0.9 switched to 3D scenes with pixel characters, the underlying rules and saves barely moved; only the presentation nodes were replaced.

## Step 2: Blender scripts build the town; NB3 dresses fixed mannequins

![Comparison card with two rows of HD-2D shop interiors at versions 0.9.3 and 0.9.8, labelled Inn and Blacksmith](/showcase/sanguo-shop-interiors.jpg)

The author describes the art problem as arithmetic: hand-modeling 3D scenes and then drawing pixel animations frame by frame does not fit one person, while letting a generative model improvise loses perspective and style consistency within ten images. The compromise is unglamorous and repeatable.

All surrounding scenes — tiled houses, wooden bridges and riverbank railings, plus eight types of shop interiors such as inns, barracks shops, pharmacies and army markets — are generated by Python scripts driving headless Blender and exported as GLB files for Godot. Door-sign heights and counter aisles are tied to parameters. When roofs felt too crowded or a counter blocked a walkway somewhere among the 529 shopfronts, the fix was to edit two parameters and rerun one Blender command, not to drag vertices in the interface. Blender scripts also baked ground contact shadows into 92 scenes; moving tree shadows, lantern light and water reflections stay real-time in Godot, with a second camera rendering the water reflection. NB3 filled in wood, stone and plant textures.

Characters needed stricter control. Walk cycles drawn directly by an image model come out with inconsistent character scale and sliding feet, so the pipeline starts from a shared white mannequin and a master reference sheet that locks clothing colours and accessories. NB3 then fills five directions from front to back, each as a four-frame action card: the first half references the master, the second half references the first half to suppress drift across consecutive frames. The remaining three left-facing directions are mirrored, then the shoulder bag and weapon handedness are checked separately.

![Sheet of sixteen pixel-art NPC frames in four rows: sweeping, serving tea, carrying water and hauling goods](/showcase/sanguo-npc-actions.jpg)

A local Python script cuts the NB3 output into 1024 × 1024 atlases with 128 × 128 cells and the foot point pinned at (64, 110). Inside Godot they render as 3D pixel billboards that face the camera, with contact shadows under the feet; walking loops run 8 frames per direction and idle cycles ping-pong 4 frames. The cutting script permits at most 1-pixel translation calibration on copies and rejects any sheet that fails quality control instead of patching it into the project. Street NPCs got the same treatment for sweeping, serving tea, carrying water and hauling goods — the details that make a town feel inhabited.

## Step 3: the art ratio was not the problem — the camera was

![Side-by-side gameplay comparison: exploration at 29° perspective on the left, tactics at 50° orthographic on the right](/showcase/sanguo-camera-split.jpg)

Once the miniature street scene met a square tactics grid, a conflict appeared. With the low exploration camera, front-row characters covered the tiles behind them, making movement range and alert zones unreadable. The author did the projection math on a 1600 × 900 logical canvas (rendered at 2560 × 1440): each grid column is 72–80 pixels wide, the 29° exploration lens leaves only 35–39 pixels between rows, and characters stand about 70 pixels tall — so a front unit always blocks the back row.

The easy reflex is to squash the art. The author rejected that and made Godot's scene camera switch projection by state instead:

1. **Explore the town at 29° perspective** (24.5° for conversation), keeping street depth and shallow depth of field. When a foreground branch or eave covers a character, only the small patch over the body fades out.
2. **Deploy units at 50° orthographic**, with depth of field off and roofs that hide grid cells removed. Row spacing opens to 55–61 pixels and character height drops to around 50 pixels, so the faction ring and troop bar under each foot become legible immediately.
3. **Close-quarters duels drop to 14°**, preserving the existing left/right positions and turn order. Fast-forward or skip is available, but the same resolution runs in the background, so damage and remaining troops match exactly.

## Step 4: make acceptance a CLI command, not a walk around the map

After 0.9, preventing regressions became the main job: fixing a blacksmith counter today could block a passerby at the next street corner tomorrow. Walking the map by hand could not keep up, so acceptance was automated too. The project contains 132 gameplay scripts and 149 check scripts run from the Godot command line before every local build:

- A street script visits all 70 locations and 529 shop doors, checking blocked entrances and signboards overflowing their frames.
- A pedestrian script simulates 10 minutes of walking — 18,000 steps — across 78 corner-avoidance cases, watching for characters stuck on corners.
- A combat script runs 7,882 orientation and contact checks, verifying that at the moment of impact the weapon's landing point hits non-transparent pixels on both characters at once, and clears 3,000 audio checks along the way.
- Fixed-camera scripts capture old and new builds side by side, so a leaning pillar cannot hide.

![Comparison card of the town at 0.9.3 and 0.9.8 with notes on wet paving stones and shophouse height](/showcase/sanguo-town-comparison.jpg)

Two real bugs came out of this setup, and the numbers make them the most convincing part of the post:

- **The bridge-shot camera clip.** On a second visit to one bridge, the close camera pushed into the tree canopy on the bank and willow leaves covered most of the screen. After adjusting the camera and fixing a bridge-railing hide rule, 94 frames from each build were sampled: the peak share of bright-green pixels above the dialogue box fell from 78.13% to 0.58%.
- **The dust-frame hitch.** At one cart market, the frame where a character's first step kicks up dust spiked to 111 ms against a normal 17 ms. The logs showed the material was being created lazily the first time the footstep particle appeared. Both particle groups were changed to share one lighting material and prewarmed on scene entry. Across four real-render runs totalling 2,640 frames, the average held 60 fps, 95% of frames stayed within 17.1 ms, and the slowest frame stayed under 32.5 ms.

## Where 0.9.8 still falls short

- **It is not a finished or sellable game.** The playable content is the prologue through chapter 3; later chapters have not been built. The author says plainly that 0.9.8 is still a long way from a product.
- **Mac only.** Development testing was done on a Mac at 2560 × 1440; cross-platform work and publishing integration are still ahead.
- **Reuse is visible up close.** Distant crates, haystacks and some ordinary officer move sets still show their shared origins, by the author's own admission.
- **All performance and check numbers are self-reported.** The article offers no playable build, repository or download, so the 60 fps, 78.13% → 0.58% and 17.1 ms figures cannot be independently verified. Model version details and development cost are not disclosed either; NB3 is identified only as Nano Banana 3.
- **The tools saved the scaffolding, not the judgment.** The author's own closing assessment is measured: Godot and Blender with NB3 and AI coding do lower the starting barrier for code, surrounding scenes and characters, but they only remove the grind of assembling the scaffolding. Making the result survive close inspection still depended on cutting scope early and writing art specifications and acceptance checks into scripts.

## What I would copy — and what I would still question

The three reusable moves are clear. First, prove the loop in the simplest representation before upgrading presentation nodes. Second, route environment building through parameter scripts and gate character assets through a QC script rather than fixing bad sheets by hand. Third, treat camera projection and frame-time budgets as state transitions with regression checks, not as finish-line polish.

I would stay skeptical in three places. A 149-script check suite is another codebase to maintain, and running a 10-minute simulated walk before every local build has its own iteration cost; the article does not say how long the full gate takes. A 70-location, 105-street, 529-shopfront map is already a large surface for one person, and later chapters will test whether the plain-2D-first order still holds at that scale. And the NB3 mannequin pipeline is tuned to NB3's behaviour — a model change could break assumptions baked into the master sheets. Most of all, a single-player game's acceptance criteria prove it does not break, not that it is fun. No public build means combat feel, pacing and balance remain unverified.

> **Primary recommendation**
> Copy the order, not the tool stack: finish rules and saves behind the cheapest presentation that works, make the camera switch by game state, and script your acceptance checks before the map grows. The author's discipline — cutting features early and refusing to hand-tune generated assets — is what kept a 529-shopfront build from collapsing under its own changes.
>
> **Watch it if...** you are a solo developer using Godot, Blender and AI coding tools and your project keeps expanding. Wait for a public build before treating 0.9.8 as proof of feel, balance or finish; the article's real evidence is process, and that part is worth taking seriously.
