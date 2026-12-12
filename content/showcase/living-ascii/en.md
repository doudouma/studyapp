---
slug: living-ascii
name: living-ascii
summary: A still photo becomes 160,000 wind-blown strands, then a seamless ASCII loop — MIT, three.js + shaders, and a Claude Code skill.
category: experiment
tags: [Three.js, GLSL, ASCII art, Open Source, Claude Code]
author: Yusen (yusen-dev)
externalUrl: https://github.com/yusen-dev/living-ascii
publishedAt: 2026-12-12
updatedAt: 2026-12-12
facts:
  - key: author
    value: Yusen (yusen-dev)
  - key: license
    value: MIT · free
  - key: strands
    value: 160,000 per 1080×1772 frame
    highlight: true
  - key: glyphs
    value: 32 stroke glyphs · 8 angles × 4 weights · 5×7 px cells
  - key: loop
    value: 12 s · 30 fps · seamless by construction
  - key: render time
    value: ~10 min per 12 s loop at 1080 px wide
  - key: needs
    value: Node 18+ · WebGL2 browser · bundled ffmpeg
  - key: stars
    value: 391 · 13 forks (2026-12-12)
  - key: reach
    value: 220K views · 8.2K likes on X
sources:
  - title: Yarry on X — the living-ascii demo post
    url: https://x.com/aiiii498/status/2130876183000883370
    publisher: X
  - title: yusen-dev/living-ascii — source (MIT)
    url: https://github.com/yusen-dev/living-ascii
    publisher: GitHub
  - title: Codrops Discover — living-ascii
    url: https://tympanus.net/codrops/discover/living-ascii/
    publisher: Codrops
cover:
  src: /showcase/living-ascii.jpg
---

## A 13-second clip that does something ASCII filters don't

The post that made the rounds starts with a complaint: most ASCII filters just force an image into a character grid, and once they move they look stiff and dissolve into noise. Then it shows the alternative — a still photo rebuilt as roughly 160,000 strands that sway, with every ASCII stroke turning to follow the strand underneath it. From a distance it reads as a field in the wind; up close it is moving characters.

The claim is cheap to check, because the project is MIT licensed and runs locally. I cloned it, started the server, and opened the default sample at 1080×1772. The on-screen readout already says what the clip implies: 160,000 strands, wind at 51°, five-by-seven-pixel characters.

That framing is the whole idea. Most "ASCII video" tools are a post-process: sample brightness, pick a character, animate the characters. living-ascii animates a field of strands first, then draws characters on top of it. The character layer is not doing the motion — it is re-derived from the moving strands every frame.

![The same patch of grass three ways: the still, 160,000 strands, and the stroke glyphs](/showcase/living-ascii-pipeline.jpg)

## Three passes, and the photo chooses the wind

1. **Read the photo as a field.** The image is resampled to 640 px wide and baked into a texture with four channels: a heavily blurred luminance (ridges), a lightly blurred luminance (tufts), and a doubled-angle direction vector from a structure tensor. Strands run perpendicular to the luminance gradient, so the photo's own grain becomes the grain of the field.
2. **Rebuild it as strands.** About 160,000 seven-segment ribbons at 1080×1772, each carrying the colour of the patch it covered at rest.
3. **Draw characters over it.** A second pass records each strand's heading per 5×7 cell. The cell picks one of 32 stroke glyphs (8 angles × 4 weights), fitted so a given weight lights the same number of pixels at every angle. Without that, horizontal strands would read darker than diagonal ones.

The default wind is not a constant. It is the dominant direction of the photo's own texture, so the sample grass already leans at 51°, and the animation pushes it the way the photograph already points. Light works the same way: a sun swings around the image's own light direction, and a degree value can move it.

That is the difference between an image with a filter and an image with a wind direction.

## What it looks like at 1:1 — and why the phone decides

My first surprise was that at full resolution the characters are nearly illegible. A 5×7 cell in a 1080 px frame is a screen door; what you see is a coloured dot matrix, not letters. That is not a defect, it is the viewing distance the thing was designed for. Shrink the frame to phone width and the strokes merge back into grass.

The author's own verification leans on exactly that. Render two frames half a second apart, scale them to 360 px wide, and compare: if the PSNR is near 29 dB the sway is too subtle, and around 25 dB or below it reads. I ran that check on the default sample and got 20.35 dB, so the motion is unmistakable even at a width where no single character can be resolved.

In `flow` mode — the strands without the glyph layer — the same frame looks photographic. It is the strongest argument that the strands, not the filter, are doing the work.

![The ASCII layer at 1080 px wide, where one character is a 5×7 speck](/showcase/living-ascii-ascii.jpg)

The default sample is portrait, 1080×1772, which is why the shipped wallpapers are a 3840×2160 desktop cut and a 1290×2796 phone cut. Render at the size you will actually show: the glyphs are five pixels wide, and scaling them up turns the characters back into mush.

## Where it fails, visibly

The README is refreshingly blunt: buildings, faces and text work less well, because the strands smear hard outlines. I tested that with the project's own wordmark. At 1080×450 it produced 40,632 strands and the result fails in exactly the predicted way — the letter counters fill in, the edges glow, and the small caption line at the bottom collapses into a dotted smear. Legible type does not survive this pipeline.

The second limit is the workflow, not the shader. There is no hosted app. You run `npm start`, drop an image in `input/`, and drive everything through URL parameters (`img`, `wind`, `light`, `amp`, `density`, `width`, `height`, `focus`, `t`, `export`). A 12-second loop at 1080 px takes about ten minutes, and the browser tab has to stay in front the whole time while it renders frame by frame and posts PNGs to a local server that calls ffmpeg. It is a tool you leave running, not a web toy.

![The project's own wordmark through the pipeline: counters filled, caption gone](/showcase/living-ascii-text.jpg)

There is no dashboard, no preset gallery, and no way to preview your own image without editing the URL. Two community PRs — an upload dashboard and a fix so exports stop overwriting each other — were sitting unmerged as of this writing.

## The skill file is the real documentation

The most useful file in the repo is not the README. It is `SKILL.md`, which lets Claude Code do the whole job: judge whether an image suits the effect, tune wind and light, export, then verify. The checks are concrete — seamless loop via `npm run check`, motion at phone size via PSNR, colour matched per brightness band, no black specks.

It also carries a "pitfalls already solved — keep them solved" list that reads like scar tissue from earlier versions:

- MSAA extrapolating varyings slightly outside 0–1 makes `pow()` return NaN, and mipmapping spreads that into black squares.
- Any moving term that does not repeat a whole number of times per loop breaks the seam.
- Drifting noise has to use a periodic function with an integer period.
- Strokes must be fitted so every weight lights the same pixel count at every angle.
- Highlights keep their saturation and only ease toward warm cream at the very top; whitening loses the colour, boosting looks neon.
- Shadows keep thin strokes plus a glow so they read as dark colour, not black.

The single most valuable sentence in the project is the one telling the next run not to "fix" dullness by pushing exposure or stroke saturation, because that is what made earlier versions look blown out and fluorescent. That is a specific wrong turn, recorded so it does not get taken twice.

## Reception: saved as a technique

The X post did what the clip was built to do: about 220K views, 8.2K likes and 6.2K bookmarks within two days. The bookmark-to-like ratio is the interesting part — people were saving the method, not just the video. Codrops featured it on Discover, and the repo sits at 391 stars and 13 forks.

That gap between views and stars fits the shape of the project. It is a local renderer with a ten-minute loop, not a site you can try in one click.

The more telling effect is downstream reuse. Another project, paprika3d, ships living-ascii as a skill template and adds a real-time ASCII pass for 3D scenes, which suggests the method — strands first, glyphs second — travels further than the demo.

## Verdict

> **Use it for** grass, wheat, fur, hair, reeds, ink and brush strokes, wind-swept water — anything where the photograph already has a direction the wind can follow. Render at the size you will actually show it.
>
> **Skip it for** portraits, buildings, typography, UI screenshots. The pipeline eats hard edges by design, and no amount of tuning brings them back.

The cost of entry is a Node install, ten minutes per loop and a browser tab you cannot touch. What you get back is the thing most ASCII filters never have: characters attached to something that actually moves.
