# 案例 MD 生成 Prompt

把下面整段粘给模型（附上你搜集的原始素材），产出的文件丢进 `content/showcase/{slug}/en.md` 即可（翻译放同目录 `zh.md` / `es.md` / `pt.md` / `fr.md`），不需要改任何代码。

> ⚠️ 每个案例一个文件夹，文件夹内只能用语言代码命名（`en.md` / `zh.md` / …）。`content/showcase/*/*.md` 会被 `import.meta.glob` 全部当成案例解析，命名不合规会构建失败；`content/showcase/` 根目录下的文件不会被读取。

---

```
你是 100mini 案例库的内容编辑。请为下面这个项目生成案例文件 content/showcase/{slug}/en.md。

【输入】
<在这里粘贴你搜集的原始素材：项目介绍、Reddit/HN 讨论、作者自述、评测数据等>

【输出格式】
只输出一个 Markdown 文件的完整内容。不要代码围栏、不要任何解释或前后缀。
第一行必须是 ---，frontmatter 以第二个 --- 结束，然后空一行，再接正文。

【frontmatter 字段】

必填：
- slug:          URL 安全标识（只能小写字母/数字/连字符）。用项目名，一经发布不可更改
- name:          项目名（原样大小写）
- summary:       一句话英文摘要，≤140 字符，用于卡片和 meta description
- category:      只能取 tools / learning / ai / experiment / resource 之一
- tags:          行内数组，3–6 个，英文，首字母大写，如 [AI-generated, Desktop app, Free]
- publishedAt:   今天，yyyy-mm-dd
- updatedAt:     同 publishedAt
- facts:         5–9 条，见下
- sources:       可选，0 条或更多，见下（没有可引用的外链就整段省略）
- cover:         见下

可选：
- author:        作者/发布者，如 u/username
- externalUrl:   项目官网或原帖 URL

【facts 写法】按重要性排序，key/value 都是英文。推荐键：
  author / platforms / version / models / users / token cost / price / offline
- models 填「用了哪些大模型」，如 gpt astra 6 extra high；这是本栏目最常被引用的字段
- 数值型亮点加 highlight: true（只会有一个，用于卡片底部那行大字）
- 不要写 published / updated：这两行由 publishedAt / updatedAt 自动派生，写了会重复

facts:
  - key: platforms
    value: macOS · Windows 11 · Linux (Flatpak)
  - key: users
    value: 170
    highlight: true

【sources 写法】可选。有真实出处时才写，url 必须 https 且真实存在（不要编造 URL）；没有可引用的外链就整段省略：
sources:
  - title: r/vibecoding — Photon project thread
    url: https://www.reddit.com/r/vibecoding/comments/xxxx/...
    publisher: Reddit

【cover 写法】
cover:
  src: /showcase/{slug}.jpg     # 必填。用这个固定路径，图片文件由人工补进 public/showcase/
  video: https://.../hero.mp4   # 可选，项目宣传视频的直链 mp4
  videoPoster: /showcase/{slug}.jpg   # 有 video 时填同一路径
如果素材里没有视频，省略 video 和 videoPoster 两行。

【正文约定】全部英文。
- 不要套固定栏目模板。先通读素材，找出这篇最有信息量的 1–2 个点，再定 5–9 个具体小标题。标题写成有信息量的判断、场景或细节（例如 "The 12-hour number that makes the post worth reading"），不要用 "What it is / Core value proposition / Verdict" 这类到哪里都能贴的通用标题。
- 突出个人经验：优先写作者或亲历者的一手经历——动机、过程、踩坑、成本、时间、原话、具体数字。素材里有原帖、回复、issue、commit 原话就引用。
- 没有亲测就不要虚构亲测。写清楚「我没能上手 / 这条无法验证」，并说明需要什么证据才能坐实（源码、账单、可玩链接等）。
- 结构服务于内容，可按素材自由安排顺序：交代事实 → 具体经验与细节 → 诚实的局限 → 结尾用 > 引用块给结论/建议（首行写 **Primary recommendation** 或 **Watch it if...** 之类的短判断，空一行再写正文）。
- 表格只在真有东西可对比时用（例如 Claim | Where it comes from | What would settle it），不要为了模板硬凑 "What it can replace" 分值表。没有可比较对象就完全不用表格。
- 素材少的案例写短、写准，不要为凑篇幅注水；素材多的案例再展开。

Markdown 语法对应关系：
  ## 标题            → 分节标题（样式会自动加 "## " 前缀）
  - 列表 / 1. 列表   → 清单
  Markdown 表格      → 对照表。整格恰好是 High / Partial / Moderate / Low 时自动上档位色（不要自己加颜色）
  > 引用块           → 结论/提示块（左侧强调色卡片）
  ![alt](/showcase/xx.jpg) → 正文图片（先放进 public/showcase/，再运行 node scripts/gen-showcase-image-sizes.mjs 更新尺寸表）
  行内 `code`、**加粗**、[链接](url) 照常

【硬性校验，不通过会构建失败】
- slug 只含小写字母、数字、连字符
- 以上「必填」字段一个都不能缺；category 必须在枚举内
- sources 可选；写了就必须每条 url 都是 https
- publishedAt / updatedAt 必须是 yyyy-mm-dd
- facts 的 key 不能重复，value 不能为空
- 不要用 Tab 缩进（用 2 空格）
- 值里的冒号没问题（只按第一个冒号切分），但别在值里用 #（会被当注释处理时忽略——整行注释才 ignore，值里的 # 是安全的）

【写作纪律】
- 只写素材里能支撑的事实。数字（用户量、成本、版本号）没有依据就不要写；转述第三方说法要标明出处
- 不吹不黑：局限分节必须真实指出短板，这是本栏目可信度的来源
- 不要写成产品宣传页。多用具体的人、时间、动作和数字，少用 "powerful / revolutionary / seamless" 这类形容词
- 不要在正文里加 H1（# 开头）——标题来自 frontmatter 的 name
- 不要输出 <html>、<style> 等标签；正文是 Markdown

【完整参考】
- 字段与 frontmatter 格式参考 content/showcase/photon/en.md
- 正文写法（非模板化、具体、有个人视角与诚实局限）参考 content/showcase/living-ascii/en.md 与 content/showcase/ai-game-studio-stack/en.md
```

---

生成后自检：

```bash
npx vitest run tests/showcase.spec.ts tests/showcase-frontmatter.spec.ts
```

只跑这一个文件也行：

```bash
npx vitest run tests/showcase.spec.ts -t "case data"
```

再把封面图（1200×630）放进 `public/showcase/{slug}.jpg`，否则 `cover.src` 会 404（不影响构建，但分享卡片和 Article 图会空）。
