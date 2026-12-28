import { describe, it, expect, vi, afterEach } from "vitest";
import {
  listPopularPublicTags,
  normalizeTagLanguage,
  tagMatchesLanguage,
} from "../server/features/pages/pages.repo";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("listPopularPublicTags", () => {
  it("聚合公开页标签，按次数降序、大小写不敏感去重并限制数量", async () => {
    const all = vi.fn().mockResolvedValue({
      results: [
        { tags: "数学,语文" },
        { tags: "数学，Math" },
        { tags: "math 英语" },
        { tags: "" },
      ],
    });
    const prepare = vi.fn().mockReturnValue({ all });
    const d1 = { prepare } as unknown as D1Database;

    const tags = await listPopularPublicTags(d1, 2);

    expect(prepare).toHaveBeenCalledTimes(1);
    expect(String(prepare.mock.calls[0][0])).toContain("is_shared_to_square = 1");
    expect(String(prepare.mock.calls[0][0])).toContain("sl.status = 'pending'");
    expect(tags).toEqual(["数学", "Math"]);
  });

  it("limit 为 0 返回空数组", async () => {
    const d1 = {
      prepare: vi.fn().mockReturnValue({
        all: vi.fn().mockResolvedValue({ results: [{ tags: "数学" }] }),
      }),
    } as unknown as D1Database;

    expect(await listPopularPublicTags(d1, 0)).toEqual([]);
  });

  it("支持按语言过滤：中文只返回汉字标签，英文只返回纯拉丁标签", async () => {
    const all = vi.fn().mockResolvedValue({
      results: [
        { tags: "数学,语文,Math" },
        { tags: "design,数学" },
        { tags: "wow,for,z,форум" },
      ],
    });
    const d1 = { prepare: vi.fn().mockReturnValue({ all }) } as unknown as D1Database;

    expect(await listPopularPublicTags(d1, 20, "zh")).toEqual(["数学", "语文"]);
    expect(await listPopularPublicTags(d1, 20, "en")).toEqual(["Math", "design", "wow", "for", "z"]);
    expect(await listPopularPublicTags(d1, 20, "fr")).toEqual(["Math", "design", "wow", "for", "z"]);
  });

  it("语言标识归一化与脚本匹配", () => {
    expect(normalizeTagLanguage("zh-CN")).toBe("zh");
    expect(normalizeTagLanguage("EN_us")).toBe("en");
    expect(normalizeTagLanguage("ja")).toBeUndefined();
    expect(normalizeTagLanguage(undefined)).toBeUndefined();

    expect(tagMatchesLanguage("数学", "zh")).toBe(true);
    expect(tagMatchesLanguage("Java入门", "zh")).toBe(true);
    expect(tagMatchesLanguage("Java入门", "en")).toBe(false);
    expect(tagMatchesLanguage("JavaScript", "en")).toBe(true);
    expect(tagMatchesLanguage("форум", "en")).toBe(false);
  });
});
