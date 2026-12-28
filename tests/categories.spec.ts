import { describe, it, expect } from "vitest";
import {
  PAGE_CATEGORIES,
  normalizeCategory,
  categoryLabelKey,
} from "../shared/types/categories";

describe("page categories", () => {
  it("包含 language / tool / game，且不再包含 chinese / english", () => {
    const keys = PAGE_CATEGORIES.map((c) => c.key) as string[];
    expect(keys).toContain("language");
    expect(keys).toContain("tool");
    expect(keys).toContain("game");
    expect(keys).not.toContain("chinese");
    expect(keys).not.toContain("english");
  });

  it("旧分类 chinese / english 归一化为 language", () => {
    expect(normalizeCategory("chinese")).toBe("language");
    expect(normalizeCategory("english")).toBe("language");
    expect(categoryLabelKey("chinese")).toBe("home.select.language");
    expect(categoryLabelKey("english")).toBe("home.select.language");
  });

  it("空值与未知值处理", () => {
    expect(normalizeCategory(null)).toBe("general");
    expect(normalizeCategory("astronomy")).toBe("other");
    expect(categoryLabelKey("astronomy")).toBe("astronomy");
  });
});
