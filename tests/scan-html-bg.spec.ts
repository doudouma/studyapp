import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../server/features/pages/html-guard", () => ({
  detectAndSanitizeHtml: vi.fn(),
  extractDomains: vi.fn(),
  checkDomainsWithPhishDestroy: vi.fn(),
  detectWithAi: vi.fn(),
  prepareHtmlScan: vi.fn(() => ({})),
}));

vi.mock("../server/features/pages/pages.storage", () => ({
  deletePageObjects: vi.fn(),
  deleteTmpByBucketId: vi.fn(),
  putHtml: vi.fn(),
  getMimeType: vi.fn(),
  isExpiredByUploaded: vi.fn(),
}));

vi.mock("../server/features/pages/pages.repo", () => ({
  deletePageRecord: vi.fn(),
  getPageRecord: vi.fn(),
  getPageIdBySlug: vi.fn(),
  getPageMeta: vi.fn(),
  incrementPageViewCount: vi.fn(),
  listPendingReviewPages: vi.fn(),
}));

vi.mock("../server/features/admin/upload-log.repo", () => ({
  insertUploadLog: vi.fn(),
  insertScanLog: vi.fn(),
  getLatestBlockedScan: vi.fn(),
}));

import { scanHtmlInBackground, serveUserPage, rescanPendingPages } from "../server/features/pages/pages.service";
import type { AiScanResult } from "../server/features/pages/html-guard";
import { detectAndSanitizeHtml, extractDomains, checkDomainsWithPhishDestroy, detectWithAi } from "../server/features/pages/html-guard";
import { deletePageObjects, deleteTmpByBucketId } from "../server/features/pages/pages.storage";
import { deletePageRecord, listPendingReviewPages } from "../server/features/pages/pages.repo";
import { insertScanLog, getLatestBlockedScan } from "../server/features/admin/upload-log.repo";

const mockDetect = vi.mocked(detectAndSanitizeHtml);
const mockExtract = vi.mocked(extractDomains);
const mockPhish = vi.mocked(checkDomainsWithPhishDestroy);
const mockAi = vi.mocked(detectWithAi);
const mockDeletePageObjects = vi.mocked(deletePageObjects);
const mockDeleteTmp = vi.mocked(deleteTmpByBucketId);
const mockDeleteRecord = vi.mocked(deletePageRecord);
const mockListPending = vi.mocked(listPendingReviewPages);
const mockInsertScanLog = vi.mocked(insertScanLog);
const mockGetBlocked = vi.mocked(getLatestBlockedScan);

const AI_BLOCK: AiScanResult = {
  safe: false,
  verdict: "phishing",
  confidence: 92,
  reason: "fake brand login",
  action: "blocked",
  blockedBy: "ai",
  model: "test-model",
  signals: {
    passwordFields: 1,
    externalFormActions: [],
    externalRedirects: [],
    brands: ["apple"],
    loginPhrases: ["verify your account"],
    obfuscatedJs: false,
    promptInjection: false,
    score: 4,
  },
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("scanHtmlInBackground", () => {
  const bucket = {} as R2Bucket;
  const d1 = {} as D1Database;
  const ai = {} as Ai;

  describe("安全内容 - 不删除", () => {
    it("正则检测通过且无外部域名时保留页面", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue([]);

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", "<p>ok</p>", false);

      expect(mockDeletePageObjects).not.toHaveBeenCalled();
      expect(mockDeleteRecord).not.toHaveBeenCalled();
    });

    it("正则检测通过且域名安全时保留页面", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue(["example.com"]);
      mockPhish.mockResolvedValue({ safe: true, threats: [] });

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", '<a href="https://example.com">link</a>', false);

      expect(mockDeletePageObjects).not.toHaveBeenCalled();
    });
  });

  describe("scan_log 写入", () => {
    it("审核通过时写入 approved 记录", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue([]);

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", "<p>ok</p>", false);

      expect(mockInsertScanLog).toHaveBeenCalledTimes(1);
      expect(mockInsertScanLog).toHaveBeenCalledWith(
        d1,
        expect.objectContaining({ pageId: "abc1234", status: "approved", htmlLength: 9, isAnonymous: false })
      );
    });

    it("正则不通过时写入 blocked 记录（reason=regex + threats JSON）", async () => {
      mockDetect.mockReturnValue({
        safe: false,
        threats: [{ label: "iframe", count: 2 }],
        sanitizedHtml: "",
      });

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", "<iframe></iframe>", false);

      expect(mockInsertScanLog).toHaveBeenCalledWith(
        d1,
        expect.objectContaining({
          pageId: "abc1234",
          status: "blocked",
          reason: "regex",
          threats: JSON.stringify([{ label: "iframe", count: 2 }]),
          isAnonymous: false,
        })
      );
    });

    it("钓鱼不通过时写入 blocked 记录（reason=phishing）", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue(["evil.com"]);
      mockPhish.mockResolvedValue({
        safe: false,
        threats: [{ domain: "evil.com", severity: "high", score: 80, keywords: ["login"] }],
      });

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", '<a href="https://evil.com">phish</a>', true);

      expect(mockInsertScanLog).toHaveBeenCalledWith(
        d1,
        expect.objectContaining({
          pageId: "abc1234",
          status: "blocked",
          reason: "phishing",
          threats: JSON.stringify([{ domain: "evil.com", severity: "high", score: 80, keywords: ["login"] }]),
          isAnonymous: true,
        })
      );
    });

    it("AI 不通过时写入 blocked 记录（reason=ai + verdict）", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue([]);
      mockAi.mockResolvedValue(AI_BLOCK);

      await scanHtmlInBackground({ bucket, d1, ai }, "abc1234", "<p>suspicious</p>", false);

      expect(mockInsertScanLog).toHaveBeenCalledWith(
        d1,
        expect.objectContaining({
          pageId: "abc1234",
          status: "blocked",
          reason: "ai",
          threats: JSON.stringify(AI_BLOCK),
        })
      );
    });

    it("启发式证据命中时按 phishing 记录，而不是笼统的 ai", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue([]);
      mockAi.mockResolvedValue({ ...AI_BLOCK, blockedBy: "heuristic", model: "heuristic", confidence: 100 });

      await scanHtmlInBackground({ bucket, d1, ai }, "abc1234", "<p>suspicious</p>", false);

      expect(mockInsertScanLog).toHaveBeenCalledWith(
        d1,
        expect.objectContaining({ status: "blocked", reason: "phishing" })
      );
    });

    it("模型给了负面结论但证据不足时放行，并把结论留在 approved 记录里", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue([]);
      const flagged = { ...AI_BLOCK, safe: true, action: "flagged" as const };
      mockAi.mockResolvedValue(flagged);

      await scanHtmlInBackground({ bucket, d1, ai }, "abc1234", "<p>essay</p>", false);

      expect(mockDeletePageObjects).not.toHaveBeenCalled();
      expect(mockInsertScanLog).toHaveBeenCalledWith(
        d1,
        expect.objectContaining({ status: "approved", threats: JSON.stringify(flagged) })
      );
    });

    it("审核异常时写入 error 记录", async () => {
      mockDetect.mockImplementation(() => { throw new Error("parse error"); });

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", "<p>content</p>", false);

      expect(mockInsertScanLog).toHaveBeenCalledWith(
        d1,
        expect.objectContaining({
          pageId: "abc1234",
          status: "error",
          threats: JSON.stringify({ error: "Error: parse error" }),
        })
      );
    });

    it("无 d1 时不写 scan_log 也不抛错", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue([]);

      await expect(
        scanHtmlInBackground({ bucket }, "abc1234", "<p>ok</p>", false)
      ).resolves.not.toThrow();
      expect(mockInsertScanLog).not.toHaveBeenCalled();
    });
  });

  describe("不安全内容 - 删除页面", () => {
    it("正则检测不通过时删除已登录用户页面", async () => {
      mockDetect.mockReturnValue({
        safe: false,
        threats: [{ label: "iframe", count: 1 }],
        sanitizedHtml: "",
      });

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", "<iframe src='evil.com'>", false);

      expect(mockDeletePageObjects).toHaveBeenCalledWith(bucket, "abc1234");
      expect(mockDeleteRecord).toHaveBeenCalledWith(d1, "abc1234");
    });

    it("正则检测不通过时删除匿名用户 tmp/ 文件", async () => {
      mockDetect.mockReturnValue({
        safe: false,
        threats: [{ label: "iframe", count: 1 }],
        sanitizedHtml: "",
      });

      await scanHtmlInBackground({ bucket, d1 }, "xyz7890", "<iframe src='evil.com'>", true);

      expect(mockDeleteTmp).toHaveBeenCalledWith(bucket, "xyz7890");
      expect(mockDeletePageObjects).not.toHaveBeenCalled();
      expect(mockDeleteRecord).not.toHaveBeenCalled();
    });

    it("钓鱼域名检测不通过时删除页面", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue(["evil.com"]);
      mockPhish.mockResolvedValue({
        safe: false,
        threats: [{ domain: "evil.com", severity: "high", score: 80, keywords: ["login"] }],
      });

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", '<a href="https://evil.com">phish</a>', false);

      expect(mockDeletePageObjects).toHaveBeenCalledWith(bucket, "abc1234");
      expect(mockDeleteRecord).toHaveBeenCalledWith(d1, "abc1234");
    });

    it("AI 检测不通过时删除页面", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue([]);
      mockAi.mockResolvedValue(AI_BLOCK);

      await scanHtmlInBackground({ bucket, d1, ai }, "abc1234", "<p>suspicious</p>", false);

      expect(mockDeletePageObjects).toHaveBeenCalledWith(bucket, "abc1234");
      expect(mockDeleteRecord).toHaveBeenCalledWith(d1, "abc1234");
    });

    it("AI 审核不可用（超时/模型失败）时标记待审，保留页面与分享设置", async () => {
      mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
      mockExtract.mockReturnValue([]);
      mockAi.mockResolvedValue({
        ...AI_BLOCK,
        safe: false,
        verdict: "unavailable",
        confidence: 0,
        reason: "ai unavailable: ai timeout",
        action: "pending",
      });

      await scanHtmlInBackground({ bucket, d1, ai }, "abc1234", "<p>content</p>", false);

      expect(mockDeletePageObjects).not.toHaveBeenCalled();
      expect(mockDeleteRecord).not.toHaveBeenCalled();
      expect(mockInsertScanLog).toHaveBeenCalledWith(
        d1,
        expect.objectContaining({ status: "pending", reason: "ai_unavailable" })
      );
      // 不再永久取消分享/删缩略图：广场查询按最新审核状态临时隐藏，重审通过后自动恢复
      expect(mockInsertScanLog).toHaveBeenCalledTimes(1);
    });
  });

  describe("容错", () => {
    it("检测异常时不影响页面（不删除）", async () => {
      mockDetect.mockImplementation(() => { throw new Error("parse error"); });

      await scanHtmlInBackground({ bucket, d1 }, "abc1234", "<p>content</p>", false);

      expect(mockDeletePageObjects).not.toHaveBeenCalled();
    });

    it("删除失败不抛出异常", async () => {
      mockDetect.mockReturnValue({
        safe: false,
        threats: [{ label: "iframe", count: 1 }],
        sanitizedHtml: "",
      });
      mockDeletePageObjects.mockRejectedValue(new Error("r2 down"));

      await expect(
        scanHtmlInBackground({ bucket, d1 }, "abc1234", "<iframe>", false)
      ).resolves.not.toThrow();
    });
  });
});

describe("rescanPendingPages", () => {
  it("读取待审页面 HTML 重审：通过后写入 approved 恢复广场展示", async () => {
    mockListPending.mockResolvedValue(["p1"]);
    mockDetect.mockReturnValue({ safe: true, threats: [], sanitizedHtml: "<p>ok</p>" });
    mockExtract.mockReturnValue([]);
    mockAi.mockResolvedValue({
      ...AI_BLOCK,
      safe: true,
      verdict: "safe",
      confidence: 95,
      reason: "ok",
      action: "none",
    });
    const bucket = { get: vi.fn().mockResolvedValue({ text: async () => "<p>ok</p>" }) } as unknown as R2Bucket;
    const d1 = {} as D1Database;

    const result = await rescanPendingPages({ d1, bucket, ai: {} as Ai });

    expect(result.scanned).toBe(1);
    expect(bucket.get).toHaveBeenCalledWith("p1.html");
    expect(mockInsertScanLog).toHaveBeenCalledWith(
      d1,
      expect.objectContaining({ pageId: "p1", status: "approved" })
    );
  });

  it("缺少 bucket 或无待审页面时直接返回 0", async () => {
    expect(await rescanPendingPages({ d1: {} as D1Database })).toEqual({ scanned: 0 });
    mockListPending.mockResolvedValue([]);
    expect(await rescanPendingPages({ d1: {} as D1Database, bucket: {} as R2Bucket })).toEqual({ scanned: 0 });
  });
});

describe("serveUserPage - 被下架页面提示", () => {
  const makeBucket = () => ({ get: vi.fn().mockResolvedValue(null) }) as unknown as R2Bucket;

  it("有 blocked 记录时返回 410 及原因（regex 显示标签名）", async () => {
    const bucket = makeBucket();
    mockGetBlocked.mockResolvedValue({ reason: "regex", labels: ["iframe", "object"] });

    const res = await serveUserPage(
      { d1: {} as D1Database, bucket },
      "abc1234",
      "zh-CN,zh;q=0.9"
    );

    expect(res.status).toBe(410);
    const body = await res.text();
    expect(body).toContain("该页面因违反内容规范已被下架");
    expect(body).toContain("iframe, object");
    expect(bucket.get).toHaveBeenCalled();
  });

  it("phishing 原因只显示类别文案，不泄露 threats 细节", async () => {
    mockGetBlocked.mockResolvedValue({ reason: "phishing", labels: [] });

    const res = await serveUserPage(
      { d1: {} as D1Database, bucket: makeBucket() },
      "abc1234",
      "zh-CN,zh;q=0.9"
    );

    expect(res.status).toBe(410);
    const body = await res.text();
    expect(body).toContain("页面包含疑似钓鱼/欺诈内容");
    expect(body).not.toContain("evil.com");
  });

  it("无 blocked 记录时返回普通 404", async () => {
    mockGetBlocked.mockResolvedValue(null);

    const res = await serveUserPage(
      { d1: {} as D1Database, bucket: makeBucket() },
      "abc1234",
      "zh-CN,zh;q=0.9"
    );

    expect(res.status).toBe(404);
    const body = await res.text();
    expect(body).toContain("页面不存在或已过期");
  });

  it("blocked 查询异常时回退普通 404", async () => {
    mockGetBlocked.mockRejectedValue(new Error("d1 down"));

    const res = await serveUserPage(
      { d1: {} as D1Database, bucket: makeBucket() },
      "abc1234",
      "zh-CN,zh;q=0.9"
    );

    expect(res.status).toBe(404);
  });

  it("英文 Accept-Language 返回英文下架页", async () => {
    mockGetBlocked.mockResolvedValue({ reason: "ai", labels: [] });

    const res = await serveUserPage(
      { d1: {} as D1Database, bucket: makeBucket() },
      "abc1234",
      "en-US,en;q=0.9"
    );

    expect(res.status).toBe(410);
    const body = await res.text();
    expect(body).toContain("did not pass AI safety review");
  });

  it("getLatestBlockedScan 使用页面 id 查询", async () => {
    mockGetBlocked.mockResolvedValue(null);
    const d1 = {} as D1Database;

    await serveUserPage({ d1, bucket: makeBucket() }, "abc1234", "zh");

    expect(mockGetBlocked).toHaveBeenCalledWith(d1, "abc1234");
  });
});
