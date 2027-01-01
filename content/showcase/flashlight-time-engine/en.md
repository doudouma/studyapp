---
slug: flashlight-time-engine
name: Flashlight Time Engine
summary: An OpenAI engineer built a C++ game engine with GPT-6.3 Astra where time only moves in a flashlight beam — and says taste still decides.
category: ai
tags: [GPT-6.3 Astra, Game Engine, C++, Ray Tracing, Physics Simulation, AI Coding]
author: Justin Ankrom (@jankrom123)
externalUrl: https://x.com/jankrom123/status/2138474705061310571
publishedAt: 2027-01-01
updatedAt: 2027-01-01
facts:
  - key: author
    value: Justin Ankrom (@jankrom123) · OpenAI engineer, ex-Meta
  - key: model
    value: GPT-6.3 Astra · C++ engine and physics built from scratch
  - key: mechanic
    value: Time advances only where the flashlight beam lands
  - key: simulation
    value: Up to 10M water particles · 1M+ fire cells · 120 Hz local time
    highlight: true
  - key: context
    value: Day 6 of “12 days of Astra” · missed first 3 days, promised the remaining 9
  - key: status
    value: Playable tech demo · no objective · no public build link in posts
  - key: reception
    value: 7.7M views · 66.9K likes · 23.2K bookmarks (Jan 1, 2027)
  - key: quote reach
    value: Nozel's Spanish breakdown · 206K views
  - key: build cost
    value: Build time and token spend not disclosed
sources:
  - title: Justin Ankrom on X — I built a game where time only moves wherever I shine my flashlight
    url: https://x.com/jankrom123/status/2138474705061310571
    publisher: X
    date: 2026-12-31
  - title: Nozel (@Nozelcode) on X — Spanish breakdown of the demo
    url: https://x.com/Nozelcode/status/2138655704365867455
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom on X — “game developers are going to thrive more than ever”
    url: https://x.com/jankrom123/status/2138571831590182943
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom on X — how he iterates on visual and audio references
    url: https://x.com/jankrom123/status/2136987218535129126
    publisher: X
    date: 2026-12-27
  - title: Justin Ankrom on X — “Right now, no objective”
    url: https://x.com/jankrom123/status/2138496070820745694
    publisher: X
    date: 2026-12-31
  - title: Jared Friedman on X — 12 days of Astra challenge
    url: https://x.com/snowmaker/status/2136520967828746624
    publisher: X
    date: 2026-12-25
  - title: Tao Media — Justin Ankrom Uses Astra 6.3 to Build a C++ Demo Where Flashlight Beams Control Time
    url: https://tao.media/justin-ankrom-uses-astra-6-3-to-build-a-cpp-demo-where-flashlight-beams-control-time
    publisher: Tao Media
    date: 2026-12-31
cover:
  src: /showcase/flashlight-time-engine.jpg
---

## The beam is the clock

A flashlight beam sweeps across a beach frozen mid-disaster: a huge wave curls over a red rescue truck suspended in the air, palm leaves bent behind it. Where the light lands, water explodes into droplets and the truck starts moving. Where the light leaves, the world goes still again.

That is the whole hook of Justin Ankrom's 54-second demo. His description is one sentence: “I built a game where time only moves wherever I shine my flashlight.” The clip looks like a high-end game trailer, which is why so many people's first reaction was to ask whether it was real. His answer is unusually specific about both the scale and the limits: “Yes, my game is real. Yes, it's playable. And yes, it's a tech demo.”

The interesting part is not just that an AI model wrote a renderer. It is how an experienced engineer describes what he found impressive, what he still thinks is unsolved, and what he wants the rest of us to take from it.

## His personal verdict: one feature he loves, one limitation he admits

Ankrom's favorite part is not the water count or the ray tracing. It is the **local time simulation**: “Time is simulated independently across different parts of the world, down to individual water droplets and tiny pockets of fire. 120 times a second, the engine calculates how much light reaches each one and determines how fast time moves for it.”

That choice reveals his taste. Most technical demos chase a single big number — ten million particles, four million polygons. Ankrom chooses the mechanic that changes how the world behaves, then measures it at the scale of a droplet. “VERY impressed by how well the physics simulation turned out,” he adds. That is a maker's judgment, not a press-release bullet.

He is equally direct about what the demo is not. Asked if there is a goal, he replies: “Right now, no objective. Just wanted to make a cool ass world with this concept.” The demo has a beach, a raft fire, a flashlight and a time rule; it does not have progression, story, multiplayer, or a reason to keep playing. In his longer post he calls it “nowhere near a fully fleshed out game with a compelling gameplay loop” — and still says it is cool.

He can also tell the difference between the impressive part and the hard part. Two days before the demo he wrote: “we're past the visual slop era, you just need to be creative and good at prompting. But still requires lots of iteration on gameplay loop and making it fun. The actual ‘game’ part isn't solved yet.”

## What Astra 6.3 actually built

According to Ankrom, GPT-6.3 Astra wrote both the game engine and the physics engine from scratch in C++. The list of systems is long:

- GPU-based fluid simulation supporting up to 10 million water particles.
- Volumetric fire simulated across more than a million cells.
- Custom rigid-body dynamics, foliage motion, and sand deformation.
- A custom rendering pipeline with hardware-accelerated ray tracing, HDR lighting, reflections, and refraction.
- A per-element light lookup running 120 times per second to set local simulation speed.

![A palm tree and a wave seen from first person as the flashlight beam hits the water](/showcase/flashlight-time-engine-wave.jpg)

In the video, the flashlight is pointed at a curling wave and the water breaks into spray around the truck; later, the same beam is turned on a raft, letting fire grow and spread across it. Small pocket simulations mean different parts of the same scene can run at different speeds — water droplets can stay frozen while nearby flames climb.

That matches the pitch Nozel (@Nozelcode) amplified in Spanish to his 213K followers: “Astra 6.3 has built its own graphics and physics engine from scratch in C++,” followed by the particle counts, ray tracing, and local time. Nozel's version frames it as “BRUTAL” and ends with “AI is no longer only making video games, it is building the engines that make them possible.” He leaves out the wear-it-cautiously context the original author supplied.

## The judgment behind the demo: who actually built it

One reply doubted whether the maker could really understand the code. Ankrom's answer was blunt: “I'm an engineer at openai and was at meta before. I know how to code.”

That matters when reading the demo. Ankrom is not a first-time builder who typed one sentence and received a finished game. He works on Emerging Products at OpenAI and previously worked at Meta. He is using the model in a domain where he can judge the output: whether the fluid looks plausible, whether the lighting reads, whether a physics system is behaving. His personal experience is part of the artifact.

He also frames the work as a challenge project rather than a product launch. After missing the first three days of the “12 days of Astra” challenge, he promised a new game for each of the remaining nine days. This flashlight demo is day six. The challenge, announced by Jared Friedman with the OpenAI team, offered $8,500 in OpenAI credits to top 3D submissions. That context explains the speed and the demo-first format.

## His workflow: references, voice, critics, and lots of steering

Ankrom has described how he builds these projects in a separate thread about an earlier paintball game. His method is practical and unglamorous:

- **Start from references.** For the paintball game he fed the model first-person footage and photos from real matches, then described specific physical details: muddy paths, paintballs on the ground, sounds of breathing and players shouting comms.
- **Talk instead of typing.** He says he spends several minutes “rambling to the model in voice to text” about exactly how the game should look, feel, and sound. “AI isn't magic, it can't read your thoughts.”
- **Use a council of critics.** In his night-long Codex prompt he instructs the model to spawn three subagents — a graphics/cinematography specialist, a physics/animation/immersion specialist, and a brutal creative/technical director — and keep iterating until all three give 10/10 scores on each category.
- **Steer early and often.** “When you see the model going in a direction you don't like… articulate exactly what you want.” He stresses that the game was not a one-shot. For games without real-world references, he first generates images until he gets an aesthetic he likes, then anchors the build around it.
- **Be honest about the cost.** His night-long prompt is designed to “burn through your tokens.” He has not published the token cost or build time for the flashlight demo, and he says production-quality game loops still require substantial iteration.

That workflow is the most transferable part of the story. The impressive output came from long voice notes, reference gathering, image mood boards, repeated steering, and critics — not from a single prompt.

## His view on game developers

The viral reactions quickly turned into “game developers are cooked.” Ankrom rejects that framing: “I actually think the exact opposite is going to happen. I think game developers are going to thrive more than ever before AND we're going to see a massive increase in the number of people building games. The overall pie is going to get a LOT bigger.”

His reasoning is specific. Experienced developers will be able to prototype mechanics faster and spend more time on gameplay, world-building, player interaction, story, and art direction. People who previously lacked the time or skills can bring their imagination to life. His summary line is almost a thesis for this showcase: “AI is a tool. creativity, taste, vision and effort still matter.”

![The flashlight beam sets fire to a raft on the beach while the water stays frozen nearby](/showcase/flashlight-time-engine-fire.jpg)

## What I could not verify

I watched the 54-second clip and read Ankrom's threads, but there is no public build or repository linked in the original post or the follow-ups I read. So I could not launch the demo, check the frame rate on a normal GPU, or test whether the flashlight-time mechanic holds up when played for more than a few seconds. His claim that it is playable comes from him; I can confirm the video, not the build.

Several numbers also remain unclosed:

- **Build cost:** no token spend, prompt count, or hours for this demo.
- **Hardware:** the video is 4K, but the machine and frame rate are not stated.
- **Depth:** it has no objective, progression, or replay loop by his own admission.
- **Attribution:** the model wrote the engine by his account, but how much of the architecture, debugging, and performance tuning came from human steering is not broken out.

To settle those, I would want a public build or repo, a representative prompt/iteration transcript, a benchmark on a known GPU, and a longer uncut play session. Until then, treat the clip as a demonstration of a mechanic and a workflow, not evidence that AI has replaced the hard parts of game development.

## Verdict

> **Watch it if…**
> You care about where model-assisted game tooling is heading. The mechanic is genuinely clever, and the most useful part is Ankrom's own commentary: local clocks, a demo with no goal, and a workflow built on references, voice notes, critics, and iteration.
>
> **Don't over-read it if…**
> You think a 54-second clip proves the end of game developers. The author says the opposite, and his own honest list of missing pieces — no objective, no progression, no public build, unknown cost — is the right frame for it.
