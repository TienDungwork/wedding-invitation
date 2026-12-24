# Product Requirements Document (PRD)

> **Document ID:** `DOC-PH2-PRD-001`  
> **Phase:** Phase 2 — BA & Product Documentation  
> **Primary Author:** Agent 01 (Product Manager)  
> **Co-Author / Reviewer:** Agent 02 (Business Analyst), Agent 03 (Market Research Analyst)  
> **Upstream Reference:** [MARKET_RESEARCH.md](../MARKET_RESEARCH.md)  
> **Status:** Approved — Baseline for Architecture (Phase 4) & Design (Phase 3)  
> **Configuration Principle:** Strictly brand-agnostic and couple-agnostic. Every couple name, parent name, date, venue, photo, story chapter, track, and toggle is driven by centralized swappable configuration (`[Couple Partner A]`, `[Couple Partner B]`, `[Demo Config]`).

---

## 1. Product Vision & Positioning

### 1.1 Product Vision
Build a **luxury, interactive, config-driven digital wedding invitation platform** that transforms sharing a wedding link into an unforgettable editorial keepsake—combining print-magazine visual craftsmanship, ceremonial tactile unboxing, museum-grade multi-mode photography interactions, and effortless Vietnamese & international guest hospitality across every screen and generation.

### 1.2 Strategic Positioning: *"Editorial Keepsake + Vietnamese Hospitality"*
Grounded in our Phase 1 competitive benchmark of 12 global and Vietnamese platforms:
- **Against Global Luxury Platforms (*Riley & Grey*, *Bliss & Bone*, *Paperless Post*):** We match magazine-grade editorial restraint, typography, and tactile unboxing while natively mastering Vietnamese multi-ceremony culture (`Nhà Trai / Nhà Gái`, `Lễ Ăn Hỏi / Lễ Vu Quy / Lễ Thành Hôn`), flawless Vietnamese stacked-diacritic typography, Zalo/Facebook WebView rendering, and VietQR digital gift hospitality.
- **Against Vietnamese Mass-Market Platforms (*Biihappy*, *CineLove*, *TheSimple*):** We eliminate template fatigue, floral clipart clutter, jarring font fallbacks, aggressive unmuted audio autoplay, and heavy unoptimized pages—replacing them with a calm, ultra-fast, accessible, interactive editorial keepsake featuring a 6-mode photography showcase and server-moderated guestbook.

### 1.3 Platform-Ready Configurability
Even in Release 1.0 (MVP), the application is architected as a **content-decoupled engine** supporting both a flagship single-couple default route (`/`) and multi-invitation slug routing (`/[slug]`), ensuring zero personal data is ever hardcoded in UI components, metadata, or API routes.

---

## 2. Target Segments

| Segment | Who They Are | Core Needs & Expectations | Primary Device / Channel |
|---|---|---|---|
| **S1: Modern Design-Conscious Couples** | Urban Vietnamese, diaspora (`Việt Kiều`), and international couples aged 24–38 seeking a refined alternative to cliché wedding templates. | Magazine-grade aesthetics, proud sharing in friend & family Zalo groups, painless multi-event clarity, accurate live RSVP headcount, moderated wishes, zero spam/embarrassment. | Mobile + Desktop for review/sharing; Zalo / Messenger distribution |
| **S2: Multi-Generational Wedding Guests** | Close friends (20s–30s), colleagues, distant relatives, overseas guests, and elders (55–80+). | Instant loading over 4G inside Zalo/Facebook WebView, emotionally moving first impression, crystal-clear date/time/hall/map directions, zero-login 30-second RSVP, readable Vietnamese text without squinting. | 80%+ Mobile (Zalo / Messenger in-app WebView, iOS Safari, Android Chrome) |
| **S3: Parents & Family Hosts (`Nhà Trai / Nhà Gái`)** | Groom's and Bride's parents sharing invitations with extended family and business peers. | Dignified formal Vietnamese ceremony etiquette (`Ông / Bà` parent representation, solar + lunar dates, separate `Lễ Vu Quy` / `Lễ Thành Hôn` clarity), respectable understated tone without gimmicks. | Mobile (Zalo family chats, large system font settings) |
| **S4: Future Multi-Tenant Platform Operators & Studios** *(Roadmap S4)* | Boutique wedding planners, stationery studios, and SaaS operators deploying invitations for multiple couples via config/slugs. | Clean config schema, swappable theme tokens, repeatable `[slug]` provisioning, privacy/PII isolation, reliable self-hosted/cloud deployment. | Desktop / Admin Ops / CI-CD |

---

## 3. Complete MVP Feature Scope (Release 1.0 — 12 Modules)

Every module below is **in scope for Release 1.0** and governed by centralized configuration so any optional section (e.g., secondary ceremonies, Gift Box, Guestbook, FAQ) can be toggled cleanly without breaking layout rhythm.

### Module 1 (`E1`): Interactive Wax-Seal Envelope Opening
- **Purpose:** Transform opening a shared link into a calm, tactile ceremonial unboxing moment.
- **Core Capabilities:**
  - Tactile cotton-paper envelope viewport (`100dvh`, safe-area aware) featuring couple monogram, subtle envelope liner, and dynamic personalized guest greeting (`Kính mời: [Guest Name]` parsed and sanitized from `?guest=`).
  - Interactive embossed wax seal: tapping/clicking triggers a smooth 1.2s–1.8s flap-open + card slide-up choreography transitioning seamlessly into the Editorial Hero.
  - Accessible **"Mở thiệp / Open"** CTA and unobtrusive **"Bỏ qua / Skip"** button so returning guests or keyboard users are never trapped.
  - **Strict Audio Policy Compliance:** Zero unauthorized autoplay on page load. Tapping the wax seal serves as the trusted user gesture that optionally starts background music (with a visible pre-open mute/music preference toggle).
  - Session memory (`sessionStorage`) + `?open=1` bypass support so guests refreshing to check directions do not replay the envelope unnecessarily, alongside a footer **"Mở lại phong bì / Replay Envelope"** trigger.
  - Full `@media (prefers-reduced-motion: reduce)` instant dissolve fallback.

### Module 2 (`E2`): Editorial Magazine Hero Section
- **Purpose:** Deliver an immediate *Vogue Weddings / Kinfolk*-level masthead impression once the envelope opens.
- **Core Capabilities:**
  - Full-bleed or asymmetric editorial cover portrait with focal-point preservation (no accidental face cropping across 360px–1440px viewports) and soft scrim protection for text contrast.
  - Configurable couple display names (`[Partner A] & [Partner B]`), ceremony date display (solar + optional lunar subtitle), location tagline, and poetic opening vow/quote.
  - Cinematic, GPU-composited staggered typography reveal (`transform` / `opacity`) honoring reduced-motion preferences.
  - Subtle scroll-invitation cue anchoring guests into the vertical story flow.

### Module 3 (`E3`): Our Love Story
- **Purpose:** Share the couple's authentic narrative with editorial pacing rather than dense blocks of text.
- **Core Capabilities:**
  - Configurable chronological milestones (e.g., *First Meeting / Lần Đầu Gặp Gỡ*, *First Date / Hẹn Hò Đầu Tiên*, *The Proposal / Lời Cầu Hôn*, *The Wedding / Ngày Chung Đôi* — supports `2..N` configurable chapters).
  - Editorial vertical timeline on mobile with responsive horizontal/alternating editorial cadence on desktop, paired with archival dates, short poetic copy, and curated milestone photography.
  - Gentle viewport scroll-triggered reveals that degrade cleanly to static visible content if JS animations are disabled or reduced motion is active.

### Module 4 (`E4`): Multi-Mode Photo Gallery (`PHOTO 01`, `PHOTO 02`...)
- **Purpose:** Differentiate decisively from static competitor photo grids by turning pre-wedding photography into a tactile, curated, multi-mode visual showcase.
- **Core Capabilities:**
  - Every curated image carries structured metadata (`PHOTO 01`, `PHOTO 02`... index code, editorial caption, optional location/date, aspect ratio, focal point, `alt` text, low-res blur placeholder).
  - **6 Seamless Viewing Modes** accessible via refined mode switcher + fullscreen trigger:
    1. **Fullscreen Lightbox:** Pinch-to-zoom (touch) + zoom in/out buttons (`1x`–`3x`), keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), swipe-to-advance, swipe-down-to-dismiss, live counter (`03 / 12`), and caption toggle.
    2. **Horizontal Swipe Deck:** Momentum-tuned single-finger mobile drag & desktop mouse drag/arrows with subtle next-card edge peek and left-edge safe zone so Zalo/iOS back-swipe is never accidentally triggered.
    3. **Digital Polaroid Collage:** Tactile warm-paper Polaroid frames with understated micro-rotations, handwritten-style date/caption metadata, and tap-to-inspect lightbox entry.
    4. **35mm Film Strip:** Continuous horizontal analog contact-sheet strip with film frame markers (`01A`, `02A`...) evoking nostalgic cinema photography.
    5. **Editorial Masonry Gallery:** Asymmetric multi-column magazine layout honoring native portrait/landscape proportions without awkward head cropping.
    6. **Vertical Photo Storytelling:** Curated long-form editorial photo essay pairing large plates with intimate short captions.
  - **Performance & Continuity:** Responsive `AVIF/WebP` delivery, `blurDataURL` LQIP, strict lazy loading for off-screen assets, intelligent adjacent-image (`n-1`, `n+1`) preloading inside Lightbox/Swipe modes, and persistent image counter.

### Module 5 (`E5`): Formal Wedding Invitation
- **Purpose:** Uphold formal Vietnamese and international wedding etiquette with understated dignity.
- **Core Capabilities:**
  - Formal salutation (*"Trân trọng kính mời"* / *"Cordially Invite"*), dynamically personalized with sanitized `?guest=` name (with graceful dignified fallback such as *"Quý khách & Gia đình"* / *"Dear Guest"* when absent).
  - Configurable **Dual-Family Header** presenting `Nhà Trai` (Groom's Parents: `Ông [Name]` & `Bà [Name]`, home address/city) and `Nhà Gái` (Bride's Parents: `Ông [Name]` & `Bà [Name]`, home address/city), collapsible cleanly for single-header international weddings.
  - Configurable **Multi-Event Visibility Toggles** supporting any combination of:
    - `Lễ Ăn Hỏi` (Engagement / Betrothal)
    - `Lễ Vu Quy` (Bride's Family Ceremony)
    - `Lễ Thành Hôn` (Groom's Family Ceremony)
    - `Tiệc Cưới Nhà Trai` (Groom's Reception Banquet)
    - `Tiệc Cưới Nhà Gái` (Bride's Reception Banquet)
    - Optional `?side=groom` / `?side=bride` URL parameter prioritizing the guest's relevant ceremony side.
  - Inline Dress Code preview teaser linked to the visual Dress Code Swatches guide.

### Module 6 (`E6`): Smart Wedding Countdown
- **Purpose:** Build gentle anticipation before the celebration and preserve dignity on and after the wedding day.
- **Core Capabilities:**
  - Editorial typographic countdown (`Days / Ngày`, `Hours / Giờ`, `Minutes / Phút`, `Seconds / Giây`) rendered with `tabular-nums` and smooth digit transition animation (graceful static update under reduced motion).
  - Strictly anchored to the configured ceremony IANA timezone (e.g., `Asia/Ho_Chi_Minh`) so international guests see exact real-time remaining duration.
  - **Automatic 3-State Lifecycle Rollover:**
    1. *Pre-Wedding:* Active countdown to target ceremony timestamp.
    2. *Wedding Day Live Window* (ceremony date 00:00 → end-of-event): Switches cleanly to *"Hôm nay là ngày chung đôi / Today is the Day"* with quick-jump buttons to Schedule & Map.
    3. *Post-Wedding Keepsake State:* Switches cleanly to *"Cảm ơn bạn đã chung vui / Happily Married"* displaying celebratory elapsed milestone / thank-you message—never an abandoned `00:00:00:00`.

### Module 7 (`E7`): Wedding Events & Timeline
- **Purpose:** Give guests effortless clarity on where to be and when—across one or multiple venues.
- **Core Capabilities:**
  - Multi-event itinerary tabs/cards supporting configurable multi-venue celebrations (e.g., separate Bride/Groom ceremonies or single reception).
  - Detailed micro-schedule per event: e.g., `Đón khách` (Welcome), `Lễ Thành Hôn` (Ceremony), `Khai tiệc` (Banquet Opening), `Chụp ảnh lưu niệm` (Photo Session), `Tiệc tối / After-party` (Evening Celebration)—all 100% config-driven.
  - Displays solar time, optional lunar date reference, venue hall/floor (`Sảnh / Tầng`), and per-event navigation shortcut.

### Module 8 (`E8`): Location & Navigation
- **Purpose:** Eliminate wedding-day taxi/navigation anxiety without trapping mobile vertical scroll.
- **Core Capabilities:**
  - Editorial venue card for each active venue featuring venue name, hall/floor, complete structured street/ward/district/city address, and helpful **Parking / Valet / Shuttle** logistics note.
  - **Zero-Scroll-Trap Map Preview:** Lightweight stylized visual map preview with explicit click-to-activate interactive embedded map (preventing accidental scroll hijacking on phones).
  - **One-Tap Navigation CTAs:**
    - **"Chỉ đường / Google Maps Directions"** (`https://www.google.com/maps/search/?api=1&query=...` universal HTTPS deep link working cleanly inside Zalo WebView, iOS, and Android).
    - **"Sao chép địa chỉ / Copy Address"** with clipboard copy & accessible toast feedback (critical for pasting into Grab / Xanh SM / Be in Vietnam).

### Module 9 (`E9`): Live RSVP System
- **Purpose:** Collect reliable, spam-free, zero-login guest attendance responses with real server-side persistence.
- **Core Capabilities:**
  - **Zero-Login Frictionless Form (<30s completion):**
    - Full Name (required; auto-prefilled if `?guest=` present, editable)
    - Optional Phone Number (for host coordination; stored privately, NEVER publicly displayed)
    - Attendance Status (`Tham dự / Attending` vs. `Rất tiếc không thể tham dự / Unable to Attend`)
    - Event Selection (when multiple public ceremonies are enabled)
    - Party Size selector (`1` up to configurable `maxGuestsPerRsvp`, e.g., `1–6`, disabled/set to `0` when declining)
    - Heartfelt Wish / Message (optional; feeds into Moderated Guestbook queue if enabled and guest consents)
    - Special Dietary / Accessibility Notes (optional; e.g., vegetarian, child high-chair, wheelchair access — stored privately)
  - **Server-Side Persistence & Resilience:** Real database storage (SQLite in MVP with Postgres-ready schema), server-side Zod validation, idempotency / duplicate submission prevention (detects rapid double-click or repeat submission and allows intentional update without inflating counts), honeypot field + IP/fingerprint rate limiting.
  - **Complete UI State Coverage:** Explicit `Idle`, `Validating`, `Submitting (Loading)`, `Success Receipt` (with option to edit/update response), `Validation Error`, `Rate-Limited`, and `Network/Server Error (with Retry)` states.

### Module 10 (`E10`): Moderated Wishes Guestbook
- **Purpose:** Showcase genuine warmth from friends and family while completely protecting the couple from public spam, profanity, or XSS vandalism.
- **Core Capabilities:**
  - Config-toggleable Guestbook Wall (`features.guestbookEnabled`) displaying **only `approved` wishes** in clean editorial cards with author name, timestamp, and heartfelt message (never exposing phone numbers or private dietary notes).
  - Standalone **"Gửi lời chúc / Leave a Wish"** submission flow (in addition to optional wish capture during RSVP) for remote guests who only want to send blessings.
  - **Server-Side Moderation Queue:** New wishes enter `pending` status by default (configurable moderation policy, defaulting to `pending` for safety). Guest receives immediate dignified confirmation (*"Lời chúc của bạn đã được ghi nhận và sẽ hiển thị sau khi cô dâu chú rể duyệt"*).
  - **Protected Host Moderation Flow:** Authenticated minimal moderation endpoint/view (token/passphrase protected via server-side auth & timing-safe comparison) allowing the couple/host to view `pending` / `approved` / `rejected` wishes, approve or hide items in one click, and view RSVP summary totals.
  - Dignified **Empty State** when zero approved wishes exist yet (*"Hãy là người đầu tiên gửi lời chúc phúc..."*).

### Module 11 (`E11`): Copyright-Safe Background Music Player
- **Purpose:** Elevate emotional immersion politely, legally, and reliably across iOS Safari, Android Chrome, and Zalo WebView.
- **Core Capabilities:**
  - Minimalist floating audio control pill anchored cleanly within safe-area insets: Play/Pause button (≥ 44×44px tap target), collapsible track title display, subtle CSS/GPU playback equalizer/vinyl animation (paused under reduced motion).
  - **Strict Browser Policy Compliance:** Never auto-plays unmuted on initial URL load. Starts exclusively via direct user gesture (wax-seal tap with music enabled OR explicit tap on the floating Play pill).
  - **Session Preference Memory & Lifecycle Polish:** Remembers user mute/play choice in `sessionStorage`, gently fades volume in, continues seamlessly across all invitation sections/gallery switches without resetting, and auto-pauses cleanly on `document.visibilitychange` (app backgrounded / phone locked / incoming call).
  - **Copyright-Safe Audio Pipeline:** Ships with a **100% original royalty-free instrumental MP3** generated/bundled locally (zero unlicensed pop tracks, zero brittle external hotlinks), while supporting config-driven custom host-uploaded audio path (`/audio/...`) and graceful silent degradation if audio fails to decode.

### Module 12 (`E12`): Curated Delightful Extras
All items below are configurable toggles designed with quiet-luxury restraint:
1. **Invitation QR Code:** Cleanly generated QR code representing the invitation link (or current personalized URL) with "Download QR" option for printed inserts or screen-to-screen sharing.
2. **One-Tap Social Share:** Direct Share action supporting Web Share API (`navigator.share`) + dedicated fallbacks for **Zalo**, **Facebook**, and **Copy Link** (with visual confirmation toast), backed by SSR Open Graph tags (`og:title`, `og:description`, `og:image`).
3. **Add to Calendar (`.ics` + Google Calendar):** Generates a standards-compliant `.ics` file for Apple/Outlook calendars AND provides a Zalo-WebView-safe Google Calendar web deep link.
4. **Wedding Hashtag:** Editorial callout (`#[ConfigurableHashtag]`) with one-tap copy for Instagram/Facebook photo sharing.
5. **Tasteful Gift Box / VietQR `Mừng Cưới` Modal:** Never crowds the main narrative; accessed via a refined, optional *"Hộp Mừng Cưới / Wedding Gift"* button opening a serene modal with tabs for Bride's & Groom's accounts (configurable), crisp VietQR image, **Save QR Image** button (vital for Zalo WebView banking scans), and **One-Tap Copy Account Number**.
6. **Dress Code Guide with Color Swatches:** Editorial palette circles (hex + color name + brief style guidance, e.g., *Ivory, Champagne, Sage, Charcoal*) so guests dress harmoniously for photos.
7. **Collapsible FAQ Accordion:** Accessible `aria-expanded` Q&A covering children policy, parking, vegetarian options, weather/indoor-outdoor notes, and contact person (`Liên hệ hỗ trợ`).

---

## 4. Explicit Non-Goals for MVP (Release 1.0)

To protect craftsmanship, shipping velocity, and editorial purity, the following are **explicitly excluded from Release 1.0** and sequenced into Release 1.5 / 2.0 (see [PRODUCT_ROADMAP.md](./PRODUCT_ROADMAP.md)):

| Excluded Feature | Rationale for Deferral | Target Release |
|---|---|---|
| Self-Serve Drag-and-Drop WYSIWYG Visual Builder | High engineering surface area that threatens editorial design guardrails; config-driven JSON/TS schema delivers superior typography and zero layout breakage in MVP. | Release 2.0 |
| Multi-Tenant SaaS Billing, Subscriptions, & Coin Checkout | Adds PCI/payment gateway complexity unrelated to core guest invitation excellence. | Release 2.0 |
| Automated Bulk Zalo OA / SMS / Email Blast Engine | Requires external carrier compliance, Zalo OA business verification, and messaging credits. | Release 2.0 |
| Live Guest Photo Upload Wall & AI Face Grouping | Requires high-volume object storage, image moderation pipelines, and abuse controls. | Release 1.5 |
| Full WYSIWYG Couple Dashboard with Seating Chart Builder | Core moderation & RSVP summary view covers MVP host needs; advanced CSV/seating tools belong in 1.5. | Release 1.5 |
| Third-Party Physical Gift Registry Marketplace | Outside Vietnamese cultural norm and duplicates Zola/The Knot commerce moat. | Out of Scope |

---

## 5. Success Metrics & KPIs

### 5.1 Guest Experience & Engagement KPIs
| KPI | Target (MVP Release 1.0) | Verification Method |
|---|---|---|
| **Mobile LCP (Slow 4G Simulation)** | `≤ 2.5 seconds` | Lighthouse / Playwright performance trace |
| **Cumulative Layout Shift (CLS)** | `< 0.05` across all breakpoints | Lighthouse + visual regression check |
| **Interaction to Next Paint (INP)** | `< 200 ms` (60fps envelope & swipe transitions) | Browser Performance Profiler |
| **RSVP Completion Friction** | `< 30 seconds`, zero login screens, `≤ 6` required interactions | End-to-end usability walkthrough |
| **Multi-Mode Gallery Interaction Integrity** | `100%` working across all 6 modes (Lightbox, Swipe, Polaroid, Film, Masonry, Storytelling) on touch & desktop | QA E2E Suite |
| **Accessibility Compliance** | Lighthouse Accessibility `≥ 95`, WCAG 2.1 AA contrast (`≥ 4.5:1` body, `≥ 3:1` display) | Automated axe-core + manual keyboard/reduced-motion audit |

### 5.2 Hospitality, Security & Craftsmanship KPIs
| KPI | Target (MVP Release 1.0) | Verification Method |
|---|---|---|
| **Zalo / Facebook OG Preview Validity** | `100%` SSR `og:title`, `og:description`, `og:image` present in raw HTML response (no JS execution required) | `curl` HTML inspection + OG validator |
| **Zero Unauthorized Audio Autoplay** | `0` console autoplay errors; `0` unsolicited audio playback before user tap | Multi-browser QA verification |
| **Public Guestbook Safety** | `0` unapproved wishes leaked publicly; `0` raw HTML/XSS execution in `?guest=` or wish text | Security Reviewer audit + automated API tests |
| **Zero Hardcoded Personal Data** | `0` personal couple names, fixed real dates, or hardcoded venues in source components | Automated static grep & config-swap test |
| **Editorial Aesthetic Bar** | Independent Sign-Off from Agent 13 (Design Critic) against luxury editorial benchmarks | Rendered multi-viewport screenshot review |

---

## 6. Cross-Review Sign-Off

- **Agent 01 (Product Manager — Author):** `APPROVED` — Scope locks all 12 core modules cleanly while enforcing non-goal discipline and config-first reusability.
- **Agent 02 (Business Analyst — Co-Author):** `APPROVED` — All Vietnamese multi-ceremony, moderation, privacy, and WebView requirements accurately reflected in scope and traceable to `SRS.md`.
- **Agent 03 (Market Research Analyst — Reviewer):** `APPROVED` — Product differentiation directly closes the whitespace identified across the 12 benchmarked competitors in `MARKET_RESEARCH.md`.
