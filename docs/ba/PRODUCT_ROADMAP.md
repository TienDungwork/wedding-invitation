# Phased Product Roadmap

> **Document ID:** `DOC-PH2-ROADMAP-001`  
> **Phase:** Phase 2 — BA & Product Documentation  
> **Primary Author:** Agent 01 (Product Manager)  
> **Co-Author / Reviewer:** Agent 02 (Business Analyst), Agent 03 (Market Research Analyst)  
> **Upstream Reference:** [MARKET_RESEARCH.md](../MARKET_RESEARCH.md), [PRD.md](./PRD.md), [BRD.md](./BRD.md)  
> **Status:** Approved

---

## 1. Strategic Evolution Overview

Our roadmap executes a **craft-first, scale-ready** trajectory: prove unmatched editorial luxury and Vietnamese/international mobile hospitality in **Release 1.0 (MVP)** using a clean multi-slug architecture, layer host self-service workflow tooling in **Release 1.5**, and unlock full multi-tenant SaaS & studio commercialization in **Release 2.0**—without ever rewriting the core invitation engine or data model.

```mermaid
flowchart LR
    R1["Release 1.0 (MVP — Building Now)<br/>Luxury Single & Multi-Slug Engine<br/>12 Core Modules + SQLite + Admin Moderation"]
    R15["Release 1.5 (Host Productivity)<br/>Couple Self-Serve Portal + CSV Export<br/>+ Guest Photo Drop + Bilingual Toggle"]
    R2["Release 2.0 (Multi-Tenant SaaS)<br/>Theme Studio (4 Editorial Collections)<br/>+ Custom Domains + Analytics + Studio Billing"]

    R1 --> R15 --> R2
```

---

## 2. Release 1.0 — MVP Luxury Single / Multi-Slug Digital Wedding Experience *(Active Build Scope)*

**Objective:** Ship a complete, production-ready, editorial-grade interactive digital wedding invitation platform delivering all 12 core modules (`E1`–`E12`) with zero hardcoded personal data, real server-side persistence, protected moderation, copyright-safe audio, and multi-viewport luxury polish.

### Release 1.0 Deliverables
- **Core Config & Multi-Slug Engine:**
  - Typed, schema-validated wedding configuration (`default` + `/[slug]` multi-invitation support + custom editorial 404).
  - Feature flags toggling optional sections (`Love Story`, `Multi-Ceremony Events`, `Guestbook`, `Gift Box`, `FAQ`, `Audio`) cleanly.
  - SSR Open Graph metadata optimized for Zalo, Facebook, and Messenger link previews + configurable `noindex, nofollow`.
- **Editorial Experience & Ceremony (`E1`–`E4`, `E11`):**
  - Tactile Wax-Seal Envelope Opening (`?guest=` personalized & sanitized, Skip + session memory + Replay, gesture-gated audio unlock, reduced-motion fallback).
  - Editorial Magazine Hero Section & Our Love Story chronological timeline.
  - **6-Mode Interactive Photo Gallery** (`PHOTO 01`...): Fullscreen Lightbox (pinch/button zoom, keyboard nav), Horizontal Swipe Deck (1-finger mobile & mouse drag, left-edge safe zone), Digital Polaroid Collage, 35mm Film Strip, Editorial Masonry, and Vertical Photo Storytelling.
  - Copyright-safe floating Background Music Player shipping with an original royalty-free instrumental MP3 + visibility auto-pause.
- **Vietnamese & International Hospitality (`E5`–`E10`, `E12`):**
  - Formal Invitation supporting `Nhà Trai / Nhà Gái`, solar + lunar dates, and multi-event toggles (`Lễ Ăn Hỏi`, `Lễ Vu Quy`, `Lễ Thành Hôn`, `Tiệc Cưới Nhà Trai`, `Tiệc Cưới Nhà Gái`, `?side=`).
  - Timezone-anchored Smart Countdown with automatic `Pre-Wedding` → `Wedding Day` → `Post-Wedding Keepsake` lifecycle transitions.
  - Multi-venue Events & Itinerary + Non-scroll-trapping Location Card (Google Maps deep link, Copy Address, parking/shuttle info).
  - Live SQLite-persisted RSVP System (duplicate/idempotency handling, honeypot, rate limiting, full loading/error/empty/success states, PII isolation).
  - Moderated Wishes Guestbook + Protected `/admin` Moderation View (approve/reject wishes, view live RSVP headcounts).
  - Curated Extras: Invitation QR Code, One-Tap Social Share, `.ics` + Google Calendar export, Wedding Hashtag, tasteful VietQR Gift Box Modal (Copy Account + Save QR), Dress Code Swatches, Collapsible FAQ.
- **Quality & Release Gates:**
  - Automated unit, API/security, and multi-viewport E2E tests (iPhone SE, iPhone 15, Android, iPad, Desktop).
  - Independent Design Critic visual review loop + Independent Security Reviewer audit.
  - Clean `next build` & deployment guide.

---

## 3. Release 1.5 — Couple Self-Serve Admin & Collaborative Keepsake *(Next Iteration)*

**Objective:** Empower couples and wedding planners to manage guest operations and post-wedding memories without editing code or config files.

### Release 1.5 Scope
1. **Couple Self-Serve Admin Portal Enhancements:**
   - Secure couple login (magic-link or password + MFA option) scoped strictly to their `weddingSlug`.
   - Visual form-based editor for updating timeline hours, venue hall updates, FAQ answers, and toggling post-wedding Thank-You copy.
   - Personalized Guest List Link Generator (bulk import names → auto-generate `?guest=` & `?side=` Zalo share links with 1-click copy).
2. **RSVP Export & Banquet Planning Tools:**
   - One-click **CSV / Excel Export** of RSVPs (including party size totals per ceremony, dietary/accessibility flags, and attendance status) for banquet coordinators.
   - Real-time headcount breakdown charts by event (`Nhà Trai` vs. `Nhà Gái` vs. Both).
3. **Guest Photo Drop (Moderated Keepsake Wall):**
   - Post-ceremony QR code displayed at reception tables allowing guests to upload candid wedding photos into a moderated gallery bucket.
4. **Live Bilingual Switcher (`VI` ↔ `EN`):**
   - Seamless runtime language toggle for international / diaspora weddings where both Vietnamese and English guests attend the same ceremony.

---

## 4. Release 2.0 — Multi-Tenant Wedding SaaS Platform *(Commercial Scale)*

**Objective:** Scale the proven luxury engine into a full multi-tenant B2C & B2B studio platform serving hundreds to thousands of weddings concurrently.

### Release 2.0 Scope
1. **Multi-Tenant Platform Infrastructure:**
   - Seamless migration from local SQLite to managed **PostgreSQL** (leveraging existing `wedding_slug` tenant partitioning).
   - Dedicated CDN media pipeline with automatic client photo ingestion, EXIF stripping, smart face-detection focal-point computation, and `AVIF/WebP` transcoding.
2. **Curated Editorial Theme Studio (Strict Luxury Guardrails):**
   - Launch all **4 Editorial Collections** explored with Team B Creative Direction (*Ivory Atelier*, *35mm Keepsake*, *Architectural Nocturne*, *Botanical Silk*) with guarded palette & typography tokens so couples can customize without ever breaking luxury taste or WCAG AA contrast.
   - Curated royalty-free instrumental soundtrack library (piano, acoustic guitar, string quartet, ambient cinema).
3. **Custom Domains & White-Label Studio Portal:**
   - Automated custom domain binding (`wedding.[custom-domain].com`) with managed TLS certificates.
   - B2B Bridal Studio / Wedding Planner workspace managing multiple client invitations under studio white-label settings.
4. **Privacy-Respecting Analytics & Monetization:**
   - Cookieless aggregate engagement metrics for hosts (envelope opens, RSVP conversion rate, calendar adds, map clicks—zero invasive cross-site tracking).
   - Transparent one-time keepsake package pricing & studio partner plans (avoiding annoying per-guest coin friction).

---

## 5. Technical Enablers & Risk Mitigation Matrix

| Risk / Architectural Dependency | Impact | Mitigation Built Into Release 1.0 |
|---|---|---|
| **SQLite → PostgreSQL Migration Friction** | High (if coupled tightly to SQLite idioms) | Isolate all persistence behind a clean Repository interface with standard SQL schema & `wedding_slug` partition column from Day 1. |
| **Hardcoded Couple Assets Blocking Reusability** | High | Enforce strict typed `WeddingConfig` loader; validate zero hardcoded personal data during Phase 8 audit. |
| **Zalo WebView Rendering / OG Breakage** | High (Vietnam adoption) | Enforce SSR Open Graph metadata, `100dvh` safe-area layout, universal HTTPS navigation links, and clipboard fallbacks in MVP. |
| **Vietnamese Font Fallback ("Ransom-Note" Glyphs)** | High (Luxury perception) | Mandate native `vietnamese` Unicode WOFF2 subsets and visual inspection against a stacked-diacritic stress test before Design Critic sign-off. |
| **Audio Autoplay Browser Blocks / Copyright Risk** | Medium–High | Strictly gesture-gated audio trigger + bundled 100% original royalty-free instrumental MP3 + graceful silent degradation. |
| **Public Guestbook Spam / PII Exposure** | High (Host trust) | Default `pending` moderation queue, protected `/admin` auth, honeypot + rate limiting, strict PII projection stripping on public APIs. |

---

## 6. Team A Phase 2 Comprehensive Cross-Review Sign-Off

All **7 Phase 2 deliverables** under `/home/atin-ct1/ntiendung/other/thiepcuoi/docs/ba/` (`PRD.md`, `BRD.md`, `SRS.md`, `USER_JOURNEY.md`, `USER_STORIES.md`, `ACCEPTANCE_CRITERIA.md`, `PRODUCT_ROADMAP.md`) have completed Team A internal cross-review and are hereby cleared for handoff to **Team B (Phase 3 — Creative & Design)** and **Team C (Phase 4 — System Architecture)**:

- **Agent 01 — Product Manager (`APPROVED`):** Product vision ("Editorial Keepsake + Vietnamese Hospitality"), all 12 MVP modules, explicit non-goals, KPIs, and Release 1.0 → 1.5 → 2.0 roadmap are locked, coherent, and free of scope creep. Zero hardcoded personal data or brand names exist across the documentation suite.
- **Agent 02 — Business Analyst (`APPROVED`):** Full end-to-end traceability verified across `PRD.md` → `BRD.md` → `SRS.md` (`FR-001`–`FR-052`, 14 NFRs, 14 Edge Cases) → `USER_JOURNEY.md` (5 Personas, 4 Journeys) → `USER_STORIES.md` (12 Epics, 12 Formal Use Cases, 48 User Stories) → `ACCEPTANCE_CRITERIA.md` (Given/When/Then + 6-viewport & security DoD). Vietnamese multi-ceremony etiquette, Zalo WebView quirks, audio policy, duplicate RSVP idempotency, moderation security, and post-wedding states are completely specified.
- **Agent 03 — Market Research Analyst (`APPROVED`):** Every competitive insight and 2026 luxury editorial trend from `MARKET_RESEARCH.md` is faithfully operationalized in the BA & Product specifications while preserving Team B's independent creative evaluation of the 4 candidate visual directions in Phase 3.

---

*End of Phase 2 BA & Product Documentation Suite — Ready for Phase 3 (Creative & Design) and Phase 4 (Architecture).*
