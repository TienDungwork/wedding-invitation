# Backend BFF API Specification (OpenAPI-Style Contract)

> **Document ID:** `DOC-PH4-API-001`  
> **Phase:** Phase 4 — System Architecture & Technical Design  
> **Primary Author:** Agent 10 (Backend Engineer)  
> **Cross-Reviewers:** Agent 08 (Software Architect), Agent 09 (Frontend Engineer), Agent 11 (DevOps & Performance Engineer)  
> **Upstream References:** [SRS.md](../ba/SRS.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)  
> **Runtime:** Next.js App Router Route Handlers (`export const runtime = 'nodejs';`)  
> **Status:** Approved

---

## 1. Global API Conventions & Security Contract

### 1.1 Standard Response Envelopes

Every JSON API route returns `Content-Type: application/json; charset=utf-8` using one of two deterministic envelopes:

**Success Envelope:**
```json
{
  "ok": true,
  "data": { }
}
```

**Error Envelope:**
```json
{
  "ok": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Vui lòng kiểm tra lại thông tin đã nhập.",
    "fieldErrors": {
      "fullName": ["Vui lòng nhập họ và tên (tối thiểu 2 ký tự)."]
    }
  }
}
```

### 1.2 HTTP Status Code Contract

| Status | Code | Meaning |
|---|---|---|
| `200 OK` | — | Successful read, idempotent RSVP update, logout, or wish moderation update. |
| `201 Created` | — | New RSVP or new Wish persisted. |
| `400 Bad Request` | `VALIDATION_ERROR` / `INVALID_JSON` / `BOT_REJECTED` | Schema validation failed, invalid event ID, invalid slug format, or malformed JSON. |
| `401 Unauthorized` | `UNAUTHORIZED` | Missing, expired, invalid-signature, or revoked admin session cookie, or invalid passphrase. |
| `403 Forbidden` | `CSRF_INVALID` / `ORIGIN_FORBIDDEN` | Missing/mismatched `X-CSRF-Token` double-submit header or disallowed cross-origin write. |
| `404 Not Found` | `WEDDING_NOT_FOUND` / `EVENT_NOT_FOUND` / `WISH_NOT_FOUND` | Unknown `wedding_slug`, unknown `eventId`, or wish not found within tenant scope. |
| `405 Method Not Allowed` | `METHOD_NOT_ALLOWED` | Disallowed HTTP verb (`PUT`, `DELETE`, `TRACE`, etc.) outside route allow-list. |
| `413 Payload Too Large` | `PAYLOAD_TOO_LARGE` | Request body exceeds `16 KB` (`16384` bytes) safety limit. |
| `429 Too Many Requests` | `RATE_LIMITED` | Sliding-window IP rate limit exceeded; always includes `Retry-After` (seconds). |
| `500 Internal Server Error` | `INTERNAL_ERROR` | Generic safe failure (zero stack traces or SQL errors ever returned). |

### 1.3 Security Headers & CORS Matrix

| Response Class | Required HTTP Headers |
|---|---|
| **All HTML & API Responses** | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()` |
| **HTML Document Routes (`/`, `/i/[slug]`, `/admin`)** | Strict `Content-Security-Policy` with per-request script `nonce`, `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-src https://www.google.com https://maps.google.com` |
| **All JSON APIs (`/api/**`)** | `Cache-Control: no-store, max-age=0`, `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`, strict Same-Origin policy (zero wildcard `Access-Control-Allow-Origin: *`) |
| **Calendar `.ics` Download (`/api/calendar`)** | `Content-Type: text/calendar; charset=utf-8`, `Content-Disposition: attachment; filename="wedding-<slug>-<eventId>.ics"`, `X-Content-Type-Options: nosniff`, `Cache-Control: private, no-store` |

### 1.4 Rate-Limiting Policy Table (All APIs Rate-Limited)

| Endpoint Scope | Limit | Window | Key Basis |
|---|---|---|---|
| `POST /api/rsvp` | `8` requests | `10 minutes` | `rsvp_post:<salted_ip_hash>` |
| `POST /api/wishes` | `6` requests | `10 minutes` | `wish_post:<salted_ip_hash>` |
| `POST /api/admin/auth` | `5` attempts | `15 minutes` | `admin_auth:<salted_ip_hash>` |
| `PATCH /api/admin/wishes/[id]` | `60` requests | `5 minutes` | `admin_mod:<salted_ip_hash>` |
| `GET /api/rsvp`, `GET /api/wishes`, `GET /api/calendar`, `GET /api/admin/dashboard` | `120` requests | `1 minute` | `api_read:<salted_ip_hash>` |
| `GET /api/health` | `120` requests | `1 minute` | `health:<salted_ip_hash>` |

Every `429` response sets `Retry-After: <seconds>` and `X-RateLimit-Remaining: 0`.

---

## 2. Public API Endpoints

### 2.1 `GET /api/health`
Readiness probe verifying Node 24 runtime and SQLite WAL connectivity (`SELECT 1`).

- **Auth:** Public (Rate-limited)
- **Success Response (`200 OK`):**
```json
{
  "ok": true,
  "data": {
    "status": "healthy",
    "database": "connected",
    "timestamp": "2026-12-24T08:00:00.000Z"
  }
}
```
- **Failure (`503 Service Unavailable`):** `{ "ok": false, "error": { "code": "DB_UNAVAILABLE", "message": "Service temporarily unavailable." } }` (never leaks DB file path or SQL exception text).

---

### 2.2 `GET /api/rsvp?slug={weddingSlug}`
Returns **public aggregate attendance counts ONLY**. Strictly strips all guest names, phones, dietary notes, wishes, and row details (`FR-037`).

- **Auth:** Public (Rate-limited)
- **Query Params (Zod):**
  - `slug`: `z.string().regex(/^[a-z0-9-]{1,64}$/)` (optional; defaults to configured default wedding slug if omitted)
- **Success Response (`200 OK`):**
```json
{
  "ok": true,
  "data": {
    "slug": "minh-anh-quoc-bao",
    "summary": {
      "totalResponses": 24,
      "attendingResponses": 21,
      "declinedResponses": 3,
      "totalAttendingGuests": 46
    }
  }
}
```
- **Errors:** `400 VALIDATION_ERROR`, `404 WEDDING_NOT_FOUND`, `429 RATE_LIMITED`.

---

### 2.3 `POST /api/rsvp`
Validates and persists a guest RSVP with duplicate/idempotent upsert, anti-bot guards, and optional atomic wish mirroring (`FR-032`–`FR-036`).

- **Auth:** Public (Same-Origin verified + Rate-limited + Honeypot + Min-Elapsed Guard)
- **Request Body Schema (Zod):**
```ts
const RsvpCreateSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]{1,64}$/),
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().max(24).optional().or(z.literal('')),
  attendanceStatus: z.enum(['attending', 'declined']),
  partySize: z.number().int().min(0).max(20),
  eventIds: z.array(z.string().regex(/^[a-z0-9-]{1,48}$/)).max(10),
  dietaryNotes: z.string().trim().max(500).optional().or(z.literal('')),
  wishMessage: z.string().trim().max(500).optional().or(z.literal('')),
  idempotencyKey: z.string().uuid().optional(),
  // Anti-spam fields
  website: z.string().max(200).optional().default(''), // Hidden honeypot — MUST be empty!
  formLoadedAt: z.number().int().positive().optional(), // Must be >= 2000ms ago in browser UX
});
```
- **Business & Security Rules:**
  1. **Payload Size & Origin:** Reject bodies `> 16 KB` (`413`) and mismatched cross-site `Origin` headers (`403`).
  2. **Honeypot Check (`EC-07`):** If `website.trim().length > 0`, **do NOT write to SQLite**; return silent benign `202 Accepted` with synthetic confirmation shape (`{ ok: true, data: { accepted: true } }`) so automated bots receive zero signal to adapt.
  3. **Elapsed-Time Heuristic:** If `formLoadedAt` is provided and `Date.now() - formLoadedAt < 1500` (and not bypassed in explicit unit tests via valid timestamp), reject with `400 VALIDATION_ERROR` (*"Vui lòng kiểm tra lại thông tin trước khi gửi."*).
  4. **Config-Driven Validation:** Resolve `config = getWeddingBySlug(slug)` (`404` if missing).
     - If `attendanceStatus === 'attending'`: `partySize` MUST be `>= 1` and `<= config.rsvp.maxGuestsPerInvite`; every ID in `eventIds` MUST exist in `config.events` (enabled events), and at least 1 event selected when multiple events are enabled.
     - If `attendanceStatus === 'declined'`: coerce/enforce `partySize === 0` and `eventIds = []`.
  5. **Phone Validation & Masking:** If `phone` is non-empty, validate phone format (`^[+0-9\s().-]{8,20}$` yielding `9–15` digits), hash via HMAC-SHA256 for `dedupe_key`, mask to `***-***-XXXX`, and discard raw phone.
  6. **XSS Stripping:** Strip ASCII control characters and angle-bracket tags from `fullName`, `dietaryNotes`, and `wishMessage`.
  7. **Atomic Upsert + Wish Mirroring:** Execute SQLite transaction per `DATABASE_SCHEMA.md §4`.
- **Success Response (`201 Created` on insert / `200 OK` on idempotent update):**
```json
{
  "ok": true,
  "data": {
    "rsvpId": "8f2a4c1d-1234-4b67-9abc-112233445566",
    "slug": "minh-anh-quoc-bao",
    "guestName": "Nguyễn Thu Hà",
    "phoneMasked": "***-***-6789",
    "attendanceStatus": "attending",
    "partySize": 2,
    "eventIds": ["le-thanh-hon", "tiec-cuoi-toi"],
    "dietaryNotes": "1 suất ăn chay",
    "isUpdate": false,
    "wishStatus": "pending",
    "updatedAt": "2026-12-24T08:15:00.000Z"
  }
}
```
- **Errors:** `400`, `403`, `404`, `413`, `429`, `500`.

---

### 2.4 `GET /api/wishes?slug={weddingSlug}&page=1&limit=12`
Returns **ONLY `approved`** wishes sorted newest-first with pagination (`FR-038`).

- **Auth:** Public (Rate-limited)
- **Query Params (Zod):**
  - `slug`: `z.string().regex(/^[a-z0-9-]{1,64}$/)` (optional; defaults to default wedding slug)
  - `page`: `z.coerce.number().int().min(1).max(100).default(1)`
  - `limit`: `z.coerce.number().int().min(1).max(24).default(12)`
- **Demo Seed Merging Policy:**
  - Live `approved` DB rows are returned first (newest-first).
  - If `config.guestbook.includeDemoSeedWishes === true`, configured editorial seed wishes are appended after live approved wishes with clean deterministic pagination (and `total` reflects combined count), ensuring the demo invitation showcases curated editorial warmth immediately while still supporting genuine Empty State rendering when `includeDemoSeedWishes` is `false` (`EC-08`).
- **Success Response (`200 OK`):**
```json
{
  "ok": true,
  "data": {
    "slug": "minh-anh-quoc-bao",
    "items": [
      {
        "id": "b19c0f3a-5678-4def-8123-aabbccddeeff",
        "authorName": "Trần Khánh Linh",
        "relationship": "Bạn đại học cô dâu",
        "message": "Chúc hai bạn trăm năm hạnh phúc, luôn dịu dàng và đồng hành cùng nhau trên mọi chặng đường!",
        "createdAt": "2026-12-20T10:30:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 12,
      "total": 4,
      "hasMore": false
    }
  }
}
```
- **Strict Omission:** NEVER returns `pending`/`rejected` rows, `rsvp_id`, `client_fingerprint_hash`, or `moderated_at`.

---

### 2.5 `POST /api/wishes`
Submits a standalone Guestbook wish (`FR-039`, `FR-040`).

- **Auth:** Public (Same-Origin verified + Rate-limited + Honeypot + Min-Elapsed Guard)
- **Request Body Schema (Zod):**
```ts
const WishCreateSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]{1,64}$/),
  authorName: z.string().trim().min(2).max(80),
  relationship: z.string().trim().max(40).optional().or(z.literal('')),
  message: z.string().trim().min(2).max(500),
  website: z.string().max(200).optional().default(''), // Honeypot
  formLoadedAt: z.number().int().positive().optional(),
});
```
- **Moderation Policy:** Checks `config.features.guestbookEnabled` (`403` / `404` if disabled). Saves with `moderation_status = config.guestbook.autoApprove ? 'approved' : 'pending'` (default `'pending'`).
- **Success Response (`201 Created`):**
```json
{
  "ok": true,
  "data": {
    "id": "c20d1a4b-9012-4abc-8456-ffeeddccbbaa",
    "authorName": "Lê Hoàng Nam",
    "relationship": "Đồng nghiệp chú rể",
    "message": "Chúc mừng hạnh phúc hai bạn!",
    "moderationStatus": "pending",
    "notice": "Lời chúc của bạn đã được ghi nhận và sẽ hiển thị sau khi cô dâu chú rể duyệt.",
    "createdAt": "2026-12-24T08:20:00.000Z"
  }
}
```
- **Errors:** `400`, `403`, `404`, `413`, `429`, `500`.

---

### 2.6 `GET /api/calendar?slug={weddingSlug}&eventId={eventId}`
Downloads a standards-compliant RFC-5545 `.ics` file for a specific enabled ceremony (`FR-047`).

- **Auth:** Public (Rate-limited)
- **Query Params (Zod):**
  - `slug`: `z.string().regex(/^[a-z0-9-]{1,64}$/)`
  - `eventId`: `z.string().regex(/^[a-z0-9-]{1,48}$/)`
- **Security & Standards Rules:**
  - Look up `slug` and `eventId` strictly in validated `WeddingConfig`; return `404` if either does not exist.
  - Escape RFC-5545 special characters (`\`, `,`, `;`, `\r`, `\n`), fold lines at 75 octets, emit `DTSTAMP`, `DTSTART`, `DTEND` in UTC (`Z`), `SUMMARY`, `LOCATION`, `DESCRIPTION`, and `UID`.
  - Sanitize `filename` strictly via allow-list regex (`[^a-z0-9-]`) before setting `Content-Disposition: attachment; filename="wedding-<slug>-<eventId>.ics"`.
- **Success Response (`200 OK`, `text/calendar; charset=utf-8`):** Valid `.ics` file payload.

---

## 3. Protected Host Admin API Endpoints (`/api/admin/**`)

All admin endpoints enforce `Cache-Control: no-store, max-age=0` and strict Same-Origin verification.

### 3.1 `GET /api/admin/csrf`
Issues a fresh cryptographic CSRF token (`32` random bytes base64url) inside the non-HttpOnly CSRF cookie (`__Host-wedding_csrf` in HTTPS prod; `wedding_csrf` on HTTP localhost; `SameSite=Strict; Path=/`) and returns `{ ok: true, data: { csrfToken } }` so the Admin UI attaches it as `X-CSRF-Token` on `POST /api/admin/auth`, `POST /api/admin/logout`, and `PATCH /api/admin/wishes/[id]`.

---

### 3.2 `POST /api/admin/auth`
Authenticates the wedding host and establishes an HMAC-SHA256 signed `HttpOnly` session cookie (`FR-041`).

- **Auth:** Public Login Endpoint (Strictly Rate-Limited: `5` attempts / `15 min` + CSRF Double-Submit Verified)
- **Headers Required:** `X-CSRF-Token: <matches CSRF cookie>`
- **Request Body Schema (Zod):**
```ts
const AdminAuthSchema = z.object({
  passphrase: z.string().min(8).max(128),
  slug: z.string().regex(/^[a-z0-9-]{1,64}$/).optional(),
});
```
- **Verification Logic:**
  1. Verify CSRF double-submit token (`crypto.timingSafeEqual`). Reject with `403 CSRF_INVALID` if missing/invalid.
  2. Read expected host secret from `process.env.ADMIN_PASSPHRASE` (or `ADMIN_PASSPHRASE_HASH`). Never hardcode a fallback literal! In production, fail closed (`503`) if unconfigured. In dev/test, fail closed unless configured or explicitly seeded via test env.
  3. Compare SHA-256 digests of input and configured passphrase using `crypto.timingSafeEqual` (constant-time, prevents length-oracle timing leaks). Never log passphrase even on failure.
  4. Generate signed HMAC-SHA256 token payload `{ sub: 'host', jti: crypto.randomUUID(), iat, exp: iat + 14400 }` (`4h` TTL) signed with `getSessionSecret()` (hardcoded `HS256` algorithm).
  5. Set `Set-Cookie` with `HttpOnly; SameSite=Strict; Path=/; Max-Age=14400` (+ `Secure` & `__Host-` prefix in HTTPS prod) and rotate the CSRF cookie.
- **Success Response (`200 OK`):**
```json
{
  "ok": true,
  "data": {
    "authenticated": true,
    "expiresAt": "2026-12-24T12:25:00.000Z"
  }
}
```
- **Errors:** `400`, `401 UNAUTHORIZED` (generic *"Mật khẩu quản trị không chính xác."*), `403 CSRF_INVALID`, `429 RATE_LIMITED`.

---

### 3.3 `POST /api/admin/logout`
Revokes the active session server-side and clears auth cookies cleanly.

- **Auth:** CSRF Double-Submit Verified (`X-CSRF-Token`)
- **Behavior:** If a valid session cookie is present, inserts its `jti` into `admin_revoked_tokens` (preventing replay even before `exp`). Sets session and CSRF cookies with `Max-Age=0`.
- **Success Response (`200 OK`):** `{ "ok": true, "data": { "authenticated": false } }`

---

### 3.4 `GET /api/admin/dashboard?slug={weddingSlug}`
Returns complete host metrics, RSVP table (with masked phone & private dietary notes), and full moderation queue (`pending`, `approved`, `rejected`) scoped strictly to `slug`.

- **Auth:** Required (`HttpOnly` signed session cookie verified for HMAC signature, `HS256` algorithm, `exp > now`, and non-revocation in `admin_revoked_tokens`). Returns `401` if invalid.
- **Query Params (Zod):**
  - `slug`: `z.string().regex(/^[a-z0-9-]{1,64}$/)` (defaults to default wedding slug)
- **Success Response (`200 OK`):**
```json
{
  "ok": true,
  "data": {
    "slug": "minh-anh-quoc-bao",
    "availableSlugs": ["minh-anh-quoc-bao"],
    "metrics": {
      "totalResponses": 24,
      "attendingResponses": 21,
      "declinedResponses": 3,
      "totalGuestHeadcount": 46,
      "perEventHeadcount": {
        "le-vu-quy": 18,
        "le-thanh-hon": 32,
        "tiec-cuoi-toi": 46
      },
      "pendingWishesCount": 2,
      "approvedWishesCount": 5
    },
    "rsvps": [
      {
        "id": "8f2a4c1d-1234-4b67-9abc-112233445566",
        "guestName": "Nguyễn Thu Hà",
        "phoneMasked": "***-***-6789",
        "attendanceStatus": "attending",
        "partySize": 2,
        "eventIds": ["le-thanh-hon", "tiec-cuoi-toi"],
        "dietaryNotes": "1 suất ăn chay",
        "wishMessage": "Chúc hai bạn trăm năm hạnh phúc!",
        "createdAt": "2026-12-24T08:15:00.000Z",
        "updatedAt": "2026-12-24T08:15:00.000Z"
      }
    ],
    "wishes": [
      {
        "id": "c20d1a4b-9012-4abc-8456-ffeeddccbbaa",
        "authorName": "Lê Hoàng Nam",
        "relationship": "Đồng nghiệp chú rể",
        "message": "Chúc mừng hạnh phúc hai bạn!",
        "moderationStatus": "pending",
        "source": "guestbook",
        "createdAt": "2026-12-24T08:20:00.000Z",
        "moderatedAt": null
      }
    ]
  }
}
```
- **Errors:** `401 UNAUTHORIZED`, `404 WEDDING_NOT_FOUND`, `429 RATE_LIMITED`.

---

### 3.5 `PATCH /api/admin/wishes/[id]`
Approves, rejects, or returns a wish to pending moderation within the specified `wedding_slug` tenant boundary (`FR-041`).

- **Auth:** Required (`HttpOnly` signed session cookie) + **CSRF Double-Submit Verified (`X-CSRF-Token`)** + Rate-limited.
- **Path Param:** `id`: `z.string().uuid()`
- **Request Body Schema (Zod):**
```ts
const WishModerateSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]{1,64}$/),
  moderationStatus: z.enum(['approved', 'rejected', 'pending']),
});
```
- **Tenant Isolation Rule:** Executes `UPDATE wishes SET moderation_status = ?, moderated_at = ? WHERE id = ? AND wedding_slug = ?`. Returns `404 WISH_NOT_FOUND` if zero rows affected (prevents IDOR across weddings).
- **Success Response (`200 OK`):**
```json
{
  "ok": true,
  "data": {
    "id": "c20d1a4b-9012-4abc-8456-ffeeddccbbaa",
    "slug": "minh-anh-quoc-bao",
    "moderationStatus": "approved",
    "moderatedAt": "2026-12-24T08:25:00.000Z"
  }
}
```
- **Errors:** `400`, `401`, `403`, `404`, `429`, `500`.
