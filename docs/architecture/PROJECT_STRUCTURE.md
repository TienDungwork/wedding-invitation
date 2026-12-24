# Project Directory Structure & Single-File Configurability Guide

> **Document ID:** `DOC-PH4-STR-001`  
> **Phase:** Phase 4 — System Architecture & Technical Design  
> **Primary Authors:** Agent 08 (Software Architect), Agent 09 (Frontend Engineer)  
> **Cross-Reviewers:** Agent 10 (Backend Engineer), Agent 11 (DevOps & Performance Engineer)  
> **Upstream References:** [ARCHITECTURE.md](./ARCHITECTURE.md), [TECH_STACK_DECISION.md](./TECH_STACK_DECISION.md), [DESIGN_SYSTEM.md](../design/DESIGN_SYSTEM.md)  
> **Status:** Approved — Ready for Phase 5 Implementation

---

## 1. Exact Next.js App Router Directory Tree

```text
thiepcuoi/
├── .env.example                          # Documented env vars (ADMIN_PASSPHRASE, SESSION_SECRET, PII_HASH_PEPPER, APP_ORIGIN) — zero real secrets
├── .gitignore                            # Ignores node_modules/, .next/, data/*.sqlite*, .env.local
├── next.config.ts                        # Image AVIF/WebP config, serverExternalPackages: ['node:sqlite'], standalone output, base security headers
├── package.json                          # Dependencies (all validated via scan_dependencies) & scripts (dev/start bound to 127.0.0.1)
├── tsconfig.json                         # TypeScript strict: true, @/* path alias
├── vitest.config.ts                      # Vitest config for unit + API integration suites
│
├── data/                                 # Persistent SQLite WAL volume (gitignored DB files)
│   └── .gitkeep                          # Runtime writes data/wedding.sqlite (+ -wal / -shm)
│
├── public/
│   ├── audio/
│   │   └── editorial-ambient.mp3         # 100% original royalty-free gentle piano/strings MP3 (lazy-loaded post-gesture)
│   └── images/
│       └── demo/                         # High-resolution curated editorial demo wedding photography
│           ├── hero-cover.jpg            # ASSET-01 — Full-bleed Hero portrait (priority preload)
│           ├── envelope-liner.jpg        # Optional subtle cotton/botanical envelope liner accent
│           ├── story-01.jpg              # Love Story Chapter 01
│           ├── story-02.jpg              # Love Story Chapter 02
│           ├── story-03.jpg              # Love Story Chapter 03
│           ├── story-04.jpg              # Love Story Chapter 04
│           ├── photo-01.jpg              # PHOTO 01 (Gallery multi-mode series)
│           ├── photo-02.jpg              # PHOTO 02
│           ├── photo-03.jpg              # PHOTO 03
│           ├── photo-04.jpg              # PHOTO 04
│           ├── photo-05.jpg              # PHOTO 05
│           ├── photo-06.jpg              # PHOTO 06
│           ├── photo-07.jpg              # PHOTO 07
│           ├── photo-08.jpg              # PHOTO 08
│           └── og-cover.jpg              # 1200x630 Open Graph preview card for Zalo / Facebook
│
├── src/
│   ├── middleware.ts                     # Per-request CSP nonce generation, security headers, strict origin guard
│   │
│   ├── app/
│   │   ├── layout.tsx                    # Root HTML shell, next/font/google (Cormorant Garamond, Lora, Be Vietnam Pro, Charm), viewport-fit=cover
│   │   ├── globals.css                   # Tailwind imports, 3 theme preset token blocks ([data-theme]), fluid scale, reduced-motion, 100dvh helpers
│   │   ├── page.tsx                      # Root `/` — SSR default demo wedding (resolves default slug + ?guest= & ?side=)
│   │   ├── not-found.tsx                 # Branded editorial 404 keepsake page (EC-12)
│   │   ├── i/
│   │   │   └── [slug]/
│   │   │       └── page.tsx              # Dynamic multi-couple SSR invitation + generateMetadata() for Zalo/FB OG cards
│   │   ├── admin/
│   │   │   └── page.tsx                  # Protected Host Dashboard (Server session check -> Login or Moderation/RSVP Workbench)
│   │   └── api/
│   │       ├── health/
│   │       │   └── route.ts              # GET /api/health
│   │       ├── rsvp/
│   │       │   └── route.ts              # GET (public counts only) & POST (validated idempotent upsert)
│   │       ├── wishes/
│   │       │   └── route.ts              # GET (approved only + pagination) & POST (moderated submission)
│   │       ├── calendar/
│   │       │   └── route.ts              # GET RFC-5545 .ics download
│   │       └── admin/
│   │           ├── csrf/
│   │           │   └── route.ts          # GET double-submit CSRF token issuer
│   │           ├── auth/
│   │           │   └── route.ts          # POST host login (rate-limited + timingSafeEqual + HMAC HttpOnly cookie)
│   │           ├── logout/
│   │           │   └── route.ts          # POST session revocation + cookie clear
│   │           ├── dashboard/
│   │           │   └── route.ts          # GET authenticated RSVP metrics, rows (masked phone) & wishes queue
│   │           └── wishes/
│   │               └── [id]/
│   │                   └── route.ts      # PATCH authenticated + CSRF-verified wish approval/rejection
│   │
│   ├── config/
│   │   ├── schema.ts                     # Zod WeddingConfigSchema + inferred TypeScript types (Single Source of Truth)
│   │   ├── registry.ts                   # getDefaultWedding(), getWeddingBySlug(slug), listWeddingSlugs()
│   │   └── weddings/
│   │       ├── demo-editorial.ts         # Complete flagship Vietnamese editorial demo wedding configuration
│   │       └── TEMPLATE.example.ts       # Clean annotated starter file for onboarding a new couple in 5 minutes
│   │
│   ├── lib/
│   │   ├── db/
│   │   │   ├── schema.sql                # Authoritative SQLite DDL & indexes
│   │   │   ├── repository.ts             # WeddingRepository interface + domain DTOs (DB-agnostic)
│   │   │   ├── sqlite.ts                 # SqliteWeddingRepository using node:sqlite prepared statements + WAL bootstrap
│   │   │   └── index.ts                  # Singleton repository provider (safe globalThis reuse across HMR)
│   │   ├── security/
│   │   │   ├── secrets.ts                # Multi-tiered secret resolution (Env -> fail-closed prod / ephemeral dev warn)
│   │   │   ├── auth.ts                   # HMAC-SHA256 HS256 token sign/verify, timingSafeEqual passphrase check, cookie helpers
│   │   │   ├── csrf.ts                   # Double-Submit CSRF token minting & constant-time verification
│   │   │   ├── rate-limit.ts             # SQLite-backed sliding/window rate limiter + Retry-After header helper
│   │   │   ├── sanitize.ts               # ?guest= allow-list sanitizer, plain-text XSS stripper, Vietnamese name normalizer, phone masker/hasher
│   │   │   └── headers.ts                # CSP builder, API no-store & CORS origin verification helpers
│   │   ├── validation/
│   │   │   ├── rsvp.ts                   # Shared Zod RSVP schemas + Vietnamese field error messages
│   │   │   ├── wish.ts                   # Shared Zod Guestbook wish schemas
│   │   │   └── admin.ts                  # Shared Zod Admin auth & moderation schemas
│   │   └── utils/
│   │       ├── ics.ts                    # Pure RFC-5545 .ics calendar generator + Google Calendar URL builder
│   │       ├── clipboard.ts              # WebView-safe clipboard copy with hidden textarea fallback
│   │       └── format.ts                 # Vietnamese/English date, countdown math, tabular digit formatters
│   │
│   ├── components/
│   │   ├── InvitationPageClient.tsx      # Top-level client composition shell (Theme, Audio, Envelope, Modals, Toasts)
│   │   ├── ui/
│   │   │   ├── EditorialReveal.tsx       # GPU scroll reveal with EC-04 fail-safe & reduced-motion support
│   │   │   ├── SectionHeader.tsx         # Standardized Eyebrow + H2 + 48px Champagne Hairline + Subtitle
│   │   │   ├── Button.tsx                # Primary Espresso, Oxblood Accent, Hairline Secondary, Ghost, Icon (44x44px min)
│   │   │   ├── Modal.tsx                 # Accessible dialog / mobile bottom sheet (focus trap, Escape, safe-area)
│   │   │   ├── ToastProvider.tsx         # Editorial dark-espresso aria-live toast system (zero native alert())
│   │   │   └── QrCodeSvg.tsx             # Local offline SVG/Canvas QR code renderer + PNG download helper
│   │   ├── envelope/
│   │   │   ├── WaxSealEnvelope.tsx       # 100dvh interactive envelope gate, personalized ?guest=, audio opt-in, Skip
│   │   │   └── WaxSealEmblem.tsx         # Embossed SVG oxblood wax seal with couple monogram & crack halves
│   │   ├── hero/
│   │   │   └── EditorialHero.tsx         # Mobile full-bleed / Desktop 55-45 magazine cover + scrim + scroll cue
│   │   ├── invitation/
│   │   │   ├── FormalInvitation.tsx      # Letterpress double-border card, Dual-Family Nhà Trai/Nhà Gái, ceremony cards
│   │   │   └── CountdownTimer.tsx        # Hydration-safe tabular countdown + Wedding Day & Post-Wedding rollover
│   │   ├── story/
│   │   │   └── LoveStory.tsx             # Configurable 2..N chapter editorial timeline (vertical mobile / alternating desktop)
│   │   ├── gallery/
│   │   │   ├── GallerySection.tsx        # Orchestrates shared activeIndex across all 6 modes + adjacent preloading
│   │   │   ├── GalleryModeSwitcher.tsx   # Framer Motion layoutId pill switcher (5 embedded modes)
│   │   │   ├── SwipeDeck.tsx             # Mode 1: Embla Carousel + 20px left-edge Zalo safe zone + edge peek
│   │   │   ├── PolaroidCollage.tsx       # Mode 2: Deterministic micro-tilted warm Polaroid prints + Charm captions
│   │   │   ├── FilmStrip35mm.tsx         # Mode 3: Darkroom #171412 cellulose band + SVG sprockets + 01A codes + drift toggle
│   │   │   ├── EditorialMasonry.tsx      # Mode 4: Responsive 2/3-col masonry with archival PHOTO 01 badges
│   │   │   ├── VerticalStorytelling.tsx  # Mode 5: Full-bleed monochrome/editorial essay flow
│   │   │   └── FullscreenLightbox.tsx    # Mode 6: 100dvh pinch-zoom (1x-3x), double-tap, swipe, thumb rail, focus trap
│   │   ├── events/
│   │   │   ├── EventSchedule.tsx         # Multi-event tabs (?side= aware) + chronological micro-timeline + Calendar CTA
│   │   │   └── LocationNavigation.tsx    # Venue cards, parking notes, deferred non-scroll-trapping map, Google Maps & Copy
│   │   ├── rsvp/
│   │   │   ├── RsvpForm.tsx              # Full state-machine RSVP form (honeypot, stepper, validation, retry)
│   │   │   └── RsvpReceipt.tsx           # Letterpress confirmation receipt + non-destructive Edit toggle
│   │   ├── guestbook/
│   │   │   ├── GuestbookSection.tsx      # Approved wish wall + pagination + dignified empty state
│   │   │   ├── WishForm.tsx              # Standalone moderated wish submission form
│   │   │   └── WishCard.tsx              # Editorial quote card rendering strictly escaped text
│   │   ├── extras/
│   │   │   ├── TopNavChrome.tsx          # Sticky minimal top bar + mobile drawer (auto-synced with enabled modules)
│   │   │   ├── FloatingMusicPill.tsx     # Gesture-locked HTMLAudioElement player + volume fade + visibilitychange pause
│   │   │   ├── DressCodeGuide.tsx        # Visual hex color swatches + attire notes
│   │   │   ├── GiftBoxModal.tsx          # Tasteful VietQR Mừng Cưới modal + Copy Account + Save QR
│   │   │   ├── ShareQrModal.tsx          # Invitation QR + Web Share API + Copy Link + Zalo/FB helpers
│   │   │   ├── FaqAccordion.tsx          # Accessible CSS Grid accordion (aria-expanded, keyboard navigable)
│   │   │   └── FooterKeepsake.tsx        # Wedding hashtag copy, Replay Envelope trigger, archival sign-off
│   │   └── admin/
│   │       ├── AdminLoginForm.tsx        # CSRF-protected host passphrase login
│   │       └── AdminDashboardClient.tsx  # RSVP KPI summary, masked guest table, one-click Approve/Reject wishes queue
│   │
│   └── tests/
│       ├── unit/
│       │   ├── config-schema.test.ts     # Validates WeddingConfigSchema & multi-slug registry
│       │   ├── sanitize.test.ts          # XSS ?guest= sanitization, Vietnamese normalization, phone masking
│       │   ├── ics.test.ts               # RFC-5545 calendar formatting & escaping
│       │   └── auth-crypto.test.ts       # HMAC-SHA256 signing, expiry, timingSafeEqual, CSRF verification
│       └── integration/
│           ├── rsvp-api.test.ts          # POST/GET RSVP, duplicate upsert, honeypot, rate limit, PII stripping
│           ├── wishes-api.test.ts        # Pending moderation default, approved-only public GET, pagination
│           └── admin-api.test.ts         # Auth 401, CSRF 403, logout revocation, wish moderation tenant scoping
│
└── docs/                                 # Complete multi-team product, design, architecture & QA documentation
```

---

## 2. Single-File Couple Re-Branding & Configurability Playbook

A studio designer or couple can launch a completely re-branded wedding invitation **without touching a single React component, stylesheet, or API route**:

### Step 1 — Create or Edit One Config File
Edit `src/config/weddings/demo-editorial.ts` (for single-couple deployment) **or** copy `src/config/weddings/TEMPLATE.example.ts` to `src/config/weddings/linh-va-khoi.ts` and register it in `src/config/registry.ts` (1 line import + map entry) so it instantly serves at `/i/linh-va-khoi`.

### Step 2 — Customize Any Aspect via Strongly Typed Keys

| What You Want to Change | Exact Key in `src/config/weddings/<slug>.ts` | Immediate Effect Across UI & API |
|---|---|---|
| **Visual Mood / Palette** | `theme.preset`: `'ivory-atelier' \| 'cinematic-memory' \| 'modern-romantic'` | Swaps all WCAG-verified CSS custom properties on `<html data-theme>` with zero FOUC. |
| **Couple Names, Monogram & Quotes** | `couple.partnerA`, `couple.partnerB`, `couple.monogram`, `hero.openingQuote` | Updates Wax Seal emblem, Hero masthead, Formal Invitation, SSR `<title>` & Zalo OG card, and Footer. |
| **Dual-Family Etiquette** | `families.groomSide`, `families.brideSide`, `families.layoutMode` (`'dual-vietnamese' \| 'single-modern'`) | Auto-formats symmetrical `Nhà Trai / Nhà Gái` letterpress layout or clean single-header Western format. |
| **Photography & Focal Points** | `hero.coverImage`, `story.milestones[].image`, `gallery.photos[]` (`code: 'PHOTO 01'`, `src`, `width`, `height`, `focalPoint`, `caption`, `locationTag`) | Drives Hero crop, Story spreads, and all 6 Gallery modes + Lightbox simultaneously with `CLS = 0`. |
| **Ceremonies, Venues & Timelines** | `events[]` (`id`, `side`, `title`, `isoStart`, `isoEnd`, `timezone`, `lunarDate`, `venue`, `parkingNote`, `googleMapsUrl`, `embedMapUrl`, `timeline[]`) | Automatically populates Formal Cards, Countdown anchor, Event Tabs, Deferred Maps, `.ics` Calendar API, and RSVP event checkboxes. |
| **Module Feature Flags** | `features: { envelopeEnabled, loveStoryEnabled, galleryEnabled, countdownEnabled, guestbookEnabled, giftBoxEnabled, dressCodeEnabled, faqEnabled, musicEnabled, qrShareEnabled }` | Cleanly hides/shows sections, strips dead navigation anchors, and adjusts API behavior automatically. |
| **Background Audio Track** | `music: { title, artist, src: '/audio/custom-track.mp3', defaultOptIn: true }` | Replaces audio track with zero code changes while preserving gesture-only playback policy. |
| **Gift Box (`Mừng Cưới`) & Dress Code** | `giftBox.accounts[]` (bank name, account holder, account number, QR data/image), `dressCode.swatches[]` | Populates accessible VietQR modal (with Copy & Save QR) and Dress Code hex palette chips. |
| **RSVP & Moderation Rules** | `rsvp.maxGuestsPerInvite`, `guestbook.autoApprove` (`false` default), `guestbook.includeDemoSeedWishes`, `seo.noIndex` (`true` default) | Enforced server-side by `POST /api/rsvp`, `POST /api/wishes`, `GET /api/wishes`, and SSR `<meta name="robots">`. |

---

## 3. Team C — Explicit Cross-Review & Phase 4 Sign-Off

All four engineering lenses completed a structured cross-review across all 5 Phase 4 documents (`ARCHITECTURE.md`, `TECH_STACK_DECISION.md`, `DATABASE_SCHEMA.md`, `API_SPEC.md`, `PROJECT_STRUCTURE.md`):

- **Agent 08 (Software Architect — Lead):** `APPROVED` — Multi-tenant `/i/[slug]` + `/` routing cleanly eliminates route collisions; `WeddingConfigSchema` enforces zero hardcoded couple data; Repository pattern guarantees seamless SQLite-to-PostgreSQL SaaS growth without overengineering MVP.
- **Agent 09 (Frontend Engineer — Review):** `APPROVED` — Server/Client island boundaries keep JS lean; `next/font/google` 4-font Vietnamese stack, `[data-theme]` tokens, Embla `watchDrag` left-edge safe zone, `MotionConfig reducedMotion="user"`, and `EditorialReveal` fail-safe satisfy every `SRS.md` & Phase 3 interaction requirement.
- **Agent 10 (Backend Engineer — Review):** `APPROVED` — `node:sqlite` WAL prepared statements, idempotent RSVP dedupe upsert with atomic wish mirroring, PII phone hashing/masking, honeypot + rate limiting, HMAC-SHA256 `HttpOnly` admin sessions with server-side logout revocation, and mandatory Double-Submit CSRF tokens satisfy all `mandatory-secure-web-skills` & `NFR-SEC-*` rules.
- **Agent 11 (DevOps & Performance Engineer — Review):** `APPROVED` — Verified Node `v24.14.0` runtime compatibility with `node:sqlite`, `standalone` container readiness, explicit `Cache-Control` & CSP nonce headers, `127.0.0.1`-only test server binding, and strict Core Web Vitals asset budgets (`LCP <= 2.5s`, `CLS < 0.05`, `INP < 200ms`).
