---
slug: flashlight-time-engine
name: Flashlight Time Engine
summary: OpenAI 工程师用 GPT-6.3 Astra 从零写出 C++ 游戏引擎：只有手电筒照到的地方，时间才流动——而他说，品味仍然决定结果。
category: ai
tags: [GPT-6.3 Astra, 游戏引擎, C++, 光线追踪, 物理模拟, AI 编程]
author: Justin Ankrom（@jankrom123）
externalUrl: https://x.com/jankrom123/status/2138474705061310571
publishedAt: 2027-01-01
updatedAt: 2027-01-01
facts:
  - key: author
    value: Justin Ankrom（@jankrom123）· OpenAI 工程师，前 Meta
  - key: model
    value: GPT-6.3 Astra · 从零生成 C++ 引擎与物理系统
  - key: mechanic
    value: 只有手电筒光束照到的地方，时间才前进
  - key: simulation
    value: 最多 1000 万水粒子 · 100 万+ 火焰单元 · 120 Hz 局部时间
    highlight: true
  - key: context
    value: “12 days of Astra” 第 6 天 · 错过前 3 天，承诺补完剩余 9 天
  - key: status
    value: 可玩技术演示 · 暂无目标 · 帖子里没有公开试玩链接
  - key: reception
    value: 770 万浏览 · 6.69 万赞 · 2.32 万收藏（2027-01-01）
  - key: quote reach
    value: Nozel 的西语解说帖 · 20.6 万浏览
  - key: build cost
    value: 未公开耗时与 token 花费
sources:
  - title: Justin Ankrom 在 X — I built a game where time only moves wherever I shine my flashlight
    url: https://x.com/jankrom123/status/2138474705061310571
    publisher: X
    date: 2026-12-31
  - title: Nozel（@Nozelcode）在 X — 西语拆解帖
    url: https://x.com/Nozelcode/status/2138655704365867455
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom 在 X — “game developers are going to thrive more than ever”
    url: https://x.com/jankrom123/status/2138571831590182943
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom 在 X — 他如何用参考素材和语音迭代画面与音效
    url: https://x.com/jankrom123/status/2136987218535129126
    publisher: X
    date: 2026-12-27
  - title: Justin Ankrom 在 X — “Right now, no objective”
    url: https://x.com/jankrom123/status/2138496070820745694
    publisher: X
    date: 2026-12-31
  - title: Jared Friedman 在 X — 12 days of Astra 挑战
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

## 光束就是时钟

手电筒的光扫过一片定格在灾难瞬间的海滩：巨浪卷着一个悬在空中的红色救援卡车，棕榈叶被吹得倾斜。光束照到哪里，水花就炸成飞沫，卡车开始移动；光束一移开，那一块世界又立刻静止。

这就是 Justin Ankrom 那段 54 秒演示的全部钩子。他的描述只有一句：“I built a game where time only moves wherever I shine my flashlight.” 画面像一线大作预告，所以很多人第一反应是问：这是真的吗？他的回答同时给出了规模和边界：“Yes, my game is real. Yes, it's playable. And yes, it's a tech demo.”

真正值得看的不只是“AI 写了个渲染器”，而是一个有经验的工程师如何评价自己做的 demo：哪里让他满意，哪里他承认还没解决，以及他希望别人从中看到什么。

## 他的个人判断：最爱的部分和主动承认的局限

Ankrom 最喜欢的不是粒子数或光线追踪，而是**局部时间模拟**：“Time is simulated independently across different parts of the world, down to individual water droplets and tiny pockets of fire. 120 times a second, the engine calculates how much light reaches each one and determines how fast time moves for it.”

这个选择很能说明他的品味。多数技术演示会追一个漂亮的大数字——一千万粒子、四百万面；他选的是能改变世界运行方式的机制，然后把计算精度压到一滴水。他补充说：“VERY impressed by how well the physics simulation turned out.” 这是作者自己的判断，不是宣传稿里的形容词。

他对“这不是完整游戏”也毫不回避。有人问有没有目标，他答：“Right now, no objective. Just wanted to make a cool ass world with this concept.” 这片海滩有手电筒、火焰、波浪和一条时间规则，但没有成长、剧情、多人模式，也没有“为什么还要再玩一遍”。在长帖里他说这离“有吸引力的核心循环、成长系统、剧情、多人玩法”还差得很远——但仍然“cool as shit”。

他分得清“惊艳的部分”和“困难的部分”。演示前两天他写过：“we're past the visual slop era, you just need to be creative and good at prompting. But still requires lots of iteration on gameplay loop and making it fun. The actual ‘game’ part isn't solved yet.”

## Astra 6.3 到底写了什么

按 Ankrom 的说法，GPT-6.3 Astra 用 C++ 从零写了游戏引擎和物理引擎。系统清单很长：

- 基于 GPU 的流体模拟，最多支持 1000 万水粒子。
- 超过 100 万个单元的体素化火焰模拟。
- 自研刚体动力学、植被摆动和沙地变形。
- 自研渲染管线：硬件加速光线追踪、HDR 光照、反射和折射。
- 每秒钟 120 次逐元素计算接收到的光照，再决定它的局部模拟速度。

![第一人称视角里，手电筒照向海浪和棕榈树](/showcase/flashlight-time-engine-wave.jpg)

视频前半段，手电筒照向卷起的巨浪，海水在卡车周围炸开；后半段，光束照到木筏，火焰开始蔓延。局部模拟意味着同一个画面里的不同部分可以以不同速度运行：水珠可能还停在半空，旁边的火已经烧起来。

Nozel（@Nozelcode）用西班牙语向 21 万粉丝转述了这份清单：“Astra 6.3 用 C++ 从零造出了自己的图形和物理引擎”，后面列了粒子数、光线追踪和局部时间。他的标题是“BRUTAL”，结尾说“AI 已经不只是做游戏，而是在造让游戏成为可能的引擎”。这份转述传播很广，但省掉了原作者主动附上的限定语境。

## 演示背后的判断：做它的人是谁

有条回复质疑他是否真懂代码，Ankrom 的回应很直接：“I'm an engineer at openai and was at meta before. I know how to code.”

这句话在读这个 demo 时很关键。Ankrom 不是第一次写东西、输入一句话就拿到完整游戏的人。他在 OpenAI 的 Emerging Products 工作，之前任职 Meta。他是在自己能判断输出的领域使用模型：流体看起来是否可信、光照是否成立、物理系统有没有行为异常。他的个人经验本身就是作品的一部分。

他也把这件事放在挑战活动而不是产品发布里理解。因为错过了 “12 days of Astra” 的前三天，他承诺在剩下九天每天发一个新游戏；这个手电筒 demo 是第 6 天。活动由 OpenAI 团队的 Jared Friedman 发起，给 3D 项目评奖，优胜者能拿到 8500 美元 OpenAI credits。这也解释了为什么它节奏快、形式是 demo 优先。

## 他的工作流：参考、语音、评审团和反复拉回方向

Ankrom 在另一条关于之前彩弹游戏的帖子里讲过自己的做法，方法很实在：

- **从参考素材开始。** 彩弹游戏用真实比赛的第一人称视频和照片，再补上具体细节：泥地磨损路径、地上到处是彩弹、呼吸声和队友喊报点的声音。
- **用说的，不用敲的。** 他会用语音转文字对着模型讲好几分钟：游戏应该看起来、听起来、玩起来是什么样。“AI isn't magic, it can't read your thoughts.”
- **设一个评审团。** 他睡觉前让 Codex 生成三个子代理：图形/摄影专家、物理/动画/沉浸感专家、刻薄的美术/技术总监，要求三类评审在每个维度都给 10/10 才允许停。
- **看到方向不对就早纠正。** “When you see the model going in a direction you don't like… articulate exactly what you want.” 他强调游戏不是一发入魂；没有真实参考的游戏，他会先让模型出图，找到喜欢的美术方向再往上搭。
- **承认消耗。** 他的通宵提示词就是设计来“burn through your tokens”的；至于这次手电筒 demo 花了多少 token、用了多久，他没有公开。

这也是整件事最可迁移的部分：让人惊叹的结果来自长时间语音描述、参考收集、情绪板、反复纠正和 AI 评审团，不是一条提示词。

## 他怎么看游戏开发者

热评很快变成“游戏开发者完蛋了”。Ankrom 不同意：“I actually think the exact opposite is going to happen. I think game developers are going to thrive more than ever before AND we're going to see a massive increase in the number of people building games. The overall pie is going to get a LOT bigger.”

他的理由很具体：有经验的开发者能更快试错机制，把更多时间花在玩法、世界、交互、剧情和美术方向上；原本没时间或没技能的人也能把想象变成可体验的东西。他总结成一句话，几乎可以当作这个案例的论点：“AI is a tool. creativity, taste, vision and effort still matter.”

![手电筒照向海滩上的木筏，火焰被点亮，旁边的水面依然静止](/showcase/flashlight-time-engine-fire.jpg)

## 我没能验证什么

我看完了 54 秒的视频，也读完了 Ankrom 的相关帖子，但我读到的原帖和后续回复里都没有公开试玩或仓库链接。所以我没法启动 demo，也无法在普通显卡上测试帧率，更没法验证“手电筒时间”机制连续玩几分钟是否依然成立。可玩性目前来自他本人的说法；我能确认的是视频，不是构建产物。

还有几项数字没有交代：

- **构建成本：** 这个 demo 花了多少 token、多少轮提示、多少小时，都没有说。
- **硬件：** 视频是 4K，但没写机器配置和帧率。
- **深度：** 按作者自己的说法，没有目标、成长线或重玩循环。
- **归属：** 他说引擎由模型生成，但架构、调试和性能优化里有多少来自人的指导，没有拆分。

要补上这些，需要公开可运行版本或仓库、一段代表性的提示/迭代记录、在已知显卡上的基准测试，以及一次不剪辑的完整试玩。在那之前，把它当作“一种机制和一套工作流”的展示，而不是“AI 已经解决了游戏开发难的部分”的证据。

## 结论

> **值得看，如果你…**
> 关心模型辅助游戏工具会往哪走。机制确实聪明，而最有价值的其实是 Ankrom 自己的判断：局部时钟、没有目标的 demo，以及靠参考、语音、评审团和迭代推进的流程。
>
> **别过度解读，如果你…**
> 觉得一段 54 秒视频就能证明游戏开发者要消失。作者本人说的正好相反；他诚实列出的缺口——没有目标、没有成长、没有公开构建、成本未知——才是理解它的正确边框。
