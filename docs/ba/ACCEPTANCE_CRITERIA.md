# Testable Acceptance Criteria & Definition of Done

> **Document ID:** `DOC-PH2-AC-001`  
> **Phase:** Phase 2 — BA & Product Documentation  
> **Primary Author:** Agent 02 (Business Analyst)  
> **Co-Author / Reviewer:** Agent 01 (Product Manager), Agent 03 (Market Research Analyst)  
> **Consumer Teams:** Team C (Engineering) & Team D (QA, Design Critic, Security Reviewer)  
> **Status:** Approved — Binding Quality Gate for Phase 7 & Phase 8 Verification

---

## 1. Epic-Level Acceptance Criteria (`Given / When / Then`)

### Epic E1 — Interactive Wax-Seal Envelope Opening
- **AC-E1-01 (Personalized Salutation & Sanitization):**
  - **Given** a guest visits `/?guest=Quy+Khach` (or any clean UTF-8 Vietnamese name),
  - **When** the envelope screen renders,
  - **Then** the envelope face displays the couple monogram and `Kính mời: Quy Khach` cleanly inside `100dvh` with zero clipping above bottom safe-area insets.
- **AC-E1-02 (XSS & Overflow Sanitization):**
  - **Given** a tampered URL `/?guest=<script>alert(1)</script>` or a 200-character string,
  - **When** the page renders,
  - **Then** no script executes, HTML tags are stripped/escaped, text is safely truncated (`≤ 60` chars) or replaced with the default salutation, and no horizontal overflow occurs.
- **AC-E1-03 (Ceremonial Open + Audio Unlock):**
  - **Given** the guest has not yet tapped the envelope,
  - **When** the page initially loads,
  - **Then** audio playback is strictly silent (`audio.paused === true`, zero console autoplay warnings);
  - **And when** the guest taps the wax seal with the music opt-in enabled,
  - **Then** the flap-open & card-reveal transition completes smoothly within `1.2s–1.8s`, the Editorial Hero is revealed, and background audio begins fading in cleanly.
- **AC-E1-04 (Skip, Session Persistence & Replay):**
  - **Given** a guest clicks "Bỏ qua / Skip" (or loads `/?open=1`),
  - **When** the action completes or the page is reloaded within the same browser session,
  - **Then** the envelope is bypassed directly to the invitation content, and clicking "Mở lại phong bì / Replay Envelope" in the footer re-opens the sealed envelope on demand.
- **AC-E1-05 (Reduced Motion):**
  - **Given** `prefers-reduced-motion: reduce` is enabled in the browser/OS,
  - **When** the guest activates the wax seal or "Mở thiệp",
  - **Then** the envelope transitions via a brief opacity dissolve (`≤ 250ms`) with zero 3D flip/rotation animation.

### Epic E2 — Editorial Magazine Hero Section
- **AC-E2-01 (Editorial Composition & Contrast):**
  - **Given** the envelope has opened across any target viewport (`360px`–`1440px`),
  - **When** the Editorial Hero is inspected,
  - **Then** couple names, primary ceremony date, location tagline, and quote render with WCAG AA contrast (`≥ 4.5:1` body, `≥ 3:1` display) over the cover portrait scrim, and the couple's faces are never cropped out of frame.
- **AC-E2-02 (Vietnamese Diacritics Integrity):**
  - **Given** Vietnamese text containing stacked diacritics (`ệ, ồ, ử, ắ, ữ, Đ`) is rendered in Hero and headings,
  - **When** visual screenshots are inspected,
  - **Then** every character renders in the configured editorial serif/sans font with zero fallback to system Arial/Times and zero vertical accent clipping.

### Epic E3 — Our Love Story
- **AC-E3-01 (Responsive Milestone Rendering):**
  - **Given** `features.loveStoryEnabled === true` with configured milestones,
  - **When** viewed on mobile (`375px`) and desktop (`1440px`),
  - **Then** milestones display in chronological order with date, title, story copy, and lazy-loaded photography in a vertical stack on mobile and a balanced editorial layout on desktop, with zero elements stuck at `opacity: 0`.
- **AC-E3-02 (Toggle Removal):**
  - **Given** `features.loveStoryEnabled === false`,
  - **When** the invitation renders,
  - **Then** the Love Story section and its navigation link are completely absent without orphaned spacing or broken anchor clicks.

### Epic E4 — Multi-Mode Photo Gallery (`PHOTO 01`, `PHOTO 02`...)
- **AC-E4-01 (All 6 Gallery Modes Operational):**
  - **Given** a configured photo array (`PHOTO 01`, `PHOTO 02`...),
  - **When** the guest switches mode tabs,
  - **Then** all 5 embedded layouts (**Horizontal Swipe Deck**, **Digital Polaroid Collage**, **35mm Film Strip**, **Editorial Masonry**, **Vertical Photo Storytelling**) render cleanly with `PHOTO XX` labels, active index counter, and zero horizontal page overflow, and clicking any photo opens the 6th mode (**Fullscreen Lightbox**).
- **AC-E4-02 (Fullscreen Lightbox Controls & Keyboard):**
  - **Given** the Fullscreen Lightbox is open on `PHOTO 03`,
  - **When** the user presses `ArrowRight` / `ArrowLeft`, clicks Zoom In (`1x`→`2x`→`3x`) / Zoom Out / pinch-zooms, or presses `Escape` / swipes down,
  - **Then** the Lightbox advances/retreats images smoothly with preloaded neighbors, zooms without distorting aspect ratio, updates the counter (`04 / N`), traps keyboard focus while open, and returns focus to the triggering photo upon close.
- **AC-E4-03 (Swipe Deck Gesture Ergonomics):**
  - **Given** the Horizontal Swipe Deck is active on a mobile viewport (`375px` / `390px`) or desktop mouse,
  - **When** the user performs a 1-finger horizontal swipe or mouse drag (or clicks Prev/Next arrows),
  - **Then** slides transition with smooth momentum, display a subtle next-card edge peek, and keep a safe left-edge padding zone that avoids accidental browser/Zalo back-swipe exits.

### Epic E5 — Formal Wedding Invitation
- **AC-E5-01 (Dual-Family Etiquette & Multi-Event Toggles):**
  - **Given** a Vietnamese dual-family multi-event config (`Nhà Trai`, `Nhà Gái`, `Lễ Ăn Hỏi`, `Lễ Thành Hôn`, `Tiệc Cưới Nhà Trai`, `Tiệc Cưới Nhà Gái`),
  - **When** viewed normally or with `?side=bride` / `?side=groom`,
  - **Then** formal salutation (*"Trân trọng kính mời"* + sanitized guest name), both parent blocks, solar + optional lunar dates, and enabled events display with clear hierarchy, prioritizing the requested `?side=` when provided.
- **AC-E5-02 (Single-Ceremony / Disabled Events Adaptation):**
  - **Given** optional ceremonies are disabled in config leaving only one reception event,
  - **When** rendered,
  - **Then** disabled events do not appear in Formal Invitation, Timeline, or RSVP event checkboxes, and layout grids remain balanced.

### Epic E6 — Smart Wedding Countdown
- **AC-E6-01 (Timezone-Accurate Tick & Zero Hydration Mismatch):**
  - **Given** a future ceremony timestamp anchored to an IANA timezone (e.g., `Asia/Ho_Chi_Minh`),
  - **When** the page loads and runs for 5+ seconds,
  - **Then** Days/Hours/Minutes/Seconds decrement accurately once per second using `tabular-nums` with zero React hydration warnings and zero horizontal text jitter.
- **AC-E6-02 (Wedding Day & Post-Wedding Automatic Rollover):**
  - **Given** the clock is mocked/configured to (a) within the ceremony day window, and (b) past the ceremony end timestamp,
  - **When** the Countdown component renders,
  - **Then** (a) displays the *"Hôm nay là ngày chung đôi / Today is the Day"* state with quick schedule/map links, and (b) displays the *"Cảm ơn bạn đã chung vui / Happily Married"* archival keepsake state (never frozen `00:00:00:00`).

### Epic E7 — Wedding Events & Timeline
- **AC-E7-01 (Multi-Venue Itinerary Clarity):**
  - **Given** multiple configured wedding events each containing micro-itinerary items (`Đón khách`, `Lễ Thành Hôn`, `Khai tiệc`, `Chụp ảnh`, `Tiệc tối`),
  - **When** the guest switches event tabs/cards,
  - **Then** each event displays its exact date, venue hall/floor, chronological schedule items, and direct Map + Add-to-Calendar actions.

### Epic E8 — Location & Navigation
- **AC-E8-01 (Non-Scroll-Trapping Map & One-Tap Directions):**
  - **Given** a guest scrolls past the Location section on mobile (`375px`),
  - **When** they drag vertically over the venue map preview without first clicking "Xem bản đồ tương tác",
  - **Then** the page scrolls smoothly without getting trapped in an embedded map;
  - **And when** they tap **"Chỉ đường / Google Maps"** or **"Sao chép địa chỉ / Copy Address"**,
  - **Then** Google Maps opens via universal HTTPS deep link, or the full address is copied to clipboard with an accessible confirmation toast (`aria-live="polite"`).

### Epic E9 — Live RSVP System
- **AC-E9-01 (Valid Submission & Database Persistence):**
  - **Given** a guest fills out Full Name, Attendance = `attending`, Event selection, Party Size = `2`, optional phone, dietary notes, and wish,
  - **When** they click "Gửi xác nhận / Submit RSVP",
  - **Then** the button enters a disabled loading state, `POST /api/rsvp` returns `201 Created`, the record persists in SQLite under the active `weddingSlug`, the UI displays a Success Confirmation Receipt with an edit/update option, and the wish is persisted with `status = 'pending'`.
- **AC-E9-02 (Declining Attendance Handling):**
  - **Given** a guest selects Attendance = `declining`,
  - **When** the form updates and submits,
  - **Then** party size automatically hides/submits as `0`, and a warm, gracious confirmation message is displayed.
- **AC-E9-03 (Validation, Duplicate/Idempotency, Honeypot & Rate-Limit Defense):**
  - **Given** invalid payloads (empty name, `partySize > maxGuestsPerRsvp`, malformed phone), rapid duplicate clicks, filled honeypot field, or burst traffic exceeding the sliding rate limit,
  - **When** submitted to `POST /api/rsvp`,
  - **Then** invalid inputs return `HTTP 400` with clear field errors; duplicate rapid clicks do not create duplicate DB rows; honeypot payloads are rejected without persisting; rate-limit excess returns `HTTP 429` with localized friendly guidance while preserving form text.
- **AC-E9-04 (PII Isolation):**
  - **Given** RSVPs with phone numbers and private dietary notes exist in SQLite,
  - **When** any unauthenticated client requests public routes or `GET /api/wishes`,
  - **Then** zero phone numbers, zero dietary notes, and zero IP hashes appear in any HTTP response or HTML payload.

### Epic E10 — Moderated Wishes Guestbook
- **AC-E10-01 (Pending Queue & Public Isolation):**
  - **Given** a guest submits a standalone wish via `POST /api/wishes` (or via RSVP),
  - **When** an unauthenticated visitor immediately calls `GET /api/wishes?slug=...` or refreshes the Guestbook section,
  - **Then** the newly submitted `pending` wish does NOT appear publicly, while the submitting guest sees a polite notice that their blessing awaits host approval.
- **AC-E10-02 (Protected Moderation Approval Flow):**
  - **Given** an unauthenticated request to `/api/admin/wishes` or `/api/admin/rsvps`,
  - **When** sent without valid host credentials,
  - **Then** the server returns `HTTP 401 Unauthorized`;
  - **And when** an authenticated host approves the pending wish via `/admin` (`PATCH /api/admin/wishes/[id]`),
  - **Then** the wish status transitions to `approved` and appears immediately on the public Guestbook wall (with HTML safely escaped).
- **AC-E10-03 (Empty State):**
  - **Given** zero approved wishes exist for the active `weddingSlug`,
  - **When** the Guestbook section renders,
  - **Then** a styled editorial empty state prompts visitors to leave the first blessing.

### Epic E11 — Copyright-Safe Background Music Player
- **AC-E11-01 (User-Gesture Playback, Continuity & Visibility Pause):**
  - **Given** a freshly opened invitation,
  - **When** the user has not interacted yet,
  - **Then** no audio plays;
  - **When** the user taps Play (or opens envelope with music enabled),
  - **Then** the bundled 100% original royalty-free MP3 plays seamlessly across scrolling and gallery mode switches, shows track title & subtle playback indicator, remembers choice in `sessionStorage`, and automatically pauses when `document.visibilityState` switches to `hidden`.

### Epic E12 — Curated Delightful Extras & Multi-Slug Configurability
- **AC-E12-01 (QR Code, Social Share, Calendar `.ics`, Hashtag, Dress Code, FAQ):**
  - **Given** all extras are enabled in configuration,
  - **When** exercised by a guest,
  - **Then**:
    - QR Code renders sharply and downloads cleanly;
    - Copy Link / Hashtag copy accurately with toast feedback;
    - `.ics` downloads a valid RFC 5545 calendar file (`BEGIN:VCALENDAR...END:VCALENDAR`) AND Google Calendar link opens with exact dates/venue;
    - Dress Code displays configured color swatches + labels;
    - FAQ Accordion toggles smoothly via click and keyboard (`Enter`/`Space`, `aria-expanded` updated).
- **AC-E12-02 (Tasteful VietQR Gift Box Modal):**
  - **Given** `features.giftBoxEnabled === true`,
  - **When** the guest opens the Gift Box modal,
  - **Then** Bride/Groom demo account tabs render cleanly inside a keyboard focus-trapped modal (`Escape` closes), Copy Account Number copies accurately with toast feedback, and Save QR Image downloads cleanly.
- **AC-E12-03 (Multi-Slug Routing, SSR OG Tags & Clean 404):**
  - **Given** requests to `/`, `/[valid-slug]`, and `/nonexistent-slug`,
  - **When** fetched directly via `curl` (without JS execution),
  - **Then** `/` and `/[valid-slug]` return `HTTP 200` with complete SSR `og:title`, `og:description`, and `og:image` tags; `/nonexistent-slug` returns `HTTP 404` with a styled editorial not-found page.

---

## 2. Cross-Cutting Definition of Done (DoD) Verification Matrices

### 2.1 Responsive Viewport Sign-Off Matrix
Every viewport below MUST pass with **zero horizontal overflow**, **unclipped Vietnamese diacritics**, **≥ 44×44px mobile tap targets**, and **unobstructed focal portraits**:

| Device Profile | Viewport (`W × H`) | Mandatory Checks |
|---|---|---|
| **Android Compact** | `360 × 800` | Envelope CTA above fold, dual-family invitation readable, gallery swipe & modal fit cleanly, no horizontal scroll. |
| **iPhone SE** | `375 × 667` | Compact vertical height test (`100dvh`), wax seal + skip visible without scrolling, RSVP form inputs ≥ 16px (no iOS focus zoom). |
| **iPhone 15** | `390 × 844` | Primary flagship mobile layout, floating audio pill respects safe-area inset, Lightbox & Gift modal padding crisp. |
| **Android Large** | `412 × 915` | Balanced typography scaling, Swipe Deck edge peek visible, 35mm Film Strip & Polaroid Collage well-proportioned. |
| **iPad / Tablet** | `768 × 1024` | Two-column formal invitation & Love Story adaptation, Masonry gallery grid, spacious editorial whitespace. |
| **Desktop** | `1440 × 900` | Magazine max-width container discipline (no stretched unreadable lines > 72ch), crisp hover/focus states, keyboard Lightbox mastery. |

### 2.2 Keyboard & WCAG 2.1 AA Accessibility Checklist
- [ ] Entire page navigable by `Tab` / `Shift+Tab` with clearly visible high-contrast focus outlines (`:focus-visible`).
- [ ] All modals (Lightbox, Gift Box, QR Share) implement keyboard focus trapping, `role="dialog"`, `aria-modal="true"`, and `Escape` dismissal restoring trigger focus.
- [ ] Color contrast verified `≥ 4.5:1` for body/caption text and `≥ 3:1` for display headings/icons (including over imagery via gradient scrims).
- [ ] Semantic headings (`h1` strictly once per view, logical `h2`/`h3` nesting), descriptive `alt` text on all couple photos, labeled form inputs (`<label htmlFor>`), and `aria-live="polite"` status toasts/form feedback.
- [ ] `@media (prefers-reduced-motion: reduce)` verified visually: envelope dissolves gently, parallax/float/tilts/equalizer disabled.

### 2.3 Audio Policy & Copyright Compliance Checklist
- [ ] Zero network requests or unmuted `.play()` calls before user gesture.
- [ ] Bundled default track is 100% original royalty-free instrumental MP3 encoded locally (verified clean playback, lightweight payload).
- [ ] Switching tabs or hiding document pauses audio automatically via `visibilitychange`.
- [ ] Missing/corrupted audio URL degrades silently with zero runtime crash.

### 2.4 Security, Privacy & Production Build Checklist
- [ ] Zero hardcoded personal names, real wedding dates, real addresses, or real bank numbers anywhere in `src/` (verified via static grep + alternate config test).
- [ ] All API inputs validated via Zod; all SQLite queries strictly parameterized; zero `dangerouslySetInnerHTML` on user/query input.
- [ ] Rate limiting (`HTTP 429`) and honeypot trap verified on `POST /api/rsvp` and `POST /api/wishes`.
- [ ] Protected `/admin` and `/api/admin/*` endpoints reject missing/invalid secrets (`HTTP 401`) using timing-safe comparison and secure cookies.
- [ ] Security headers (`CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` / `frame-ancestors`, `Permissions-Policy`) verified on live server responses.
- [ ] `npm run lint`, `npm run typecheck` (`tsc --noEmit`), automated unit/integration/E2E test suites, and `npm run build` all pass cleanly with zero errors.
- [ ] Independent Sign-Off received from **Agent 12 (QA)**, **Agent 13 (Design Critic)**, and **Agent 14 (Security Reviewer)**.

---

## 3. Cross-Review Sign-Off

- **Agent 02 (Business Analyst — Author):** `APPROVED` — Every Epic (`E1`–`E12`) and cross-cutting NFR mapped to unambiguous, objective pass/fail verification criteria.
- **Agent 01 (Product Manager — Reviewer):** `APPROVED` — DoD criteria guarantee luxury launch quality across all 6 viewports and security/privacy bars.
- **Agent 03 (Market Research Analyst — Reviewer):** `APPROVED` — Vietnamese diacritic rendering, Zalo OG SSR, and autoplay compliance are enforced as strict non-negotiable launch gates.
