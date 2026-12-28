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


---

# Phase 9 — Sage Green Editorial Redesign, Cinematic Auto-Scroll & Audio Experience Verification

> **Branch:** `feature/sage-green-cinematic-experience`  
> **Target Environment:** Next.js `15.5.31` Production Build (`http://127.0.0.1:3019`, isolated `/tmp` SQLite DB) + Node.js `v24.14.0` + Playwright Chromium  
> **Reviewers:** Creative Director, UI/UX Designer, Frontend Architect, Audio Engineer, QA & Security Reviewers

---

## 1. Automated Unit & API Integration Tests (Phase 9)

Executed via `npm run typecheck && npm test` (`tsc --noEmit` + `vitest run`):

| Suite | Tests | Result | Scope Verified |
|---|---:|:---:|---|
| `src/tests/unit/cinematic-scroll.test.ts` *(new)* | 4 | PASS | Cubic ease-in-out curve clamping, glide duration bounds, per-section dwell pacing, arbitrary resume target resolution |
| `src/tests/unit/config-schema.test.ts` | 4 | PASS | Default `sage-editorial` preset, `/audio/wedding-aisle-processional.mp3`, `"Mở Thiệp Mời"` CTA, multi-slug `/i/cinematic-film`, path-traversal rejection |
| `src/tests/unit/sanitize.test.ts` | 7 | PASS | XSS `<script>` stripping, phone masking/HMAC, countdown transitions, `.ics` escaping |
| `src/tests/unit/auth-crypto.test.ts` | 4 | PASS | Constant-time passphrase verification, HS256 JWT sign/verify, `alg: "none"` rejection, token revocation |
| `src/tests/integration/rsvp-api.test.ts` | 2 | PASS | Real SQLite RSVP persistence, deduplication, PII-free GET, honeypot & rate limits |
| `src/tests/integration/wishes-and-admin-api.test.ts` | 2 | PASS | Moderated guestbook workflow, CSRF + JWT admin auth, server-side logout revocation |
| **Total** | **23** | **100% PASS** | `tsc --noEmit` 0 errors, `next build` 0 warnings (`210 kB` First Load JS) |

---

## 2. Live 7-Viewport Browser QA Matrix (Playwright Chromium — Round 2)

| Viewport Profile | Dimensions | Theme Token (`--bg-canvas`) | Envelope `"Mở Thiệp Mời"` | Hero Height & Image | Floating Pill Gap (No Overlap) | Horizontal Overflow | Console / Page / Asset Errors |
|---|---|---|---:|---:|---:|---:|---:|
| Compact Mobile | `360 × 800` | `sage-editorial` (`#f1f3ec`) | PASS | `800px` · Loaded | `121px` (PASS) | `0px` (PASS) | `0` |
| iPhone X / 13 Mini | `375 × 812` | `sage-editorial` (`#f1f3ec`) | PASS | `812px` · Loaded | `136px` (PASS) | `0px` (PASS) | `0` |
| iPhone 14 / 15 / 16 | `390 × 844` | `sage-editorial` (`#f1f3ec`) | PASS | `844px` · Loaded | `151px` (PASS) | `0px` (PASS) | `0` |
| iPhone Plus / Max | `414 × 896` | `sage-editorial` (`#f1f3ec`) | PASS | `896px` · Loaded | `175px` (PASS) | `0px` (PASS) | `0` |
| iPad Tablet | `768 × 1024` | `sage-editorial` (`#f1f3ec`) | PASS | `1024px` · Loaded | `294px` (PASS) | `0px` (PASS) | `0` |
| Laptop Desktop | `1280 × 800` | `sage-editorial` (`#f1f3ec`) | PASS | `817px` · Loaded | `806px` (PASS) | `0px` (PASS) | `0` |
| Wide Desktop | `1440 × 900` | `sage-editorial` (`#f1f3ec`) | PASS | `864px` · Loaded | `966px` (PASS) | `0px` (PASS) | `0` |

### End-to-End Functional Verification (Chromium Live — 100% PASS)
- **Zero Autoplay Before Gesture:** Verified `0` `Audio` instances prior to clicking `"Mở Thiệp Mời"` (`noAudioBeforeClick: true`).
- **Gesture-Driven Aisle Audio & Smooth Fade-In:** Clicking `"Mở Thiệp Mời"` synchronously initiated `/audio/wedding-aisle-processional.mp3` with exactly `1` singleton `HTMLAudioElement`, smoothly fading volume `0.01 → 0.284 → 0.300` (`30%`), and advancing monotonically (`1.30s → 4.68s`) during auto-scroll without ever restarting.
- **Pause / Resume Music Toggle:** Verified `aria-pressed` transitions cleanly `true → false → true`.
- **Automatic Cinematic Guided Scroll:** Started automatically after opening envelope, gliding smoothly (`scrollY: 0 → 780px`) with active section control visible.
- **Manual Scroll Override, Resume & Disable:** Verified manual wheel immediately halted automatic scroll (`ΔscrollY ≤ 5px`) and surfaced `"Tiếp tục trình chiếu"`; clicking resume restarted guided scrolling (`pauseVisible: true`, `scrollY` advanced); clicking dismiss disabled auto-scroll and removed the floating bar cleanly.
- **Gallery & Lightbox:** Verified all 5 modes (`Vuốt Ảnh`, `Polaroid`, `Phim 35mm`, `Tạp Chí`, `Kể Chuyện`) + Fullscreen Lightbox (`358×586` image rendered, `01 / 08 → 02 / 08` via `ArrowRight`, closed via `Escape`).
- **Real Database Flows:** Submitted real RSVP (`Khách Mời QA Phase 9`) → receipt rendered; submitted real Guestbook wish (`Bạn Thân QA`) → moderation confirmation shown; verified `/i/cinematic-film` (`200`, harmonized `cinematic-memory` Forest Sage theme) and `/i/khong-ton-tai-999` (`404`).
- **Security Preserved:** `0` XSS dialogs on `?guest=<script>alert("xss")</script>Khách Quý`, strict production CSP (no `unsafe-eval`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `DELETE /api/rsvp` blocked with `405`.

---

## 3. Design Critic Visual Review Loop (Round 1 → Round 2)

| # | Round 1 Visual / UX Finding | Remediation Applied | Round 2 Verification |
|---|---|---|---|
| 1 | Compact `360px` Hero CTA buttons (`XÁC NHẬN THAM DỰ`, `XEM ALBUM`) wrapped onto 2 lines | Added `whitespace-nowrap`, responsive padding (`px-4 sm:px-6`) and tracking (`tracking-[0.11em]`) | **Verified** — single crisp horizontal line on `360px` |
| 2 | Envelope seal hint broke orphan word `THIỆP` onto line 2 on `390px` mobile | Refined to concise single-line `"Chạm dấu sáp để mở thiệp"` | **Verified** — single balanced line |
| 3 | Mobile Gallery Mode Switcher wrapped 5 tabs into 3 rows (`2+2+1`) | Tuned mobile pill spacing (`px-2.5 text-[11px] gap-1`) | **Verified** — symmetrical 2-row `3+2` cluster |
| 4 | Display headings (`Hẹn Gặp Nhau Trong Ngày Vui`, `Ký Ức Qua Từng Khung Hình`) left single orphan word on line 2 on mobile | Added `text-balance` to `SectionHeader`, `CountdownTimer`, and `WaxSealEnvelope` headings | **Verified** — balanced 2-line editorial typography |
| 5 | Eyebrow chapter numbers drifted out of order after Phase 9 section sequencing | Unified chapter numbers cleanly (`CHƯƠNG 01` → `CHƯƠNG 08`) matching the guided film sequence | **Verified** |
| 6 | 35mm Film Strip darkroom header wrapped onto 2 lines on `390px` mobile | Added `whitespace-nowrap` & tuned mobile tracking (`text-[10px] tracking-[0.14em]`) | **Verified** — crisp single darkroom bar |
| 7 | Guestbook `Gửi Lời Chúc` button used dark ink instead of Dark Forest accent & placeholder clipped slightly | Aligned button to `variant="accent"` (`#465B49`) and tightened placeholder | **Verified** |
| 8 | Envelope total transition (`1.46s`) slightly exceeded `1.35s` probe window | Tightened choreography to `310ms → 880ms` + `320ms` exit (`1.20s` total) | **Verified** — `envelopeClosed: true` across all 7 viewports |

---

## 4. Follow-Up Upgrade — Continuous Slow Scroll, Official *Lễ Đường* Player & Mobile-First Craft (Round 3 → Round 4)

Verified live in Playwright Chromium against clean production build (`next start -H 127.0.0.1 -p 3019`, ephemeral production secrets + `/tmp` SQLite DB):

### Continuous Slow Auto-Scroll & Official *Lễ Đường* Verification
- **Continuous Slow Drift (No Slide Jumps):** Measured live on `390×844` mobile after opening envelope: `scrollY` progressed monotonically `0 → 10 → 61 px` across two `1.5s` intervals (`avg 20.3 px/s` during soft 1.8s ramp-up, settling at `36 px/s` mobile / `48 px/s` desktop). Manual wheel halted drift immediately (`Δ ≤ 5px`, `"Tiếp tục trình chiếu"` surfaced); clicking Resume drifted smoothly from the exact current `scrollY` without jumping.
- **Official *Lễ Đường* (KAI ĐINH — `XqgyD0yadH0`) + Singleton Guard:** Verified `0` YouTube iframes and `0` `HTMLAudioElement` instances before clicking `"Mở Thiệp Mời"`. After click, official `https://www.youtube.com/embed/XqgyD0yadH0` mounted (`autoplay=1`, `0` duplicate local `Audio`), live MV playback confirmed visually in expanded compact Sage Green mini-player (`mobile-390-mv-expanded.png`), pause/resume toggled cleanly, and CSP `frame-src` explicitly restricted to `https://www.youtube.com` & `https://www.youtube-nocookie.com` with zero external `<script>` tags.
- **7-Viewport Pill Clearance & Overflow (`Round 4`):** `0px` horizontal overflow and `0` console/page/asset errors across all 7 viewports (`360×800` through `1440×900`); bottom floating pill gap on `360×800` is `110px` while playing and `58px` while paused (`Tiếp tục trình chiếu ×` vs music + MV toggle).

### Design Critic Visual Review Loop (Round 3 → Round 4)

| # | Round 3 Visual Finding | Remediation Applied | Round 4 Verification |
|---|---|---|---|
| 1 | Mobile `EventSchedule` horizontal scroll tabs clipped the active 2nd tab (`TIỆC CƯỚI — ĐÊM Á...`) off the right edge; time range `18:00 — 21:30` split across 2 lines | Switched event switcher to centered wrapped pill cluster (`flex-wrap justify-center`) and added `whitespace-nowrap` grouping on time & date lines | **Verified** — all 3 tabs 100% readable, time & date neatly aligned |
| 2 | Desktop `FooterKeepsake` dropped 5th button (`Mở Lại Phong Bì`) alone onto a 2nd row due to `max-w-2xl` | Expanded container to `max-w-4xl` while preserving mobile 2-column grid | **Verified** — single balanced 5-pill row on `1440×900` |
| 3 | Tablet & Desktop `FloatingMusicPill` clipped last character of `KAI ĐINH · Hải Long & Salim` | Increased button `max-w-[210px]` → `max-w-[244px]` | **Verified** — full artist credit visible without ellipsis |

> **Phase 9 Final Audit Sign-Off:** All 23 Vitest unit/integration tests, 7-viewport Round 4 Playwright checks, security checks, and production build (`213 kB` First Load JS) are **100% PASS** on branch `feature/sage-green-cinematic-experience`.
