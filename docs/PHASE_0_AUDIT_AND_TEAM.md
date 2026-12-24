# Phase 0 — Workspace Audit & Multi-Agent Organization Charter

> **Status:** Completed  
> **Workspace:** `/home/atin-ct1/ntiendung/other/thiepcuoi`  
> **Git Branch:** `main` (initialized cleanly; zero pre-existing source files affected)

---

## 1. Environment & Toolchain Audit

| Component | Detected Version / State | Assessment |
|---|---|---|
| Operating System | Linux | Ready for modern Node.js / Next.js development |
| Workspace Directory | Clean / empty directory | Zero conflict risk; clean repo initialization |
| Git | `2.43.0` (`main` initialized) | Version control active across every phase |
| Node.js | `v24.14.0` | Latest LTS/current runtime; supports modern Next.js, TypeScript, Web Crypto, `node:sqlite` |
| npm | `11.9.0` | Ready for deterministic lockfile installs |
| Python | `3.13.9` | Available for tooling / audio synthesis / verification scripts |
| FFmpeg | `6.1.1` | Available for encoding original royalty-free wedding instrumental audio (MP3) |
| SQLite | `3.51.0` | Available for local relational database inspection |

---

## 2. AI Product Development Organization (14 Specialist Roles)

The organization operates across four independent teams with mandatory cross-review gates between phases:

### Team A — Product & Business (`product-ba-team`)
- **Agent 01 — Product Manager:** Product vision, ICP/target segments, MVP vs v2 roadmap, scope discipline, KPIs.
- **Agent 02 — Business Analyst:** Domain rules (Vietnamese & international ceremonies), personas, user journeys, FR/NFR, use cases, user stories, acceptance criteria, edge-case matrix.
- **Agent 03 — Market Research Analyst:** 10+ competitor benchmark (global & Vietnam), UX teardowns, 2026 editorial trends, differentiated concept positioning.

### Team B — Creative & Design (`creative-design-team`)
- **Agent 04 — Creative Director:** Artistic direction, 3–4 visual concept explorations, final visual identity selection.
- **Agent 05 — UI/UX Designer:** Mobile-first user flows, responsive wireframes, component state matrices (loading/empty/error/success), WCAG AA accessibility.
- **Agent 06 — Motion & Interaction Designer:** Envelope wax-seal opening choreography, swipe physics, scroll storytelling, parallax, micro-interactions, reduced-motion fallbacks.
- **Agent 07 — Graphic & Photography Designer:** Editorial gallery layouts (Fullscreen, Horizontal Swipe, Polaroid Collage, Film Strip, Masonry, Storytelling), Vietnamese-safe typography, color tokens, bespoke photo art direction.

### Team C — Engineering (`architect-engineering-team`)
- **Agent 08 — Software Architect:** Multi-tenant ready system architecture, config-driven content decoupling, tech stack ADR, database schema, API contracts.
- **Agent 09 — Frontend Engineer:** Next.js App Router + TypeScript + Tailwind CSS + Framer Motion + Embla Carousel implementation, gesture handling, audio player, mobile polish.
- **Agent 10 — Backend Engineer:** Zod validation, SQLite persistence (with Postgres upgrade path), RSVP & moderated Guestbook APIs, rate limiting, duplicate & spam prevention, PII protection.
- **Agent 11 — DevOps & Performance Engineer:** Core Web Vitals optimization, next/image AVIF/WebP pipeline, CSP & security headers, caching, build & deployment guide.

### Team D — Quality & Review (`qa-critic-security-team`)
- **Agent 12 — QA Engineer:** Automated unit/integration tests, real multi-viewport mobile & desktop browser testing (iPhone SE, iPhone 15, Android, iPad, Desktop), accessibility & reduced-motion checks.
- **Agent 13 — Design Critic:** Independent aesthetic review via real rendered screenshots against luxury benchmarks; triggers iterative visual polish loops until editorial standards are met.
- **Agent 14 — Security Reviewer:** Independent code & API security audit (input validation, XSS, SQLi, rate limiting, spam defense, CSP, PII exposure, admin moderation auth).

---

## 3. Governance & Progress Tracking
- Every phase produces tangible, inspectable deliverables under `docs/` and commits cleanly to Git.
- Zero hardcoded personal couple data, wedding dates, venues, or locked brand identities. All invitation content lives in centralized, swappable configuration files.
- No phase may be marked done without cross-review sign-off and concrete verification evidence.
