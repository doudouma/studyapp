/**
 * 页面分类（上传表单 / 广场筛选 / 卡片标签 / SEO 描述）的唯一数据契约来源。
 *
 * labelKey 对应 app/lib/locales/*.json 中的 i18n key。
 * 服务端不能运行时 import app/，SEO 中文标签在 pages.service.ts 内单独映射。
 */
export const PAGE_CATEGORIES = [
  { key: "general", labelKey: "home.select.default" },
  { key: "language", labelKey: "home.select.language" },
  { key: "math", labelKey: "home.select.math" },
  { key: "physics", labelKey: "home.select.physics" },
  { key: "chemistry", labelKey: "home.select.chemistry" },
  { key: "history", labelKey: "home.select.history" },
  { key: "biology", labelKey: "home.select.biology" },
  { key: "geography", labelKey: "home.select.geography" },
  { key: "tool", labelKey: "home.select.tool" },
  { key: "game", labelKey: "home.select.game" },
  { key: "other", labelKey: "home.select.other" },
] as const;

export type PageCategory = (typeof PAGE_CATEGORIES)[number]["key"];

/** 旧分类 key → 新 key（chinese / english 已合并为 language） */
export const LEGACY_CATEGORY_ALIASES: Record<string, PageCategory> = {
  chinese: "language",
  english: "language",
};

/** 把任意存储值归一化为合法分类 key；未知值回退到 other */
export function normalizeCategory(category: string | null | undefined): PageCategory {
  const raw = category || "general";
  const aliased = LEGACY_CATEGORY_ALIASES[raw];
  if (aliased) return aliased;
  const found = PAGE_CATEGORIES.find((c) => c.key === raw);
  return found ? found.key : "other";
}

/** 分类 key → i18n labelKey（含旧 key 兼容；未知 key 原样返回，由 t() 回退显示原值） */
export function categoryLabelKey(category: string | null | undefined): string {
  const raw = category || "general";
  const aliased = LEGACY_CATEGORY_ALIASES[raw];
  const key = aliased ?? raw;
  const found = PAGE_CATEGORIES.find((c) => c.key === key);
  return found ? found.labelKey : raw;
}
