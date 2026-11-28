---
slug: opus-blender-tripo
name: Opus 5.5 + Blender + Tripo
summary: "Kensei's 15-step guide to game-ready 3D models: coded props, Tripo or local-GPU characters, free rigging — $0 to $0.60 each."
category: resource
tags: [Claude Opus 5.5, Blender, Tripo, Game dev, Free workflow, Tutorial]
author: Kensei (@0xKense1)
publishedAt: 2026-11-28
updatedAt: 2026-11-28
externalUrl: https://x.com/0xKense1/status/2118717647357395170
cover:
  src: /showcase/opus-blender-tripo.jpg
facts:
  - key: author
    value: Kensei · @0xKense1
  - key: stack
    value: Claude Code · Opus 5.5 · Blender · Tripo / Hunyuan3D 2.0
  - key: cost per character
    value: $0.60 · one Tripo multiview at 60 credits
    highlight: true
  - key: free legs
    value: Props from Python · rig, weights, clips and export in Blender
  - key: local GPU run
    value: ~4 min per character · 8 GB laptop card
  - key: tri budgets
    value: 40k hero · 3k crowd · 20k Roblox cap per mesh
  - key: proof
    value: Boat Kid — 24 bones + 2 cloth bones · 5 clips · hand IK on the oars
  - key: reception
    value: 586K views · 3,032 bookmarks in three weeks
sources:
  - title: "Create 3D Game Models for Free: Opus 5.5 + Blender + Tripo (15 Steps)"
    url: https://x.com/0xKense1/status/2118717647357395170
    publisher: X / Kensei
    date: 2026-11-06
  - title: Opus 5.5 vs Fable 5.2 — the same character, measured
    url: https://x.com/0xKense1/status/2119916096098582566
    publisher: X / Kensei
    date: 2026-11-09
  - title: The repo-by-repo version of the pipeline
    url: https://x.com/0xKense1/status/2126452050410037699
    publisher: X / Kensei
    date: 2026-11-27
  - title: How to Make Anything in 3D With Claude and Blender (Full Course)
    url: https://x.com/0xRhinoX/status/2126313938870522306
    publisher: X / RhinoX
    date: 2026-11-27
---

## The claim

On 6 November 2026, Kensei — a self-described "context engineer" with about 2,200 followers — published a 15-step article with a line built to start an argument:

> The people telling you 3D is hard are the same people selling you the course. I made it free.

The workflow behind the slogan is narrower than it sounds. He splits every object by how you would make it by hand: "Use code for anything you could measure with a ruler and a generator for anything you'd have to sculpt." Crates, guns, houses, vehicles and whole city blocks are written in Python and built by Blender. Characters and creatures come from an image-to-3D generator — Tripo if you pay per model, Hunyuan3D 2.0 if you have a GPU — and then spend the rest of their life inside Blender: cleanup, skeleton, weights, clips, export.

He is honest about the boundary: "Opus is weak at copying an organic shape from a picture: a character built from code comes out as a toy robot."

## What he actually shipped

This is not a folder of test cubes. The visuals in the article — captioned "replayed from the real files" — include a girl in a duffel coat (Boat Kid), a brick-built gunslinger on a motorcycle (Shade), a 70,000-triangle explorer (MILA), a mafioso, a toy fighter plane, two cats, and a city block's worth of background characters.

The Boat Kid is the cleanest receipt: one Tripo multiview generation for $0.60, cleaned and decimated to 40,000 faces, 24 bones plus 2 cloth bones, 5 clips written as code, rowing in Unity with hand IK on the oars.

Shade took 3 views and 60 credits: 39,306 triangles, 24 bones, 16 clips. The city characters cost nothing — 15 of them on an 8 GB laptop GPU, 40,000 triangles each, plus a 3,000-triangle copy for crowds. He made the low-poly copies because 238 full models on screen ran at 9 fps.

![Boat Kid: the concept sheet, the three-view Tripo model, and the character in the game](/showcase/opus-blender-tripo-boat-kid.jpg)

## The two questions he kept getting

Most of the guide exists to answer two reader questions, and both have the same root cause: a tool that can look at a picture but cannot measure it.

- **Why do props from an AI sheet come out as floating boxes?** Because the sheet is in perspective, with shadows, and its views disagree — a bipod folded in one view and open in another. Claude can see that image but cannot measure it, so it guesses coordinates and the parts miss each other. The fix is boring: ask for flat orthographic views, split a multi-view sheet into separate files, and write the dimensions down before any geometry exists. "A wrong number here costs one line," he writes. "After modelling, it costs a rebuild."
- **Why do clothes stretch when the character moves?** Because the generator hands over one fused shell: the coat is welded to the legs, the sleeves to the hands. Automatic weights cannot tell cloth from body, so a raised arm drags the coat and chest with it. The fix is not a better auto-rig; it is splitting the shell into tagged parts and setting weights by rules.

That is the useful part of the article: the failures are the curriculum, not an afterthought. A closing section lists symptoms — a second face on the back of the head, an extra tail, boots pointing backwards, white discs from zero-length normals — and maps each one back to the step that prevents it.

## Three routes, one pipeline

He does not pretend there is one magic tool. The route depends on the object and the budget:

| Route | What it handles | Cost | Where it breaks |
| --- | --- | --- | --- |
| Python in Blender | props, buildings, vehicles, furniture | $0 per model | organic shapes turn into toy robots |
| Local GPU (Hunyuan3D 2.0) | characters and creatures from a sheet | $0, needs a GPU | 8 GB builds soften faces and fuse hands; 40k face cap; licence excludes the EU, UK and South Korea |
| Tripo API (multiview) | characters and creatures with texture | $0.20–$0.60 per model | a detailed cat came back at 1,974,649 triangles and still needed cleanup |

Steps 08 to 15 — clean, split, joints, weights, test poses, clips, export — are the same for every route and free in Blender. That is the actual argument of the piece: the generator is the smallest line item, and the part everyone says is hard, rigging, is the part you can now write down as rules.

![Three routes in, one pipeline out — the map from the article](/showcase/opus-blender-tripo-map.jpg)

## The weight rules that fix the sleeve

The page another creator explicitly points readers to is the weight painting. The sequence is specific enough to copy:

1. Split the fused shell into parts before any bone exists.
2. Tag parts by position as well as colour. A dark coat patch tagged as "scarf" follows the scarf and leaves a hole in the back.
3. Place joints on a grid you can read. A shoulder 3 cm too high stretches the whole sleeve.
4. Use Mixamo bone names (Hips, Spine, LeftArm…) so Unity's Humanoid importer maps the rig by itself. Animals get their own joints and import as Generic.
5. Never smooth weights across two tagged parts. Smoothing leaks the hand bone into the coat and pulls a spike out of it. Smooth only around shoulders, elbows and knees, inside one part.
6. Merge vertices before weighting. Duplicated seam vertices get different weights and tear open in motion.

He also publishes the failure of his own rule set. On this character, rules fixed the clothes but made the head turn and the step worse: the collar, weighted to the chest, touches the head, and the hip weight runs down the thighs. Step 12 is a pose test where those seams get fixed vertex by vertex. "A pose that looks wrong still needs your eyes," he writes.

![Automatic weights on the left, weights set by rules on the right](/showcase/opus-blender-tripo-weights.jpg)

## The receipts: four minutes, forty thousand triangles, sixty cents

The pricing is disarmingly concrete:

- Tripo sells 1 credit for $0.01. A multiview model is 20–30 credits as bare geometry, plus 10–30 for texture. With the detailed texture, budget about 60 credits — $0.60. Failed and cancelled tasks are not charged.
- Tripo also sells retopology (10–40 credits) and auto-rig (25 credits). Steps 08 to 12 do both in Blender for free, which is where most of the savings sit.
- On an 8 GB laptop card, Hunyuan3D 2.0 took about 4 minutes per model. The official spec asks for 16 GB of video memory; the portable build trades detail for fitting on the smaller card.
- The triangle budgets are the ones engines actually enforce: 20,000 per mesh for Roblox, 40,000–70,000 for a Unity hero, 3,000 for crowds.

The cat comparison is the clearest picture of the trade: the same animal is 40,000 triangles from the local GPU and 1,974,649 from Tripo's detailed multiview. Neither is wrong. One is a game asset; the other is a scan that still needs a game asset made from it.

![The same cat, two routes: 40,000 triangles on an 8 GB laptop GPU, 1,974,649 from Tripo](/showcase/opus-blender-tripo-cat.jpg)

## What readers did with it

The article is not a viral stunt; it is a save-for-later post. In three weeks it collected 586,862 views, 1,140 likes and 3,032 bookmarks, with 118 reposts, 14 quotes and 14 replies. The bookmark-to-like ratio, about 2.7 to 1, is the tell: people were filing it away to run, not applauding it.

The follow-ups read like a working log rather than a victory lap. A day later he posted a single Tripo generation cleaned and rigged in Blender (23,930 views). Two days after that he ran the same character through Fable 5.2 and Opus 5.5 and published both bills: Fable took 36 minutes, 25 bones and 2 clips for about $61; Opus took 21 minutes, 25 bones and 8 clips for about $28. His tip from that run is the most copyable sentence in the thread: "make it check its own work with numbers. grip within 1 cm of the palm, exactly 2 eyes in the texture, cape stretch under 3x."

The strongest third-party evaluation came from another creator. On 27 November, RhinoX published a full 3D course (36,173 views) and, at the exact step where generated characters usually fall apart, sent readers to Kensei: "Clothes that stretch when an arm moves are the most common problem with generated characters. The fix is weight rules by body part, and @0xKensei covers it step by step."

Kensei's own 27 November update is the more practical one: the same pipeline rebuilt around free repos — rembg for background removal, Tripo's Python SDK, Blender MCP, Expy Kit for a game-ready bone hierarchy, retargeting and Wiggle 2 for cloth, CLI rendering and Epic's Blender tools for Unreal — plus "13 more free repos" and the Claude Code prompt in the comments.

## Where it still breaks

- **It is not one click.** You need a paid Claude plan, Claude Code, Blender and either an API key or a GPU. Every step is kept as a `.py` file so it can be rerun, which means you maintain a small pipeline instead of pressing a button.
- **The generated mesh has no spare geometry.** Big shoulder turns tear the armpit; he advises keeping turns near the rest pose. Cloth, collars and hips still need manual seam work after the rules run.
- **The local route has a licence boundary.** Hunyuan3D 2.0's licence excludes the EU, the UK and South Korea. For commercial work in those markets, that route is out.
- **Paid generations punish bad inputs.** A view in the wrong slot can give a character a second face on the back of the head; that is a paid redo. Check the views before you send them.
- **Engine limits are not suggestions.** Roblox caps a mesh at 20,000 triangles and four bones per vertex; 1024 px is the safe texture size; rigged meshes should export with Apply Transform off because Blender's own docs mark it broken with armatures.
- **The $0.60 is generation only.** It does not include the Claude plan, your time, or the cleanup that makes the mesh usable. Props are genuinely free per model; characters are cheap, not free.

## Verdict

> **Primary recommendation**
>
> Read it as a field manual, not a promise. If you need props, buildings or vehicles, the Python route is the most reliable free 3D workflow published so far. If you need characters, budget $0.60 and an afternoon for the first one — the money is trivial, the weight painting is the actual work.

If you only copy six things:

1. Ask for orthographic views before anything else.
2. Write the dimensions down and check them yourself.
3. One part per prompt, in a fresh session.
4. Put the unchanging rules in `CLAUDE.md`, not in every prompt.
5. Split and tag the shell before rigging; never smooth weights across parts.
6. Make the model verify itself with numbers, then look at the render anyway.
