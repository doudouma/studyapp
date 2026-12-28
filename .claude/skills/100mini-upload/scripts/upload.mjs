#!/usr/bin/env node

/**
 * 100mini Upload CLI
 *
 * Publish HTML/ZIP pages to 100mini as shareable links.
 * Two modes:
 *   - Anonymous: no token, 5 uploads/day/IP, 7-day expiry, 5MB
 *   - Authenticated (--token / MINI_TOKEN): permanent by default, no daily cap, 50MB,
 *     metadata (title/category/tags), optional lifetime control
 *     (--expire / --max-views / --one-time), custom address (--slug) and
 *     Square sharing (--share-to-square)
 *
 * Zero dependencies. Requires Node.js >= 18 (fetch, FormData, Blob).
 */

import { readFileSync, statSync } from "node:fs";
import { basename } from "node:path";

// ── Defaults ────────────────────────────────────────────────────────────────

// NOTE: use the apex host. https://www.100mini.com 301-redirects to it, and a
// 301 on a POST is downgraded to GET by fetch, which 404s on /api/upload.
const BASE_URL_DEFAULT = "https://100mini.com";
const ANON_MAX_SIZE = 5 * 1024 * 1024; // MAX_CONTENT_SIZE
const USER_MAX_SIZE = 50 * 1024 * 1024; // MAX_USER_CONTENT_SIZE
const ALLOWED_EXT = [".html", ".htm", ".zip"];

// Categories (must match shared/types/categories.ts)
const VALID_CATEGORIES = [
  "general", "language", "math", "physics", "chemistry", "history",
  "biology", "geography", "tool", "game", "other",
];
// Legacy category keys: chinese/english were merged into language
const LEGACY_CATEGORY_ALIASES = new Map([
  ["chinese", "language"],
  ["english", "language"],
]);
const MAX_TAGS = 10;

/** Split/dedupe tags the same way the server's normalizeTags() does. */
function normalizeTags(raw) {
  return [...new Set(
    String(raw)
      .split(/[,，\s]+/)
      .map((t) => t.trim())
      .filter(Boolean)
  )];
}

// Lifetime options (authenticated uploads only)
const VALID_EXPIRY = ["permanent", "1h", "1d", "7d", "30d", "custom"];
const MIN_EXPIRY_MS = 60 * 1000;                 // 1 minute
const MAX_EXPIRY_MS = 30 * 24 * 60 * 60 * 1000;  // 30 days
const MAX_VIEWS_LIMIT = 1000;

/** Parse a duration like "45m", "12h", "5d" into milliseconds; null if invalid. */
function parseDurationMs(str) {
  const m = /^(\d+)\s*(m|h|d)$/i.exec(String(str).trim());
  if (!m) return null;
  const n = Number(m[1]);
  const unit = m[2].toLowerCase();
  const mult = unit === "m" ? 60_000 : unit === "h" ? 3_600_000 : 86_400_000;
  return n * mult;
}

// ── Argument parsing ────────────────────────────────────────────────────────

const BOOLEAN_FLAGS = new Set(["quiet", "anonymous", "one-time", "share-to-square", "square"]);

function parseArgs(argv) {
  const args = argv.slice(2);
  const opts = {};
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "-h" || a === "--help") {
      opts.help = true;
    } else if (a.startsWith("--") && BOOLEAN_FLAGS.has(a.slice(2))) {
      opts[a.slice(2)] = true;
    } else if (a.startsWith("--") && i + 1 < args.length) {
      const key = a.slice(2);
      opts[key] = args[++i];
    } else if (!a.startsWith("--")) {
      // positional — treat as file if no --file yet
      if (!opts.file) opts.file = a;
    }
  }
  return opts;
}

function printHelp() {
  const usage = `
Usage: node upload.mjs [options]

Modes:
  (default)       Anonymous upload — 5/day/IP, 7-day expiry, 5MB
  --token <key>   Authenticated upload — permanent or expiring, 50MB, no cap
  --anonymous     Force anonymous even if MINI_TOKEN env is set

Input (exactly one required):
  --file <path>   .html / .htm / .zip file
  --content <str> HTML string
  (stdin)         pipe HTML via stdin

Metadata (authenticated; ignored anonymously):
  --title <str>       page title (required for authenticated uploads)
  --tags <a,b>        comma/space-separated tags (max 10, deduplicated)
  --category <cat>    general | language | math | physics | chemistry | history |
                      biology | geography | tool | game | other (default: general)
                      (legacy chinese/english are normalized to language)
  --slug <s>          custom address /p/<slug> (costs 10 points)
  --share-to-square   share to the Learning Square (permanent + unlimited views only)

Lifetime options (authenticated; free, no points):
  --expire <p>         permanent | 1h | 1d | 7d | 30d | custom (default: permanent)
  --expire-custom <d>  duration for --expire custom: <n>m/h/d (e.g. 45m, 12h, 5d; max 30d)
  --max-views <n>      max opens before burning: 1-1000 (UI presets 1/3/5/10) or inf (default: inf)
  --one-time           burn-after-reading link (shorthand for --max-views 1)

Common:
  --base-url <u>      upload target (default: https://100mini.com)
  --quiet             print only the final URL
  -h, --help          show this help

Environment:
  MINI_TOKEN      default API key (overridden by --token; ignored with --anonymous)

Examples:
  node upload.mjs --file page.html
  node upload.mjs --content "<h1>hi</h1>" --quiet
  node upload.mjs --token 100m_xxxx --file app.zip --title "My App"
  node upload.mjs --token 100m_xxxx --file quiz.html --title "Quiz" --one-time
  node upload.mjs --token 100m_xxxx --file notes.html --title "Notes" --expire 1d
  node upload.mjs --token 100m_xxxx --file draft.html --title "Draft" --expire custom --expire-custom 12h
  node upload.mjs --token 100m_xxxx --file quiz.html --title "Quiz" --category game --tags quiz,interactive
  node upload.mjs --token 100m_xxxx --file page.html --title "Home" --slug my-home
  cat page.html | node upload.mjs --anonymous
`.trim();
  console.error(usage);
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function err(code, msg) {
  console.error(msg);
  process.exit(code);
}

function hasStdin() {
  return !process.stdin.isTTY;
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf-8");
}

// ── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const opts = parseArgs(process.argv);

  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  // Resolve token: --token > MINI_TOKEN env > none
  const token =
    opts.anonymous
      ? null
      : opts.token || process.env.MINI_TOKEN || null;

  // Resolve lifetime options (expiry / max views / one-time)
  let expiryPreset; // undefined = not requested, else preset string
  let expiryCustomMs = null;

  if (opts["one-time"] && opts["max-views"] !== undefined && Number(opts["max-views"]) !== 1) {
    err(2, `--one-time conflicts with --max-views ${opts["max-views"]} (one-time means max views = 1).`);
  }

  let maxViews; // undefined = not requested, null = ∞, number = limit
  if (opts["one-time"]) {
    maxViews = 1;
  } else if (opts["max-views"] !== undefined) {
    const raw = String(opts["max-views"]).trim().toLowerCase();
    if (["inf", "infinity", "∞", "unlimited"].includes(raw)) {
      maxViews = null;
    } else {
      const n = Number(raw);
      if (!Number.isFinite(n) || n < 1 || n > MAX_VIEWS_LIMIT) {
        err(2, `Invalid --max-views "${opts["max-views"]}". Use a positive integer ≤ ${MAX_VIEWS_LIMIT} or "inf".`);
      }
      maxViews = Math.floor(n);
    }
  }

  if (opts.expire !== undefined) {
    const p = String(opts.expire).trim();
    if (!VALID_EXPIRY.includes(p)) {
      err(2, `Invalid --expire "${opts.expire}". Use one of: ${VALID_EXPIRY.join(", ")}.`);
    }
    expiryPreset = p;
    if (p === "custom") {
      if (opts["expire-custom"] === undefined) {
        err(2, "--expire custom requires --expire-custom <duration> (e.g. 45m, 12h, 5d).");
      }
      const ms = parseDurationMs(opts["expire-custom"]);
      if (ms === null || ms < MIN_EXPIRY_MS || ms > MAX_EXPIRY_MS) {
        err(2, `Invalid --expire-custom "${opts["expire-custom"]}". Use <n>m/h/d within 1 minute–30 days (e.g. 45m, 12h, 5d).`);
      }
      expiryCustomMs = ms;
    }
  } else if (opts["expire-custom"] !== undefined) {
    err(2, "--expire-custom requires --expire custom.");
  }

  // Metadata options (authenticated only; anonymous mode ignores them, so do not validate)
  let category = "general";
  let tags = "";
  if (token) {
    if (opts.category !== undefined) {
      const rawCat = String(opts.category).trim().toLowerCase();
      category = LEGACY_CATEGORY_ALIASES.get(rawCat) || rawCat;
      if (!VALID_CATEGORIES.includes(category)) {
        err(2, `Invalid --category "${opts.category}". Use one of: ${VALID_CATEGORIES.join(", ")}.`);
      }
    }
    if (opts.tags !== undefined) {
      const tagList = normalizeTags(opts.tags);
      if (tagList.length > MAX_TAGS) {
        err(2, `Too many --tags (${tagList.length}). Maximum is ${MAX_TAGS}.`);
      }
      tags = tagList.join(",");
    }
  } else {
    if (opts.category !== undefined) category = String(opts.category);
    if (opts.tags !== undefined) tags = String(opts.tags);
  }
  const slug = typeof opts.slug === "string" ? opts.slug.trim() : "";
  const shareToSquare = !!(opts["share-to-square"] || opts.square);

  const usesLifetimeFlags = expiryPreset !== undefined || maxViews !== undefined;
  const usesMetadataFlags =
    opts.title !== undefined || opts.category !== undefined || opts.tags !== undefined;
  const usesAuthOnlyFlags = usesLifetimeFlags || slug !== "" || shareToSquare || usesMetadataFlags;
  if (!token && usesAuthOnlyFlags) {
    process.stderr.write(
      "Note: --title / --tags / --category / --expire / --max-views / --one-time / --slug / --share-to-square apply to authenticated uploads only; ignored in anonymous mode.\n"
    );
  }

  // Resolve input
  const maxSize = token ? USER_MAX_SIZE : ANON_MAX_SIZE;
  const maxSizeMB = (maxSize / 1024 / 1024).toFixed(0);
  let inputMode = null; // "file" | "content" | "stdin"
  let fileBytes = null;
  let filename = null;
  let contentStr = null;

  if (opts.file) {
    inputMode = "file";
    const filePath = opts.file;
    try {
      const st = statSync(filePath);
      if (!st.isFile()) err(2, `Not a file: ${filePath}`);
      if (st.size > maxSize) err(2, `File too large (${(st.size / 1024 / 1024).toFixed(1)}MB > ${maxSizeMB}MB limit)`);
      const ext = filePath.toLowerCase().match(/\.(\w+)$/)?.[0];
      if (!ext || !ALLOWED_EXT.includes(ext)) {
        err(2, `Unsupported file type "${ext}". Allowed: ${ALLOWED_EXT.join(", ")}`);
      }
      filename = basename(filePath);
      fileBytes = readFileSync(filePath);
    } catch (e) {
      err(2, `Cannot read file: ${e.message}`);
    }
  } else if (opts.content) {
    inputMode = "content";
    contentStr = opts.content;
    const size = Buffer.byteLength(contentStr, "utf-8");
    if (size > maxSize) err(2, `Content too large (${(size / 1024 / 1024).toFixed(1)}MB > ${maxSizeMB}MB limit)`);
  } else if (hasStdin()) {
    inputMode = "stdin";
    contentStr = await readStdin();
    if (!contentStr.trim()) err(2, "No input from stdin");
    const size = Buffer.byteLength(contentStr, "utf-8");
    if (size > maxSize) err(2, `Content too large (${(size / 1024 / 1024).toFixed(1)}MB > ${maxSizeMB}MB limit)`);
  } else {
    err(2, "No input. Provide --file, --content, or pipe via stdin. Use -h for help.");
  }

  // Build FormData
  const formData = new FormData();

  if (inputMode === "file") {
    const blob = new Blob([fileBytes]);
    formData.append("file", blob, filename);
  } else {
    formData.append("content", contentStr);
  }

  if (opts.title) formData.append("title", opts.title);
  if (opts.category !== undefined) formData.append("category", category);
  if (opts.tags !== undefined) formData.append("tags", tags);

  // Authenticated-only options (server ignores them for anonymous)
  if (token) {
    if (usesLifetimeFlags) {
      formData.append("expiryPreset", expiryPreset ?? "permanent");
      if (expiryPreset === "custom" && expiryCustomMs != null) {
        formData.append("expiryCustomMs", String(expiryCustomMs));
      }
      if (maxViews !== undefined) {
        formData.append("maxViews", maxViews == null ? "inf" : String(maxViews));
      }
    }
    if (slug) formData.append("customSlug", slug);
    if (shareToSquare) formData.append("shareToSquare", "true");
  }

  const baseUrl = (opts["base-url"] || BASE_URL_DEFAULT).replace(/\/+$/, "");

  // Build headers
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;

    // Preflight the key: the server's auth middleware treats an invalid or
    // revoked Bearer token as anonymous, which would silently turn a supposed
    // permanent upload into a 7-day temporary page. Verify it via /api/me.
    let meRes;
    try {
      meRes = await fetch(`${baseUrl}/api/me`, { headers });
    } catch (e) {
      err(1, `Network error: ${e.message}`);
    }
    let meJson = null;
    try {
      meJson = await meRes.json();
    } catch {
      /* handled below */
    }
    if (!meRes.ok) {
      err(1, meJson?.error || `Auth check failed (HTTP ${meRes.status})`);
    }
    if (!meJson || !meJson.user) {
      err(1, "Invalid or expired API key");
    }
  }

  // Upload
  let res;
  try {
    res = await fetch(`${baseUrl}/api/upload`, {
      method: "POST",
      headers,
      body: formData,
    });
  } catch (e) {
    err(1, `Network error: ${e.message}`);
  }

  let json;
  try {
    json = await res.json();
  } catch {
    err(1, `Invalid response from server (status ${res.status})`);
  }

  if (!res.ok) {
    err(1, json.error || `Upload failed (HTTP ${res.status})`);
  }

  // Output
  if (opts.quiet) {
    console.log(`${baseUrl}${json.url}`);
  } else {
    console.log(JSON.stringify(json, null, 2));
    const bits = [];
    if (json.isOneTime) bits.push("one-time (burns after first view)");
    else if (json.maxViews != null) bits.push(`max ${json.maxViews} views`);
    if (json.expiresAt) bits.push(`expires ${new Date(json.expiresAt).toISOString()}`);
    const note = bits.length ? ` (${bits.join(", ")})` : "";
    process.stderr.write(`\nPage: ${baseUrl}${json.url}${note}\n`);
  }

  // Burn/expiring pages can never be shared to the Square.
  if (usesLifetimeFlags && shareToSquare) {
    process.stderr.write("Note: expiring/view-limited pages are excluded from the Learning Square.\n");
  }
}

main();
