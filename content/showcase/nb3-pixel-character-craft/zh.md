---
slug: nb3-pixel-character-craft
name: Nano Banana 3 Pixel Character Craft
summary: 把 Nano Banana 3 的角色改人设、盖到 CC0 双骨骼 IK 灰模上，再用 Python 无损抽格并自动镜像成游戏能直接用的像素精灵表。
category: tools
tags: [Agent Skill, 像素画, 游戏开发, Nano Banana 3, CC0, 精灵表]
author: cayden970207 · Pixel Barista
externalUrl: https://github.com/cayden970207/nb3-pixel-character-craft
publishedAt: 2026-12-18
updatedAt: 2026-12-18
facts:
  - key: author
    value: cayden970207 · Pixel Barista
  - key: version
    value: V2（v2.0.1）· 2026 年 12 月 14–16 日发布
  - key: license
    value: 美术与灰模 CC0 1.0 · 代码与文档 MIT
  - key: assets
    value: 12 张 Style Starter · 5 档身材 · 14 套 NPC 动作骨架
  - key: frames
    value: 28 张灰模表 · 1,184 帧 · 作者称 0 裁切
  - key: calls
    value: 横版 side2 仅 1 次生图 · topdown4 3 次 · iso8 5 次
    highlight: true
  - key: tools
    value: 5 个 Python 命令行工具（uv + Pillow + NumPy）+ 本地 WASD 预览器
  - key: stars
    value: 1,088 star · 126 fork · 上线第 5 天（2026-12-18）
sources:
  - title: cayden970207/nb3-pixel-character-craft — 代码仓库
    url: https://github.com/cayden970207/nb3-pixel-character-craft
    publisher: GitHub
  - title: Pixel Barista — 像素游戏创作合集
    url: https://github.com/cayden970207/pixel-barista
    publisher: GitHub
  - title: nb3-pixel-scene-craft — 配套等距场景 Skill
    url: https://github.com/cayden970207/nb3-pixel-scene-craft
    publisher: GitHub
  - title: pixel-water-and-25d-layers — 配套水面与 2.5D 图层
    url: https://github.com/cayden970207/pixel-water-and-25d-layers
    publisher: GitHub
  - title: Issue #2 — 用 cozy_48 母版做 SRPG 原型
    url: https://github.com/cayden970207/nb3-pixel-character-craft/issues/2
    publisher: GitHub
  - title: PR #1 — 修复精灵表 QC 的缺帧崩溃与头部漂移
    url: https://github.com/cayden970207/nb3-pixel-character-craft/pull/1
    publisher: GitHub
cover:
  src: /showcase/nb3-pixel-character-craft.jpg
---

## 第一张图不是宣传片，而是一张 3 × 4 实测矩阵

仓库在 2026 年 12 月 13 日凌晨 3 点建库，五天后拿到 1,088 星、126 个 fork。README 第一屏没有放滤镜宣传图，而是一张 3 种画风 × 4 档身材的 12 格矩阵：每格都是从 8 帧行走条里抽出来的一帧，旁边标着实测身高和一个「泄漏率」——抠掉品红背景后，原背景色残留在像素里的百分比。

`nb3-pixel-character-craft` 是给 Nano Banana 3 用的 Agent Skill。它做的事很朴素：不去求模型「画得像像素」，而是把流程拆成——挑一张内置 Style Starter 母版 → 用 NB3 一句话改人设 → 把角色盖到 CC0 的双骨骼 IK 灰模上 → 用 Python 无损抽格、自动镜像、拼成引擎能直接吃的精灵表。

![3 大画风 × 4 档精致度的 12 格实测矩阵，每一格都来自 8 帧行走条](/showcase/nb3-pixel-matrix.png)

## 它真正卖的，是灰模和一把尺子

图像模型做精灵表最不擅长的是一致性：让它画八帧走路，往往得到八个不同的头、八种分辨率，以及糊逼代替像素硬边的过渡。这个 Skill 绕开的办法，是在动画环节尽量不给模型发挥空间。

灰模是程序生成的灰阶人物，用解析式双骨骼 IK 步态引擎驱动，四肢用四种灰度编码，方便模型分清左右手。角色本身只在 `1:1` 参考图里定一次造型，然后套到预先摆好的姿势上。`SKILL.md` 里的约束都是数字：2K 下每个虚拟像素块至少对应 10 个真实像素；`iso8` 和 `topdown4` 用单张 `4:3 2×4` 卡；横版用 `16:9 1×4` 卡；每一档身材有独立的脸部细节预算，而不是把一个骨架盲目缩放。

五档身材对应常见的独立游戏参考：`chibi_32`（宝可梦 GBA/DS、缩小帽）、`cozy_48`（星露谷、东方）、`studio_64`（星海、Witchbrook）、`heroic_128`（火焰纹章、八方旅人 HD），以及 V2 新增的 `side_chibi_64`（冒险岛风横版）。12 张母版覆盖日系都市、中华武侠、西方奇幻三种画风 × 四档身材，省去了拿纯文本提示词硬碰运气的过程。

![四档身材踩着各自的 CC0 灰模原地行走](/showcase/nb3-pixel-archetypes.gif)

美术资产与灰模全部 CC0 1.0 释放；五个 Python 脚本、本地预览器和文档是 MIT。脚本用 `uv run --with pillow --with numpy` 零配置运行。预览器只需 `python3 -m http.server 8899`：一个本地网页，支持整数倍像素缩放、等距八方向罗盘检查，还有一个小型 WASD 庭院沙盒。

![12 张内置 Style Starter：四档身材 × 三种画风](/showcase/nb3-pixel-starters.png)

## V2 的主赌注：横版角色只画一次

V2 最大的变化是 `side2` 横版视角。它把头身解耦：24° 的 3/4 脸保留两只高光眼睛，身体却是平直的 72° 横版侧身，鞋底钉在 `y = 58–59`。过渡帧把身体抬高一个整数像素，并让两只手都探出头发和衣服轮廓，这样长卷发或深色卫衣不会把前手吞掉。推荐的播放速度是每帧 `180ms`。

更关键的是省调用：一组完整的左右双向行走，只需要 **1 次** NB3 `16:9 1×4` 生图。只生成朝右的条，朝左自动镜像。参考图一次，循环一次，就是全部成本。

抽格器也跟着重写了。`--auto-pitch` 用梯度自相关自动测出 NB3 实际渲染出的虚拟像素块大小（README 里列出 6.99×、7.15×、8.39× 这些真实观测值），再用逐格钳制防止蓬松卷发串到邻帧，接着处理封闭的品红孔洞，最后对最外圈黑/暖描边做 JPEG 去溢色。作者给三种截然不同的发型公布的指标是：泄漏 0.00%，头部像素闪动低于 1%。

![三个 side2 角色——长卷发、卫衣、爆炸卷——共用同一个画风母版](/showcase/nb3-pixel-side2-trio.gif)

![同一组三个 side2 角色的逐帧拆解：四帧脚底都落在同一条地线上](/showcase/nb3-pixel-side2-frames.png)

## 从校园少女母版到赛博黑客，只需要一句话

端到端案例的说服力在于中间文件全都提交在仓库里。拿 `studio_64` 日系都市母版（59px 针织开衫加酒红围巾的少女），用一段提示词改成电光青赛博黑客（`ref1`，泄漏 0.10%），再套上 `iso8` 灰模抽出 8 帧行走（泄漏 0.04%）。`CASE_META.json` 记录整条链路用了 3 次 NB3 调用。

等距八方向只生成五个基准朝向（`S, SE, E, NE, N`），`assemble_sheet.py` 镜像出 `NW`、`W`、`SW`，省下 37.5% 生图成本。俯视四向更省：只画 `S, E, N`，左向由右向镜像。代价也藏在里面——角色身上任何不对称的东西（持剑的手、刘海分缝、衣服上的字）在镜像行里都会翻面。

![母版 → 一句话改赛博朋克 → 套上 IK 灰模 → 8 帧行走](/showcase/nb3-pixel-cyberpunk-story.png)

![从同一条流水线抽出来的赛博黑客行走循环](/showcase/nb3-pixel-cyberpunk.gif)

![八个等距方向：五条生成、三条镜像](/showcase/nb3-pixel-iso8.gif)

![完整俯视四向套件，以及可玩的 WASD 庭院演示](/showcase/nb3-pixel-topdown.gif)

## 十四套日常动作，故意不画家具

第二个资产库是为 NPC 准备的：14 套 `studio_64` 通用日常动作骨架——床上睡觉、趴桌打盹、聊天、争吵、欢呼、坐着喝茶、端碗吃饭、站着吃串、受惊、叹气、作揖、招手、伸懒腰、拍手。每套是 2 向或 4 向、4 帧循环，花费 1–2 次 NB3 调用。

真正让它好用的是 `propScope` 规则：标成 `none` 的动作里绝对不能出现任何家具；标成 `handheld` 的动作只能画手里那杯茶或那只碗，绝不能画桌椅。这样精灵可以插进游戏里按 Y 轴排序的桌椅后面，而不是被迫为了一个动作把整间茶馆都画进去。

![仙侠 studio_64 标杆成品与通用日常动作在东南 / 西南 / 东北 / 西北四向的印制效果](/showcase/nb3-pixel-actions.png)

## 仓库里最值得看的，其实是提交记录

整件事在不到五天里发生，版本号也乱得很真实。仅 12 月 13 日一天：03:00 发 v1.0；04:06 修 `studio_64` 尺寸；04:49 加刚性头/帽稳定器；12:49 换成 `2×4` 单张卡格式；14:13 修 1:1 比例对齐。14 日先补自然摆臂，接着直接把 V2 的 `side2` 套件和 auto-pitch 抽格器推上来。16 日的 v2.0.1 把头部收紧到「水平零晃动」，并给正面/背面补了对称的一像素手臂与大腿内侧接缝。

Issue 区很小也很具体。LeCod101 的 PR #1「修复精灵表 QC 的缺帧崩溃与头部漂移」还开着；Issue #2 是有人道谢，说已经在用 `cozy_48` 母版做 SRPG 原型；Issue #3 只有一句「像素游戏角色」。一个上线五天、过千星的仓库，只有三个 issue 和一个待合并 PR，看起来更像作者一个人在高速迭代，还没形成贡献者社区。

## 哪些地方别信得太满

- 矩阵自己也承认异常值。`MATRIX_META.json` 里，`heroic_128` 的仙侠与西方奇幻样本泄漏率分别是 3.66% 和 3.75%，而其余绝大多数格子在 0.00%–0.42% 之间。README 的「0.00% 泄漏」针对的是点名的 side2 案例，不是仓库里每一张图。
- 「100% 洁净室、零裁切」是作者自检。CC0/MIT 双许可写得很清楚，但帧数、泄漏率这些数字都是自报，没有第三方基准复验。
- 它仍然要消费 Nano Banana 3。Mode B（零 API 网页中转）可以手动去 Gemini / Flow / AI Studio 出图再把文件丢回 `raw/`，但比自动模式麻烦不少。
- 自动镜像只是省预算的技巧，不是万能定律。不对称设计能被正确翻转；依赖左右手势的角色可能还是得两边都生成。
- 它导出的是精灵表，不是游戏。导入文档给了 Godot 4 / Unity / Phaser 3 / RPG Maker 的脚底锚点与帧率，但场景、水面和玩法图层在另外两个配套仓库里。

## 结论

> **适合**已经在用 Nano Banana 3、想要一套可复现且有真实数字可查的精灵流水线的独立开发者：一张画风参考、CC0 的 IK 灰模、无损抽格和诚实的 QC 字段。最值得直接复用的是 `side2` 的一次调用循环，以及那 14 套日常动作。
>
> **别指望**它是一个成品角色系统。仓库给的是很硬的尺子和整理好的素材库，角色仍要你自己挑、试点方向仍要你自己确认，镜像不对称的问题也要你自己接受。正式批量生成前，先拿你选的那档身材验证一遍泄漏数字，再决定要不要相信封面上的大字。

想试的话，把仓库 `git clone` 进 `.agents/skills/`，用 `python3 -m http.server` 打开 `viewer/index.html`，先跑一个试点方向，再花钱生成完整的八向精灵表。
