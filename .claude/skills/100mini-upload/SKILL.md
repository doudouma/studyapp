---
name: 100mini-upload
description: Use when publishing, sharing, uploading, or hosting an HTML page (single-file HTML or a static site as HTML/CSS/JS or .zip) as a shareable link, or when the user asks to "post to 100mini" / "share link" / "upload to 100mini" / "publish learning page". Use to upload from the command line without a browser or login; supports expiry, view limits, one-time burn-after-reading links, custom slugs, categories/tags, and sharing to the 100mini Learning Square.
---

# 100mini Upload

Publish HTML pages to 100mini (https://100mini.com) as a shareable link. Two modes:

- **Anonymous**: no login, no key. 5 uploads/day/IP (resets at 00:00 UTC), 5MB, pages expire after 7 days (`tmp/` storage, cleaned up by cron + lazily on access).
- **Authenticated** (`--token`): permanent by default, no daily cap, 50MB, full metadata (title/category/tags/custom slug/share-to-square), subject to the same points policy as the web UI. Also supports optional lifetime control: an expiry (`--expire`), a max view count (`--max-views`), or a one-time burn-after-reading link (`--one-time`) — all free and quota-exempt.

Public skill URL: https://100mini.com/skill/100mini-upload

## When to Use

- User asks to publish/share/upload an HTML page or make a shareable link for one
- You built an HTML page (learning page) and need a URL to share
- User wants to "upload to 100mini", "publish learning page", "share link", "post to 100mini"
- User wants a one-time / burn-after-reading link (`--one-time`), an expiring link (`--expire`), a view-limited link (`--max-views`), or a custom short address (`--slug`)
- Any script or automation needs temporary static hosting
- Agent needs to upload pages on behalf of a logged-in user (use `--token`)

When NOT to use: page must persist longer than 7 days, or needs management (edit/delete/view stats) — use authenticated mode with a token, then manage via the web dashboard (https://100mini.com/links) or the REST API (see "Managing pages with the same token").

## Install

1. Copy the script into your project:
   ```bash
   cp <skill_dir>/scripts/upload.mjs scripts/upload.mjs
   ```
2. No dependencies. Requires Node.js ≥ 18 (uses built-in `fetch`, `FormData`, `Blob`).

## Usage

```bash
# --- Anonymous mode (default) ---
node scripts/upload.mjs --file page.html
node scripts/upload.mjs --content "<h1>hi</h1>"
cat page.html | node scripts/upload.mjs

# --- Authenticated mode (permanent pages) ---
node scripts/upload.mjs --token 100m_xxxxxxxxxxxxxxxx --file page.html --title "My Page"
node scripts/upload.mjs --token 100m_xxxx --file app.zip --title "My App" --category tool --tags demo,interactive

# --- Lifetime control (authenticated; free, no points) ---
node scripts/upload.mjs --token 100m_xxxx --file quiz.html --title "Quiz" --one-time
node scripts/upload.mjs --token 100m_xxxx --file notes.html --title "Notes" --expire 1d
node scripts/upload.mjs --token 100m_xxxx --file draft.html --title "Draft" --expire custom --expire-custom 12h
node scripts/upload.mjs --token 100m_xxxx --file demo.html --title "Demo" --max-views 5

# --- Custom address + share to Square (authenticated) ---
node scripts/upload.mjs --token 100m_xxxx --file page.html --title "Home" --slug my-home
node scripts/upload.mjs --token 100m_xxxx --file page.html --title "Home" --share-to-square

# --- Env var fallback ---
export MINI_TOKEN=100m_xxx
node scripts/upload.mjs --file page.html        # uses env token
node scripts/upload.mjs --anonymous --file page.html  # force anonymous even if env set

# --- Common ---
node scripts/upload.mjs --file page.html --quiet  # print URL only
```

### Options

| Option | Description | Default |
|---|---|---|
| `--file <path>` | `.html`/`.htm`/`.zip` file path (zip assets uploaded as a site) | — |
| `--content <html>` | HTML string | — |
| `--title <title>` | page title (required for authenticated uploads; ignored anonymously) | — |
| `--tags <a,b>` | comma/space-separated tags, deduplicated, max 10 (authenticated only) | — |
| `--category <cat>` | one of the category keys below (authenticated only) | `general` |
| `--slug <s>` | custom address `/p/<slug>` (authenticated only; costs 10 points) | — |
| `--share-to-square` | share to the Learning Square (permanent + unlimited views only) | `false` |
| `--expire <preset>` | lifetime: `permanent`/`1h`/`1d`/`7d`/`30d`/`custom` (authenticated only) | `permanent` |
| `--expire-custom <dur>` | duration for `--expire custom`, e.g. `45m`/`12h`/`5d` (1 min–30 d) | — |
| `--max-views <n>` | max opens before the page burns: positive integer (≤1000) or `inf` (authenticated only; UI presets are 1/3/5/10) | `inf` |
| `--one-time` | burn-after-reading link (shorthand for `--max-views 1`) | `false` |
| `--base-url <url>` | upload target | `https://100mini.com` |
| `--token <key>` | API key for authenticated upload (see below) | — |
| `--anonymous` | force anonymous mode even if `MINI_TOKEN` env is set | `false` |
| `--quiet` | print only the final URL | `false` |
| `-h, --help` | show help | — |

Provide exactly one of `--file`, `--content`, or stdin.

> **Always use the apex host** `https://100mini.com`. The `www.100mini.com` host 301-redirects to the apex, and a 301 downgrades a POST to GET in `fetch`, so uploads to `www.` fail with HTTP 404. The CLI defaults to the apex; only override `--base-url` to target another deployment.

### Categories and tags

Valid `--category` keys (same list as the upload form, Chrome extension, and Square filters):

`general` (General, default), `language` (Language), `math`, `physics`, `chemistry`, `history`, `biology`, `geography`, `tool` (Tool), `game` (Game), `other` (Other).

- `chinese` and `english` were merged into `language`; passing either legacy key still works and is normalized to `language`.
- Unknown categories are rejected by the CLI with exit 2 before any network call.
- `--tags` splits on commas, Chinese commas, and whitespace, deduplicates, and rejects more than 10 tags (exit 2). Tags are stored comma-joined and shown on cards / used in Square filtering. The web UI suggests popular tags filtered by page language (`GET /api/tags/popular?lang=en|zh|es|pt|fr`).
- Metadata (`--title`, `--category`, `--tags`) is only persisted for authenticated uploads. Anonymous uploads ignore it; pass `--token` to store it.

### Authenticated mode rules

- `--title` is **required** for authenticated uploads (server rejects blank titles with `标题不能为空`).
- Pages are **permanent by default** (no 7-day expiry).
- No daily upload cap (anonymous limit is 5/day/IP).
- Size limit is **50MB** authenticated vs **5MB** anonymous. For ZIPs the billed/limited size is `max(archive bytes, uncompressed total)`.
- Points policy (mirrors `shared/types/pages.ts`):
  - New accounts start with **50 points**.
  - Free permanent quota = 5 + any `linksLimitBonus` (non-members). Beyond that, each permanent upload costs **10 points** and raises `linksLimitBonus` by 1 (so the permanent-page limit permanently grows by 1).
  - Content over 5MB costs **10 points per 5MB block** (ceil; only logged-in users pay).
  - `--slug` costs **10 points**.
  - Fees stack (quota + size + slug). Members are exempt from the quota fee but still pay size/slug fees.
  - Points are only deducted after a page is successfully created; failed validation/preflight does not charge.
- **Lifetime options are free and quota-exempt**: `--expire`, `--max-views`, and `--one-time` do not cost points and do not consume the permanent-page quota. A page with an expiry or a view limit is *not* permanent (`isPermanent: false` in the response; stored as non-permanent). Slug/size fees still apply if used.
- **Limited links cannot be shared to the Square**: when an expiry or `--max-views` is set, the page is excluded from the Square (the web UI hides the option; the server also enforces it and returns `isSharedToSquare: false`). Only truly permanent, unlimited-view pages can be shared.
- **Authenticated-only flags are ignored in anonymous mode** (a note is printed to stderr).
- **Banned accounts** (`role=banned`) cannot upload or replace content → HTTP 403 `账号因违规使用已被禁用`.
- **`--slug`** must be lowercase letters/digits/hyphens, 3–50 chars, start and end with a letter or digit, and not a reserved route; collisions return exit 1 (`该自定义地址已被占用`). The server lowercases input.
- Crawlers and link-preview/QR prefetch requests are **not** counted as views, so a one-time link isn't consumed by a messaging-app preview.
- API keys are checked before uploading. An invalid/revoked key fails with exit 1 (`Invalid or expired API key`) instead of silently falling back to anonymous storage.

## Safety review (moderation)

Uploading is a two-stage process:

1. **Synchronous preflight (before storage)**: deterministic checks reject pages containing `<iframe>`, `<object>`, `<embed>`, or `<applet>`, and obvious phishing/credential-harvesting or crypto-deposit scam templates. Rejection returns HTTP 400, CLI exits 1, no page is created, and no points are charged. Server messages (Chinese): `页面包含不允许的代码（iframe/object/embed/applet），请移除后重试` or `页面疑似钓鱼或诈骗内容，已拒绝发布`.
2. **Background scan (after upload returns)**: regex guard + PhishDestroy domain reputation + structured-evidence AI review. A page judged malicious can be deleted after the upload call already succeeded; opening the URL then returns HTTP **410** with a notice. If the AI reviewer is unavailable (both models fail/time out), the page is kept but marked **pending**: it is excluded from the Learning Square until the daily re-review cron approves it (editing/replacing the HTML content also triggers a re-scan). A successful upload response therefore does **not** guarantee permanent approval — avoid publishing pages that embed third-party frames, credential forms, wallet/seed-phrase inputs, or external form/fetch exfiltration.

## Getting an API Token

Tokens are generated via the 100mini web UI (no CLI login):

1. Log in at https://100mini.com
2. Go to **My Pages** (`/links`)
3. Open the **API Keys** section
4. Enter a name (e.g. `cli-agent`) → click **Generate**
5. Copy the key (`100m_...`) — it is shown **once only**

Key details: format is `100m_` + 64 lowercase hex chars (69 chars total), stored as a SHA-256 hash. Each user can have up to **10 active keys**; `lastUsedAt` is updated on use. The token can be revoked at any time from the UI; after revocation, requests using it are treated as anonymous by the server, so the CLI preflights `/api/me` and exits 1 with `Invalid or expired API key`.

### Using the token

Option A — pass directly:
```bash
node scripts/upload.mjs --token 100m_xxxxxx --file page.html --title "My Page"
```

Option B — set as env var (recommended for repeated use):
```bash
export MINI_TOKEN=100m_xxxxxx
node scripts/upload.mjs --file page.html --title "My Page"
```

Option C — save in a `.env` file and source before running:
```bash
echo 'MINI_TOKEN=100m_xxxxxx' >> .env
source .env && node scripts/upload.mjs --file page.html --title "My Page"
```

The same Bearer token works on all authenticated `/api/*` routes (session middleware also accepts `Authorization: Bearer <key>`).

### Managing pages with the same token

- `GET /api/me` — user, `pageCount`, `points`, `limit`, `isMember`, `membershipExpiresAt`
- `GET /api/pages?page=1&pageSize=10` — your pages (id, slug, title, category, tags, `isPermanent`, `viewCount`, `maxViews`, `state`, `burnReason`, `expiresAt`, `previewPath`)
- `GET /api/pages/:id/content` — page HTML
- `PATCH /api/pages/:id` — JSON metadata/content (`title`, `category`, `tags`, `slug`, `content`) or `multipart/form-data` with `file` to replace `.html`/`.zip`. Re-runs the preflight + background scan; size and slug-change fees apply (clearing a slug is free; unchanged slug is free).
- `DELETE /api/pages/:id` — delete a page and its objects
- `POST /api/upload-thumbnail` — upload a WebP thumbnail for a page you own (`pageId` + `thumbnail` fields, max 2MB)
- `GET /api/slug/available?slug=<s>` — `{ available: true }` or `{ available: false, reason: "length"|"invalid"|"reserved"|"taken" }`
- `GET /api/tags/popular?lang=<en|zh|es|pt|fr>` — popular public tags for tag suggestions

```bash
curl -H "Authorization: Bearer $MINI_TOKEN" "https://100mini.com/api/pages?page=1&pageSize=10"
curl -X DELETE -H "Authorization: Bearer $MINI_TOKEN" "https://100mini.com/api/pages/<id>"
```

## Output

Success — exit 0, JSON (or URL only with `--quiet`):

```json
{
  "id": "AbC1234",
  "url": "/p/AbC1234",
  "expiresAt": null,
  "isPermanent": true,
  "title": "My Page",
  "isSharedToSquare": false,
  "previewPath": null,
  "maxViews": null,
  "isOneTime": false
}
```

- `url` uses `/p/<slug>` when `--slug` was given, otherwise `/p/<id>`.
- Authenticated mode (no lifetime flags): `expiresAt` is `null` and `isPermanent` is `true`.
- Authenticated with an expiry: `expiresAt` is a future Unix ms timestamp and `isPermanent` is `false`.
- Authenticated with `--max-views`/`--one-time`: `maxViews` is the limit (or `null` for ∞), `isOneTime` is `true` when the limit is 1. `isPermanent` is `false` because the page can burn.
- Anonymous mode: `expiresAt` is a future Unix ms timestamp and `isPermanent` is `false`.
- `previewPath` is `null` for a fresh upload (thumbnails are uploaded separately by the web UI/extension or via `/api/upload-thumbnail`).

Final shareable page: `https://100mini.com/p/<id-or-slug>` (or `--base-url`).

Failures — errors on stderr:
- exit 2: bad arguments (no input, wrong extension, oversize, invalid category, >10 tags, bad lifetime flags)
- exit 1: upload failed (server rejection, network error, invalid/revoked token, preflight security block)

## Common Mistakes

- **Using `www.100mini.com`**: the 301 redirect turns the POST into a GET → HTTP 404. Use the apex `https://100mini.com` (the default).
- **No input:** must pass `--file`, `--content`, or pipe stdin, otherwise exit 2.
- **ZIP needs an entry file:** the archive should contain `index.html` (preferred; otherwise any `.html` in the archive is used as the entry). Total uncompressed size must stay within the limit.
- **Size limit:** 5MB anonymous, 50MB authenticated (single file or unzipped total).
- **Anonymous 7-day expiry:** anonymous pages are deleted automatically; use `--token` for permanent hosting. Metadata (title/category/tags) is ignored without a token.
- **Authenticated-only flags:** `--title`/`--tags`/`--category`/`--expire`/`--max-views`/`--one-time`/`--slug`/`--share-to-square` have no effect without a token — pass `--token`.
- **Missing title:** authenticated uploads require `--title`; blank title returns exit 1 with Chinese error `标题不能为空`.
- **Invalid token:** with a token, the CLI preflights `/api/me`; invalid or revoked keys exit 1 with `Invalid or expired API key`. Without preflight the server's auth middleware treats an unknown key as anonymous (7-day page), so always check the exit code.
- **Banned account:** upload returns exit 1 with `账号因违规使用已被禁用` (HTTP 403).
- **Blocked HTML:** preflight rejects embedded frames/objects and phishing/scam templates with exit 1 (HTTP 400) before creating anything; see "Safety review". Async review may delete a page later (HTTP 410 when opening it).
- **Points exhausted:** if a paid action (permanent over quota / slug / oversize) exceeds your points, returns exit 1 with `积分不足（当前 X，本次需要 Y 积分）：...`; top up via the web UI.
- **Bad lifetime flags:** an unknown `--expire` preset, `--expire custom` without `--expire-custom`, a malformed `--expire-custom` (use `<n>m/h/d`, e.g. `45m`), or `--one-time` together with `--max-views` other than 1 all exit 2 before any network call.
- **`--expire-custom` range:** must be between 1 minute and 30 days; the server also rejects out-of-range values (`到期时间无效（需在 1 分钟至 30 天之间）`).
- **Bad category/tags:** unknown `--category` or more than 10 tags exit 2 before any network call (legacy `chinese`/`english` map to `language`).
- **`--slug` collisions/reserved:** reserved routes (e.g. `square`, `links`, `api`, `md2html`, `freetool`, `games`, `showcase`, language prefixes) or already-taken slugs are rejected by the server with Chinese messages (`该自定义地址为系统保留，请换一个`, `该自定义地址已被占用`, `自定义地址长度需在 3-50 位之间`, `自定义地址仅支持小写字母、数字和连字符，且以字母或数字开头结尾`).
- **Server error messages may be in Chinese** (e.g. `仅支持 .html 或 .zip 文件`, `ZIP 中未找到 HTML 文件`, `匿名上传已达今日上限（5次/天）`, or the English equivalent when `Accept-Language` is English); relay them to the user verbatim or paraphrase.

## Rate Limits

| Mode | Daily limit | Size | Storage | Points |
|---|---|---|---|---|
| Anonymous | 5 uploads/IP/day (UTC day; HTTP 429 after) | 5MB | 7-day temp (`tmp/` prefix); lifetime flags ignored | — |
| Authenticated · permanent | unlimited | 50MB | permanent | quota + size + slug fees (see above) |
| Authenticated · expiring / view-limited / one-time | unlimited | 50MB | burns on expiry or last view; excluded from Square | free (no quota; slug/size fees still apply) |

## Related

- Web pages that create these links: https://100mini.com (paste HTML or upload), https://100mini.com/temporary-link, https://100mini.com/burn-after-reading-link
- My Pages / API keys: https://100mini.com/links
- Pricing & limits (machine-readable): https://100mini.com/pricing.md
