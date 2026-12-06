---
slug: ai-game-studio-stack
name: 20 个仓库，一套免费的 AI 游戏工作室
summary: Leo 的 20 个 AI 游戏开源仓库，我按「现在卡在哪一步」重排了一遍：今天真会装的 5 个、装完只会拖慢 Agent 的 4 个，还有真正改变产出的 2 个。
category: resource
tags: [AI 游戏, 开源清单, Claude Code, MCP, 独立游戏, Three.js]
publishedAt: 2026-12-04
updatedAt: 2026-12-06
author: Leo（@double_burger_2）
externalUrl: https://x.com/double_burger_2/status/2128762823241277481
facts:
  - key: repos
    value: 20 个仓库 · 4 个环节
  - key: shortlist
    value: 今天真会装的是 5 个
    highlight: true
  - key: stars
    value: 12 月 6 日合计约 58 万星（含引擎）
  - key: licenses
    value: MIT 与 Apache-2.0 为主，一个 GPL-3.0
  - key: agent
    value: Claude Code · Codex · Antigravity
  - key: author
    value: Leo（@double_burger_2）
  - key: reach
    value: 两天 4.7k 赞 · 397 次转发 · 32.9 万浏览
sources:
  - title: Leo on X — 20 个仓库的原帖
    url: https://x.com/double_burger_2/status/2128762823241277481
    publisher: X
    date: 2026-12-04
  - title: Donchitos/Claude-Code-Game-Studios — 49 个岗位 Agent、75 套 Skill（MIT）
    url: https://github.com/Donchitos/Claude-Code-Game-Studios
    publisher: GitHub
  - title: microsoft/playwright — 浏览器自动化（Apache-2.0）
    url: https://github.com/microsoft/playwright
    publisher: GitHub
  - title: ahujasid/mcp-for-blender — Blender 桥接（GPL-3.0）
    url: https://github.com/ahujasid/mcp-for-blender
    publisher: GitHub
  - title: majidmanzarpour/threejs-game-skills — 10 套网页游戏 Skill（MIT）
    url: https://github.com/majidmanzarpour/threejs-game-skills
    publisher: GitHub
  - title: patch-gg/pixelfx — 244 种纯代码特效（MIT）
    url: https://github.com/patch-gg/pixelfx
    publisher: GitHub
  - title: ACE-Music/ACE-Step-1.5 — 本地音乐生成（MIT）
    url: https://github.com/ACE-Music/ACE-Step-1.5
    publisher: GitHub
  - title: microsoft/TRELLIS.2 — 40 亿参数图生 3D（MIT）
    url: https://github.com/microsoft/TRELLIS.2
    publisher: GitHub
  - title: rehan-remade/universal-modder — Agent 驱动的游戏 Mod（MIT）
    url: https://github.com/rehan-remade/universal-modder
    publisher: GitHub
cover:
  src: /showcase/ai-game-studio-stack.jpg
---

## 这是一份好菜单，不是一份安装计划

Leo 的原帖写得很扎实。20 个仓库逐个给了星数、能力边界和适用场景，比大多数「AI 游戏开发」的清单更有判断。

但清单是菜单。你要是照单全装，得到的不是一间工作室，是一个更慢的 Agent 和一排再也不会打开的文件夹。

我这么说是踩过的：每多接一个 MCP、每多装一套 Skill，模型在工具选择上就多分一点注意力；每个因为 README 比当前问题好看而收藏的仓库，最后都躺在收藏夹里。一个下午装完 20 个仓库，是相当贵的「准备感」。

所以我没按它们的分类读，而是按我做到一半时真正会问的那句话重排：现在到底卡在哪一步？

大家都有引擎。卡住的地方通常更具体——Agent 能读代码，但看不见视口；游戏能跑，但改完下一版没人能证明它还能跑；美术全是灰盒；音乐是十二秒的循环；Mod 的点子需要一台你舍得弄坏的机器。

这么一换，20 个仓库变成 5 个决定。

## 按失败点排，不按星数排

| 卡在哪 | 先拿哪个 | 为什么是它 |
| --- | --- | --- |
| Agent 碰不到编辑器 | 你所用引擎的 MCP 桥接 | 它改变的是模型「能看见、能动手」的范围，不是知识量 |
| 没法证明 build 还能跑 | Playwright | 截图和控制台报错，把「我看着没问题」换成证据 |
| 满屏都是灰盒子 | Blender MCP，再是 Blender Skills | 桥接给手，Skill 给流程，顺序反了没用 |
| 没音乐、没打击感 | ACE-Step 1.5 和 pixelfx | 都本地、都免费，也恰好是个人项目最常跳过的两步 |
| Agent 写的游戏代码很套路 | 一套对口的 Skill 包 | 六套带路由的包会抢同一段上下文 |
| 想给现成 PC 游戏做 Mod | Universal Modder | 全清单唯一会碰你「没写的软件」的东西 |

## 今天真会装的 5 个

### Playwright 是整份清单里最值钱的，偏偏不是游戏工具

站上写过的 Cinderwatch 就是论据。那个单文件塔防的仓库里带了一套 headless Chrome 驱动——`wait`、`shot`、`eval`、`click`、`move`、`key`，还有手机模拟——外加一个绑定 seed 的固定 1/60 秒录制器，URL 参数能复现 `seed`、`biome`、`level`、`k`、`ff`、`fps`。这不是为了测试而测试，这是让单文件游戏能迭代：不必每改一次，人肉重玩前三分钟。

大多数周末项目停在「我机器上能跑」。Playwright 是把终点线往前挪的最便宜办法：打开页面、等三秒、截图、控制台报错就失败、两帧对比。不需要一套测试框架的信仰，只需要一个脚本告诉你画布不是黑的。

它也是这份清单里最抗模型升级的一项。截图不会过期。

### Blender MCP，然后才是 Blender Skills

3.7 万星，GPL-3.0，这个清单的三维角落里用得最多的桥。它让 Agent 直接搭场景、调材质和灯、导出资产，而不是写完一段 `bpy` 然后祈祷。

94 条 Blender Skills 要在桥接通了之后才有意义。在那之前，它只是一份「Agent 没法参与的那场对话」的词汇表。

许可证留一句：自己用 GPL-3.0 没问题；如果你要把包含它的东西打包分发，值得再看一眼。

### Three.js Game Skills，因为这个站发的是链接

10 套网页 3D Skill，一份武器与魔法特效起步包，自动试玩脚本，原生适配 Claude Code、Codex 和 Antigravity。它跟我们做的单文件浏览器游戏最贴，其中真正省时间的是那份特效起步包。

如果你的目标是微信小游戏，换成 DSH Game Studio 更合适。「4 MB 以内」不是脚注，是硬约束——这个数字直接决定你能用什么美术。

### pixelfx 是被星数埋掉的那个

244 种特效，每一种都是一小段代码，能导出成连续动画帧。在单文件构建里，代码特效是确定的、体积小的、好调的；一张爆炸序列图恰好三样都不占。它自带的 Claude Code Skill 还能让 Agent 边画边看图精修，在「做美术」这一步里塞进一个小反馈环。

如果这 20 个只能留一个，我留它。

### ACE-Step 1.5 是所有人都跳过的那一步

4 GB 显存以内、本地、免费、不限次，支持 Mac。音乐和循环是个人项目停下来的地方，不是开始的地方。有了它，「回头再配乐」从一句空话变成十分钟的活。

这就是整套安装：一套对口引擎的 Skill、一个管资产的桥、一个特效库、一个音乐模型、一个每晚跑 build 的浏览器驱动。5 个仓库，各管一件事，剩下 15 个留在收藏夹里。

## 今天不会装的 4 个

**Claude Code Game Studios**（4.2 万星，MIT）。49 个岗位 Agent、75 套流程 Skill。我一个人做游戏只需要三个角色：一个跟我吵策划的、一个写代码的、一个专门弄坏 build 的。49 个职位是一份只会打开一次的提示词菜单。

**Awesome GameDev Agent Skills**（1.35 万星，79 套 Skill，12 个引擎）。广度是杠杆的反面。一个替你挑 Skill 的路由器，解决的问题你根本没有——你清楚自己在用哪个引擎。装那个引擎的包就够了。

**TRELLIS.2**（1.34 万星，MIT，40 亿参数）。图生 3D 做道具是真好用；做带骨骼的角色是错的工具，而且它是一笔显卡承诺。仓库最后一次推送停在 2026 年 7 月，在这个领域已经算旧了。

**Universal Modder**（1 万星）。把 Agent 指向你装好的 PC 游戏，读代码、写 Mod、再进真实游戏里测试。它是最酷的一项，也是影响半径最大的一项：反作弊、存档、你没写过的软件。用一台备用机，或者别用。

## 它判断对的地方

Leo 的切入比大多数「AI 游戏开发」帖准：差距在流程、引擎操控、美术和试玩。这个判断是对的，清单也是按它组织的。

引擎那一节还对在一个不显眼的地方：纯文本工程文件才让引擎对 Agent 友好。Godot 的场景和脚本都是文本；three.js 就是一个文件；Unity 和 Unreal 是二进制工程上面盖一层文本。想让 Agent 读得懂工程，先选那个让它读得懂的引擎。

站上这几条案例正好落在清单的两端。Cinderwatch 把 1.11 MB 的单文件、零外部资源和固定 seed 的录制器放在同一个 build 里，证明自动验收不是锦上添花；AI Fishing Game 用 Blender MCP 加 Godot 走通另一条路，代价是 Claude Max 套餐几天就撞上限，只能让 Codex 接力。两条路最后指向同一件事：先接上那一步，再谈装了多少。

## 清单没告诉你的

- **星数是分发量，不是适配度。** 12 万星的引擎，对你的问题不一定比 3 千星的 Skill 包有用。数字还变得快：OhMyGame 发帖时 4.9k，两天后 5.5k；pixelfx 从 10.7k 到 11.4k。
- **Skill 包烂得最快。** 它编码的是「模型怎么表现」，模型一升级就失效。锁一个 commit，留一份能跑的副本。
- **每个 MCP 工具都是上下文税。** 四个服务、五十个工具，足够把真正的代码挤出注意力。一次只接一个桥，接完确认模型写代码还没变笨。
- **没有仓库能告诉你游戏好不好玩。** Playwright 能证明 build 没坏，证明不了它值得玩。
- **设计文档还是你的。** 20 个仓库提升的是执行；没有哪个替你决定玩家前三十秒做什么。
- **账单不在软件上。** 20 个全免费。显卡、Agent 订阅、接 MCP 的那些小时，不免费。

## 一个 90 分钟的入口

1. **10 分钟**：先定分发目标，再定引擎。发链接就用 three.js 或 Phaser；上 Steam 就用 Godot 或 Unity。
2. **20 分钟**：装那个引擎的 MCP，先证明闭环。Agent 建一个方块、移动它、截一张图。这一步做不到，清单上其他东西都不用谈。
3. **20 分钟**：装 Playwright，写一个脚本——打开 build、等三秒、截图、控制台报错就失败。
4. **20 分钟**：做最小的完整循环：一个输入、一个失败状态、一个胜利状态。先不要美术。
5. **20 分钟**：到这一步才加 Skill 包、pixelfx 和 ACE-Step。在第 4 步之前加，文件夹会越来越满，游戏永远发不出去。

## 结论

> **一句话**
> 这份清单值得收藏，但它的顺序值得忽略。先装反馈环，再装工作室。

> **扣分项**
> 诊断是对的，菜单也够大方。但 20 个仓库是一箱零件，工作室是一套先后顺序。真正会改变产出的两项，恰好最不像游戏工具：一个证明 build 还能跑的浏览器驱动，一个让 Agent 看得见编辑器的桥。

## 热度

原帖两天拿到 4.7k 赞、397 次转发、32.9 万浏览、102 条回复。它是 Leo 11 月 30 日那份「17 个前端 UI/UX 开源仓库」的续集：同样的格式，编号、星数、一句能力边界，只是把领域从网页换成了游戏。

这种格式好用，也好抄。真正难的是下一问——20 个都装吗？这份清单没回答，这篇文章试着补上。
