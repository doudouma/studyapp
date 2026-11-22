---
slug: crimson-loong
name: 赤龍：一个 HTML 文件的双龙缠斗
summary: Fable 5.2 用 three.js 写出一部 90 秒的中国风双龙短片：赤龙盘在山巅，白龙从风暴里冲出。整部片子只有一个 1.92 MB 的 HTML 文件，网格、纹理、着色器和配乐全部由代码在加载时生成，没有一张图、一个模型、一段音频。
category: experiment
tags: [Claude Fable 5.2, Three.js, 程序化生成, 单文件 HTML, WebGL, 实时合成]
publishedAt: 2026-11-16
updatedAt: 2026-11-22
author: 初识Threejs（SuperMMM）
externalUrl: https://chetaslua.github.io/crimson-loong/
facts:
  - key: model
    value: Claude Fable 5.2 · Anthropic
  - key: deliverable
    value: 1 个 HTML · 1.92 MB · 90 秒 · 循环
    highlight: true
  - key: assets
    value: 0 张图 · 0 个模型 · 0 段音频
  - key: library
    value: three.js r180，内联进页面
  - key: sound
    value: Web Worker 合成 → Web Audio API
  - key: scene
    value: 秋日山谷 · 红枫 · 朱红殿宇 · 喀斯特石峰
  - key: source
    value: 1.23 MB 源码 · 18 个脚本 · 1 条构建命令
  - key: performance
    value: Apple 芯片笔记本 GPU 上 60fps（最高 3.7 MP）
  - key: previous
    value: v1 60 秒单龙 · 0.88 MB
sources:
  - title: 只用Three.js，一个HTML文件造出双龙缠斗，Claude Fable 5.2炸场全网
    url: https://mp.weixin.qq.com/s/K7ZbrQWvPQOCMgoUqa0xQg
    publisher: 初识Threejs
  - title: ChetasLua/crimson-loong — 源码与静帧
    url: https://github.com/ChetasLua/crimson-loong
    publisher: GitHub
  - title: 在线观看（点击一次开启声音）
    url: https://chetaslua.github.io/crimson-loong/
    publisher: GitHub Pages
  - title: three.js
    url: https://threejs.org
    publisher: three.js
cover:
  src: /showcase/crimson-loong.jpg
---

## 一条赤龙，一条白龙，全在浏览器里

这条片子最早是网上的一条帖子：Fable 5.2 用 three.js 做出了这个效果，完全没有使用任何外部资源。

点开链接，先点一下开声音。然后赤龙盘在石峰上，尾巴绕了两匝，鳞片在午后的光里泛红；山谷是秋天的——红枫、朱红殿宇、瀑布，喀斯特石峰从雾里长出来。白龙从风暴云里翻出来，两条龙在天上缠斗、对撞，一起栽进湖里，再围着一颗龙珠升起来。90 秒，放完接回开头。

![秋日山谷的开场：红枫、朱红殿宇、喀斯特石峰，画面里每一样都由代码生成](/showcase/crimson-loong-valley.jpg)

*开场那一眼。远景的云是光线步进烘出来的体积云，近处的枫叶在风里各摆各的。*

它不是一段预渲染的视频。整个作品只有一个 HTML 文件，1.92 MB，下载下来双击就能从本地硬盘打开，打开之后再不发一个网络请求。three.js r180 被内联进页面，没有加载器、没有后处理包、没有物理引擎、没有音频库。

README 把话说得很死：页面里没有一张图、一个模型、一款字体、一张 HDRI、一段音频，连 `data:` URI 都没有，也没有任何 loader 在工作。所有网格、纹理、着色器和音符，都是页面加载时算出来的；声音在 Web Worker 里合成，再交给 Web Audio API 播出去。

## 一个文件，拆开是十八个脚本

源码没有硬塞进一个文件。`src/` 里是 18 个普通 JS 脚本，按文件名顺序拼接，`python3 tools/build.py` 负责把 three.js 和源码一起内联成一个 HTML。18 个脚本合计 1.23 MB，把 three.js 内联进来之后，成品是 1.92 MB。

| 脚本 | 负责什么 |
| --- | --- |
| `20_sky.js` | 光线步进的积云烘成会飘的层，风暴、裂隙、雨 |
| `30_rock.js` | 参数曲面位移出的喀斯特石峰与崖壁 |
| `35_arch.js` | 牌楼、殿宇、亭子；灯笼当摆锤，布幔会飘 |
| `40_flora.js` | 红枫、黄山松、灌木、草、崖生植物 |
| `60_dragon.js` | 龙的鳞片着色器、头、鬃、水汽，以及路径与姿态 |
| `66_wake.js` | 植物、尘埃、碎石如何回应掠过的身体和冲击波 |
| `68_water.js` | 带平面镜的湖、水流、瀑布、船首浪与入水水花 |
| `70_fx.js` | 火、霜、闪电、光柱、爆风、水雾、甩落的水 |
| `72_air.js` | 流动的雾、鸟、落叶、烟、萤火、阵风锋 |
| `80_post.js` | HDR 目标、环境光遮蔽、bloom、调色、镜头 |
| `85_audio.js` | 配乐和全部音效，全部合成 |
| `88_film.js` | 节拍表、镜头、风 |

真正值得看的是切法：天空、石峰、建筑、植物、龙、水、特效、空气、后期、声音，各自一个文件，互不越界。README 里给了这套切法一句工程上的解释——**屏幕上的一切都是「片子时间」的纯函数**，所以任何一帧都能单独渲染，也可以乱序渲染；需要记忆的效果（湖面上的环、被撕掉的叶子、还在摆的灯笼）读的是一张加载时建好的表。

这条约束听起来像洁癖，其实是这部片子能在 90 秒里不散架的原因。

## 评论区先炸了

帖子发出去，很快十几万次观看。评论区最直接的情绪是震惊：「我刚看了什么？」「完全疯了。」「Fable 5.2 到底在用 three.js 搞什么？！」还有人直接开了大写。

很多人盯住的是「零外部资源」这件事：不是调用现成的 3D 模型库，而是逼模型用纯代码把一切都造出来。于是有人半开玩笑地说，照这个速度，再过几次提示词就能复刻《黑神话：悟空》了。也有人关心成本，猜「这肯定烧了十亿 tokens」——那只是猜的，作者没有报过数。

## 作者补的那半段，比片子更重要

作者后来在回复里补了过程：他先用 Midjourney 出参考图，再让模型用 JS 把参考图重建成场景，然后反复迭代。他还用了多 agent 协作——通过一块「消息板」，让不同 agent 互相调用对方已经做好的东西，省 token。整个过程是大量循环，不是一次生成。

这半段把「一句话生成电影」的说法拉回了地面。片子好看是真的，但它不是从提示词里一次长出来的，是一层一层搭出来的：参考图定好美术方向，多 agent 分摊不同模块，人反复看、反复让模型改。Fable 5.2 在其中的角色更像一个有耐心的实现者，而不是导演。

## 一致性比一条龙难

评论区里更冷静的那一类声音抓住了要害：

> **真正难得的是自洽**
>
> 植物、建筑、龙的鳞片、水面反射、风吹效果，都要活在同一套规则下面。这比单独生成一个漂亮物体难得多。

源码里能看见答案。风不是十个地方各写一遍，是 `05_glsl.js` 里一份共享的着色器代码，天空、植物、水面、旗子都引用它；雾和空气透视也是；龙掠过时地上的草怎么倒、尘埃和碎石怎么被掀起来，统一交给 `66_wake.js` 处理。于是同一次飞行会同时压弯树梢、掀起落叶、在湖面留下一道环——不是三段独立动画碰巧对齐。

![两条龙在风暴里对撞：鳞片、雨丝、闪电和山谷的雾，共用同一套光照与雾效](/showcase/crimson-loong-duel.jpg)

*缠斗这一段。红龙的鳞、白龙的鳞是两套材质，但雨、闪电、雾和石峰的受光方式只有一套。*

## 它证明了什么，没证明什么

证明的部分：AI 写代码这件事，已经从「生成一个函数」「写一个小工具」，走到能连续工作、交出一部结构完整、能独立运行的三维短片，而且主动选了最费劲的路径——不依赖任何外部资产。Fable 5.2 本身定位在长程智能体任务上，这条片子正好落在它的靶心里。

没证明的部分，也得写清楚：

- **这不是一句话生成的。** Midjourney 参考图、多 agent 编排、反复循环，都是人在做的工作。
- **一个演示不是 benchmark。** 没有人拿同一句提示词跑第二次，也没有人横向比对模型之间的差别。
- **帧率只对这台机器成立。** README 说的 60fps 是 Apple 芯片笔记本的 GPU、最高 3.7 百万像素；帧时间一长，页面会自动降内部分辨率。手机上是什么样，作者没说。
- **成本不明。** 评论区那个「十亿 tokens」是猜的，作者没有公布账单。
- **看片子不等于看代码。** 90 秒可以很好看，但里面有多少是手工调出来的，只有翻源码才知道。

## 想看，想拆

![从湖里升起来的那一下：水花、水雾和湖面的环](/showcase/crimson-loong-lake.jpg)

*入水与升腾。破开的水面归 `68_water.js`，被带起来的水雾归 `70_fx.js`，两者在同一条时间线上对齐。*

- **在线看**：打开 [chetaslua.github.io/crimson-loong](https://chetaslua.github.io/crimson-loong/)，点一下或按 `M` 开声音，空格同时暂停画面和声音，移动鼠标会轻推镜头。
- **本地跑**：把 `index.html` 下载下来，桌面浏览器、WebGL 2，从 `file://` 直接打开就行。
- **对比第一版**：`v1.html` 是 60 秒、一条龙、0.88 MB。两版并排看，能数清从一条龙到两条龙加了多少东西。
- **自己构建**：`python3 tools/build.py`。`tools/` 里还留着拍片时用的测试台——无头 Chrome 逐帧截图、把配乐导出成 WAV、帧耗时探针、图片 diff。

如果只学三件事，我会按这个顺序翻源码：先看 `88_film.js` 的节拍表，整部片子的节奏其实是一张时间表；再看 `60_dragon.js` 怎么用着色器画鳞片；最后看 `85_audio.js` 怎么在没有一个音频文件的情况下，把配乐和音效全部合成出来。

## 署名

本文整理自微信公众号「初识Threejs」2026-11-16 的文章《只用Three.js，一个HTML文件造出双龙缠斗，Claude Fable 5.2炸场全网》，作者 SuperMMM。短片《赤龍 Crimson Loong》由 ChetasLua 制作，源码与全部静帧在 GitHub 公开；three.js 以 MIT 授权。文中三张静帧取自项目仓库的 `stills/`，封面为原视频首帧，版权归原作者所有。
