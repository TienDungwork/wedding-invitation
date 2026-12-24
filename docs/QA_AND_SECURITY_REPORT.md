# Phase 6, 7 & 8 — QA Verification, Design Critic & Security Audit Report

> **Reviewers:** Agent 12 (QA Engineer), Agent 13 (Design Critic), Agent 14 (Security Reviewer)  
> **Target Environment:** Next.js `15.5.31` Production Build (`http://127.0.0.1:3000`) + Node.js `v24.14.0` + Playwright Chromium `161.0`

---

## 1. Automated Unit & API Integration Tests (Agent 12)

Executed via `npm test` (`vitest run`) against isolated in-memory SQLite (`SqliteWeddingRepository(":memory:")`):

| Suite | Tests | Result | Scope Verified |
|---|---:|:---:|---|
| `src/tests/unit/config-schema.test.ts` | 4 | PASS | Zod config schema validation, multi-slug registry, path-traversal slug rejection, template validation |
| `src/tests/unit/sanitize.test.ts` | 7 | PASS | `<script>...</script>` & XSS stripping from `?guest=`, Vietnamese diacritic normalization, phone masking/HMAC, `javascript:` URL blocking, 3-phase countdown transitions, RFC-5545 `.ics` escaping |
| `src/tests/unit/auth-crypto.test.ts` | 4 | PASS | Constant-time passphrase check, HS256 JWT sign/verify, `alg: "none"` forgery rejection, server-side revocation, 64-hex CSRF token generation |
| `src/tests/integration/rsvp-api.test.ts` | 2 | PASS | `POST /api/rsvp` (`201`), idempotent duplicate upsert (`200`), PII-free public `GET /api/rsvp`, honeypot spam trap (`400`), guest cap enforcement (`400`), `429 Retry-After` rate limiting |
| `src/tests/integration/wishes-and-admin-api.test.ts` | 2 | PASS | Moderation-default `pending` wishes hidden from public GET, `401` unauthenticated admin block, `403` missing CSRF block, full login → approve → public visibility → logout server-side token revocation, `.ics` download headers |
| **Total** | **19** | **100% PASS** | Executed in `~1.3s` with `tsc --noEmit` `0` errors and `next build` `0` warnings |

---

## 2. Live Multi-Viewport Browser QA Matrix (Agent 12)

Verified live in headless Chromium against the production build (`next start -H 127.0.0.1 -p 3000`):

| Viewport Profile | Dimensions | Envelope + `?guest=` | Wax-Seal Open | Hero Image Loaded | Horizontal Overflow | Console / Page / 4xx-5xx Errors |
|---|---|---:|---:|---:|---:|---:|
| Android Compact | `360 × 800` | PASS | PASS | PASS | `0px` (PASS) | `0` |
| iPhone SE | `375 × 667` | PASS | PASS | PASS | `0px` (PASS) | `0` |
| iPhone 14/15/16 | `390 × 844` | PASS | PASS | PASS | `0px` (PASS) | `0` |
| Android Large | `412 × 915` | PASS | PASS | PASS | `0px` (PASS) | `0` |
| iPad | `768 × 1024` | PASS | PASS | PASS | `0px` (PASS) | `0` |
| Desktop | `1440 × 900` | PASS | PASS | PASS | `0px` (PASS) | `0` |

### End-to-End Functional Verification (Chromium Live)
- **Zero Autoplay Before Gesture:** Verified `aria-pressed="false"` on music pill when skipping envelope (`noAutoplayBeforeGesture: true`).
- **6-Mode Gallery & Lightbox:** Verified live switching (`Vuốt Ảnh`, `Polaroid`, `Phim 35mm`, `Tạp Chí`, `Kể Chuyện`), Fullscreen Lightbox open, keyboard `ArrowRight` advancing `01 / 08` → `02 / 08`, and `Escape` closing cleanly.
- **Live RSVP Persistence:** Submitted real guest RSVP via mobile UI form -> confirmed letterpress receipt rendered (`Cảm ơn Trần Quốc Bảo QA!`) and phone masked.
- **Moderated Guestbook Submission:** Submitted wish via mobile UI form -> confirmed pending-moderation notice and verified non-exposure until approved.
- **Multi-Tenant Slugs & 404:** Verified `/i/cinematic-film` switched `<html data-theme="cinematic-memory">` cleanly; verified `/i/khong-ton-tai-999` returned HTTP `404` keepsake page.

---

## 3. Independent Design Critic Review Loop (Agent 13)

Real screenshots across Mobile (`390×844`) and Desktop (`1440×900`) were captured and reviewed across **2 iterations**:

| Defect Found in Round 1 Screenshot Review | Root Cause | Remediation Applied | Round 2 Verification |
|---|---|---|---|
| **Critical:** Fullscreen Lightbox image invisible despite visible chrome/thumbnails | `flex-1` stage child lacked `min-h-0` / explicit absolute bounds for `next/image` `fill` | Switched Lightbox photo wrapper to `absolute inset-4 sm:inset-x-24 sm:inset-y-6` inside `flex-1 min-h-0` on solid `#110F0D` darkroom backdrop | **Fixed & Verified** — full crisp centered photograph rendered in Round 2 screenshot |
| **Visual:** Mobile Hero (`92dvh`) showed ivory strip at bottom and text crossed couple center | `min-h-[92dvh]` & mid-height text stacking | Upgraded to full-bleed `min-h-[100dvh]`, calibrated `objectPosition: "50% 20%"`, deepened lower-third scrim, added `whitespace-nowrap` on each name to prevent orphan line breaks | **Fixed & Verified** — unobstructed portrait + razor-sharp Vogue masthead framing |
| **Visual:** Gallery Mode tabs clipped `Tạp Chí` / `Kể Chuyện` off-screen on 390px mobile | Horizontal scroll without wrap cue | Wrapped tablist cleanly into centered rounded pill cluster so all 5 modes are immediately visible | **Fixed & Verified** |
| **Visual:** Location section showed 2+1 orphan card layout on desktop with 3 venues | `lg:grid-cols-2` for `> 1` events | Updated to `lg:grid-cols-3` when `>= 3` events are enabled | **Fixed & Verified** — symmetrical 3-column architectural row |
| **UX:** Mobile floating music pill text (`Đang phát`) overlapped right-edge controls | Wide label on `< 640px` | Compacted mobile pill to oxblood disc + 3 hairline equalizer bars; expands full track title on `sm:+` | **Fixed & Verified** |
| **UX:** Envelope animation lingered slightly at `1.9s` | `1350ms + 550ms` exit | Tuned to crisp `1020ms + 360ms` exit choreography | **Fixed & Verified** — `envClosed: true` across all 6 viewports |
| **Security Polish:** `?guest=<script>alert(1)</script>Khách Quý` stripped tags but left `alert(1)` text | Tag regex only removed `<...>` | Added `<script|style>...</script|style>` full-block removal before tag/allow-list stripping | **Fixed & Verified** — input rendered purely `"Khách Quý"` |

---

## 4. Security Audit Summary (Agent 14)

Audited against all mandatory secure web guidelines (`mandatory-secure-web-skills`):

| Security Control | Status | Implementation Evidence |
|---|:---:|---|
| **Input Validation & Sanitization** | PASS | Strict Zod schemas on all `POST`/`PATCH` routes (`src/lib/validation/*`); `?guest=` & free-text plain-text sanitization (`src/lib/security/sanitize.ts`). |
| **XSS & Safe DOM Rendering** | PASS | Zero `dangerouslySetInnerHTML`, zero `innerHTML`, zero `document.write`, zero native `alert()`/`confirm()`/`prompt()`. Live Chromium confirmed `<script>alert("xss")</script>` triggered `0` dialogs. |
| **SQL Injection Prevention** | PASS | 100% parameterized prepared statements via `node:sqlite` (`src/lib/db/sqlite.ts`); zero SQL string concatenation; generic user error responses. |
| **CSP & HTTP Security Headers** | PASS | Middleware (`src/middleware.ts`) emits per-request cryptographic nonce CSP (`unsafe-eval` strictly absent in production), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`, `405` on disallowed HTTP methods (`DELETE`/`TRACE`). |
| **Anti-Spam & Rate Limiting** | PASS | Persistent SQLite rate limiting (`RATE_LIMITS`) returning `429` + `Retry-After` on all public & admin endpoints; hidden honeypot (`website`) + minimum human fill-time check. |
| **Secrets & Admin Auth** | PASS | Zero hardcoded secrets or literal fallbacks (`src/lib/security/secrets.ts`, fail-closed in production); HS256 JWT (hardcoded `alg`, rejects `none`, validates `exp`), `crypto.timingSafeEqual` passphrase check, `HttpOnly; SameSite=Strict` cookies (`__Host-` under HTTPS), Double-Submit CSRF verification, and server-side SQLite token revocation on logout. |
| **PII Protection** | PASS | Phone numbers hashed via keyed HMAC-SHA256 for deduplication and masked (`***-***-XXXX`) before storage/admin display; public `GET /api/rsvp` returns aggregate counts only; `Cache-Control: no-store` on all API routes; `robots: noindex` default. |
| **Localhost Test Binding** | PASS | `package.json` `dev` and `start` bind strictly to `127.0.0.1`. |

> **Audit Sign-Off:** Agents 12, 13, and 14 jointly certify the application **Production Ready** (`v1.0.0`).
