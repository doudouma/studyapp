import type { SquareItem } from "@shared/types/square";

export const SQUARE_TOP_TAG_LIMIT = 10;

/** 统计已加载页面标签：页面内去重，按出现次数降序、字母序稳定排序 */
export function collectSquareTags(items: Pick<SquareItem, "tags">[]): string[] {
  const tagCounts = new Map<string, number>();
  for (const item of items) {
    const seen = new Set(
      (item.tags || "")
        .split(/[,，]+/)
        .map((tag) => tag.trim())
        .filter(Boolean)
    );
    for (const tag of seen) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag);
}

/** 计算当前应展示的标签：默认 Top N；选中标签不在其中时保留补位 */
export function getVisibleSquareTags(
  allTags: string[],
  activeTag: string,
  showAll: boolean,
  limit = SQUARE_TOP_TAG_LIMIT
): { displayedTags: string[]; hasMoreTags: boolean } {
  const visibleTags = showAll ? allTags : allTags.slice(0, limit);
  const displayedTags =
    activeTag && !visibleTags.includes(activeTag) ? [...visibleTags, activeTag] : visibleTags;
  return { displayedTags, hasMoreTags: allTags.length > limit };
}
