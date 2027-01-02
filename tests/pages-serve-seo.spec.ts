import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * 用户页面服务的 SEO 卫生（P0）：
 *  - /p/* 是不可信 UGC：所有页面响应头统一 noindex（匿名 tmp 页另有 meta 双保险）
 *  - UGC 外链服务时统一补 rel="nofollow ugc noopener"
 */

vi.mock("../server/features/pages/pages.repo", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../server/features/pages/pages.repo")>();
  return {
    ...actual,
    getPageRecord: vi.fn(),
    claimPageView: vi.fn(),
  };
});

import { serveUserPage } from "../server/features/pages/pages.service";
import { getPageRecord } from "../server/features/pages/pages.repo";

const mockGetPageRecord = vi.mocked(getPageRecord);

const HOUR = 3_600_000;
const CRAWLER_UA = "Googlebot/2.1 (+http://www.google.com/bot.html)";

function makeBucket(html: string, key = "abc1234.html") {
  const obj = { key, uploaded: new Date(), text: async () => html };
  const get = vi.fn(async (path: string) => (path === key ? obj : null));
  return { bucket: { get } as unknown as R2Bucket, get };
}

/** 大文件用：只有流式 body，text() 被调用就报错（模拟不应再整篇解码） */
function makeLargeBucket(html: string, key = "abc1234.html") {
  const bytes = new TextEncoder().encode(html);
  const text = vi.fn(async () => {
    throw new Error("large page should be streamed, not decoded with text()");
  });
  const obj = {
    key,
    uploaded: new Date(),
    size: bytes.byteLength,
    text,
    body: new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(bytes);
        controller.close();
      },
    }),
  };
  const get = vi.fn(async (path: string) => (path === key ? obj : null));
  return { bucket: { get } as unknown as R2Bucket, get, obj, text };
}

function makeRecord(patch: Record<string, unknown> = {}) {
  return {
    id: "abc1234",
    state: "active",
    burnReason: null,
    expiresAt: null,
    maxViews: null,
    category: "general",
    tags: "",
    title: "My study page",
    isSharedToSquare: true,
    userId: "user_1",
    createdAt: new Date(Date.now() - 48 * HOUR),
    sharedAt: new Date(Date.now() - 48 * HOUR),
    ...patch,
    // Drizzle row 的其它列与本用例无关
  } as never;
}

async function serve(html: string, key = "abc1234.html") {
  const { bucket } = makeBucket(html, key);
  return serveUserPage(
    { d1: {} as D1Database, bucket, userAgent: CRAWLER_UA },
    "abc1234",
    "en",
  );
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("serveUserPage - 收录门槛", () => {
  it("所有 /p/* 页面响应头统一 noindex，外链补 rel", async () => {
    mockGetPageRecord.mockResolvedValue(makeRecord());
    const res = await serve(
      '<html><head><title>x</title></head><body><a href="https://example.com/x">x</a></body></html>',
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    const body = await res.text();
    expect(body).toContain('rel="nofollow ugc noopener"');
  });

  it("分享页不做逐页质量判断：刚创建、标题为占位也照常返回（但仍是 noindex）", async () => {
    mockGetPageRecord.mockResolvedValue(
      makeRecord({ createdAt: new Date(), sharedAt: new Date(), title: "未命名" }),
    );
    const res = await serve('<html><head><title>x</title></head><body>hi</body></html>');
    expect(res.status).toBe(200);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("匿名 tmp 页面：noindex", async () => {
    mockGetPageRecord.mockResolvedValue(null as never);
    const res = await serve('<html><head></head><body>anon</body></html>', "tmp/abc1234.html");
    expect(res.status).toBe(200);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("没有 </head> 的碎片 HTML：靠响应头兜底 noindex", async () => {
    mockGetPageRecord.mockResolvedValue(null as never);
    const res = await serve('<div><a href="https://x.com">x</a></div>', "tmp/abc1234.html");
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    const body = await res.text();
    expect(body).not.toContain('name="robots"');
    expect(body).toContain('rel="nofollow ugc noopener"');
  });

  it("未分享的登录用户页面同样 noindex", async () => {
    mockGetPageRecord.mockResolvedValue(makeRecord({ isSharedToSquare: false }));
    const res = await serve("<html><head></head><body>private</body></html>");
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });
});

describe("serveUserPage - 大页面流式直出", () => {
  const BIG = 300 * 1024;
  const pad = "x".repeat(BIG);

  it("大匿名 tmp 页：流式返回，不整篇 text()、保留 meta robots 与外链 rel、只探测一次 R2", async () => {
    mockGetPageRecord.mockResolvedValue(null as never);
    const html = `<html><head><title>big</title>${pad}</head><body><a href="https://example.com">x</a>${pad}</body></html>`;
    const { bucket, get, text } = makeLargeBucket(html, "tmp/abc1234.html");
    const res = await serveUserPage(
      { d1: {} as D1Database, bucket, userAgent: CRAWLER_UA },
      "abc1234",
      "en",
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(text).not.toHaveBeenCalled();
    // 匿名单文件页一次命中 tmp/{id}.html，不再从 {id}/index.html 开始白跑三次 miss
    expect(get).toHaveBeenCalledTimes(1);
    expect(get).toHaveBeenCalledWith("tmp/abc1234.html");
    const body = await res.text();
    expect(body).toBe(
      html
        .replace("</head>", '<meta name="robots" content="noindex, nofollow"></head>')
        .replace('<a href="https://example.com">', '<a href="https://example.com" rel="nofollow ugc noopener">'),
    );
  });

  it("大登录页：流式在 </head> 前注入 SEO/OG 标签并硬化外链，不整篇解码", async () => {
    mockGetPageRecord.mockResolvedValue(makeRecord());
    const head = "<!doctype html><html><head><title>Old</title></head><body>";
    const tail = `<p>${pad}</p></body></html>`;
    const html = head + `<a href="https://example.com">x</a>` + tail;
    const { bucket, text } = makeLargeBucket(html, "abc1234.html");
    const res = await serveUserPage(
      { d1: {} as D1Database, bucket, userAgent: CRAWLER_UA },
      "abc1234",
      "en",
    );
    expect(res.status).toBe(200);
    expect(text).not.toHaveBeenCalled();
    const body = await res.text();
    // SEO 标签插在 </head> 之前
    const headIdx = body.indexOf("</head>");
    expect(headIdx).toBeGreaterThan(0);
    expect(body.slice(0, headIdx)).toContain('property="og:title"');
    expect(body.slice(0, headIdx)).toContain("My study page | 100mini");
    expect(body.slice(0, headIdx)).toContain('rel="canonical"');
    // 其余内容保持，外链 rel 仍被补上
    expect(body.slice(headIdx)).toBe(
      `</head><body><a href="https://example.com" rel="nofollow ugc noopener">x</a>` + tail,
    );
  });

  it("大登录页全文没有 </head>：外链 rel 仍硬化，不注入 SEO 标签", async () => {
    mockGetPageRecord.mockResolvedValue(makeRecord());
    const html = `<div>${pad}<a href="https://example.com">x</a></div>`;
    const { bucket, text } = makeLargeBucket(html, "abc1234.html");
    const res = await serveUserPage(
      { d1: {} as D1Database, bucket, userAgent: CRAWLER_UA },
      "abc1234",
      "en",
    );
    expect(res.status).toBe(200);
    expect(text).not.toHaveBeenCalled();
    expect(await res.text()).toBe('<div>' + pad + '<a href="https://example.com" rel="nofollow ugc noopener">x</a></div>');
  });

  it("大页面的 </head> 在 128KB 之后仍能注入 SEO 标签", async () => {
    mockGetPageRecord.mockResolvedValue(makeRecord());
    const headPad = "x".repeat(300 * 1024);
    const html = `<!doctype html><html><head>${headPad}</head><body>body</body></html>`;
    const { bucket, text } = makeLargeBucket(html, "abc1234.html");
    const res = await serveUserPage(
      { d1: {} as D1Database, bucket, userAgent: CRAWLER_UA },
      "abc1234",
      "en",
    );
    expect(res.status).toBe(200);
    expect(text).not.toHaveBeenCalled();
    const body = await res.text();
    expect(body).toContain('property="og:title"');
    expect(body.indexOf('property="og:title"')).toBeLessThan(body.indexOf("</head>"));
    expect(body.endsWith("</head><body>body</body></html>")).toBe(true);
  });
});
