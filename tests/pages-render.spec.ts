import { describe, it, expect } from "vitest";
import { escapeHtml, injectBanner, transformFlatPageStream, buildTailTags, detectLangFromHeader, burnedHtml, isLikelyCrawler, hardenOutboundLinks } from "../server/features/pages/pages.render";

function streamOf(...parts: string[]): ReadableStream<Uint8Array> {
  const enc = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const p of parts) controller.enqueue(enc.encode(p));
      controller.close();
    },
  });
}

describe("escapeHtml", () => {
  it("转义 & 字符", () => {
    expect(escapeHtml("a&b")).toBe("a&amp;b");
  });

  it("转义 < 字符", () => {
    expect(escapeHtml("a<b")).toBe("a&lt;b");
  });

  it("转义 > 字符", () => {
    expect(escapeHtml("a>b")).toBe("a&gt;b");
  });

  it("转义双引号", () => {
    expect(escapeHtml('a"b')).toBe("a&quot;b");
  });

  it("转义单引号", () => {
    expect(escapeHtml("a'b")).toBe("a&#39;b");
  });

  it("同时转义所有特殊字符", () => {
    const result = escapeHtml(`<&>"'`);
    expect(result).toContain("&amp;");
    expect(result).toContain("&lt;");
    expect(result).toContain("&gt;");
    expect(result).toContain("&quot;");
    expect(result).toContain("&#39;");
  });

  it("空字符串返回空字符串", () => {
    expect(escapeHtml("")).toBe("");
  });

  it("无特殊字符时原样返回", () => {
    expect(escapeHtml("hello world 123")).toBe("hello world 123");
  });

  it("已转义的字符串不应被二次转义", () => {
    const input = "&amp;";
    expect(escapeHtml(input)).toBe("&amp;amp;");
  });

  it("转义后可安全注入 HTML 属性", () => {
    const userInput = '"><script>alert(1)</script>';
    const escaped = escapeHtml(userInput);
    expect(escaped).not.toContain(">");
    expect(escaped).not.toContain("<");
    expect(escaped).toContain("&quot;");
  });
});

describe("injectBanner", () => {
  it("注入 base href 并转义", () => {
    const html = `<html><head></head><body></body></html>`;
    const result = injectBanner(html, undefined, 'https://example.com" onload="alert(1)');
    expect(result).toContain("&quot;");
    expect(result).not.toContain('onload="alert(1)');
  });

  it("注入 SEO 标签并转义 title", () => {
    const html = `<html><head></head><body></body></html>`;
    const result = injectBanner(html, { title: '<script>alert("xss")</script>' });
    expect(result).toContain("&lt;script&gt;");
    expect(result).not.toContain("<script>");
  });

  it("注入 SEO 标签并转义 description", () => {
    const html = `<html><head></head><body></body></html>`;
    const result = injectBanner(html, { description: '"><img src=x onerror=alert(1)>' });
    expect(result).toContain("&quot;&gt;&lt;img");
    expect(result).toContain("&lt;img");
    expect(result).toContain("&gt;");
  });

  it("注入 SEO 标签并转义 URL", () => {
    const html = `<html><head></head><body></body></html>`;
    const result = injectBanner(html, { url: 'https://example.com" onclick="alert(1)' });
    expect(result).toContain("&quot;");
    expect(result).toContain("example.com&quot; onclick=&quot;alert(1)");
  });

  it("无 meta 参数时不注入 SEO 标签", () => {
    const html = `<html><head></head><body></body></html>`;
    const result = injectBanner(html);
    expect(result).toBe(html);
  });

  it("无 baseHref 时不注入 base 标签", () => {
    const html = `<html><head></head><body></body></html>`;
    const result = injectBanner(html, { title: "test" });
    expect(result).not.toContain("<base");
  });

  it("title 为空时使用默认值", () => {
    const html = `<html><head></head><body></body></html>`;
    const result = injectBanner(html, { title: "" });
    expect(result).toContain("学习页面");
  });

  it("description 为空时使用默认值", () => {
    const html = `<html><head></head><body></body></html>`;
    const result = injectBanner(html, { description: "" });
    expect(result).toContain("来自 100mini 的学习页面");
  });

  it("title 含特殊字符应全部转义", () => {
    const html = `<html><head></head><body></body></html>`;
    const malicious = `Test & "Title" <evil>`;
    const result = injectBanner(html, { title: malicious });
    expect(result).toContain("&amp;");
    expect(result).toContain("&quot;");
    expect(result).toContain("&lt;");
    expect(result).toContain("&gt;");
  });
});

describe("detectLangFromHeader", () => {
  it("无 Accept-Language 头返回默认语言", () => {
    expect(detectLangFromHeader(undefined)).toBe("en");
  });

  it("空字符串返回默认语言", () => {
    expect(detectLangFromHeader("")).toBe("en");
  });

  it("单语言直接返回", () => {
    expect(detectLangFromHeader("en")).toBe("en");
  });

  it("带权重取最高", () => {
    expect(detectLangFromHeader("fr;q=0.9,en;q=0.8")).toBe("fr");
  });

  it("中文变体识别", () => {
    expect(detectLangFromHeader("zh-CN,zh;q=0.9")).toBe("zh");
  });

  it("不支持的语言跳过", () => {
    expect(detectLangFromHeader("ja,ko,en")).toBe("en");
  });
});

describe("isLikelyCrawler", () => {
  it("预取/预览请求 → true", () => {
    expect(isLikelyCrawler("Mozilla/5.0", true)).toBe(true);
  });

  it("缺失 UA → true（视为非真人访问，不计数）", () => {
    expect(isLikelyCrawler(undefined)).toBe(true);
    expect(isLikelyCrawler("")).toBe(true);
  });

  it("常见爬虫/预览 UA → true", () => {
    for (const ua of [
      "Googlebot/2.1 (+http://www.google.com/bot.html)",
      "facebookexternalhit/1.1",
      "Slackbot-LinkExpanding 1.0",
      "curl/8.0.1",
      "python-requests/2.31",
    ]) {
      expect(isLikelyCrawler(ua)).toBe(true);
    }
  });

  it("普通浏览器 UA → false", () => {
    expect(
      isLikelyCrawler(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
      )
    ).toBe(false);
  });
});

describe("burnedHtml", () => {
  it("返回 100mini 品牌灰烬页且按 reason 区分文案", () => {
    const views = burnedHtml("zh", "views");
    expect(views).toContain("100mini");
    expect(views).toContain("一次性链接");
    expect(views).toContain('name="robots" content="noindex"');

    const expired = burnedHtml("zh", "expired");
    expect(expired).toContain("到期");
    expect(expired).not.toContain("一次性链接，已经被看完了");

    const generic = burnedHtml("en");
    expect(generic).toContain("digital ashes");
    expect(generic).toContain('lang="en');
  });
});

describe("hardenOutboundLinks", () => {
  it("给绝对外链补 rel=nofollow ugc noopener", () => {
    const html = '<p><a href="https://example.com/x">x</a></p>';
    const out = hardenOutboundLinks(html);
    expect(out).toContain('rel="nofollow ugc noopener"');
    expect(out).toContain('href="https://example.com/x"');
  });

  it("http 与协议相对链接同样处理", () => {
    const html = '<a href="http://example.com">a</a><a href="//cdn.example.com/x">b</a>';
    const out = hardenOutboundLinks(html);
    expect(out.match(/rel="nofollow ugc noopener"/g)).toHaveLength(2);
  });

  it("已有 rel 时合并并去重，不覆盖原有 token", () => {
    const html = '<a href="https://example.com" rel="noopener sponsored">x</a>';
    const out = hardenOutboundLinks(html);
    expect(out).toContain('rel="noopener sponsored nofollow ugc"');
    expect(out.match(/\bnoopener\b/g)).toHaveLength(1);
  });

  it("相对链接 / 锚点 / mailto / tel 保持原样", () => {
    const html = [
      '<a href="/p/abc1234">internal</a>',
      '<a href="#section">anchor</a>',
      '<a href="mailto:hi@example.com">mail</a>',
      '<a href="tel:+123">tel</a>',
      '<a href="./a.html">relative</a>',
    ].join("");
    expect(hardenOutboundLinks(html)).toBe(html);
  });

  it("大小写标签与属性也能识别", () => {
    const out = hardenOutboundLinks('<A HREF="HTTPS://EXAMPLE.COM">x</A>');
    expect(out).toContain('rel="nofollow ugc noopener"');
  });

  it("没有 href 的 <a> 不处理", () => {
    const html = "<a name=\"anchor\">x</a>";
    expect(hardenOutboundLinks(html)).toBe(html);
  });

  it("保留其它属性与内部文本", () => {
    const out = hardenOutboundLinks('<a class="btn" href="https://x.com" target="_blank">Go</a>');
    expect(out).toContain('class="btn"');
    expect(out).toContain('target="_blank"');
    expect(out).toContain(">Go</a>");
    expect(out).toContain('rel="nofollow ugc noopener"');
  });

  it("紧跟在文本后的锚点（无空格）也会处理", () => {
    const out = hardenOutboundLinks('hello<a href="https://x.com">world</a>');
    expect(out).toContain('rel="nofollow ugc noopener"');
  });

  it("多个外链逐个处理，内链不受影响", () => {
    const html = '<a href="https://a.com">a</a><a href="/">home</a><a href="https://b.com">b</a>';
    const out = hardenOutboundLinks(html);
    expect(out.match(/rel="nofollow ugc noopener"/g)).toHaveLength(2);
    expect(out).toContain('<a href="/">home</a>');
  });
});

describe("transformFlatPageStream / buildTailTags", () => {
  it("在 </head> 前插入标签，跨 chunk 边界也能识别", async () => {
    const tail = buildTailTags({ title: "T", description: "D", url: "https://100mini.com/p/x" });
    const stream = await transformFlatPageStream(streamOf("<html><head><title>x</title></he", "ad><body>ok</body></html>"), { tailTags: tail });
    const out = await new Response(stream).text();
    expect(out.indexOf('property="og:type"')).toBeGreaterThan(0);
    expect(out.indexOf('rel="canonical"')).toBeLessThan(out.indexOf("</head>"));
    expect(out.endsWith(`</head><body>ok</body></html>`)).toBe(true);
  });

  it("空 tailTags 且不硬化外链时直接返回原流", async () => {
    const src = streamOf("<html><head></head><body>x</body></html>");
    expect(await transformFlatPageStream(src, { tailTags: "", hardenLinks: false })).toBe(src);
  });

  it("全文没有 </head> 时原样透传", async () => {
    const html = "<html><head>" + "x".repeat(500) + "<body>no close</body></html>";
    const out = await new Response(await transformFlatPageStream(streamOf(html), { tailTags: "<meta name=\"x\">" })).text();
    expect(out).toBe(html);
  });

  it("</head> 出现在 128KB 之后也能注入（不再有头部扫描上限）", async () => {
    const padding = "x".repeat(200 * 1024);
    const chunks = ["<html><head>" + padding.slice(0, 70 * 1024), padding.slice(70 * 1024), "</he", "ad><body>tail</body></html>"];
    const out = await new Response(await transformFlatPageStream(streamOf(...chunks), { tailTags: "<meta name=\"late\">" })).text();
    expect(out).toContain(`<meta name="late"></head><body>tail</body></html>`);
    expect(out).toContain(padding);
  });

  it("流式硬化外链：跨 chunk 的 <a> 标签、拆分在 '<' 处也能处理", async () => {
    const stream = await transformFlatPageStream(
      streamOf("<p><a hre", "f=\"https://example.com\">x</a><", "A HREF=\"HTTPS://EXAMPLE.COM\">y</A></p>"),
      { hardenLinks: true },
    );
    const out = await new Response(stream).text();
    expect(out.match(/rel="nofollow ugc noopener"/g)).toHaveLength(2);
    expect(out).toContain(`<a href="https://example.com" rel="nofollow ugc noopener">x</a>`);
    expect(out).toContain(`<A HREF="HTTPS://EXAMPLE.COM" rel="nofollow ugc noopener">y</A>`);
  });

  it("不误伤非 <a> 标签与词边界不成立的标签", async () => {
    const html = '<area href="https://x.com"><abbr>x</abbr><a name="anchor">y</a><p>1 < 2</p>';
    const out = await new Response(await transformFlatPageStream(streamOf(html))).text();
    expect(out).toBe(html);
  });

  it("超长畸形 <a 标签不缓冲/不改写", async () => {
    const html = '<a href="https://x.com" ' + "x".repeat(200) + ">y</a>";
    const out = await new Response(await transformFlatPageStream(streamOf(html), { maxAnchorTagBytes: 32 })).text();
    expect(out).toBe(html);
  });

  it("跨 chunk 多字节 UTF-8 原样保留，只改写命中的 <a> 标签", async () => {
    const html = '中文🙂<a href="https://x.com">链接</a>结束';
    const bytes = new TextEncoder().encode(html);
    // 在第 2 字节（中文中间）和第 11 字节（标签后）处切 chunk
    const chunks = [bytes.subarray(0, 2), bytes.subarray(2, 11), bytes.subarray(11)];
    const src = new ReadableStream<Uint8Array>({
      start(c) { for (const ch of chunks) c.enqueue(ch); c.close(); },
    });
    const outBytes = new Uint8Array(await new Response(await transformFlatPageStream(src)).arrayBuffer());
    const out = new TextDecoder().decode(outBytes);
    expect(out).toBe('中文🙂<a href="https://x.com" rel="nofollow ugc noopener">链接</a>结束');
  });

  it("同时注入 head 标签与硬化外链，且只注入第一个 </head>", async () => {
    const html = '<html><head><title>t</title></head><body><a href="https://x.com">x</a></body></html>';
    const out = await new Response(await transformFlatPageStream(streamOf(html), { tailTags: "<meta name=\"robots\" content=\"noindex\">", hardenLinks: true })).text();
    expect(out).toBe(
      '<html><head><title>t</title><meta name="robots" content="noindex"></head><body><a href="https://x.com" rel="nofollow ugc noopener">x</a></body></html>',
    );
  });

  it("hardenLinks=false 时不改写外链", async () => {
    const html = '<head></head><a href="https://x.com">x</a>';
    const out = await new Response(await transformFlatPageStream(streamOf(html), { tailTags: "<meta name=\"x\">", hardenLinks: false })).text();
    expect(out).toBe('<head><meta name="x"></head><a href="https://x.com">x</a>');
  });

  it("任意 chunk 切分结果都与旧的非流式 injectBanner(hardenOutboundLinks(html)) 完全一致", async () => {
    const html =
      '<!doctype html><html><head><title>旧</title></head><body>' +
      '<a href="https://a.com/x">A</a><a href="/local">B</a><a name="n">C</a>' +
      "中文🙂<A HREF='//cdn.example.com/y' rel='sponsored'>D</A></body></html>";
    const meta = { title: "旧", description: "描述", url: "https://100mini.com/p/x" };
    for (const noindex of [false, true]) {
      const expected = injectBanner(hardenOutboundLinks(html), meta, undefined, noindex);
      const tail = buildTailTags(meta, noindex);
      const bytes = new TextEncoder().encode(html);
      for (let split = 0; split <= bytes.length; split++) {
        const src = new ReadableStream<Uint8Array>({
          start(c) {
            c.enqueue(bytes.subarray(0, split));
            c.enqueue(bytes.subarray(split));
            c.close();
          },
        });
        const out = await new Response(await transformFlatPageStream(src, { tailTags: tail })).text();
        expect(out, `noindex=${noindex} split=${split}`).toBe(expected);
      }
    }
  });

  it("buildTailTags: noindex 时含 robots，无 meta 时仅 robots", () => {
    expect(buildTailTags(undefined, false)).toBe("");
    expect(buildTailTags(undefined, true)).toContain('name="robots"');
    const tags = buildTailTags({ title: "a&b" }, false);
    expect(tags).toContain("a&amp;b | 100mini");
    expect(tags).not.toContain('name="robots"');
  });
});
