---
slug: alderford
name: Alderford
summary: Meng To 用 GPT-6.3 Astra、Muse Video 2 和 Tripo3D 花 7 天做的等距 ARPG，以及三份真正记录踩坑过程的技能文件。
category: experiment
tags: [GPT-6.3 Astra, Three.js, Tripo3D, Muse Video 2, Agent Skills, 浏览器游戏]
author: Meng To (@MengTo)
externalUrl: https://x.com/MengTo/status/2134258391199690925
publishedAt: 2026-12-20
updatedAt: 2026-12-20
facts:
  - key: author
    value: Meng To (@MengTo) · Design+Code 与 aura.build 创始人
  - key: models
    value: GPT-6.3 Astra · Muse Video 2 · Tripo3D
  - key: build time
    value: 7 天 · 单人 · 一段 90 秒视频
    highlight: true
  - key: stack
    value: Three.js + HTML5 canvas（据 12 月 18 日帖）
  - key: skills
    value: 3 个 Alderford 技能 · game-vfx · character-rig · aaa-realism-persistence
  - key: license
    value: MIT · MengTo/Skills 仓库（1.13 万星）
  - key: local test
    value: game-vfx 的 Node 检查 · 7/7 通过（2026-12-20）
  - key: playable
    value: 原帖没有试玩链接 · 仓库里没有 Alderford 模型或游戏源码
  - key: reach
    value: 11.5 万浏览 · 2300 赞 · 1700 收藏（2026-12-20）
sources:
  - title: Meng To 在 X 上的 Alderford 帖（7 天、Astra 6.3、Muse Video 2、Tripo3D）
    url: https://x.com/MengTo/status/2134258391199690925
    publisher: X
    date: 2026-12-19
  - title: Meng To 在 X 上谈 Tripo3D 角色绑定，包括蜘蛛女王的 8 条腿
    url: https://x.com/MengTo/status/2133991809546346559
    publisher: X
    date: 2026-12-18
  - title: MengTo/Skills — Alderford 游戏技能
    url: https://github.com/MengTo/Skills#alderford-game-skills
    publisher: GitHub
  - title: game-vfx SKILL.md — 从视频到 Three.js 的法术流程与导水测试
    url: https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/game-vfx/SKILL.md
    publisher: GitHub
  - title: Developers Codex — 实际跑了一遍 Alderford 游戏技能
    url: https://developerscodex.com/alderford-game-skills/
    publisher: Developers Codex
    date: 2026-12-19
cover:
  src: /showcase/alderford.jpg
---

## 推文只有三行，真正的开发记录在仓库里

2026 年 12 月 19 日，Design+Code 与 aura.build 创始人 Meng To 发了一段 90 秒的 4K 视频和三句话：他花 7 天用 Astra 6.3 做了这个等距 ARPG，法术特效从 Muse Video 2 走到 Three.js，所有角色都在 Tripo3D 里制作，技能已开源在 `github.com/MengTo/Skills#alderford-game-skills`。

README 里给游戏起的名字是 Alderford。原帖没有试玩链接、游戏仓库，也没提价格。它链接的是一次提交：三个新的 Agent 技能在 12 月 19 日 11:37 UTC 进入 MengTo/Skills，比推文早 26 分钟。

写这篇时，原帖约 11.5 万浏览、2262 赞、1732 收藏、129 条回复；仓库有 11,297 星、1,259 次 fork。这些仓库数字属于整个 Skills 合集——落地页、短片、好几个游戏——不是 Alderford 一个项目。这一点得分开看。

![1 级的 Ashwyrm 站在雨中的木桥上，旁边是溪流与小船，画面底部是 Alderford 的 HUD](/showcase/alderford.jpg)

## 截图里是一套具体的 ARPG 界面，但 90 秒仍不等于能玩

这一帧里全是玩家一眼能认出的东西：雨丝划过林间溪流，木桥横跨水面，桥边拴着小船；主角标着 Ashwyrm、Lv. 1，红蓝条都是 100/100，经验条 0/100；右上角七个圆形菜单图标，底部六个快捷栏加闪避和辅助键提示，底部中央还有一句交互提示「Inspect the crossing」。这是能读懂的界面，不是概念拼贴。12 月 18 日的另一条帖子补充说，两个 Boss 都跑在 Three.js 的 HTML5 canvas 上，用 Tripo3D 和 Blender 搭的绑定系统能把每个部位分开驱动，细到蜘蛛女王的 8 条腿。

我没法试玩。截至 12 月 20 日，原帖和 README 都没有公开链接，所以我无法评价操作手感、战斗反馈、帧率、镜头、存档，或整条游戏循环是否成立。90 秒视频证明的是画面，要证明这是游戏还得有一个能打开玩的版本。在它出现之前，把 Alderford 看作一次打光很好的开发成果展示，而不是已发布的试玩版。

## Meng To 真正学到的东西，写在三份技能里

README 说得很直接：「我花 7 天做了 Alderford，一个等距 ARPG。下面是法术、角色，以及让世界显得真实这件事背后的三套技能。」读完这三份文件，这次开发就不再像变魔术——每一份都是一串具体的失败清单。

- `game-vfx` 开篇给了一条很具体的规则：「在 Alderford 里，你可以把水铺在一群狼脚下，等最后一只踏进去，一次施法电它们一片。同一片水上的飞蛾不受影响。」整套技能要保证这种差别在静音、降低特效和正常游戏镜头下依然成立，而不只是让闪电看起来亮。
- `character-rig` 开头就提醒：「反馈里被叫作哥布林的怪物，可能是洞穴里那个拿大锤的」，然后给出一张症状诊断表：转身时胸甲漂浮、剑穿过手掌、只有上台阶时脚趾下陷、蜘蛛八条腿在地上拖、大怪的棍子还没到伤害先到、第二只敌人跟着第一只一起冻住。这些是实际做过的记录，不是泛泛的提示词。
- `aaa-realism-persistence` 最值得抄：「如果英雄被巨魔挡住了，先把这处遮挡修好，再去打磨瀑布。」关于何时停手它也写得很硬：「构建完成、工具计时结束、一张漂亮的静帧、代码行数、自己给自己打的分数，都不算合格的完成测试。」这正好戳中编程 Agent 太早宣布胜利的毛病。

这是整次发布里最有价值的部分。推文卖的是一个 7 天做出游戏的成果，仓库交出来的是那 7 天里踩过的坑。

## 「从 Muse Video 2 到 three.js」是测量式重建，不是导出按钮

这句话听起来像一条转换流水线。`references/video.md` 描述的流程要慢得多：选一个主体和与游戏镜头一致的固定视角，生成一段开头结尾都有静止段的参考视频，然后用 `ffprobe` 量时间戳，把关键点——最后一缕连着的电丝、第一次闪光、最宽扩散、衰减、最后的残留——映射到着色器的实时参数上。文档明确说要把参考视频当成动作研究；如果只有文字描述，就直接照描述搭建和测试。它还提醒，地板游动或手部变形的参考要淘汰，原视频和游戏素材不要随工作流一起发布。

所以真正的工作流是：参考视频 → 量出时间和形状笔记 → 在 Agent 协助下用 Three.js 手工搭几何、材质和光。这比「视频转代码」可信，也比推文那句话费事。这次提交里没有 Muse 视频、没有贴图序列，也没有自动的视频转着色器转换器。

## 我唯一能亲手跑的部分

我下载了 `game-vfx` 文件夹，在 Node 24.22.2 上运行了 SKILL.md 给出的两条命令：

```
node scripts/water.mjs
node --test scripts/check.test.mjs
```

`water.mjs` 返回了一次 `spring-7` 施法：直接命中 `wolf-1`，并沿水路传导到 `wolf-2`。测试文件跑了 7 条，7 条全部通过，耗时约 49 毫秒。用例覆盖了正常命中遵守拐弯与层高、墙/高度差/距离/过期会阻断路径、干地施法找不到目标，以及坏数据会明确报错而不是悄悄截断目标。

这验证了示例规则和测试脚本——是发布里一个真实但很小的部分。它不是 Alderford 的战斗系统，测试夹具只是一个玩具水洼。`character-rig` 和 `aaa-realism-persistence` 在提交里是文字检查清单，没有可运行测试。仓库里也没有 Alderford 的模型、皮肤或游戏源码。同样跑过这个辅助脚本的 Developers Codex 也得出类似划分：公开的逻辑能跑，但 7 天工期和模型归属无法独立核实。

## 证据到这里为止

| 说法 | 出处 | 需要什么才能坐实 |
| --- | --- | --- |
| 7 天做完 | Meng To 的原帖和 README | 提交历史、会话日志或延时录像 |
| 用 Astra 6.3 写代码 | Meng To 的原帖 | 提示词与会话记录 |
| 所有角色都在 Tripo3D 里制作 | Meng To 的原帖 | 实际模型与资产管线 |
| 法术特效从 Muse Video 2 走到 three.js | Meng To 的原帖加 `video.md` | 源参考片段配上实时效果和制作笔记 |
| 达到「AAA 写实」 | `aaa-realism-persistence` 技能的名字 | 在多个场景、光照和设备上验证过的可玩版本 |
| 技能包含真实项目经验 | MIT 仓库里的三份 SKILL.md | 除作者本人的测试夹具之外的独立使用记录 |

- 「AAA 写实」是这套技能的目标，不是质量认证。
- 90 秒 4K 视频是宣传片，看不出帧时间、输入延迟、加载速度，也看不出在中端笔记本上表现如何。
- 没有公开成本、token 用量或硬件配置，所以「7 天」这个数字没有预算参照。
- MIT 许可证覆盖的是技能文本和脚本，不代表 Tripo3D 模型或 Muse 视频可以免费复用。

## 结论

> **读那三份技能文件，把视频当预告片。** 如果你用编程 Agent 做 Three.js 游戏，`game-vfx`、`character-rig` 和 `aaa-realism-persistence` 是少见的、具体到能照着踩坑的现场笔记。水洼与飞蛾的规则、绑定症状表，以及「漂亮静帧不算做完」的坚持，今天就能直接拿走。
>
> **别把它说成已发售的游戏。** 这次发布没有试玩链接、没有游戏源码、也没有模型；在有人能在浏览器里打开并玩到之前，7 天工期和「AAA」标签都只能算作者自述。
