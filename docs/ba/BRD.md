# Business Requirements Document (BRD)

> **Document ID:** `DOC-PH2-BRD-001`  
> **Phase:** Phase 2 — BA & Product Documentation  
> **Primary Author:** Agent 02 (Business Analyst)  
> **Co-Author / Reviewer:** Agent 01 (Product Manager), Agent 03 (Market Research Analyst)  
> **Upstream Reference:** [MARKET_RESEARCH.md](../MARKET_RESEARCH.md), [PRD.md](./PRD.md)  
> **Status:** Approved  

---

## 1. Business Objectives

The business goal of this initiative is to create a **category-defining luxury digital wedding invitation product** that succeeds immediately as a bespoke, production-ready deployment for any couple—and scales cleanly without architectural rewrite into a **multi-tenant digital wedding invitation SaaS platform** (`/[slug]`).

### Core Measurable Business Objectives
1. **Elevate Perceived Luxury Above Market Norms:** Deliver editorial craftsmanship comparable to high-end print ateliers and top global platforms (*Riley & Grey*, *Paperless Post*, *Bliss & Bone*) while eliminating their Western-only cultural blind spots.
2. **Capture Vietnamese Mobile Distribution Dominance:** Engineer first-class compatibility with **Zalo, Facebook, and Messenger in-app WebViews** so every link shared in family and friend group chats renders an unmistakable luxury preview card and loads smoothly over 4G.
3. **Eliminate Operational & Social Risk for Hosts:** Prevent RSVP count corruption (duplicates/bots), eliminate public guestbook spam/vandalism via server-side moderation, protect guest PII, and avoid copyright infringement on background music.
4. **Build for Reusable Scale from Day One:** Guarantee 100% content/presentation separation via schema-validated configuration so onboarding a new couple requires swapping configuration and curated media—not duplicating codebases.

---

## 2. Value Proposition Analysis

### 2.1 Value vs. Traditional Printed Wedding Invitations
| Dimension | Traditional Printed Invitations | Our Luxury Digital Keepsake Platform |
|---|---|---|
| **Unit Economics & Distribution** | High per-card printing + foil + manual delivery/courier cost; impossible to distribute quickly to overseas guests (`Việt Kiều`) or large friend groups. | Near-zero marginal cost per guest; instant global delivery via Zalo, Messenger, WhatsApp, or SMS with personalized `?guest=` greetings. |
| **Emotional & Storytelling Depth** | Fixed 2–4 panels; zero photography gallery, zero music, zero dynamic timeline. | Tactile wax-seal envelope opening + editorial love story + 6-mode interactive photo showcase + original instrumental soundtrack. |
| **Logistics Accuracy** | Static ink; venue hall changes or time adjustments require awkward follow-up messages. | Real-time config updates propagate immediately; one-tap Google Maps navigation, address copy for Grab, and `.ics` calendar sync prevent lost guests. |
| **RSVP Headcount Accuracy** | Relies on chasing manual text replies and Excel spreadsheets—leading to expensive banquet table over/under-ordering. | Live server-persisted RSVP with party size, ceremony selection, and dietary notes—directly reducing banquet seating waste. |
| **Longevity** | Frequently discarded after the wedding weekend. | Transitions gracefully into a permanent post-wedding archival keepsake preserving photography and moderated guest wishes. |

### 2.2 Value vs. Existing Mass-Market Digital Platforms
| Competitor Gap (from Phase 1 Research) | How Our Platform Captures Commercial Value |
|---|---|
| **Global Luxury (*Riley & Grey*, *Bliss & Bone*, *Paperless Post*):** Lack Vietnamese diacritic editorial tuning, dual-family `Nhà Trai / Nhà Gái` structure, lunar dates, Zalo OG optimization, and VietQR hospitality. | Unlocks the underserved affluent urban Vietnamese & bilingual diaspora segment willing to pay a premium over mass templates. |
| **Local Mass-Market (*Biihappy*, *CineLove*, *TheSimple*):** Template monotony, cliché floral themes, uneven typography, autoplay disruption, shallow photo grids, weak accessibility/security posture. | Commands brand trust among design-sensitive couples, wedding planners, and luxury bridal studios seeking bespoke-feeling digital craft without custom agency costs. |

---

## 3. Dual-Mode Business Architecture (Today → Tomorrow)

The platform is intentionally structured so **zero throwaway engineering** occurs between MVP and SaaS commercialization:

```mermaid
flowchart LR
    subgraph M1["Mode 1: Single-Couple Luxury Deployment (Release 1.0 Ready Now)"]
        CFG1["Centralized Wedding Config<br/>(Validated TypeScript / JSON Schema)"]
        SLUG1["Default Route / +<br/>Multi-Slug Route /[slug]"]
        DB1["SQLite Persistence<br/>(RSVP + Moderated Guestbook<br/>scoped by weddingSlug)"]
        HOST1["Protected Host Moderation View<br/>(Approve Wishes + Inspect RSVPs)"]
        CFG1 --> SLUG1 --> DB1
        HOST1 --> DB1
    end

    subgraph M2["Mode 2: Multi-Tenant Wedding SaaS Platform (Release 1.5 -> 2.0)"]
        TENANT["Multi-Tenant Control Plane<br/>(Couple Accounts + Studio Portals)"]
        THEME["Theme Token Studio &<br/>Media CDN Pipeline"]
        PG["PostgreSQL Managed DB<br/>(Row-Scoped by weddingSlug)"]
        DOMAIN["Custom Domains &<br/>/[slug] Marketplace Routing"]
        TENANT --> THEME --> DOMAIN --> PG
    end

    M1 -- "Zero Schema Rewrite<br/>(weddingSlug already native in DB & Routes)" --> M2
```

### Architectural Business Guarantees
1. **Tenant-Aware Data Model from Day 1:** Every RSVP and Guestbook record carries a `wedding_slug` partition key so migrating from a single couple (`default` / `demo`) to 1,000 hosted couples requires zero structural schema break.
2. **Theme Token Decoupling:** Visual identity tokens (palette, typography, motion presets, enabled modules) live independently of couple data—enabling studios to offer curated luxury collections (e.g., *Ivory Atelier*, *35mm Keepsake*, *Architectural Nocturne*, *Botanical Silk*) in Release 2.0.
3. **White-Label Cleanliness:** Zero intrusive "Made with..." ads cluttering the invitation canvas; optional discrete studio attribution controlled purely by config flag.

---

## 4. Stakeholder Matrix

| Stakeholder | Role / Interest | Key Success Criteria | Decision Authority |
|---|---|---|---|
| **Couple (Primary Host)** | Commission/configure invitation; share via Zalo/Messenger; monitor RSVPs & approve wishes. | Pride in aesthetics, accurate guest headcount, zero spam wishes, smooth music & gallery, effortless customization. | Content approval, moderation decisions |
| **Wedding Guests (Local & Overseas)** | Open invitation, appreciate photography & story, locate venue, submit RSVP/wishes/gift. | Sub-2.5s load on 4G, joyful unboxing, crystal-clear directions & time, zero-login 30s RSVP. | Engagement & RSVP completion |
| **Parents (`Nhà Trai` & `Nhà Gái`)** | Represent family honor; distribute links to extended family & senior guests. | Proper formal Vietnamese honorifics, accurate parent names & ceremonies, readable font size & contrast. | Cultural & etiquette sign-off |
| **Wedding Planner / Studio Partner** *(Future B2B)* | Resell/deploy branded luxury invitations for bridal clients. | Rapid config-based onboarding (<30 mins), reliable multi-ceremony toggle support, zero technical fire drills on wedding day. | Commercial adoption & distribution |
| **Platform Engineering & Security Owners** | Build, operate, secure, and scale the application. | Clean architecture, WCAG AA, zero PII leaks, copyright-safe audio, high Lighthouse scores, reproducible deployments. | Technical & security sign-off |

---

## 5. Business & Compliance Constraints

| Constraint ID | Constraint Category | Mandatory Business Rule |
|---|---|---|
| **BC-01** | **Zero Hardcoded Personal Data** | Source code MUST contain zero real couple names, real wedding dates, real home/venue addresses, real bank account numbers, or locked brand names. All sample data MUST live inside a clearly marked configurable demo profile. |
| **BC-02** | **Copyright-Safe Audio Compliance** | Platform MUST NOT bundle, stream, or hotlink copyrighted commercial pop music. Shipped default audio MUST be 100% original royalty-free instrumental audio encoded cleanly for web delivery, with architecture supporting host-supplied licensed files. |
| **BC-03** | **PII & Guest Privacy Protection** | Guest phone numbers, dietary/medical notes, IP hashes, and private RSVP remarks MUST NEVER be returned by public GET APIs or rendered in public HTML/JSON. Search-engine indexing MUST be configurable (`noindex, nofollow` enabled by default for private wedding links). |
| **BC-04** | **Public Content Safety (Moderation)** | User-generated Guestbook wishes MUST NOT bypass sanitization or moderation. Unapproved wishes MUST stay hidden from public visitors until explicitly approved by the authenticated host. |
| **BC-05** | **Zalo & Mobile WebView Compliance** | Core invitation content, SSR Open Graph previews, Google Maps links, Copy Address, RSVP submission, and VietQR save/copy flows MUST work reliably inside Zalo, Facebook, and Messenger in-app WebViews without requiring standalone browser escape. |
| **BC-06** | **Browser Autoplay & Accessibility Ethics** | Audio MUST strictly follow browser autoplay policies (user-gesture triggered only). Motion MUST respect `prefers-reduced-motion`. Typography and contrast MUST satisfy WCAG 2.1 AA for multi-generational inclusivity. |
| **BC-07** | **Multi-Ceremony Cultural Flexibility** | System MUST gracefully render 1 ceremony (international / unified reception) OR up to 4+ Vietnamese ceremonies (`Lễ Ăn Hỏi`, `Lễ Vu Quy`, `Lễ Thành Hôn`, `Tiệc Cưới Nhà Trai`, `Tiệc Cưới Nhà Gái`) strictly through configuration—never breaking visual balance when optional modules are turned off. |

---

## 6. Operational Readiness & ROI Criteria

### 6.1 Operational Readiness Gates (Before Launch of Release 1.0)
1. **Config Swappability Test:** Replacing the demo configuration object with an alternate couple config (different language/ceremony count/events/colors/photos) updates the entire site cleanly with zero code edits.
2. **Production Build & Smoke Reliability:** Clean `next build` passes with zero TypeScript, ESLint, or runtime hydration warnings; SQLite database initializes idempotently on cold start.
3. **Abuse & Traffic Spike Readiness:** RSVP & Guestbook endpoints enforce server-side validation, honeypot filtering, and rate limiting so viral sharing inside large Zalo groups cannot exhaust server resources or corrupt data.
4. **End-to-End Verification:** Automated tests + real multi-viewport browser QA (iPhone SE, iPhone 15, Android, iPad, Desktop) + independent Design Critic & Security Reviewer sign-offs.

### 6.2 Value & ROI Indicators (Post-Launch)
- **Couple Time Saved:** Reduces manual RSVP follow-up and venue logistics messaging by centralizing live headcounts, ceremony attendance splits, and one-tap navigation.
- **Banquet Cost Protection:** Accurate party-size capture prevents costly empty banquet tables (`bàn tiệc dư`) or last-minute emergency seating shortfalls.
- **Studio Deployment Leverage:** Config-driven architecture reduces per-couple delivery time from days of manual design tweaking to minutes of structured data & photo curation, establishing attractive SaaS gross-margin potential for Release 2.0.

---

## 7. Cross-Review Sign-Off

- **Agent 02 (Business Analyst — Author):** `APPROVED` — Business goals, dual-mode architecture, stakeholder alignment, and compliance guardrails codified cleanly.
- **Agent 01 (Product Manager — Reviewer):** `APPROVED` — Commercial trajectory from Single-Couple Luxury Deployment to Multi-Tenant SaaS aligns directly with `PRD.md` and `PRODUCT_ROADMAP.md`.
- **Agent 03 (Market Research Analyst — Reviewer):** `APPROVED` — Competitive differentiation and Vietnamese Zalo/ceremony constraints accurately reflect verified Phase 1 market evidence.
