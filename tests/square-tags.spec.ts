import { describe, it, expect } from "vitest";
import { collectSquareTags, getVisibleSquareTags } from "~/features/square/tags";

describe("collectSquareTags", () => {
  it("页面内去重后按出现次数降序、字母序排序", () => {
    const tags = collectSquareTags([
      { tags: "b,a,a" },
      { tags: "a，c" },
      { tags: "b,c" },
      { tags: "a,b" },
    ]);
    expect(tags).toEqual(["a", "b", "c"]);
  });

  it("忽略空标签与空字符串", () => {
    expect(collectSquareTags([{ tags: "" }, { tags: " , ， " }, { tags: "x" }])).toEqual(["x"]);
  });
});

describe("getVisibleSquareTags", () => {
  const allTags = Array.from({ length: 15 }, (_, i) => `tag${i}`);

  it("默认只显示 Top 10 并标记还有更多", () => {
    const { displayedTags, hasMoreTags } = getVisibleSquareTags(allTags, "", false);
    expect(displayedTags).toEqual(allTags.slice(0, 10));
    expect(hasMoreTags).toBe(true);
  });

  it("展开后显示全部标签", () => {
    const { displayedTags, hasMoreTags } = getVisibleSquareTags(allTags, "", true);
    expect(displayedTags).toEqual(allTags);
    expect(hasMoreTags).toBe(true);
  });

  it("选中标签不在 Top 10 时仍保留显示且不重复", () => {
    const collapsed = getVisibleSquareTags(allTags, "tag12", false);
    expect(collapsed.displayedTags).toEqual([...allTags.slice(0, 10), "tag12"]);

    const inTop = getVisibleSquareTags(allTags, "tag3", false);
    expect(inTop.displayedTags).toEqual(allTags.slice(0, 10));
  });

  it("标签不超过 10 个时不显示展开按钮", () => {
    const { displayedTags, hasMoreTags } = getVisibleSquareTags(["a", "b"], "", false);
    expect(displayedTags).toEqual(["a", "b"]);
    expect(hasMoreTags).toBe(false);
  });
});
