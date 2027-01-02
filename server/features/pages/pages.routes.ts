import { Hono } from "hono";
import type { AppEnv } from "../../types";
import {
  ServiceError,
  getMeInfo,
  listMyPages,
  deleteOwnPage,
  getPageContent,
  updateOwnPage,
  createUpload,
  savePageThumbnail,
  serveUserPage,
  serveThumbnail,
  normalizeTags,
  scanHtmlInBackground,
} from "./pages.service";
import { createApiKey, listApiKeys, revokeApiKey } from "./apikey.service";
import { detectLangFromHeader } from "./pages.render";
import { slugExists, listPopularPublicTags, normalizeTagLanguage } from "./pages.repo";
import { validateCustomSlug } from "@shared/types/pages";
import { cleanupAnonymousUploads, deletePageObjects, getTmpExpiryMs } from "./pages.storage";
import { insertUploadLog } from "../admin/upload-log.repo";
import { log } from "../../lib/log";

/**
 * Pages 路由层 (HTTP 边界)
 * 只做参数解析、认证检查与响应映射；业务逻辑在 service 层
 * 路径使用绝对路径，由主 api.ts 挂载在根路径
 */

/** 违规账号（role=banned）不能再上传/替换内容；service 层还有一层同样的兜底 */
function isBannedUser(user: { role?: string } | null | undefined): boolean {
  return user?.role === "banned";
}

const BANNED_MESSAGE = "账号因违规使用已被禁用";

export const pagesRoutes = new Hono<AppEnv>()
  .onError((err, c) => {
    if (err instanceof ServiceError) {
      return c.json({ error: err.message }, err.status as 400);
    }
    throw err; // 向上传播给主 api.ts 的全局 onError (500)
  })

  // 当前用户信息 + 配额（未登录返回匿名态而非 401，前端依赖此行为）
  .get("/api/me", async (c) => {
    const user = c.get("user");
    return c.json(await getMeInfo(c.env.D1, user));
  })

  // 自定义地址可用性检查（前端实时校验，与服务端 createUpload 同一规则）
  .get("/api/slug/available", async (c) => {
    const slug = (c.req.query("slug") || "").trim().toLowerCase();
    const verdict = validateCustomSlug(slug);
    if (verdict !== "ok") return c.json({ available: false, reason: verdict } as const);
    if (!c.env.D1) return c.json({ error: "database unavailable" }, 503);
    const taken = await slugExists(c.env.D1, slug);
    return c.json(taken ? { available: false, reason: "taken" } as const : { available: true } as const);
  })

  // 公开广场热门标签（仅聚合已分享到广场的活跃页面，按语言过滤）
  .get("/api/tags/popular", async (c) => {
    if (!c.env.D1) return c.json({ error: "database unavailable" }, 503);
    const lang = normalizeTagLanguage(c.req.query("lang")) ?? "en";
    // 返回足够多的公开标签供前端本地过滤联想（当前公开标签总量很小）
    const tags = await listPopularPublicTags(c.env.D1, 200, lang);
    c.header("Cache-Control", "public, max-age=300");
    return c.json({ tags });
  })

  // 我的页面列表
  .get("/api/pages", async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "未登录" }, 401);

    const pageParam = parseInt(c.req.query("page") || "1", 10) || 1;
    const pageSizeParam = parseInt(c.req.query("pageSize") || "10", 10) || 10;
    return c.json(await listMyPages(c.env.D1, user, pageParam, pageSizeParam));
  })

  // 删除我的页面
  .delete("/api/pages/:id", async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "未登录" }, 401);
    const pageId = c.req.param("id");
    await deleteOwnPage(c.env.D1, c.env?.BUCKET, user.id, pageId);
    if (c.env.D1) {
      insertUploadLog(c.env.D1, {
        userId: user.id,
        pageId,
        event: "delete",
        isAnonymous: false,
        ip: c.req.header("cf-connecting-ip") || c.req.header("x-forwarded-for")?.split(",")[0]?.trim() || null,
      });
    }
    return c.json({ success: true });
  })

  // 读取我的页面内容（编辑器用）
  .get("/api/pages/:id/content", async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "未登录" }, 401);

    const content = await getPageContent(c.env.D1, c.env?.BUCKET, user.id, c.req.param("id"));
    return c.json({ content });
  })

  // 更新页面（JSON 元数据/内容 或 multipart 文件替换）
  .patch("/api/pages/:id", async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "未登录" }, 401);
    if (isBannedUser(user)) return c.json({ error: BANNED_MESSAGE }, 403);
    if (!c.env.D1) return c.json({ error: "database unavailable" }, 503);
    if (!c.env.BUCKET) return c.json({ error: "storage unavailable" }, 503);

    const pageId = c.req.param("id");
    const ct = c.req.header("content-type") || "";

    /** 更新成功后把新内容再送一次后台 AI 扫描（确定性检查已在 service 内同步做过） */
    const scheduleScan = async (html: string | undefined, prepared?: Parameters<typeof scanHtmlInBackground>[4]) => {
      if (!html) return;
      const task = scanHtmlInBackground(
        { d1: c.env.D1, bucket: c.env.BUCKET, ai: c.env.AI },
        pageId,
        html,
        false,
        prepared
      );
      try {
        c.executionCtx.waitUntil(task);
      } catch {
        await task;
      }
    };

    if (ct.includes("multipart/form-data")) {
      const body = await c.req.parseBody();
      const file = body.file;
      let fileInput: { bytes: Uint8Array; filename: string } | undefined;
      if (file instanceof File) {
        fileInput = { bytes: new Uint8Array(await file.arrayBuffer()), filename: file.name };
      }
      const { _html, _prepared, ...response } = await updateOwnPage({
        d1: c.env.D1,
        bucket: c.env.BUCKET,
        userId: user.id,
        pageId,
        title: ((body.title as string) || "").trim() || undefined,
        category: (body.category as string) || undefined,
        tags: normalizeTags((body.tags as string) || ""),
        slug: typeof body.slug === "string" ? body.slug : undefined,
        file: fileInput,
      });
      await scheduleScan(_html, _prepared);
      return c.json(response);
    }

    const body = await c.req.json<{
      title?: string;
      category?: string;
      tags?: string;
      slug?: string;
      content?: string;
    }>();
    const { _html, _prepared, ...response } = await updateOwnPage({
      d1: c.env.D1,
      bucket: c.env.BUCKET,
      userId: user.id,
      pageId,
      title: body.title,
      category: body.category,
      tags: body.tags,
      slug: body.slug,
      content: body.content,
    });
    await scheduleScan(_html, _prepared);
    return c.json(response);
  })

  // 上传页面（匿名 = 7 天临时；登录 = 永久，受配额限制）
  .post("/api/upload", async (c) => {
    const user = c.get("user");
    if (isBannedUser(user)) return c.json({ error: BANNED_MESSAGE }, 403);
    const body = await c.req.parseBody();
    const file = body.file;
    const ip = c.req.header("cf-connecting-ip") || c.req.header("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    log.info("上传请求", {
      userId: user?.id,
      isAnonymous: !user,
      ip,
      hasFile: file instanceof File,
      hasContent: typeof body.content === "string" && body.content.length > 0,
    });

    // 匿名上传频率限制：同一 IP 每天最多 5 次
    // 容错：限流表（upload_rate_log）缺失或 D1 异常时「放行」，绝不让限流功能阻塞上传
    if (!user && c.env.D1) {
      try {
        const dayStart = new Date();
        dayStart.setUTCHours(0, 0, 0, 0);
        const ts = dayStart.getTime();

        const row = await c.env.D1.prepare(
          "SELECT COUNT(*) as cnt FROM upload_rate_log WHERE ip = ? AND created_at > ?"
        ).bind(ip, ts).first<{ cnt: number }>();

        if (row && row.cnt >= 5) {
          const lang = detectLangFromHeader(c.req.header("accept-language"));
          const msg: Record<string, string> = {
            zh: "匿名上传已达今日上限（5次/天），请明天再试或登录后上传",
            en: "Anonymous upload limit reached (5/day). Try again tomorrow or log in to upload.",
            es: "Límite de carga anónima alcanzado (5/día). Inténtelo mañana o inicie sesión para subir.",
            fr: "Limite d'upload anonyme atteinte (5/jour). Réessayez demain ou connectez-vous.",
            pt: "Limite de upload anônimo atingido (5/dia). Tente amanhã ou faça login para enviar.",
          };
          log.warn("上传被限流", { ip, count: row.cnt, status: "rate_limited" });
          return c.json({ error: msg[lang] || msg.en }, 429);
        }

        // 记录本次上传
        await c.env.D1.prepare(
          "INSERT INTO upload_rate_log (ip, created_at) VALUES (?, ?)"
        ).bind(ip, Date.now()).run();
      } catch (e) {
        // 限流失败不影响上传主流程（仅失去限流能力）
        log.error("限流记录失败（已放行）", { error: String(e) });
      }
    }

    let fileInput: { bytes: Uint8Array; filename: string } | undefined;
    if (file instanceof File) {
      fileInput = { bytes: new Uint8Array(await file.arrayBuffer()), filename: file.name };
    }

    const result = await createUpload({
      d1: c.env.D1,
      bucket: c.env?.BUCKET,
      ai: c.env?.AI,
      user,
      title: ((body.title as string) || "").trim(),
      category: (body.category as string) || "general",
      tags: normalizeTags((body.tags as string) || ""),
      shareToSquare: body.shareToSquare === "true",
      customSlug: typeof body.customSlug === "string" ? body.customSlug : undefined,
      expiryPreset: typeof body.expiryPreset === "string" ? body.expiryPreset : undefined,
      expiryCustomMs:
        typeof body.expiryCustomMs === "string" && body.expiryCustomMs !== ""
          ? Number(body.expiryCustomMs)
          : undefined,
      maxViews:
        typeof body.maxViews === "string" && body.maxViews !== "" ? body.maxViews : undefined,
      ip,
      userAgent: c.req.header("user-agent") || undefined,
      content: typeof body.content === "string" ? body.content : undefined,
      file: fileInput,
    });

    log.info("上传成功", {
      pageId: result.id,
      userId: user?.id,
      isAnonymous: result._isAnonymous,
      title: result.title,
      url: result.url,
      status: "success",
    });

    // 安全扫描 + 写入上传日志（用 waitUntil 确保响应发送后仍能完成 D1 写入）
    const postUploadTasks = (async () => {
      if (c.env.D1) {
        await insertUploadLog(c.env.D1, {
          userId: user?.id ?? null,
          pageId: result.id,
          event: "upload",
          contentType: fileInput ? (fileInput.filename.endsWith(".zip") ? "zip" : "html") : "html",
          isAnonymous: result._isAnonymous,
          ip,
          fileSize: fileInput?.bytes.length ?? null,
          status: "success",
        });
      }
      await scanHtmlInBackground(
        { d1: c.env.D1, bucket: c.env?.BUCKET, ai: c.env?.AI },
        result.id,
        result._html,
        result._isAnonymous,
        result._prepared,
      );
    })();

    try {
      c.executionCtx.waitUntil(postUploadTasks);
    } catch {
      await postUploadTasks;
    }

    // 剥离内部字段后返回
    const { _html, _isAnonymous, _prepared, ...response } = result;
    return c.json(response);
  })

  // --- API Key management ---

  .post("/api/me/api-keys", async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "未登录" }, 401);
    const body = (await c.req.json<{ name?: string }>().catch(() => ({}))) as { name?: string };
    const name = (body.name || "").trim().slice(0, 64);
    if (!name) return c.json({ error: "名称不能为空" }, 400);
    try {
      const result = await createApiKey(c.env.D1!, user.id, name);
      return c.json(result);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "创建失败";
      return c.json({ error: msg }, 400);
    }
  })

  .get("/api/me/api-keys", async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "未登录" }, 401);
    const keys = await listApiKeys(c.env.D1!, user.id);
    return c.json({ keys });
  })

  .delete("/api/me/api-keys/:id", async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "未登录" }, 401);
    const ok = await revokeApiKey(c.env.D1!, user.id, c.req.param("id"));
    if (!ok) return c.json({ error: "Key not found or already revoked" }, 404);
    return c.json({ success: true });
  })

  // 上传页面缩略图（SnapDOM 生成的 WebP）
  .post("/api/upload-thumbnail", async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "未登录" }, 401);

    const body = await c.req.parseBody();
    const pageId = body.pageId as string;
    const thumbnail = body.thumbnail as File | null;
    if (!pageId || !thumbnail) return c.json({ error: "缺少参数" }, 400);

    const thumbResult = await savePageThumbnail(c.env.D1, c.env?.BUCKET, user.id, pageId, thumbnail);

    if (c.env.D1) {
      insertUploadLog(c.env.D1, {
        userId: user.id,
        pageId,
        event: "upload",
        contentType: "thumbnail",
        isAnonymous: false,
        ip: c.req.header("cf-connecting-ip") || c.req.header("x-forwarded-for")?.split(",")[0]?.trim() || null,
        fileSize: thumbnail.size,
      });
    }

    return c.json(thumbResult);
  })

  // 页面缩略图（长缓存）
  .get("/thumbnails/:id", async (c) => {
    const res = await serveThumbnail(c.env?.BUCKET, c.req.param("id"));
    if (!res) return c.json({ error: "not found" }, 404);
    return res;
  })

  // 用户页面访问（HTML + 资产），含过期惰性清理与焚毁
  .get("/p/*", async (c) => {
    const purpose = [
      c.req.header("purpose"),
      c.req.header("sec-purpose"),
      c.req.header("x-purpose"),
      c.req.header("x-moz"),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const isPrefetch = purpose.includes("prefetch") || purpose.includes("preview") || purpose.includes("prerender");
    return serveUserPage(
      {
        d1: c.env.D1,
        bucket: c.env?.BUCKET,
        tmpExpiryMs: getTmpExpiryMs(c.env),
        userAgent: c.req.header("user-agent") || undefined,
        isPrefetch,
      },
      c.req.path.replace(/^\/p\//, ""),
      c.req.header("accept-language")
    );
  });

// 供 admin 功能复用（admin 未迁移，仍在 server/api.ts）
export { cleanupAnonymousUploads, deletePageObjects };
