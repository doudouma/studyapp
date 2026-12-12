---
slug: real-pixel-art-games
name: How to Make Real Pixel Art Games with AI
summary: Eight rules that stop AI pixel games looking sloppy — one grid, one palette, one light — each with a prompt you can hand an agent.
category: learning
tags: [Pixel Art, Game Dev, AI Agents, Prompts, Guide]
author: Ming Yin (@kalasoo) · Mopan
externalUrl: https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
publishedAt: 2026-12-12
updatedAt: 2026-12-12
facts:
  - key: author
    value: Ming Yin (@kalasoo) · Mopan
  - key: format
    value: 8 principles · prompt per principle · playable demo
    highlight: true
  - key: demo
    value: Knight Kitten · 320×180, scaled 3× · 64 colours
  - key: grid
    value: 640×360 recommended · characters 64–96 px tall
  - key: palette
    value: 16–64 colours · 4–6 per material, hue-shifted
  - key: skills
    value: 5 open-source agent skills (MIT)
  - key: checks
    value: colour count · grayscale read · 1× and zoomed crops
  - key: reception
    value: 242 points · 165 comments on Hacker News
  - key: reach
    value: 63.7K views on X (Chinese post)
sources:
  - title: Mopan — How to Make Real Pixel Art Games with AI
    url: https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
    publisher: Mopan
  - title: Ming Yin on X — English post
    url: https://x.com/kalasoo/status/2131304167541256250
    publisher: X
  - title: Ming Yin on X — Chinese post
    url: https://x.com/kalasoo/status/2131305734633841081
    publisher: X
  - title: Hacker News discussion
    url: https://news.ycombinator.com/item?id=50849320
    publisher: Hacker News
  - title: WaytoAGI — Chinese translation on Feishu
    url: https://waytoagi.feishu.cn/wiki/SEmQwI4CSiVenPkLNQfcEz7lnVJ
    publisher: WaytoAGI
cover:
  src: /showcase/real-pixel-art.jpg
---

## Start with the failure, not the rules

The guide opens with two drawings of the same Knight Kitten fight. The top one is what an AI pipeline produces when nobody gives it constraints; the bottom one is the same scene after the eight rules. The numbered callouts on the top panel are the most useful part of the whole article:

1. Health and score in a system font.
2. Background stretched 1.6×, so it is blurry.
3. Gradients and neon sparks, 197,000+ colours.
4. A torch glow that lights nothing.
5. A background that steals focus from the fight.
6. A smooth, rotated vector slash.
7. A kitten that is not pixel art: soft, too big.
8. A bat imported from another game.

The fixed panel answers four of them: one 320×180 grid scaled exactly 3×, 64 colours, a torch that lights only the stones near it, and a pale distance against a dark foreground so the fight reads.

That before/after is a better teaching device than any list of principles, because every mistake is one an agent will make by default. The rest of the article explains why each one happens and what to say instead.

![The same fight, before and after the eight rules](/showcase/real-pixel-art-before-after.jpg)

## What the team actually did

This is not a theorist's checklist. The Mopan team says they read what working pixel artists wrote, then tried each idea in their own games and kept the ones that survived. The names they lean on are the craft's standard references: Pedro Medeiros (Celeste), Derek Yu, Slynyrd, Lucas Pope, plus open-source projects such as Emberwick and pixelcore.

Two of the borrowed lines explain the whole problem. Medeiros on why the constraint is the point: "Having few pixels to work with means that each and every one of them is very valuable… You won't be able to show everything, you just won't." And on mixed resolutions: "Every time someone mixes pixel art resolutions, an angel dies." Celeste solves it by quarantine — the interface and 3D map are high resolution, but they never share the screen with the pixel world.

The team is also honest about the limit up front: following the rules does not guarantee a beautiful game. Composition, subject and taste still do the heavy lifting. Break any rule, though, and the result looks rough. That is a much narrower and more useful promise than "AI makes good pixel art".

## The eight rules are eight failure modes

The guide is organised as one principle per common mistake, which is why it reads like field notes rather than a manifesto.

**One grid.** Pick a canvas in art pixels before anything is drawn — Celeste's 320×180, or 640×360, which Godot's docs recommend because it scales by whole numbers to common screens. Then draw every asset for that grid. Mixing sizes has a name, mixels, and it is the single most visible tell.

**Whole-number scaling, smooth camera.** Enlarge once, by 2× or 3×, with nearest-neighbour. A 2.5× scale makes some art pixels two screen pixels wide and others three, so outlines breathe as things move. Keep the camera smooth by moving the world on whole pixels and applying the leftover fraction at screen scale.

**One palette.** 16 to 64 colours, with a four-to-six-step ramp per material. Good ramps shift hue: shadows toward blue and purple, lights toward yellow. Value matters more than hue — turn the screenshot grayscale and the hero and the hazards still have to separate. Dithering softens banding, but the pattern has to move with the world or it crawls.

**One light.** Choose a direction, usually top-left, and make every asset agree. Light with a few flat clusters, not gradients. The named mistakes are worth memorising: pillow shading darkens every edge as if lit from the viewer, banding lines colours up in stair-steps that expose the grid, and a semi-transparent yellow circle is not a torch.

**Depth from layers.** Sky, far hills, near trees, play layer, foreground. Far layers are paler and slower; the play layer carries the contrast. The most common amateur error is a background as bright and busy as the platforms, and foreground art must never cover something you can stand on.

**Motion in whole pixels.** Animate frame by frame, hold key poses for weight, and never rotate or scale a sprite in code. Six to eight frames is enough for a run. Particles step down through palette colours instead of fading with transparency.

**Generated art on the grid.** Image models paint the look of pixel art without the grid: varying pixel sizes, hundreds of near-duplicate colours, soft edges. Snap each picture to its own density, take one colour per cell (the most common, never the average), reduce to the palette and make transparency hard. The warning is blunt: "AI has no idea what a pixel is."

**Rules as numbers.** Replace adjectives with a brief: canvas size, tile size, character height, palette, light direction, outline treatment, layer order, frame counts, font. "Pixel art" pulls in the model's average idea of pixel art; numbers can be checked.

![The eight principles, one tile each](/showcase/real-pixel-art-principles.jpg)

## I counted the colours

The claim I could verify without an account was the colour count, so I cropped both game panels and counted unique RGB values. The "before" panel holds 194,843 colours; the article says 197,000+. The "after" panel at its native 960×540 — which is exactly 320×180 at 3× — holds 66. The stated budget is 64; the two extra look like export artifacts along the frame edge.

That is a small thing, but it is the difference between a vibe and a spec. It also explains why the "after" reads as one image: it is one grid and one palette, not a pile of assets that happen to sit together.

The demo itself is Knight Kitten, and the link goes to Mopan's workspace, which asks for an account, so I could not test the walk cycle or the controls. Hacker News did, and did not go easy on it.

## The prompt is the deliverable

The most reusable part of the guide is the copy-paste brief, because it turns taste into constraints an agent can follow. The full version is long; the shape is what matters:

- Screen 640×360, whole-number scaling only, extra room shows more world.
- 32×32 ground tiles, hero 64 px tall, every asset drawn to that scale.
- One 32–48 colour palette, 4–6 per material, darks purple, lights yellow, nothing else anywhere.
- Light from the top left, flat patches, no gradients, no pillow shading, lamps as two or three rings.
- Outlines lighter on the lit side; none on the background.
- Sky, distant mountains, forest, hero layer, sparse foreground; farther is slower and paler.
- Frame-by-frame animation, 6–8 frames for walks, no rotated or stretched sprites.
- One pixel font, whole multiples only.
- Avoid: CRT scanlines, synthwave sunsets, neon rain, glowing mushrooms, black outlines on everything.

Then close the loop by making the agent look and measure: count the colours on screen, check that each art pixel is the same size, convert to grayscale to test readability, crop the busiest area at 1× and zoomed, and hand it to an agent that has not seen the game. One line from pixelcore is worth stealing: "The first working version is a blockout, not the deliverable."

## The skills are the shortcut

The article does not pretend the prompt alone is enough. It points at five MIT-licensed agent skills you can install with `npx skills add`: codixel (reference image to animated sprite sheet), pixel-art-studio (agent writes a script that places every pixel, then checks and fixes), pixelcore (lit, layered pixel art with its own WebGL2 engine), aseprite-ai-artist (draws inside Aseprite), and sprite-stacking (turns four views into a turnable stack of slices).

The proof is Emberwick, a platformer demo with no image files at all. Every pixel is drawn by code, on one 640×360 grid with a 72-colour palette, and its author says it was "made using Fable 5.2 and fal MCP in a day." It looks hand-made because the code follows the rules, not because the model got lucky.

![Emberwick: no image files, every pixel drawn by code](/showcase/real-pixel-art-emberwick.jpg)

## Reception: the fixed version still gets graded

The guide travelled. The Chinese post has 63.7K views and about 1,000 bookmarks, the English one landed on Hacker News, and WaytoAGI translated and reposted it on Feishu. On HN it reached 242 points and 165 comments, which is a lot of people willing to argue about pixels.

The criticism is specific enough to be useful. Commenters found subpixels in the "after" picture and a sword outline that switches between one and two pixels; one noted the demo's kitten swaps the mace between hands mid-walk cycle; another said the piece reads LLM-assisted because the string ", and" appears 56 times. The maker of Pixel Snapper, one of the tools the article cites, added that snapping alone is not enough for professional assets.

The defence is equally concrete. Non-artists said the guide finally gives them something checkable; one commenter loved Knight Kitten and wished it had 100 levels; another said the article made them learn terms like parallax and value. The fairest summary is in the thread itself: you still have to put in real effort to make a good pixel art game, with or without AI.

## Verdict

> **Use it for** a checklist before your agent draws anything: one grid, whole-number scaling, one palette, one light, layered depth, whole-pixel motion, snapped generated art, and a brief made of numbers. It will not make the game tasteful, but it stops the obvious slop.
>
> **Do not expect** the rules to survive contact with a demo. The article's own after picture still has a wobbly sword and a stray subpixel, and Hacker News found them. The rules raise the floor; they do not raise the ceiling.

The most useful habit in the piece is the last one: make the agent look, count and compare, then look again. That is also the only part that gets better with every game you ship.
