import { eq, and, desc, sql } from "drizzle-orm";
import { createDb } from "../../db";
import { page, user } from "../../db/schema";

/**
 * 广场数据访问层 (Repository)
 * 只做数据读写，不含业务规则，不感知 HTTP
 */

/** 广场列表查询的原始行结构 (sharedAt 为 Date，由 service 层转换) */
export interface SharedPageRow {
  id: string;
  slug: string | null;
  title: string | null;
  category: string | null;
  tags: string | null;
  viewCount: number;
  sharedAt: Date | null;
  previewPath: string | null;
  userName: string | null;
  userImage: string | null;
}

/** 按分享时间倒序分页拉取已分享到广场的页面 (多取一条用于判断 hasMore) */
export async function listSharedPages(
  d1: D1Database,
  offset: number,
  limit: number
): Promise<SharedPageRow[]> {
  const db = createDb(d1);
  return db
    .select({
      id: page.id,
      slug: page.slug,
      title: page.title,
      category: page.category,
      tags: page.tags,
      viewCount: page.viewCount,
      sharedAt: page.sharedAt,
      previewPath: page.previewPath,
      userName: user.name,
      userImage: user.image,
    })
    .from(page)
    .leftJoin(user, eq(page.userId, user.id))
    // 最新一次审核为 pending 的页面暂不在广场展示（审核恢复后自动重新出现）
    .where(
      and(
        eq(page.isSharedToSquare, true),
        sql`NOT EXISTS (
          SELECT 1 FROM scan_log sl
          WHERE sl.id = (SELECT MAX(sl2.id) FROM scan_log sl2 WHERE sl2.page_id = ${page.id})
            AND sl.status = 'pending'
        )`
      )
    )
    .orderBy(desc(page.sharedAt))
    .limit(limit + 1)
    .offset(offset);
}

/** 判断页面是否存在且属于指定用户 */
export async function isPageOwnedBy(
  d1: D1Database,
  pageId: string,
  userId: string
): Promise<boolean> {
  const db = createDb(d1);
  const rows = await db
    .select({ id: page.id })
    .from(page)
    .where(and(eq(page.id, pageId), eq(page.userId, userId)))
    .limit(1);
  return rows.length > 0;
}

/** 取消页面在广场的分享，并清空缩略图引用 */
export async function clearSquareSharing(d1: D1Database, pageId: string): Promise<void> {
  const db = createDb(d1);
  await db
    .update(page)
    .set({ isSharedToSquare: false, sharedAt: null, previewPath: null })
    .where(eq(page.id, pageId));
}

/** 所有已分享到广场的页面 id（判断缩略图是否仍被需要） */
export async function listSharedPageIds(d1: D1Database): Promise<string[]> {
  const db = createDb(d1);
  const rows = await db
    .select({ id: page.id })
    .from(page)
    .where(eq(page.isSharedToSquare, true));
  return rows.map((r) => r.id);
}

/** 清空非分享页面的缩略图引用，返回受影响行数 */
export async function clearNonSharedPreviewPaths(d1: D1Database): Promise<number> {
  const res = await d1
    .prepare("UPDATE page SET preview_path = NULL WHERE is_shared_to_square = 0 AND preview_path IS NOT NULL")
    .run();
  return res.meta?.changes ?? 0;
}
