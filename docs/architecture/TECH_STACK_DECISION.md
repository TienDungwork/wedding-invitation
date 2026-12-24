# Technology Stack & Architecture Decision Records (ADRs)

> **Document ID:** `DOC-PH4-ADR-001`  
> **Phase:** Phase 4 — System Architecture & Technical Design  
> **Primary Author:** Agent 08 (Software Architect)  
> **Cross-Reviewers:** Agent 09 (Frontend Engineer), Agent 10 (Backend Engineer), Agent 11 (DevOps & Performance Engineer)  
> **Environment Verified:** Node.js `v24.14.0` · npm `11.9.0` · Linux x86_64 (`node:sqlite` natively verified)  
> **Status:** Approved — Binding Dependency & Platform Decisions (subject to `scan_dependencies` package approval in Phase 5)

---

## Summary Stack Table

| Architectural Layer | Selected Technology | Key Reason |
|---|---|---|
| **Full-Stack Framework** | **Next.js 15 (App Router) + React 19 + TypeScript (Strict)** | SSR Open Graph metadata for Zalo/FB, Server Components, BFF Route Handlers, `next/image`, `next/font`. |
| **Styling & Theming** | **Tailwind CSS v4 + Semantic CSS Custom Properties** | Zero-runtime CSS overhead, SSR `[data-theme]` switching (`ivory-atelier`, `cinematic-memory`, `modern-romantic`). |
| **Motion & Choreography** | **`framer-motion` (`MotionConfig` + `AnimatePresence`) + Native CSS 3D** | GPU-composited declarative choreography, `useReducedMotion`, shared-element mode pills, crisp unmount transitions. |
| **Swipe Carousel** | **`embla-carousel-react`** | ~7 KB gzipped, silky 1-finger touch physics + desktop drag, clean left-edge back-swipe buffer hook. |
| **Icons** | **`lucide-react`** | Tree-shaken crisp `1.5px` stroke SVGs matching editorial stationery aesthetic; zero icon-font FOUT. |
| **Schema Validation** | **`zod`** | Unified TypeScript + runtime validation across `WeddingConfig`, API payloads, query params, and client forms. |
| **Database & Persistence** | **Repository Pattern + Node 24 Built-in `node:sqlite` (WAL)** | Zero external DB daemon, zero C++ native compile failures, strict parameterized prepared statements, 1-to-1 PostgreSQL migration path. |
| **QR & Calendar Export** | **`qrcode` + Pure TS RFC-5545 `.ics` Generator** | 100% offline/first-party SVG/PNG QR generation (zero third-party tracking), standards-compliant calendar export. |
| **Testing & QA** | **`vitest` + Real Multi-Viewport Browser Verification** | Sub-second TS unit + API integration suite + real `360px`–`1440px` visual & interaction verification. |
| **Deployment & Edge** | **Node 24 Standalone (Docker / VPS) or Vercel + Cloudflare CDN** | Deterministic self-contained deployment, strict security & caching headers, optimal Core Web Vitals. |

> **Mandatory Dependency Gate:** Prior to executing `npm install` in Phase 5, Engineering MUST validate every third-party package and exact version using the `scan_dependencies` skill.

---

## ADR-001: Web Framework — Next.js App Router vs. Astro vs. Vite SPA

- **Context:** Over 75% of Vietnamese wedding invitations are opened via link previews inside **Zalo** and **Facebook Messenger** crawlers that do not execute client-side JavaScript (`FR-052`). The application simultaneously requires rich stateful client interactivity (6-mode gallery, Lightbox zoom, audio player, RSVP/Guestbook forms) AND real server-side BFF endpoints (`/api/rsvp`, `/api/wishes`, `/api/calendar`, `/api/admin/**`).
- **Options Compared:**

| Criterion | Next.js App Router (Selected) | Astro (Hybrid SSR) | Vite + React SPA |
|---|---|---|---|
| **Zalo / FB SSR Open Graph** | Native `generateMetadata()` per slug; zero-JS HTML tags | Strong SSR support | Fails without separate SSR server/prerender hack |
| **Unified BFF API + Cookie Auth** | Built-in Route Handlers + Middleware in one repo | Supported via server adapters, less ergonomic middleware | Requires separate Express/Fastify backend |
| **Image & Font Pipeline** | Built-in `next/image` (AVIF/WebP, LQIP) + `next/font/google` (Vietnamese WOFF2 self-hosted) | Good image asset pipeline; manual Google font self-hosting | Fully manual setup |
| **Complex Shared Client State** | Seamless React tree sharing Audio Engine, Envelope, Lightbox, Toasts | Requires cross-island state stores (Nano Stores) for shared audio/toasts | Native React tree |

- **Decision:** Adopt **Next.js App Router (TypeScript `strict: true`)**.
- **Consequences:** Single deployable artifact handles SSR HTML, dynamic `/i/[slug]` OG previews, optimized photography/fonts, and authenticated BFF APIs. Requires discipline to keep heavy interactive modules inside focused `'use client'` islands so initial JS payload stays lean.

---

## ADR-002: Styling & Theme System — Tailwind CSS + CSS Custom Properties vs. CSS Modules vs. CSS-in-JS

- **Context:** `DESIGN_SYSTEM.md` defines three WCAG-verified theme presets (`ivory-atelier`, `cinematic-memory`, `modern-romantic`) swappable solely via `theme.preset` in wedding config, plus strict fluid typography (`clamp()`), `100dvh` safe-area rules, and `360px`–`1440px` responsive layouts.
- **Options Compared:**
  - **Tailwind CSS + Semantic CSS Variables (`[data-theme="..."]`) (Selected):** Zero runtime style injection, tiny purged CSS bundle (`< 18 KB` gzipped), instant SSR theme rendering on `<html data-theme={config.theme.preset}>` with zero flash of wrong colors, and direct token alignment (`bg-[var(--bg-canvas)]` / Tailwind theme token aliases).
  - **CSS Modules:** Clean scoping, but verbose across 12 modules and 6 responsive breakpoints; harder to keep spacing/type scales strictly consistent.
  - **Styled Components / Emotion:** Adds runtime JS overhead on mobile WebViews, poor synergy with React Server Components, and hurts INP/TBT.
- **Decision:** Adopt **Tailwind CSS + Semantic CSS Custom Properties** defined in `src/app/globals.css`.
- **Consequences:** Switching themes requires changing a single string in a wedding config file; zero runtime CSS-in-JS penalty.

---

## ADR-003: Motion & Choreography — Framer Motion + Native CSS 3D vs. GSAP vs. CSS-Only

- **Context:** `INTERACTION_SPEC.md` requires a 1350ms tactile Wax-Seal Envelope choreography, smooth `AnimatePresence` exit/mount transitions for Envelope & Lightbox, shared-element Gallery mode indicator (`layoutId`), scroll-triggered chapter reveals with `EC-04` fail-safe, and universal `prefers-reduced-motion` compliance.
- **Options Compared:**
  - **`framer-motion` (wrapped in `<MotionConfig reducedMotion="user">`) + Native CSS 3D Transforms (Selected):** Declarative React mount/unmount animations (`AnimatePresence`), built-in `useReducedMotion()`, GPU-only transforms, and WebView-safe CSS 3D flap cross-fade without risking Z-fighting bugs.
  - **GSAP:** Powerful timeline engine, but adds heavier imperative DOM lifecycle management inside React 19, ScrollTrigger scroll-hijacking risks, and commercial licensing nuances.
  - **CSS-Only:** Cannot cleanly coordinate React unmount lifecycle (`AnimatePresence`), shared `layoutId` pills, or gesture-tracked Lightbox swipe-down dismiss opacity.
- **Decision:** Adopt **`framer-motion`** selectively for interactive choreography + **native CSS transitions** for micro-interactions (FAQ `grid-template-rows`, hover zooms, button presses, wax-seal 3D flap fallback).
- **Consequences:** Enforce strict GPU-only animation properties (`transform`, `opacity`) and never wrap above-the-fold Hero text in blocking `opacity: 0` scroll gates.

---

## ADR-004: Swipe Deck Gesture Engine — Embla Carousel vs. Swiper vs. Custom Touch

- **Context:** `FR-015` mandates a smooth single-finger mobile Swipe Deck with desktop mouse drag, visible next-card edge peek (`24px`), zero vertical scroll hijacking, and a `20px` left-edge safe zone protecting iOS/Zalo back-swipe gestures.
- **Options Compared:**
  - **`embla-carousel-react` (Selected):** Lightweight (~7 KB gzipped), zero bloated CSS imports, native touch + mouse drag momentum, and exposes `watchDrag(emblaApi, event)` allowing a clean 4-line guard (`if (pointerType === 'touch' && clientX < 20) return false;`) to preserve OS back-swipe gestures effortlessly.
  - **Swiper.js:** Feature-rich but ~45–60 KB+ with opinionated stylesheets that conflict with custom editorial layouts.
  - **Custom Pointer Handlers:** Re-inventing velocity deceleration, spring clamping, and resize recalculation invites subtle iOS WKWebView bugs.
- **Decision:** Adopt **`embla-carousel-react`** for Gallery Mode 1 (Horizontal Swipe Deck), and lightweight native Pointer Events for Fullscreen Lightbox 2-finger pinch-to-zoom (`1x`–`3x`) + swipe-down-to-dismiss.
- **Consequences:** Crisp 60fps mobile swipe physics with minimal bundle impact.

---

## ADR-005: Validation & Data Contracts — Zod vs. Yup vs. Manual Checks

- **Context:** Both `WeddingConfig` files and all API request bodies/query strings require strict allow-list validation (`NFR-SEC-01`) with localized Vietnamese-friendly field errors and shared TypeScript inference.
- **Decision:** Adopt **`zod`** across `src/config/schema.ts`, `src/lib/validation/*.ts`, and client RSVP/Wish forms.
- **Consequences:** Single source of truth eliminates drift between TypeScript types, client form validation, and server security validation.

---

## ADR-006: Database & Persistence — Repository Pattern + Node 24 `node:sqlite` vs. `better-sqlite3` vs. Postgres Upfront

- **Context:** The MVP requires real, durable relational persistence (`FR-033`, `NFR-REL-01`) for RSVP responses, moderated wishes, sliding-window rate limits, and revoked admin sessions—while running immediately in local dev, CI, and single-container production without requiring an external database server daemon.
- **Environment Verification:** Verified on target runtime (`Node.js v24.14.0`) that `node:sqlite` is built in and exports `DatabaseSync`, `StatementSync`, `Session`, `constants`, `backup`.
- **Options Compared:**

| Criterion | `node:sqlite` via Repository Pattern (Selected) | `better-sqlite3` | PostgreSQL Required Upfront | JSON Flat Files |
|---|---|---|---|---|
| **Zero External Daemon** | Yes (file-backed WAL `data/wedding.sqlite`) | Yes | No (needs Postgres container/service) | Yes |
| **Native Build Risk** | **Zero** (built into Node 24 binary) | High (`node-gyp` C++ compile per OS/Node ABI) | N/A | Zero |
| **ACID & Concurrency** | Full ACID + WAL concurrent reads + `busy_timeout` | Full ACID + WAL | Full ACID + horizontal scale | Race-condition corruption risk |
| **SQL Injection Safety** | Native prepared statements (`db.prepare`) | Prepared statements | Parameterized queries | N/A |
| **SaaS Scale Path** | Swap `SqliteWeddingRepository` -> `PostgresWeddingRepository` | Same | Native | Dead end |

- **Decision:** Implement a strict **`WeddingRepository` TypeScript interface** (`src/lib/db/repository.ts`) with **`SqliteWeddingRepository`** backed by Node 24's built-in **`node:sqlite`** (`DatabaseSync`, `PRAGMA journal_mode = WAL`, `PRAGMA foreign_keys = ON`, `PRAGMA busy_timeout = 5000`). Mark `node:sqlite` in `next.config.ts` (`serverExternalPackages` / webpack external) and enforce `export const runtime = 'nodejs';` on API routes and DB-backed Server Components.
- **Fallback Safeguard:** Because all SQL is encapsulated strictly behind `SqliteWeddingRepository`, if any deployment target ever runs an older Node runtime lacking `node:sqlite`, swapping the 1-file adapter to `better-sqlite3` or `pg` requires zero changes to API routes or business logic.
- **Consequences:** Zero native compile failures, instant local startup, true ACID transactions (RSVP + mirrored pending wish), and deterministic isolated `:memory:` / temp-file DB instances for fast Vitest integration tests.

---

## ADR-007: QR Code & Calendar Generation — Local `qrcode` + Pure `.ics` vs. External Services

- **Context:** `FR-046`, `FR-047`, and `FR-049` require crisp invitation QR codes (downloadable), tasteful VietQR graphics, and valid RFC-5545 `.ics` calendar exports alongside Google Calendar links—without leaking guest navigation to third-party QR APIs or breaking offline/Zalo WebViews.
- **Decision:**
  1. Use **`qrcode`** (`QRCode.toString(..., { type: 'svg' })` and Canvas/DataURL PNG download) strictly locally so zero external tracking calls occur and QR scans remain razor-sharp at any DPI.
  2. Implement a **pure TypeScript RFC-5545 `.ics` generator** (`src/lib/utils/ics.ts`) served by `GET /api/calendar?slug=...&eventId=...` with proper UTC/timezone stamps, escaped folded lines, and safe `Content-Disposition: attachment` headers—paired with universal HTTPS `https://calendar.google.com/calendar/render?...` links for Zalo WebView resilience.
- **Consequences:** Zero third-party runtime dependencies for QR/Calendar, full privacy compliance, and rock-solid WebView compatibility.

---

## ADR-008: Testing & Quality Verification — Vitest + Real Multi-Viewport Browser QA

- **Context:** We need fast, deterministic tests for Zod schemas, `?guest=` sanitization, RFC-5545 `.ics` formatting, SQLite repository upserts, moderation boundaries, CSRF/auth/rate-limit security rules, PLUS visual/gesture verification across 6 viewports (`360px` to `1440px`).
- **Decision:**
  - **`vitest`** for unit tests (`src/tests/unit/`) and full Next.js Route Handler integration tests (`src/tests/integration/`) running against isolated SQLite databases.
  - **Real Headless Browser Verification** against the production build bound strictly to `127.0.0.1` verifying zero console errors, zero `scrollWidth > innerWidth` overflow, Vietnamese diacritic rendering, envelope opening, 6 gallery modes, RSVP submission, moderation workflow, and reduced-motion behavior.
- **Consequences:** Fast sub-5-second automated feedback loop in CI plus real visual confidence.

---

## ADR-009: Deployment, Asset Optimization & Caching Strategy

- **Context:** Achieve `LCP <= 2.5s` on Slow 4G, `CLS < 0.05`, `INP < 200ms`, and strong security posture across hosting environments.
- **Decision:**
  - Configure `output: 'standalone'` in `next.config.ts` for portable Node 24 container/VPS hosting (with persistent volume mount for `data/wedding.sqlite`), while remaining 100% compatible with Vercel (swapping `WeddingRepository` to Postgres/Turso on serverless deployments where local filesystem is ephemeral).
  - **Caching Header Matrix:**
    - `/_next/static/**`: `public, max-age=31536000, immutable`
    - `/images/**`, `/audio/**`: `public, max-age=86400, stale-while-revalidate=604800`
    - Public Invitation HTML (`/`, `/i/[slug]`): `private, no-cache, must-revalidate` (ensures fresh `?guest=` personalization & fresh per-request CSP nonce while letting CDNs/browsers cache subresources)
    - Public APIs (`GET /api/wishes`, `GET /api/rsvp`): `no-store` (ensures newly approved wishes & live RSVP counts reflect immediately without stale caches)
    - Admin Pages & APIs (`/admin`, `/api/admin/**`): `no-store, max-age=0` (prevents browser back-button PII leaks)
    - Calendar Download (`GET /api/calendar`): `private, no-store` + `Content-Disposition: attachment` + `X-Content-Type-Options: nosniff`
  - **Asset & Font Budget:**
    - Only 4 subsetted Google Fonts (`Cormorant Garamond`, `Lora`, `Be Vietnam Pro`, `Charm`) via `next/font/google` (`subsets: ['latin', 'vietnamese']`, `display: 'swap'`).
    - All editorial photography rendered through `next/image` (`formats: ['image/avif', 'image/webp']`), `priority` strictly on Hero cover image only, explicit aspect ratios & warm LQIP blur placeholders (`CLS = 0`).
    - Copyright-safe instrumental MP3 (`<= 1.2 MB`, `96–128 kbps`) lazy-loaded exclusively on user gesture (`0 KB` initial page load impact).
- **Consequences:** Predictable sub-2.5s mobile loads, zero layout shifts, and clean container/cloud portability.
