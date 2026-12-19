---
slug: astra-snowboarding
name: Astra Snowboarding
summary: "Leo's 12-hour GPT-6.3 Astra experiment: a browser downhill snowboarding game with no engine, shown only in a 38-second clip."
category: experiment
tags: [GPT-6.3 Astra, Three.js, Browser Game, Vibe Coding, Snowboarding]
author: Leo (@Leo_Elory)
externalUrl: https://x.com/Leo_Elory/status/2134018037150023849
publishedAt: 2026-12-18
updatedAt: 2026-12-19
facts:
  - key: author
    value: Leo (@Leo_Elory) · building @EloryAI
  - key: models
    value: GPT-6.3 Astra
  - key: build time
    value: 12 hours · solo · no game engine
    highlight: true
  - key: stack
    value: Browser + Three.js (reported) · plain code
  - key: session cost
    value: ~20% of a week's allowance on a $100 plan (~$5) · author's estimate
  - key: shown
    value: 38-second clip · 1920×1080
  - key: playable
    value: No public build yet (2026-12-19)
  - key: reach
    value: 2.3M views · 3.7K likes · 1.5K bookmarks (2026-12-19)
sources:
  - title: Leo on X — the snowboarding post
    url: https://x.com/Leo_Elory/status/2134018037150023849
    publisher: X
  - title: Leo on X — "building a platform where I will host all my games"
    url: https://x.com/Leo_Elory/status/2134088737722445972
    publisher: X
  - title: VibeGamer — Leo's 12-Hour Astra 6.3 Downhill Snowboarding Demo in Three.js
    url: https://vibegamer.io/blog/leo-elory-astra-6-3-snowboarding-demo
    publisher: VibeGamer
cover:
  src: /showcase/astra-snowboarding.jpg
---

## Leo spent 12 hours asking Astra for one downhill run

On December 18, 2026, Leo (@Leo_Elory) — a developer whose bio says "building @EloryAI" — posted a 38-second clip with four lines of text: he asked GPT-6.3 Astra to build him a downhill snowboarding game. It took 12 hours of work. No game engine, just code. It runs in the browser.

That is the entire public record so far: a caption, a clip, and no link to play it. The video opens on an orange-jacketed rider leaning into a powder turn on a snow-covered ridge, jagged alpine peaks and a low golden sun behind him. It is a good-looking frame. It is not yet a game you can touch.

![An orange-jacketed snowboarder carving down an alpine ridge under a low sun](/showcase/astra-snowboarding.jpg)

## What 38 seconds can and cannot tell you

From the clip alone, the downhill motion looks continuous: the rider carves repeatedly, throws a spray of snow and holds the line towards the ridge. What the clip cannot show is everything that makes a game a game — a start screen, a scoring loop, how crashes feel, how controls respond, whether a course is hand-built or generated, or how the frame rate holds up on a normal laptop.

I could not play it myself; as of December 19, 2026 there is no public build. So this is the author's report and a video, not a playtest. The most honest way to read it is as a build log with a trailer attached.

## The number that makes the post worth reading

In the replies, Leo estimated that the 12-hour session used about 20% of the weekly allowance on his $100 subscription — roughly $5 in subscription terms, or around $200 if billed as raw API credits, according to VibeGamer's write-up. That is the author's own accounting, not an invoice, and it has not been checked.

It is still the most useful detail in the thread, because it turns "12 hours" into something another solo builder can compare against. Time without cost hides the real constraint of agentic coding: a browser game in a day is less impressive if it silently drains a month of quota.

| Claim | Where it comes from | What would settle it |
| --- | --- | --- |
| 12 hours of work | Leo's original post | Session logs, commits or a time-lapse |
| No game engine, just code | Leo's original post | Source code or a build inspection |
| Built with Three.js | VibeGamer coverage, not the post | Source code |
| ~20% of weekly allowance | Leo in replies, via VibeGamer | Usage dashboard or receipt |
| Runs in the browser | Leo's post plus 1080p clip | A playable link, tested on desktop and phone |

## "No engine" is the claim to poke at

If the caption is accurate, there is no Unity or Godot editor project behind this — just browser code and a renderer, which VibeGamer identifies as Three.js. That is a meaningful choice for a solo prototype: a plain web bundle can be opened from a URL, shared with a friend and loaded on any machine with a browser, without an export pipeline.

It also makes the phrase easy to over-read. "No game engine" is not the same as "no libraries" or "everything from scratch". Without the source or the prompt, there is no way to tell how much of the mountain, lighting and rider is procedural, how much is a shader trick, or how much asset preparation sits behind the video. The claim is plausible; it is not yet verifiable.

## Then the internet asked for a link

The post travelled much further than Leo's account, which had 1,530 followers when checked. By December 19 — roughly 16 hours after posting — X showed about 2.3 million views, 3,696 likes, 183 reposts, 1,483 bookmarks and 314 replies, with another 107 quote posts. The replies were dominated by one request: where do I play it?

Leo's answer went up about five hours after the original post: "A lot of people are asking for a link to play it. I'm building a platform where I will host all my games from. Follow @EloryAI." That follow-up collected another 83K views and 94 likes. It is a very 2026 sequence — the demo gets the audience, then a hosting platform is announced to catch it. The gap between the viral clip and the missing build is the actual story.

## Where the enthusiasm should stop

- There is no playable link, repository, prompt or credit list in the original post. Everything technical beyond "browser + code" comes from secondary coverage or replies.
- A 38-second highlight clip is not evidence of a full game loop. It shows one stretch of downhill riding, not progression, scoring, failure or replayability.
- The cost figure is an estimate the author gave in replies, rounded by a third-party write-up. Treat it as an anchor, not a benchmark.
- The promised @EloryAI hosting platform was not live at the time of writing, so "will host all my games" is a stated plan rather than a shipped feature.

## Verdict

> **Watch it if** you follow what one person can ship in a working day with a frontier coding model, and you care about the unglamorous part: quota consumed, iteration count, and whether a demo becomes something playable.
>
> **Don't file it as** "Astra built a full snowboarding game in 12 hours." It is a 12-hour browser experiment shown in 38 seconds, with no playable build at the time of writing. The interesting thing is the workflow and the cost transparency around it — not a finished game you can compare feature by feature.
