# User Personas & End-to-End User Journeys

> **Document ID:** `DOC-PH2-UJ-001`  
> **Phase:** Phase 2 — BA & Product Documentation  
> **Primary Author:** Agent 02 (Business Analyst)  
> **Co-Author / Reviewer:** Agent 01 (Product Manager), Agent 03 (Market Research Analyst)  
> **Status:** Approved  
> **Placeholder Note:** Persona names below are explicitly synthetic archetypes representing user segments—not real couple data.

---

## 1. Five Core User Personas

### Persona P1: The Modern Design-Conscious Couple (*"The Curators"*)
- **Archetype:** Urban Vietnamese or bilingual couple, ages 26–34 (e.g., Creative Lead & Software Engineer).
- **Goals:** Send an invitation that feels like an art book rather than a generic pink template; honor both `Nhà Trai` and `Nhà Gái` parents effortlessly; know exact banquet headcounts early; avoid embarrassing spam wishes or broken Zalo previews.
- **Frustrations:** Legacy Vietnamese wedding websites look cluttered, butcher Vietnamese serif diacritics, blast loud pop music in offices, and dump 50 photos into boring grids.
- **Key Touchpoints:** Config verification → Sending personalized `?guest=` links on Zalo → Reviewing RSVPs & approving wishes in Host Moderation view.

### Persona P2: The Tech-Savvy Friend Opening in Zalo (*"The Mobile Native"*)
- **Archetype:** Close friend or colleague, ages 23–35, using iPhone 15 or modern Android. Opens link directly inside a **Zalo chat or Messenger thread** while commuting or at their desk.
- **Goals:** Experience the aesthetic magic quickly, swipe through the couple's pre-wedding photoshoot, confirm RSVP in under 30 seconds without logging in, save the date to Google Calendar, and share excitement via a warm wish.
- **Frustrations:** Slow loading on 4G, awkward sudden music in an open office, edge-swipe accidentally closing Zalo WebView, scroll-trapping Google Maps iframes.
- **Key Touchpoints:** Zalo OG Preview Card → Wax-Seal Envelope → Multi-Mode Photo Gallery (Swipe/Polaroid/Film/Lightbox) → Quick RSVP + Wish → Add to Calendar.

### Persona P3: The Older Relative on Mobile (*"The Cherished Elder"*)
- **Archetype:** Aunt, uncle, or family elder, ages 58–75, using a mid-range Android smartphone with enlarged system fonts, receiving the link in a family Zalo group from the groom's/bride's parents.
- **Goals:** Immediately recognize whose wedding it is (`Con ông... bà...`), read the exact lunar & solar date, know which hall/floor to go to, confirm attendance easily, and copy the address for their son/daughter to book a Grab.
- **Frustrations:** Tiny faint grey cursive text that's impossible to read, confusing unskippable animations, ambiguous ceremonies (`Nhà Trai` vs `Nhà Gái`), cluttered UI with small buttons.
- **Key Touchpoints:** Clear Envelope Salutation & Large Tap Target → Formal Dual-Family Invitation → Crisp Schedule & Venue Card → Copy Address / Google Maps → Simple Large-Button RSVP.

### Persona P4: The Remote / Overseas Guest (*"The Warm Well-Wisher"*)
- **Archetype:** Childhood friend living abroad (`Việt Kiều` in Europe/US/Australia) or colleague unable to travel on the wedding weekend.
- **Goals:** Enjoy the couple's love story and full high-resolution photo gallery (pinch-zooming details!), see the countdown accurately converted to their local time, send a heartfelt public wish, and respectfully send a digital wedding gift (`mừng cưới` via VietQR / bank transfer) from afar.
- **Frustrations:** Countdown timers broken by hard-coded local browser time, guilt/friction when clicking "Unable to Attend", clumsy uncopyable bank account numbers inside images.
- **Key Touchpoints:** Editorial Hero & Love Story → Fullscreen Lightbox & 35mm Film Strip → Decline RSVP + Heartfelt Wish → Tasteful Gift Box Modal (Copy Account / Save VietQR).

### Persona P5: The Future Couple Admin / Studio Operator (*"The Host Moderator"*)
- **Archetype:** Couple host (post-launch) or boutique wedding planner managing invitation configuration and guest responses.
- **Goals:** Swap couple configuration cleanly without touching React components, review live attending headcounts split by event (`Nhà Trai` / `Nhà Gái`), spot dietary/accessibility notes, and moderate incoming Guestbook wishes before they go live.
- **Frustrations:** Public guestbook trolls/bots ruining the invitation page, duplicate RSVPs throwing off banquet table counts, brittle hard-coded templates.
- **Key Touchpoints:** Config Schema Setup → Protected Admin Moderation View (`/admin`) → Approve/Reject Wishes & Review RSVP Breakdown.

---

## 2. End-to-End User Journey Maps

### Journey 1: P2 (Zalo Mobile Friend) — Discovery → Unboxing → Immersion → RSVP

| Stage | Touchpoint | User Action | Emotion | System Response | Delight / Friction Mitigation |
|---|---|---|---|---|---|
| **1. Discovery** | Zalo Chat Thread | Sees link shared by couple (`/?guest=Quy+Khach&side=bride` — demo query param). | Curious, happy | SSR HTML serves bespoke `og:title`, `og:description`, and `1200×630` editorial `og:image`. | **Delight:** Rich luxury card stands out immediately in Zalo chat—no blank link preview. |
| **2. First Paint & Unboxing** | Zalo In-App WebView (`100dvh`) | Sees cotton-paper envelope addressed to *"Kính mời: [Guest Name]"* with embossed wax seal; checks subtle music toggle, taps seal. | Impressed, delighted | Instant shell paint (`LCP ≤ 2.5s`); smooth 1.5s flap open + card slide-up; user gesture unlocks gentle fade-in original instrumental music. | **Mitigation:** Zero unauthorized autoplay in office; "Skip" always visible; safe-area insets keep seal above Zalo bottom bar. |
| **3. Emotional Immersion** | Hero + Love Story | Scrolls vertically through editorial masthead and milestone chapters. | Warm, touched | Crisp Vietnamese serif diacritics, soft scroll reveals, continuous uninterrupted soundtrack. | **Mitigation:** Native vertical scroll (zero scroll-jacking); high contrast scrims over hero photo. |
| **4. Photo Exploration** | Multi-Mode Gallery | Swipes horizontally across Swipe Deck, toggles Polaroid Collage & 35mm Film Strip, taps `PHOTO 04` into Lightbox and pinch-zooms. | Engaged, admiring | Momentum swipe with left-edge buffer; adjacent images preloaded; crisp pinch-zoom & `04 / 12` counter. | **Mitigation:** Left-edge deadband prevents accidentally triggering Zalo back-navigation. |
| **5. Logistics & Action** | Formal Invite + Timeline + RSVP | Reviews Bride's Banquet time & Dress Code swatches; opens RSVP (name prefilled!), selects *Attending*, party size `2`, writes warm wish, taps Submit. | Confident, effortless | Zod validation + idempotent `POST /api/rsvp`; instant confirmation receipt (*"Đã ghi nhận tham dự — 2 khách"*); wish queued for moderation. | **Delight:** Zero login, `< 30s` completion, instant Add-to-Calendar CTA right on receipt. |
| **6. Wedding Day Return** | Zalo Link Re-open | Re-opens link inside taxi on wedding morning to find hall & map. | Hurried, focused | `sessionStorage` or quick skip bypasses envelope; Countdown shows *"Today is the Day"* with 1-tap Google Maps & Copy Address. | **Mitigation:** Zero scroll-trapping map iframe; 1-tap Copy Address ready for Grab. |

---

### Journey 2: P3 (Older Relative on Android) — Accessibility & Family Hospitality

| Stage | Touchpoint | User Action | Emotion | System Response | Delight / Friction Mitigation |
|---|---|---|---|---|---|
| **1. Opening** | Family Zalo Group | Taps link shared by groom's parents on budget Android with large system font. | Cautious | Fast progressive paint; large 44×44px+ wax-seal & clear *"Mở thiệp mời"* button. | **Mitigation:** Text never clips or overflows horizontally even with larger font scaling. |
| **2. Family Verification** | Formal Invitation | Reads *"Trân trọng kính mời"* and both families (`Ông / Bà Nhà Trai` & `Ông / Bà Nhà Gái`) plus solar & lunar dates. | Respected, proud | High-contrast espresso ink on warm ivory (`≥ 4.5:1`), crystal-clear Vietnamese diacritics (`ệ, ồ, ử, ắ`), unmistakable `Lễ Thành Hôn` details. | **Delight:** Dignified formal tone honors traditional family expectations. |
| **3. Navigation & Attendance** | Venue Card + RSVP | Taps *"Sao chép địa chỉ"* to send to child for ride-booking; selects *"Tham dự"* & `2` guests in clear radio buttons. | Relieved, comfortable | Toast confirms address copied; accessible form labels & `16px+` inputs prevent awkward screen zoom. | **Mitigation:** Clear error explanations in polite Vietnamese if name is accidentally left blank. |

---

### Journey 3: P4 (Remote / Overseas Guest) — Celebrating from Afar

| Stage | Touchpoint | User Action | Emotion | System Response | Delight / Friction Mitigation |
|---|---|---|---|---|---|
| **1. Timezone-Accurate Anticipation** | Countdown + Gallery | Opens link from overseas timezone; browses Storytelling & 35mm Film Strip photos in fullscreen. | Nostalgic, connected | Countdown computes exact hours remaining against `Asia/Ho_Chi_Minh` ceremony timestamp; high-res `AVIF/WebP` images load crisp. | **Mitigation:** No confusing timezone skew; smooth desktop keyboard navigation (`← / → / Esc`). |
| **2. Gracious Decline & Blessing** | RSVP + Guestbook | Selects *"Rất tiếc không thể tham dự"*; party size automatically hides/sets to `0`; writes a long heartfelt blessing. | Apologetic → Warm | Friendly non-judgmental confirmation (*"Cảm ơn tấm lòng của bạn"*); wish safely enters moderation queue. | **Delight:** Polite emotional copy makes declining feel warm rather than abrupt. |
| **3. Digital Hospitality** | Optional Gift Box Modal | Opens *"Hộp Mừng Cưới"* modal, selects Bride/Groom tab, copies account number or saves VietQR image. | Helpful, smooth | Clean modal with keyboard focus trap, 1-tap Copy Account Number with instant toast, and downloadable QR asset. | **Mitigation:** Tastefully tucked inside an optional modal—never looks transactional on the main invite page. |

---

### Journey 4: P1 & P5 (Couple / Host Moderator) — Configuration, Moderation & Headcount

| Stage | Touchpoint | User Action | Emotion | System Response | Delight / Friction Mitigation |
|---|---|---|---|---|---|
| **1. Configuration** | Centralized Wedding Config | Updates couple names, parents, ceremonies, photos, story chapters, music track, and feature flags (e.g., disables unused event). | Empowered, calm | Typed config loader validates schema; disabled modules disappear gracefully across UI & RSVP options. | **Mitigation:** Zero code edits to UI components; impossible to leave broken personal leftovers. |
| **2. Personalized Sharing** | Share / QR Helper | Generates `?guest=` links for VIP guests and copies default link for group chats; tests Zalo preview. | Confident, proud | SSR OG tags reflect updated couple metadata; QR downloads cleanly for optional print cards. | **Delight:** Consistent editorial presentation across print & digital. |
| **3. Live Moderation & Headcount** | Protected `/admin` Route | Authenticates with host moderation passcode; inspects live RSVP totals (Attending vs Declining, headcount per ceremony, dietary notes); reviews pending wishes and approves genuine blessings while rejecting a spam test. | Secure, reassured | Timing-safe auth verifies host; approved wishes immediately appear in public `GET /api/wishes`; private phones & dietary notes stay strictly inside `/admin`. | **Mitigation:** Complete peace of mind—public Guestbook remains pristine throughout the wedding season. |

---

## 3. Critical Interaction Sequence (Zalo WebView → Audio Unlock → RSVP & Moderation)

```mermaid
sequenceDiagram
    actor Guest as Guest (Zalo WebView)
    participant Page as Invitation SSR/Client
    participant Audio as Audio Controller
    participant API as Backend API (/api/rsvp, /api/wishes)
    participant DB as SQLite DB
    actor Host as Couple Host (/admin)

    Guest->>Page: Opens link /?guest=Demo+Guest
    Page-->>Guest: SSR HTML + OG Preview + Wax-Seal Envelope (Audio Silent)
    Guest->>Page: Taps Wax Seal (with Music Enabled)
    Page->>Audio: play() inside click gesture handler
    Audio-->>Guest: Gentle fade-in original instrumental MP3
    Page-->>Guest: Smooth 1.5s flap open -> Editorial Hero revealed

    Guest->>Page: Submits RSVP + Public Wish
    Page->>API: POST /api/rsvp (validated payload + idempotencyKey)
    API->>DB: Upsert RSVP + Insert Wish (status = 'pending')
    API-->>Page: 201 Created (Receipt summary, no PII leaked)
    Page-->>Guest: Confirmation Receipt ("Wish pending host review")

    Host->>API: Authenticates -> PATCH /api/admin/wishes/:id { status: 'approved' }
    API->>DB: Update Wish status = 'approved'
    Guest->>Page: Refreshes Guestbook
    Page->>API: GET /api/wishes?slug=...
    API-->>Page: Approved wishes only (sanitized, zero PII)
```

---

## 4. Cross-Review Sign-Off

- **Agent 02 (Business Analyst — Author):** `APPROVED` — All 5 multi-generational & operational personas and complete journeys verified against real Vietnamese & overseas wedding usage patterns.
- **Agent 01 (Product Manager — Reviewer):** `APPROVED` — Delight moments and friction mitigations align cleanly with our 12 MVP modules.
- **Agent 03 (Market Research Analyst — Reviewer):** `APPROVED` — Zalo WebView, audio politeness, elder readability, and remote VietQR journeys directly solve top competitor pain points.
