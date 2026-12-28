/// <reference types="@cloudflare/workers-types" />
import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";
import api from "~/../server/api";
import { cleanupAnonymousUploads, getTmpExpiryMs } from "~/../server/features/pages/pages.storage";
import { createAuth } from "~/../server/auth";
import { getUserByApiKey } from "~/../server/features/pages/apikey.service";
import { Hono } from "hono";
import { cors } from "hono/cors";
import i18n, { loadLocale } from "~/lib/i18n";
import interFontUrl from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import {
  parseLangFromPath,
  stripLangPrefix,
  DEFAULT_LANG,
  type Lang,
} from "~/lib/seo";

type Bindings = {
  BUCKET?: R2Bucket;
  D1?: D1Database;
  AI?: Ai;
  BETTER_AUTH_URL?: string;
  BETTER_AUTH_SECRET?: string;
  BETTER_AUTH_API_KEY?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  /** 匿名 tmp 上传过期毫秒数，默认 7 天 */
  TMP_EXPIRY_MS?: string;
};

// In Vite dev mode, c.env is undefined — use getPlatformProxy for local D1/R2
// Note: `wrangler` is NOT available in production Workers, so this must
// use a dynamic import with a variable to prevent esbuild from bundling it
let devProxy: any = null;
const WRANGLER_MODULE = "wrangler";
async function getDevBindings() {
  if (!devProxy) {
    const mod = await import(WRANGLER_MODULE);
    devProxy = await mod.getPlatformProxy();
  }
  return devProxy;
}

const startHandler = createStartHandler(defaultStreamHandler);

const app = new Hono<{ Bindings: Bindings; Variables: { user: any; session: any } }>();

const HSTS = "max-age=31536000; includeSubDomains";

// URL hygiene. Runs first so redirects happen before any binding/SSR work.
// Host canonicalization (www.100mini.com → 100mini.com, 301) is handled at
// the edge by a Cloudflare Redirect Rule. Here we only normalize trailing
// slashes (except root) → 301 to the slash-less path; TanStack Router emitted
// 307 here, but a permanent redirect is the correct signal.
app.use("*", async (c, next) => {
  const url = new URL(c.req.url);
  let canonicalize = false;

  if (
    (c.req.method === "GET" || c.req.method === "HEAD") &&
    url.pathname.length > 1 &&
    url.pathname.endsWith("/") &&
    !url.pathname.startsWith("/assets/")
  ) {
    url.pathname = url.pathname.replace(/\/+$/, "");
    canonicalize = true;
  }

  if (canonicalize) {
    const res = c.redirect(url.toString(), 301);
    res.headers.set("Strict-Transport-Security", HSTS);
    return res;
  }

  await next();
  c.header("Strict-Transport-Security", HSTS);

  // Early Hints: Cloudflare 会缓存 HTML 响应上的 `Link: rel=preload` 头，
  // 后续请求先回 103 Early Hints 预加载字体，早于 HTML/CSS 到达。
  const type = c.res.headers.get("content-type") ?? "";
  if (
    (c.req.method === "GET" || c.req.method === "HEAD") &&
    type.includes("text/html")
  ) {
    c.header(
      "Link",
      `<${interFontUrl}>; rel="preload"; as="font"; type="font/woff2"; crossorigin`,
      { append: true },
    );
  }
});

// Advertise the Markdown alternate for 100 Questions detail pages. Agents that
// prefer plain text can follow this Link header instead of parsing the HTML.
app.use("*", async (c, next) => {
  await next();
  const url = new URL(c.req.url);
  if (!/^\/(?:(?:zh|es|pt|fr)\/)?100-questions\/[a-z0-9-]+$/.test(url.pathname)) return;
  const type = c.res.headers.get("content-type") ?? "";
  if (!type.includes("text/html")) return;
  c.header(
    "Link",
    `<${url.origin}${url.pathname}.md>; rel="alternate"; type="text/markdown"`,
    { append: true },
  );
});

// Inject local Cloudflare bindings in dev mode
app.use("*", async (c, next) => {
  if (!c.env?.D1) {
    try {
      const proxy = await getDevBindings();
      c.env = { ...c.env, ...proxy.env } as any;
      (globalThis as any).__CF_ENV__ = { D1: proxy.env.D1, BUCKET: proxy.env.BUCKET, AI: proxy.env.AI };
    } catch (err) {
      console.warn("Local bindings not available:", (err as Error).message);
    }
  } else {
    (globalThis as any).__CF_ENV__ = { D1: c.env.D1, BUCKET: c.env.BUCKET, AI: c.env.AI };
  }
  return next();
});

// CORS for auth endpoints
app.use("/api/auth/*", cors({
  origin: ["https://www.100mini.com", "http://localhost:3000", "http://localhost:5173", "http://localhost:5174"],
  credentials: true,
}));

// Cache auth instances by baseURL
const authCache = new Map<string, ReturnType<typeof createAuth>>();
function getAuth(env: any, requestURL?: string) {
  const baseURL = requestURL ? new URL(requestURL).origin : (env?.BETTER_AUTH_URL || "");
  if (!authCache.has(baseURL)) {
    authCache.set(baseURL, createAuth(env, requestURL));
  }
  return authCache.get(baseURL)!;
}

// Better Auth handler (only if D1 is available)
app.all("/api/auth/*", async (c) => {
  const auth = getAuth(c.env ?? {}, c.req.url);
  if (!auth) {
    return c.json({ error: "auth not available" }, 503);
  }
  return auth.handler(c.req.raw);
});

// Auth session middleware for all /api/* routes
app.use("/api/*", async (c, next) => {
  // Skip auth routes (already handled above)
  if (c.req.path.startsWith("/api/auth")) return next();

  // 1. Try cookie session (better-auth)
  const auth = getAuth(c.env ?? {}, c.req.url);
  if (auth) {
    const session = await auth.api.getSession({ headers: c.req.raw.headers });
    if (session?.user) {
      c.set("user", session.user);
      c.set("session", session.session);
      return next();
    }
  }

  // 2. Try API key (Bearer token)
  const bearer = c.req.header("authorization")?.replace(/^Bearer\s+/i, "");
  if (bearer && c.env?.D1) {
    try {
      const user = await getUserByApiKey(c.env.D1, bearer);
      if (user) {
        c.set("user", user);
        c.set("session", null);
        return next();
      }
    } catch (e) {
      console.error("API key lookup failed:", e);
    }
  }

  c.set("user", null);
  c.set("session", null);
  return next();
});

// Mount all existing API routes (they define their own /api/*, /p/*, /robots.txt paths)
app.route("/", api);

// All other routes go to TanStack Start SSR.
//
// URL-based i18n: the language is encoded in the path prefix (/zh/..., /es/...,
// etc.). en (default) has no prefix and lives at root. Here we:
//   1. Detect the language from the URL.
//   2. Switch the i18n instance so SSR renders the right language.
//   3. Strip the prefix and forward the stripped path to the SSR handler, so the
//      flat TanStack route tree (/ , /square, ...) matches regardless of lang.
//
// Non-app routes (user pages /p/*, API /api/*, robots, sitemaps, thumbnails)
// are registered above via `app.route("/", api)` at root only. Any language-
// prefixed request for them is 301-redirected to the canonical root URL so they
// aren't duplicated across language prefixes.
app.all("*", async (c) => {
  const url = new URL(c.req.url);

  // SSR 期间 route loader 通过 Hono RPC 客户端自取 /api/*（fetch 需要绝对 URL）。
  // 注：同 isolate 并发请求会互相覆盖，对公开只读接口无影响；
  // 迁移需要鉴权的 SSR 接口时须改为按请求透传 cookie。
  (globalThis as any).__SSR_ORIGIN__ = url.origin;

  // Migration: English was previously the prefixed language (/en/...). It is
  // now the default served at root with no prefix. 301-redirect legacy /en URLs
  // so old bookmarks/links and any previously-indexed pages resolve to the
  // canonical root URL.
  if (url.pathname === "/en" || url.pathname.startsWith("/en/")) {
    const rest = url.pathname.slice("/en".length) || "/";
    return c.redirect(rest + url.search, 301);
  }

  const lang = parseLangFromPath(url.pathname) as Lang;
  // 只加载当前语言的 locale（chunk），再切换 i18n 语言，保证 SSR 文案正确
  await loadLocale(lang);
  await i18n.changeLanguage(lang);

  if (lang === DEFAULT_LANG) {
    return startHandler(c.req.raw);
  }

  const basePath = stripLangPrefix(url.pathname);
  const rootOnly =
    basePath.startsWith("/p/") ||
    basePath.startsWith("/api/") ||
    basePath.startsWith("/thumbnails/") ||
    basePath === "/robots.txt" ||
    basePath.startsWith("/sitemap");
  if (rootOnly) {
    return c.redirect(basePath + url.search, 301);
  }

  const rewritten = new URL(basePath + url.search + url.hash, url.origin);
  const res = await startHandler(new Request(rewritten, c.req.raw));

  // The SSR router uses basepath "/" (we stripped the prefix above), so any
  // redirect it emits (e.g. search-param normalization like /square → /square?q=)
  // lacks the language prefix and would drop the user back to the default
  // language. Re-add the prefix to internal redirect Location headers so
  // language is preserved across server-side redirects.
  if (
    lang !== DEFAULT_LANG &&
    res.status >= 300 &&
    res.status < 400
  ) {
    const loc = res.headers.get("location");
    if (loc && loc.startsWith("/") && loc !== `/${lang}` && !loc.startsWith(`/${lang}/`)) {
      const newRes = new Response(res.body, res);
      newRes.headers.set("location", `/${lang}${loc}`);
      return newRes;
    }
  }
  return res;
});

// Cron trigger: cleanup expired anonymous uploads daily (3 AM UTC)
// Also cleans up old upload logs (90-day retention)
export async function scheduled(_event: ScheduledEvent, env: Bindings, _ctx: ExecutionContext) {
  // Cleanup expired anonymous uploads
  if (env.BUCKET) {
    try {
      const count = await cleanupAnonymousUploads(env.BUCKET, getTmpExpiryMs(env));
      console.log(`[cron] cleaned up ${count} expired anonymous upload(s)`);
    } catch (err) {
      console.error("[cron] cleanup failed:", err);
    }
  }

  // Burn expired pages (到期自选）并清理过期焚毁事件
  if (env.D1) {
    try {
      const { listExpiredActivePages } = await import("./../server/features/pages/pages.repo");
      const { burnPageContent } = await import("./../server/features/pages/pages.service");
      const now = Date.now();
      const expired = await listExpiredActivePages(env.D1, now);
      for (const p of expired) {
        await burnPageContent({ d1: env.D1, bucket: env.BUCKET }, p.id, "expired");
      }
      console.log(`[cron] burned ${expired.length} expired page(s)`);
    } catch (err) {
      console.error("[cron] expired page burn failed:", err);
    }

    // 重审 AI 审核不可用期间被标记 pending 的页面（通过则自动恢复广场展示）
    try {
      const { rescanPendingPages } = await import("./../server/features/pages/pages.service");
      const { scanned } = await rescanPendingPages({ d1: env.D1, bucket: env.BUCKET, ai: env.AI }, 10);
      console.log(`[cron] rescanned ${scanned} pending page(s)`);
    } catch (err) {
      console.error("[cron] pending rescan failed:", err);
    }

    try {
      const { deleteOldBurnEvents } = await import("./../server/features/pages/pages.repo");
      const cutoff = Date.now() - 90 * 24 * 60 * 60 * 1000;
      const burnCount = await deleteOldBurnEvents(env.D1, cutoff);
      console.log(`[cron] cleaned up ${burnCount} burn event(s)`);
    } catch (err) {
      console.error("[cron] burn event cleanup failed:", err);
    }
  }

  // Cleanup orphaned thumbnails (only pages shared to the square keep thumbnails)
  if (env.D1 && env.BUCKET) {
    try {
      const { cleanupOrphanThumbnails } = await import("./../server/features/square/square.service");
      const { deleted, scanned } = await cleanupOrphanThumbnails(env.D1, env.BUCKET);
      console.log(`[cron] cleaned up ${deleted}/${scanned} orphan thumbnail(s)`);
    } catch (err) {
      console.error("[cron] thumbnail cleanup failed:", err);
    }
  }

  // Cleanup old logs (90 days). 三张表的隔离在 cleanupOldLogs 内部完成：
  // 单表失败只记进 failures，既不影响其它两张，也不会漏掉后面的 rank 清理。
  if (env.D1) {
    const cutoff = Date.now() - 90 * 24 * 60 * 60 * 1000;

    try {
      const { cleanupOldLogs } = await import("./../server/features/admin/upload-log.repo");
      const { deleted, failures } = await cleanupOldLogs(env.D1, cutoff);
      console.log(
        `[cron] cleaned up ${deleted.upload_log} upload log(s), ${deleted.scan_log} scan log(s), ${deleted.upload_rate_log} rate log(s)`
      );
      for (const { table, error } of failures) {
        console.error(`[cron] ${table} cleanup failed:`, error);
      }
    } catch (err) {
      console.error("[cron] log cleanup failed:", err);
    }

    // Cleanup old Delivery Rush rank records (90 days)
    try {
      const { cleanupOldRecords } = await import("./../server/features/rank/rank.service");
      await cleanupOldRecords(env.D1);
      console.log("[cron] cleaned up old delivery rush rank record(s)");
    } catch (err) {
      console.error("[cron] rank cleanup failed:", err);
    }

    // Cleanup old Enso rank records (90 days)
    try {
      const { cleanupOldEnsoRecords } = await import("./../server/features/enso/enso.service");
      await cleanupOldEnsoRecords(env.D1);
      console.log("[cron] cleaned up old enso rank record(s)");
    } catch (err) {
      console.error("[cron] enso rank cleanup failed:", err);
    }

    // Cleanup old Outbreak Delivery rank records (90 days)
    try {
      const { cleanupOldOutbreakRecords } = await import("./../server/features/outbreak/outbreak.service");
      await cleanupOldOutbreakRecords(env.D1);
      console.log("[cron] cleaned up old outbreak rank record(s)");
    } catch (err) {
      console.error("[cron] outbreak rank cleanup failed:", err);
    }
  }
}

export default app;
