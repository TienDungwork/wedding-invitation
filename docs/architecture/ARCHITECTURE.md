# System Architecture & Technical Design

> **Document ID:** `DOC-PH4-ARCH-001`  
> **Phase:** Phase 4 — System Architecture & Technical Design  
> **Primary Author:** Agent 08 (Software Architect)  
> **Cross-Reviewers:** Agent 09 (Frontend Engineer), Agent 10 (Backend Engineer), Agent 11 (DevOps & Performance Engineer)  
> **Upstream References:** [SRS.md](../ba/SRS.md), [DESIGN_SYSTEM.md](../design/DESIGN_SYSTEM.md), [INTERACTION_SPEC.md](../design/INTERACTION_SPEC.md), [RESPONSIVE_SPEC.md](../design/RESPONSIVE_SPEC.md)  
> **Target Runtime:** Node.js v24.14.0 LTS · npm 11.9.0 · Next.js App Router (TypeScript Strict)  
> **Status:** Approved — Authoritative Engineering Blueprint for Phase 5 Implementation

---

## 1. Architectural Principles & Non-Negotiable Goals

1. **Strict Separation of Couple Data from UI Components (`NFR-CONFIG-01`):** Zero couple names, ceremony dates, venues, bank accounts, or photo filenames are hardcoded in any React component or API handler. Every experience renders exclusively from a Zod-validated `WeddingConfig` object resolved by `slug`.
2. **Multi-Tenant-Ready from Day One, Zero Overengineering:** Serve the default editorial demo wedding at `/`, arbitrary couple invitations at `/i/[slug]`, and host moderation/RSVP analytics at `/admin`—partitioned by `wedding_slug` across both configuration and relational persistence. Using `/i/[slug]` eliminates route collisions with `/admin`, `/api/*`, static metadata routes, and future SaaS landing routes while keeping URLs clean and shareable in Zalo/Messenger.
3. **SSR-First Social & Performance Craft (`FR-052`, `NFR-PERF-01`):** Render semantic HTML, theme attributes (`data-theme`), and complete Open Graph / Twitter metadata on the server so Zalo, Facebook, and Messenger crawlers generate luxury preview cards without executing JavaScript, while keeping mobile LCP `<= 2.5s` on Slow 4G.
4. **Defense-in-Depth BFF Security (`NFR-SEC-01`–`NFR-SEC-03`):** All client-to-data mutations flow through Next.js server-side Route Handlers acting as a Backend-for-Frontend (BFF) enforcing Zod validation, parameterized SQLite prepared statements, rate limiting, honeypot + elapsed-time bot defense, strict CSP/security headers, PII masking, and HMAC-signed `HttpOnly` + Double-Submit CSRF protection for `/admin`.
5. **Graceful Degradation (`EC-01`–`EC-14`):** The invitation remains completely readable and navigable even if browser autoplay is blocked, reduced motion is enabled, clipboard permissions fail in Zalo WebView, or network glitches interrupt an RSVP submission.

---

## 2. High-Level System Architecture

```mermaid
flowchart TB
    subgraph Clients["Client Layer (Mobile-First & Zalo / Messenger WebViews)"]
        GuestBrowser["Guest Device\n(iOS Safari / Android / Zalo WebView / Desktop)"]
        SocialCrawler["Social Preview Crawlers\n(Zalo / Facebook / Messenger Bots)"]
        HostBrowser["Couple / Host Browser\n(/admin Moderation & RSVP Dashboard)"]
    end

    subgraph Edge["Edge & Middleware Boundary (src/middleware.ts + next.config.ts)"]
        SecHeaders["Security Headers & Strict CSP\n(X-Frame-Options, nosniff, Referrer, Permissions)"]
        OriginGuard["Origin & Method Allow-List Guard\n(Same-Origin Enforcement, Request Correlation ID)"]
    end

    subgraph NextApp["Next.js App Router Application (Node.js 24 Runtime)"]
        subgraph Routing["Multi-Tenant-Ready Routes"]
            RootRoute["/ (Default Demo Wedding SSR)"]
            SlugRoute["/i/[slug] (Multi-Couple Dynamic SSR)"]
            AdminRoute["/admin (Protected Host Dashboard)"]
            NotFoundRoute["not-found.tsx (Branded Editorial 404)"]
        end

        subgraph ConfigLayer["Config-Driven Data Layer (src/config/)"]
            SlugRegistry["Wedding Slug Registry\n(registry.ts)"]
            WeddingFiles["Couple Config Files\n(weddings/*.ts)"]
            ConfigZod["WeddingConfigSchema\n(Zod Runtime Validator)"]
        end

        subgraph SSRMeta["SSR Metadata & OpenGraph Engine"]
            MetaGen["generateMetadata()\n(OG Title, Description, Image, noindex)"]
            QuerySanitizer["Sanitizer (?guest= & ?side=)\n(Allow-List, Max 60 Chars, Plain Text)"]
        end

        subgraph ClientIslands["Client Interactive Experience Layer (src/components/)"]
            ThemeShell["Theme Token Shell\n([data-theme=ivory-atelier|cinematic-memory|modern-romantic])"]
            EnvelopeHero["Wax-Seal Envelope Gate + Editorial Hero"]
            StoryInvite["Formal Invitation + Countdown + Love Story"]
            GalleryEngine["6-Mode Photo Gallery\n(Embla Swipe, Polaroid, 35mm Film, Masonry, Story, Lightbox)"]
            EventVenue["Ceremony Timeline + Deferred Map Preview"]
            LiveForms["Live RSVP Form + Moderated Guestbook"]
            ExtrasChrome["Floating Audio Engine + VietQR + QR Share + Calendar + FAQ"]
        end

        subgraph BFF["Server BFF API Layer (src/app/api/)"]
            HealthApi["GET /api/health"]
            RsvpApi["GET & POST /api/rsvp"]
            WishesApi["GET & POST /api/wishes"]
            CalApi["GET /api/calendar (.ics)"]
            AdminApi["/api/admin/csrf, /auth, /logout, /dashboard, /wishes/[id]"]
            SecMiddleware["Zod Validation + Honeypot + Rate Limiter + HMAC/CSRF Auth"]
        end
    end

    subgraph Persistence["Persistence & Static Asset Layer"]
        RepoInterface["WeddingRepository Interface\n(Swappable Data Adapter)"]
        SqliteDB["SQLite WAL Database\n(node:sqlite Prepared Statements)\ndata/wedding.sqlite"]
        LocalMedia["Optimized Media & Audio\n(public/images/demo/, public/audio/)"]
    end

    GuestBrowser --> Edge
    SocialCrawler --> Edge
    HostBrowser --> Edge
    Edge --> Routing
    Edge --> BFF

    RootRoute --> SlugRegistry
    SlugRoute --> SlugRegistry
    SlugRoute --> NotFoundRoute
    SlugRegistry --> WeddingFiles
    WeddingFiles --> ConfigZod

    RootRoute --> SSRMeta
    SlugRoute --> SSRMeta
    RootRoute --> ClientIslands
    SlugRoute --> ClientIslands
    AdminRoute --> AdminApi

    ClientIslands --> BFF
    ClientIslands --> LocalMedia

    RsvpApi --> SecMiddleware
    WishesApi --> SecMiddleware
    AdminApi --> SecMiddleware
    CalApi --> SlugRegistry
    SecMiddleware --> RepoInterface
    HealthApi --> RepoInterface
    RepoInterface --> SqliteDB
```

---

## 3. Clean Component Architecture & Module Boundaries

### 3.1 Server vs. Client Component Split (Performance & Security Boundary)

To protect the `<= 2.5s` mobile LCP budget (`NFR-PERF-01`) and prevent leaking server-only configuration or secrets to the browser, the frontend enforces strict Server Component boundaries:

| Layer | Component Type | Responsibilities | Never Allowed Here |
|---|---|---|---|
| **Route Entry** (`src/app/page.tsx`, `src/app/i/[slug]/page.tsx`) | **React Server Component (RSC)** | Resolves `WeddingConfig` via `getWeddingBySlug(slug)`, triggers `notFound()` on unknown slug, parses & sanitizes `?guest=` and `?side=`, fetches initial approved wishes page + public RSVP aggregate count directly via `WeddingRepository`, sets theme wrapper, and emits SSR `<head>` metadata. | No `useState`, no `window`/`document`, no direct exposure of raw private config fields or server env secrets. |
| **Invitation Shell** (`src/components/InvitationPageClient.tsx`) | **Client Root Boundary** | Manages cross-section ephemeral state: `envelopeState` (`sealed \| opening \| open`), shared Audio Engine controller (`playing \| paused`), active `ToastProvider`, and modal focus triggers (VietQR Gift Box, Share QR). Wraps Framer Motion inside `<MotionConfig reducedMotion="user">`. | No hardcoded couple strings; no direct SQLite/fs access; no `localStorage` auth tokens. |
| **Presentational Sections** (`FormalInvitation`, `LoveStory`, `DressCodeGuide`, `FooterKeepsake`) | **Pure Typed Components** | Receive strictly typed slices of `WeddingConfig` (`couple`, `families`, `story`, `dressCode`). Render pure escaped JSX with `EditorialReveal` fail-safe scroll wrappers. | No network fetches; no `dangerouslySetInnerHTML`. |
| **Interactive Islands** (`WaxSealEnvelope`, `GallerySection`, `CountdownTimer`, `EventSchedule`, `LocationNavigation`, `RsvpForm`, `GuestbookSection`, `FloatingMusicPill`) | **Focused Client Components** | Handle gestures (Embla swipe, lightbox pinch/zoom, keyboard trapping), client-only live clock (`useEffect` hydration-safe mount for Countdown), clipboard fallbacks, and validated BFF `fetch()` calls. | No raw `innerHTML`, no native `alert()`/`confirm()`/`prompt()`, no unescaped user HTML. |
| **Host Dashboard** (`src/app/admin/page.tsx` + `AdminDashboardClient`) | **Server Shell + Auth-Gated Client** | Server verifies HMAC session cookie before rendering dashboard data (or renders `AdminLoginForm`). Client fetches CSRF token and calls `/api/admin/**` with `credentials: 'same-origin'` and `X-CSRF-Token` header. | Never stores session tokens in `localStorage`/`sessionStorage`; never caches admin JSON (`no-store`). |

### 3.2 Config-Driven Module Composition Engine

Every optional feature in `WeddingConfig.features` controls both **section rendering** and **dependent navigation/form affordances** automatically (`EC-11`):

```mermaid
flowchart LR
    Config["WeddingConfig (Validated via Zod)"] --> Gate{"features.envelopeEnabled?"}
    Config --> Nav["TopNavChrome\n(Auto-filters hidden anchors)"]
    Config --> Sections["Ordered Editorial Chapters\n(Hero -> Invitation -> Countdown -> Story -> Gallery -> Timeline -> Map -> RSVP -> Guestbook -> Extras)"]
    Config --> RsvpEvents["RsvpForm Event Checkboxes\n(Only enabled events rendered)"]
    Config --> Audio["FloatingMusicPill\n(Rendered only if features.musicEnabled && music.src)"]
    Config --> Gift["GiftBoxModal Trigger\n(Rendered only if features.giftBoxEnabled)"]
```

- If `events` contains only 1 ceremony, `EventSchedule` automatically omits redundant tabs and `RsvpForm` hides redundant multi-event checkboxes.
- If `side` query param (`?side=groom` or `?side=bride`) matches enabled events tagged with `side: 'groom' | 'bride' | 'both'`, matching ceremonies are highlighted/sorted first without hiding shared ceremonies (`FR-021`).
- If `features.guestbookEnabled === false`, the Guestbook section, its navigation anchor, and the RSVP wish-mirroring opt-in are cleanly omitted.

### 3.3 Client State & Storage Discipline

- **`sessionStorage` (Strictly Non-Sensitive UX Preferences ONLY):**
  - `envelope_opened_<slug>`: `'1'` — prevents forcing returning guests in the same session to replay the wax seal (`FR-004`).
  - `audio_pref_<slug>`: `'playing' | 'muted'` — remembers music preference across navigation (`FR-043`).
  - `rsvp_receipt_<slug>`: Masked non-sensitive display summary (`rsvpId`, `guestName`, `attendanceStatus`, `partySize`, `eventIds`, `updatedAt` — **zero** phone number, **zero** dietary notes, **zero** auth tokens) so returning guests see their receipt and can edit cleanly.
- **`localStorage`:** Not used for auth tokens or sensitive guest data.
- **Cookies:** Exclusively reserved for `/admin` (`HttpOnly` signed session cookie + CSRF double-submit cookie).

---

## 4. Multi-Tenant Scaling Blueprint (Single Couple Today -> SaaS Tomorrow)

The architecture achieves effortless horizontal evolution without rewriting a single React UI component:

| Architectural Dimension | Stage 1 — MVP Launch (Today) | Stage 2 — Boutique Studio (10–100 Couples) | Stage 3 — Full SaaS Platform (1,000+ Couples) |
|---|---|---|---|
| **Routing** | `/` (default slug) + `/i/[slug]` | Same (`/i/minh-anh-quoc-bao`, `/i/linh-khoi`) | Custom domains (`linhkhoi.wedding`) rewritten transparently to `/i/[slug]` inside `src/middleware.ts` |
| **Wedding Config Source** | `src/config/weddings/*.ts` validated by `WeddingConfigSchema` | Additional `.ts`/`.json` files registered in `registry.ts` | PostgreSQL `weddings` table (`config_jsonb`) validated by the exact same `WeddingConfigSchema` + Redis/ISR cache (`revalidateTag`) |
| **RSVP & Wishes Storage** | `SqliteWeddingRepository` (`node:sqlite`, WAL mode, `wedding_slug` partition) | Same SQLite WAL with automated Litestream/S3 snapshots | Swap DI binding in `src/lib/db/index.ts` to `PostgresWeddingRepository` (1-to-1 relational schema parity, connection pooling via PgBouncer, mTLS) |
| **Media & Audio Delivery** | Local `public/images/<slug>/` + `public/audio/` via `next/image` | Same or S3/Cloudflare R2 public bucket | Cloudflare R2 / S3 private upload pipeline (magic-byte check, AV scan, signed upload) + CDN image transforms |
| **Host Authentication** | Single-couple server env passphrase + HMAC `HttpOnly` cookie + CSRF | Per-slug hashed passphrase map via KMS/env secret | OAuth 2.0 / OIDC (Google/Zalo) + MFA + tenant-scoped RBAC (`owner`, `planner`) |
| **Rate Limiting** | Atomic SQLite `rate_limits` table + in-memory hot cache | Same | Redis / Upstash distributed sliding-window rate limiter behind the same `RateLimiter` interface |

---

## 5. Security Verification Plan (Mandatory Engineering Contract)

Aligned with `mandatory-secure-web-skills`, `create-security-implementation-plan`, and `SRS.md (NFR-SEC-01`–`03)`, every Phase 5 implementation task MUST enforce and verify the security architecture below.

### 5.1 Threat Model & Trust Boundaries

| Entry Point / Boundary | Threat Vector | Primary Mitigation Control |
|---|---|---|
| **URL Parameters (`?guest=`, `?side=`, `[slug]`)** | Reflected XSS, DOM injection, path traversal, enumeration | Strict regex/enum allow-list (`slug`: `^[a-z0-9-]{1,64}$`), HTML/control-char stripping, 60-char cap on `guest`, pure React JSX escaped text rendering. |
| **Public Write APIs (`POST /api/rsvp`, `POST /api/wishes`)** | Stored XSS, SQL injection, spam flooding, bot submission, headcount inflation | Strict Zod schemas, parameterized SQLite prepared statements, plain-text sanitization, `<= 16 KB` body size cap, hidden honeypot (`website`), minimum form elapsed time (`>= 2000ms`), sliding-window rate limiter (`429 Retry-After`), idempotent upsert deduplication, default `'pending'` moderation queue. |
| **Public Read APIs (`GET /api/rsvp`, `GET /api/wishes`, `GET /api/calendar`)** | PII scraping (guest phones/names/dietary notes), unapproved spam leakage, header injection | `GET /api/rsvp` returns aggregate counters ONLY; `GET /api/wishes` queries strictly `WHERE moderation_status = 'approved'`; `.ics` generator sanitizes CRLF/header chars and uses safe `Content-Disposition`. |
| **Admin Portal (`/admin` & `/api/admin/**`)** | Credential brute-force, session hijacking, CSRF state mutation, cross-tenant data access, back-button cache leak | Strict login rate limit (5 attempts / 15 min), timing-safe passphrase verification (`crypto.timingSafeEqual` on derived digests), HMAC-SHA256 signed `HttpOnly; SameSite=Strict` cookie with 4h expiry & server-side logout revocation (`admin_revoked_tokens`), mandatory Double-Submit CSRF token (`X-CSRF-Token`) on every mutation, explicit `wedding_slug` ownership scoping, `Cache-Control: no-store`. |
| **Browser & WebView Execution** | Clickjacking, script injection, MIME sniffing, external iframe abuse, accidental PII logging | Strict CSP (`object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, scoped `frame-src` for Google Maps only), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, zero `dangerouslySetInnerHTML`, zero `innerHTML`, zero `alert()`/`confirm()`/`prompt()`, zero PII/secrets in console logs. |

### 5.2 Core Security Engineering Guardrails

1. **Zero Hardcoded Secrets & Fail-Closed Production Behavior:**
   - Session signing key (`SESSION_SECRET`), PII pepper (`PII_HASH_PEPPER`), and admin passphrase (`ADMIN_PASSPHRASE` or `ADMIN_PASSPHRASE_HASH`) are read strictly from `process.env`.
   - **No literal secret fallbacks** (e.g., `process.env.SESSION_SECRET || 'dev-secret'` is strictly forbidden!).
   - In `NODE_ENV === 'production'`, missing `SESSION_SECRET` or `ADMIN_PASSPHRASE` throws a startup/request fail-closed error (`503` / boot refusal).
   - In non-production (`development` / `test`), `getSessionSecret()` falls back to a process-scoped `crypto.randomBytes(32).toString('hex')` with a loud `console.warn` noting instance-isolated ephemeral keys.
2. **Hardened Cookies & CSRF Double-Submit:**
   - In HTTPS production (`NODE_ENV === 'production'` and `APP_ORIGIN` starts with `https://`), cookies use the `__Host-` prefix (`__Host-wedding_admin` and `__Host-wedding_csrf`) with `Secure; Path=/; SameSite=Strict` (and `HttpOnly` on session cookie), with **no `Domain` attribute**.
   - On local `http://127.0.0.1` development/testing (where browsers reject `Secure`/`__Host-` over plain HTTP), cookie names transparently adapt to `wedding_admin` and `wedding_csrf` with `HttpOnly` (session), `SameSite=Strict`, and `Path=/`, keeping identical HMAC verification and CSRF enforcement.
   - Every state-changing admin endpoint (`POST /api/admin/auth`, `POST /api/admin/logout`, `PATCH /api/admin/wishes/[id]`) validates the `X-CSRF-Token` header against the CSRF cookie using `crypto.timingSafeEqual` AND enforces `Origin` / `Referer` same-origin verification.
3. **Database & File System Safety:**
   - 100% parameterized prepared statements via `node:sqlite` (`db.prepare(sql).run(...)` / `.get(...)` / `.all(...)`). Zero SQL string concatenation.
   - Database file path is resolved from a strict server-controlled directory (`path.resolve(process.cwd(), 'data')`) with boundary check (`resolved.startsWith(dataDir + path.sep)`) — never influenced by user input.
   - Zero user file uploads in MVP (eliminates upload RCE/zip-slip/XXE attack surface entirely).
4. **Content Security Policy (CSP) Nuance & Transparency:**
   - Production responses enforce strict CSP: `default-src 'self'; script-src 'self' 'nonce-<per-request-nonce>'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self'; font-src 'self'; connect-src 'self'; frame-src https://www.google.com https://maps.google.com; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests`.
   - `script-src` strictly omits `'unsafe-eval'` and `'unsafe-inline'` in production by attaching a cryptographic per-request nonce in `src/middleware.ts` (`crypto.randomUUID()` / `crypto.getRandomValues`) forwarded via `x-nonce` header to `layout.tsx`.
   - *`TODO(security)` Transparency Note:* `style-src` includes `'unsafe-inline'` strictly because Framer Motion GPU transforms and Tailwind/Next.js image aspect wrappers apply runtime inline `style` attributes; all user-controlled strings are forbidden from style attributes. In Stage 3 SaaS, evaluate CSS-only transitions or strict style hashes if tightening further.
5. **Localhost-Only Test Server Binding:**
   - All local dev, Vitest, and browser QA test servers MUST bind strictly to `127.0.0.1` (`next dev -H 127.0.0.1`, `next start -H 127.0.0.1`), NEVER `0.0.0.0`.
6. **Documented Future SaaS Security Upgrades (`TODO(security)`):**
   - `TODO(security)`: Migrate single-couple host passphrase auth to OAuth 2.0 / OIDC + TOTP MFA + breached-password checks when introducing multi-user SaaS self-registration (Stage 3).
   - `TODO(security)`: Migrate server env secrets to cloud KMS (AWS Secrets Manager / GCP Secret Manager / Vercel Encrypted Env) and enable PostgreSQL mTLS + least-privilege role separation (`SELECT`-only public pool vs `SELECT/INSERT/UPDATE` write pool) in Stage 3.
   - `TODO(security)`: If host photo upload is added in Stage 2/3, enforce magic-byte validation, image re-encoding (stripping EXIF/scripts), UUID renaming, off-webroot R2/S3 storage, and sandboxed AV scanning.

### 5.3 Verification Plan (Automated Security Check & Audit)

Before Phase 5/6 implementation is marked complete, engineering MUST execute all four verification gates:

1. **Dependency Validation (`scan_dependencies`):**
   - Validate every single third-party npm package (`next`, `react`, `react-dom`, `zod`, `framer-motion`, `embla-carousel-react`, `lucide-react`, `qrcode`, `tailwindcss`, `vitest`, etc.) via the `scan_dependencies` skill BEFORE adding to `package.json` or writing imports.
2. **Automated Security Scanner (`run_security_scanner`):**
   - Run `run_security_scanner` across all newly created files in `src/` and `next.config.ts` to detect XSS, SQL injection, hardcoded secrets, unsafe DOM calls, CSRF omissions, or path traversal.
   - Remediate every detected finding immediately and re-scan until zero unresolved security vulnerabilities remain.
3. **Automated Security Integration Tests (Vitest against `127.0.0.1` / isolated SQLite):**
   - Verify XSS payloads in `?guest=<script>alert(1)</script>`, `authorName`, and `message` are strictly sanitized/escaped and never execute.
   - Verify SQL injection payloads in `slug`, `fullName`, and `wish` IDs fail safely with `400`/`404` and zero SQL error leaks.
   - Verify honeypot-filled submissions silently reject persistence (`0` DB writes).
   - Verify rapid burst requests trigger `HTTP 429` with `Retry-After`.
   - Verify `GET /api/rsvp` never returns guest names, phones, or dietary notes; `GET /api/wishes` never returns `pending` or `rejected` rows.
   - Verify unauthenticated `/api/admin/**` returns `401`, missing/mismatched `X-CSRF-Token` returns `403`, wrong passphrase returns `401`, logout revokes the session token immediately (`401` on reuse), and response headers enforce CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Cache-Control: no-store`.
4. **Manual Design-Level Security Audit (`generate_security_audit_report`):**
   - Conduct a holistic audit of authentication, CSRF, secret resolution, PII masking, CSP headers, and error handling, documenting all checks and remediations in the security audit walkthrough artifact.
