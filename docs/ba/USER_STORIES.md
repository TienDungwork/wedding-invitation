# Epics, Formal Use Cases & Prioritized User Stories

> **Document ID:** `DOC-PH2-US-001`  
> **Phase:** Phase 2 — BA & Product Documentation  
> **Primary Author:** Agent 02 (Business Analyst)  
> **Co-Author / Reviewer:** Agent 01 (Product Manager), Agent 03 (Market Research Analyst)  
> **Traceability:** Mapped 1:1 to `PRD.md` Modules (`E1`–`E12`), `SRS.md` (`FR-001`–`FR-052`), and `ACCEPTANCE_CRITERIA.md`  
> **Status:** Approved

---

## 1. Epic Overview (`E1`–`E12`)

| Epic ID | Epic Name | Mapped FRs | Mapped Use Case | Release |
|---|---|---|---|---|
| **E1** | Interactive Wax-Seal Envelope Opening | `FR-001`–`FR-005` | `UC-01` | Release 1.0 (MVP) |
| **E2** | Editorial Magazine Hero Section | `FR-006`–`FR-008` | `UC-02` | Release 1.0 (MVP) |
| **E3** | Our Love Story | `FR-009`–`FR-011` | `UC-03` | Release 1.0 (MVP) |
| **E4** | Multi-Mode Photo Gallery (`PHOTO 01`, `PHOTO 02`...) | `FR-012`–`FR-018` | `UC-04` | Release 1.0 (MVP) |
| **E5** | Formal Wedding Invitation | `FR-019`–`FR-022` | `UC-05` | Release 1.0 (MVP) |
| **E6** | Smart Wedding Countdown | `FR-023`–`FR-025` | `UC-06` | Release 1.0 (MVP) |
| **E7** | Wedding Events & Timeline | `FR-026`–`FR-028` | `UC-07` | Release 1.0 (MVP) |
| **E8** | Location & Navigation | `FR-029`–`FR-031` | `UC-08` | Release 1.0 (MVP) |
| **E9** | Live RSVP System | `FR-032`–`FR-037` | `UC-09` | Release 1.0 (MVP) |
| **E10** | Moderated Wishes Guestbook | `FR-038`–`FR-041` | `UC-10` | Release 1.0 (MVP) |
| **E11** | Copyright-Safe Background Music Player | `FR-042`–`FR-045` | `UC-11` | Release 1.0 (MVP) |
| **E12** | Curated Delightful Extras & Multi-Slug Configurability | `FR-046`–`FR-052` | `UC-12` | Release 1.0 (MVP) |

---

## 2. Formal Use Cases (`UC-01` to `UC-12`)

### UC-01: Open Personalized Wax-Seal Envelope (`E1`)
- **Actors:** Wedding Guest (Mobile / Desktop / Zalo WebView).
- **Preconditions:** Guest opens `/` or `/[slug]` (optionally with `?guest=...`); envelope has not yet been dismissed in current `sessionStorage` and `?open=1` is not set.
- **Main Flow:**
  1. System renders full-viewport (`100dvh`) cotton-paper envelope displaying monogram and sanitized guest salutation.
  2. Audio remains strictly muted/idle until interaction.
  3. Guest taps the embossed wax seal (or clicks "Mở thiệp / Open").
  4. If music toggle is enabled, system triggers `audio.play()` synchronously inside the tap gesture handler with gentle volume ramp-in.
  5. System animates flap fold and inner card reveal (1.2s–1.8s), records opened state in `sessionStorage`, and reveals the Editorial Hero.
- **Alternative Flows:**
  - *A1 (Skip):* Guest taps "Bỏ qua / Skip" → envelope dismisses immediately without waiting for full animation; music remains silent unless toggled on.
  - *A2 (Reduced Motion):* OS has `prefers-reduced-motion: reduce` → envelope dissolves cleanly in `≤ 250ms` with no 3D rotation.
  - *A3 (Replay):* Returning guest clicks "Mở lại phong bì" in footer → envelope overlay re-mounts cleanly.
- **Exception Flows:**
  - *E1 (Malicious `?guest=`):* Query string contains `<script>` or exceeds 60 chars → stripped/truncated safely and rendered as plain text (or fallback default salutation).
  - *E2 (OS Audio Rejection):* Browser rejects `.play()` → caught silently; player pill displays Paused state; envelope still opens uninterrupted.

### UC-02: Experience Editorial Magazine Hero (`E2`)
- **Actors:** Wedding Guest.
- **Preconditions:** Envelope opened or bypassed.
- **Main Flow:**
  1. System renders editorial Hero cover portrait with configured focal point and protective text scrim.
  2. System reveals couple display names, ceremony date (solar + optional lunar), location tagline, and poetic quote via GPU-composited fade/translate.
  3. Guest sees subtle scroll cue and scrolls naturally down the page.
- **Alternative Flows:**
  - *A1 (Reduced Motion / Slow Device):* Typography renders immediately visible with zero delay.
- **Exception Flows:**
  - *E1 (Hero Image Slow/Failed Load):* Warm editorial paper background + LQIP placeholder maintains readability and zero layout shift (`CLS < 0.05`).

### UC-03: Read Couple's Love Story (`E3`)
- **Actors:** Wedding Guest.
- **Preconditions:** `features.loveStoryEnabled === true` and `>= 1` milestones configured.
- **Main Flow:**
  1. Guest scrolls into Our Love Story chapter.
  2. System renders milestones chronologically (vertical timeline on mobile, balanced alternating editorial columns on desktop) with dates, stories, and photography.
- **Alternative Flows:**
  - *A1 (Disabled in Config):* Feature toggle disabled → section cleanly omitted with no broken nav links.
- **Exception Flows:**
  - *E1 (IntersectionObserver Unavailable):* Milestones remain visible at `opacity: 1` by default fallback.

### UC-04: Explore Multi-Mode Photo Gallery (`E4`)
- **Actors:** Wedding Guest (Touch Mobile / Desktop Keyboard & Mouse).
- **Preconditions:** Gallery configuration contains curated photo array (`PHOTO 01`, `PHOTO 02`...).
- **Main Flow:**
  1. Guest views gallery in default mode (e.g., Horizontal Swipe Deck) with active photo counter (`01 / N`).
  2. Guest switches seamlessly among **Horizontal Swipe Deck**, **Polaroid Collage**, **35mm Film Strip**, **Editorial Masonry**, and **Vertical Storytelling**.
  3. Guest swipes or drags horizontally across Swipe Deck / Film Strip; adjacent images preload smoothly.
  4. Guest taps any photo (`PHOTO 04`) to launch **Fullscreen Lightbox**.
  5. Inside Lightbox, guest pinch-zooms or uses `+`/`-` zoom controls, advances via swipe or `ArrowLeft`/`ArrowRight`, and closes via `Escape`, Close button, or swipe-down.
- **Alternative Flows:**
  - *A1 (Keyboard-Only User):* Tabs across mode buttons and photo triggers; operates Lightbox fully with keyboard (`Tab` focus trap, `ArrowLeft`/`ArrowRight`, `+`/`-`, `Escape`).
- **Exception Flows:**
  - *E1 (Left-Edge Swipe on Mobile):* Left-edge gesture margin prevents triggering Zalo/iOS browser back navigation.
  - *E2 (Single Image Fetch Failure):* Displays subtle framed fallback placeholder with caption intact; other gallery items unaffected.

### UC-05: Inspect Formal Multi-Ceremony Wedding Invitation (`E5`)
- **Actors:** Wedding Guest, Parents/Elders.
- **Preconditions:** Invitation configuration loaded; optional `?guest=` and `?side=groom|bride` parameters parsed.
- **Main Flow:**
  1. System displays formal Vietnamese/bilingual invitation header (*"Trân trọng kính mời"* + personalized guest name).
  2. System displays dual-family parent details (`Nhà Trai` & `Nhà Gái`) cleanly balanced.
  3. System renders enabled ceremonies (e.g., `Lễ Ăn Hỏi`, `Lễ Thành Hôn`, `Tiệc Cưới Nhà Trai`, `Tiệc Cưới Nhà Gái`), highlighting the guest's targeted `?side=` if provided.
  4. Guest inspects solar + lunar dates, venue summary, and inline dress code teaser.
- **Alternative Flows:**
  - *A1 (Single-Ceremony / Western Config):* Optional secondary ceremonies & dual-family labels disabled → renders refined unified single-event formal invitation card.
- **Exception Flows:**
  - *E1 (Invalid `?side=` value):* System ignores invalid value and shows all enabled public events in default configured order.

### UC-06: Track Smart Wedding Countdown (`E6`)
- **Actors:** Local & Overseas Wedding Guests.
- **Preconditions:** Ceremony ISO timestamp with IANA timezone offset configured.
- **Main Flow:**
  1. System computes delta between current UTC time and ceremony target timestamp.
  2. Displays `Days / Hours / Minutes / Seconds` in aligned `tabular-nums` typography.
- **Alternative Flows:**
  - *A1 (Wedding Day Window):* Current time falls within ceremony day window → switches automatically to *"Hôm nay là ngày chung đôi / Today is the Day"* with quick jump CTAs to Timeline & Venue Map.
  - *A2 (Post-Wedding):* Current time is past wedding end timestamp → switches automatically to *"Cảm ơn bạn đã chung vui / Happily Married"* elapsed keepsake banner.
- **Exception Flows:**
  - *E1 (SSR vs Client Clock Delta):* Countdown renders clean SSR-safe skeleton/initial tick and hydrates deterministically without React hydration warnings.

### UC-07: Review Multi-Venue Wedding Events & Timeline (`E7`)
- **Actors:** Wedding Guest.
- **Preconditions:** `1..N` wedding events with chronological steps configured.
- **Main Flow:**
  1. Guest selects an event tab/card (when multiple events exist).
  2. System displays hall/floor, solar/lunar date, and itinerary steps (`Đón khách`, `Lễ Thành Hôn`, `Khai tiệc`, `Chụp ảnh`, `Tiệc tối`).
  3. Guest clicks "Xem đường đi" or "Thêm vào lịch" directly from the event card.
- **Alternative Flows:**
  - *A1 (Single Event Config):* Tab bar hides automatically; itinerary displays directly without unnecessary chrome.
- **Exception Flows:**
  - *E1 (Empty Itinerary Array on an Event):* Displays event date, time, and venue cleanly without empty list gaps.

### UC-08: Navigate to Venue & Copy Address (`E8`)
- **Actors:** Wedding Guest (especially in Zalo WebView heading to venue).
- **Preconditions:** Venue address, coordinates/query, and parking/shuttle info configured.
- **Main Flow:**
  1. Guest reads venue name, hall/floor, complete street address, and parking/shuttle note.
  2. Guest taps **"Chỉ đường / Google Maps"** → opens universal HTTPS Google Maps navigation link.
  3. OR guest taps **"Sao chép địa chỉ / Copy Address"** → address copied to clipboard with accessible toast confirmation.
  4. Optionally, guest taps **"Xem bản đồ tương tác"** to activate live embedded map preview.
- **Alternative Flows:**
  - *A1 (Restricted Clipboard API in WebView):* System falls back to off-screen `<textarea>` + `document.execCommand('copy')` so Copy Address still succeeds.
- **Exception Flows:**
  - *E1 (Embedded Map Blocked by Offline/CSP):* Static editorial venue card + Copy Address + Google Maps link remain 100% functional.

### UC-09: Submit or Update Live RSVP (`E9`)
- **Actors:** Wedding Guest (Attending or Declining).
- **Preconditions:** Invitation active; backend SQLite API reachable.
- **Main Flow:**
  1. Guest enters/confirms Full Name (auto-prefilled if `?guest=` present), optional phone, Attendance (`Tham dự` / `Không thể tham dự`), selected ceremonies, party size (`1..maxGuestsPerRsvp`), optional wish, and optional dietary/accessibility notes.
  2. Guest clicks **"Gửi xác nhận / Submit RSVP"**.
  3. Client validates fields, disables button (loading spinner), and submits `POST /api/rsvp` with `idempotencyKey`.
  4. Server validates payload with Zod, checks honeypot & rate limit, persists RSVP in SQLite (and queues wish as `pending` if non-empty), and returns `201 Created` confirmation receipt (stripping private fields from any public payloads).
  5. UI renders Success Receipt with summary and Add-to-Calendar CTA.
- **Alternative Flows:**
  - *A1 (Declining):* Guest chooses "Rất tiếc không thể tham dự" → party size automatically hides/sets to `0`; warm non-judgmental receipt displayed.
  - *A2 (Intentional Update):* Guest clicks "Chỉnh sửa phản hồi" on receipt (or resubmits using edit token) → updates existing RSVP record without creating duplicate rows.
- **Exception Flows:**
  - *E1 (Validation Error):* Inline accessible error messages highlight missing/invalid fields (`aria-invalid="true"`, `aria-describedby`).
  - *E2 (Rapid Double-Click / Duplicate):* Button lock + `idempotencyKey` prevents duplicate inserts.
  - *E3 (Rate Limited — 429):* Friendly localized cooldown message displayed without clearing inputs.
  - *E4 (Offline / Server 500):* Error alert with Retry CTA; all typed fields preserved.

### UC-10: Browse & Moderate Guestbook Wishes (`E10`)
- **Actors:** Wedding Guest (Viewer/Contributor), Couple Host (Moderator).
- **Preconditions:** `features.guestbookEnabled === true`.
- **Main Flow (Guest):**
  1. Guest views Guestbook section; system fetches `GET /api/wishes?slug=...` returning **only `approved`** wishes.
  2. Guest submits a standalone wish via `POST /api/wishes`.
  3. Server validates, sanitizes, stores wish with `status = 'pending'`, and returns polite moderation notice.
- **Main Flow (Host Moderation):**
  4. Host navigates to `/admin`, enters server-configured admin secret.
  5. Host inspects live RSVP summary totals and pending/approved/rejected wishes.
  6. Host clicks **Approve** (`PATCH /api/admin/wishes/[id]`) → wish immediately becomes visible in public `GET /api/wishes`.
- **Alternative Flows:**
  - *A1 (Empty Guestbook):* Zero approved wishes → warm editorial Empty State card with prompt to leave the first blessing.
  - *A2 (Host Rejects Spam):* Host marks spam wish `rejected` → permanently hidden from public wall.
- **Exception Flows:**
  - *E1 (Unauthorized Admin Request):* Missing/invalid secret returns `HTTP 401` with timing-safe comparison and rate-limited login attempts.
  - *E2 (XSS Payload in Wish):* Escaped strictly on render; zero script execution.

### UC-11: Control Copyright-Safe Background Music (`E11`)
- **Actors:** Wedding Guest.
- **Preconditions:** Audio enabled in config with bundled original royalty-free MP3 (or configured host track).
- **Main Flow:**
  1. Guest unlocks playback via envelope tap OR taps Play on the floating minimalist pill.
  2. Pill displays track title and subtle equalizer animation; audio plays continuously while guest scrolls and switches gallery modes.
  3. Guest taps Pause → audio pauses cleanly and preference persists in `sessionStorage`.
- **Alternative Flows:**
  - *A1 (App Backgrounded / Screen Locked):* `visibilitychange` pauses playback automatically so audio never leaks during phone calls or app switching.
- **Exception Flows:**
  - *E1 (Audio File Load Error / Unsupported Codec):* Player fails silently without breaking UI, showing subtle unavailable tooltip on tap.

### UC-12: Use Curated Extras & Multi-Slug Routing (`E12`)
- **Actors:** Wedding Guest, Couple Host.
- **Preconditions:** Extras configured via feature flags; couple configs registered in centralized loader.
- **Main Flow:**
  1. Guest opens **Share / QR Code** dialog → copies link, triggers Web Share / Zalo / Facebook share, or downloads invitation QR code.
  2. Guest clicks **Add to Calendar** → downloads valid `.ics` or opens Google Calendar web intent.
  3. Guest opens optional **Gift Box (`Mừng Cưới`) Modal** → switches Bride/Groom tabs, copies bank account number with toast confirmation, or downloads VietQR image.
  4. Guest reviews **Dress Code Swatches**, copies **Wedding Hashtag**, and expands **FAQ Accordion** items.
  5. Visitor accesses `/[slug]` → loads corresponding configured wedding with dynamic SSR Open Graph metadata.
- **Alternative Flows:**
  - *A1 (Gift Box / FAQ Disabled):* Corresponding CTA/sections cleanly hidden.
- **Exception Flows:**
  - *E1 (Unknown `/[slug]`):* Returns `HTTP 404` with dignified editorial "Không tìm thấy thiệp mời" page and link back to `/`.

---

## 3. Prioritized User Stories (`US-001` to `US-048`)

| ID | Epic | Priority | Mapped FR | User Story (`As a ... I want ... So that ...`) |
|---|---|---|---|---|
| **US-001** | E1 | Must | FR-001 | As a **wedding guest**, I want to greet an interactive cotton-paper wax-seal envelope with the couple's monogram, so that opening the link feels like receiving a luxury print invitation. |
| **US-002** | E1 | Must | FR-002 | As a **personalized invitee**, I want to see my own name greeted respectfully on the envelope via `?guest=`, so that I feel personally honored and welcomed. |
| **US-003** | E1 | Must | FR-003 | As a **mobile guest**, I want tapping the wax seal to trigger a smooth flap-open and card reveal, so that entering the invitation feels ceremonial without lag. |
| **US-004** | E1 | Must | FR-004 | As a **returning guest checking directions on wedding day**, I want an instant Skip button and session bypass (plus a footer Replay option), so that I am never delayed by repeating the opening animation. |
| **US-005** | E1 | Must | FR-005 | As a **guest opening the link at work**, I want zero audio before I explicitly interact and a pre-open music toggle, so that I never suffer embarrassing loud autoplay in public. |
| **US-006** | E2 | Must | FR-006 | As a **wedding guest**, I want to see an editorial magazine-grade Hero with couple names, date, quote, and unobstructed cover portrait, so that the wedding's tone is set immediately. |
| **US-007** | E2 | Must | FR-007 | As a **motion-sensitive guest**, I want Hero typography reveals to respect `prefers-reduced-motion`, so that I can read comfortably without dizziness. |
| **US-008** | E2 | Should | FR-008 | As a **first-time mobile visitor**, I want a subtle scroll cue below the Hero, so that I immediately realize the full editorial story continues downward. |
| **US-009** | E3 | Must | FR-009 | As a **close friend or family member**, I want to read the couple's configurable Love Story milestones with curated photography, so that I feel emotionally connected to their journey. |
| **US-010** | E3 | Must | FR-010 | As a **desktop and mobile visitor**, I want the Love Story timeline to adapt cleanly to my viewport width, so that dates, text, and images never feel cramped or misaligned. |
| **US-011** | E3 | Must | FR-011 | As a **couple host**, I want to toggle the Love Story section off via configuration if desired, so that I can ship a shorter formal invitation cleanly. |
| **US-012** | E4 | Must | FR-012 | As a **guest browsing photography**, I want each image labeled cleanly (`PHOTO 01`, `PHOTO 02`...) with editorial captions and zero awkward face cropping, so that every shot looks magazine-curated. |
| **US-013** | E4 | Must | FR-013 | As a **wedding guest**, I want to switch effortlessly between Swipe Deck, Polaroid Collage, 35mm Film Strip, Masonry, Storytelling, and Fullscreen Lightbox, so that exploring the album feels tactile and memorable. |
| **US-014** | E4 | Must | FR-014 | As a **guest admiring photo details**, I want a Fullscreen Lightbox supporting pinch-to-zoom, zoom buttons, swipe-to-dismiss, and keyboard arrows/ESC, so that I can inspect outfits and candid moments comfortably on any device. |
| **US-015** | E4 | Must | FR-015 | As a **Zalo mobile user**, I want smooth 1-finger horizontal swiping on the Swipe Deck with a safe left-edge buffer, so that browsing photos never accidentally triggers Zalo's swipe-back exit. |
| **US-016** | E4 | Must | FR-016 | As a **design-loving guest**, I want a tactile Digital Polaroid Collage with subtle warm framing and captions, so that the album evokes an heirloom scrapbook. |
| **US-017** | E4 | Must | FR-017 | As a **photography enthusiast**, I want a 35mm Film Strip browsing mode with analog frame numbers, so that the pre-wedding shoot feels cinematic and timeless. |
| **US-018** | E4 | Must | FR-018 | As a **guest on 4G mobile data**, I want gallery photos to lazy-load with blur placeholders and preload adjacent Lightbox plates, so that the site loads fast while swiping feels instantaneous. |
| **US-019** | E5 | Must | FR-019 | As a **Vietnamese guest**, I want to read a formal *"Trân trọng kính mời"* invitation bearing my sanitized `?guest=` name in crisp Vietnamese typography, so that every stacked diacritic renders elegantly. |
| **US-020** | E5 | Must | FR-020 | As a **parent (`Nhà Trai` / `Nhà Gái`)**, I want both families' parent names and honorifics presented respectfully side-by-side (or stacked cleanly on small phones), so that family etiquette is upheld. |
| **US-021** | E5 | Must | FR-021 | As a **couple hosting multi-ceremony Vietnamese weddings**, I want configurable toggles for `Lễ Ăn Hỏi`, `Lễ Vu Quy`, `Lễ Thành Hôn`, `Tiệc Cưới Nhà Trai`, and `Tiệc Cưới Nhà Gái` plus `?side=` filtering, so that each guest sees the exact ceremonies relevant to them. |
| **US-022** | E5 | Must | FR-022 | As an **elder relative**, I want both solar and lunar ceremony dates (`Âm lịch`) clearly shown at readable contrast and font size, so that I immediately confirm the exact wedding date. |
| **US-023** | E6 | Must | FR-023 | As an **overseas guest**, I want the Wedding Countdown anchored to the ceremony's real IANA timezone, so that I know the exact hours remaining regardless of my local time zone. |
| **US-024** | E6 | Must | FR-024 | As a **reader**, I want countdown numerals aligned with `tabular-nums` and calm animation, so that ticking seconds never visually bounce or cause page jitter. |
| **US-025** | E6 | Must | FR-025 | As a **guest visiting on or after the wedding day**, I want the countdown to transition automatically into *"Today is the Day"* and *"Happily Married / Post-Wedding"* states, so that the site remains timeless instead of frozen at `00:00:00:00`. |
| **US-026** | E7 | Must | FR-026 | As a **multi-venue guest**, I want clean tabs/cards per ceremony showing hall, floor (`Sảnh / Tầng`), and time, so that I never arrive at the wrong banquet room. |
| **US-027** | E7 | Must | FR-027 | As an **attending guest**, I want to view the event's structured itinerary (`Đón khách`, `Lễ Thành Hôn`, `Khai tiệc`, `Chụp ảnh`, `Tiệc tối`), so that I can plan my arrival and attire appropriately. |
| **US-028** | E7 | Must | FR-028 | As a **busy guest**, I want quick Map and Calendar buttons right inside each event card, so that I can save logistics in one tap. |
| **US-029** | E8 | Must | FR-029 | As a **guest traveling by car or taxi**, I want structured venue addresses plus parking/shuttle tips in one editorial card, so that arrival is stress-free. |
| **US-030** | E8 | Must | FR-030 | As a **mobile browser user**, I want a non-scroll-trapping map preview that only activates panning when I tap it, so that scrolling down the invitation never gets stuck inside a map iframe. |
| **US-031** | E8 | Must | FR-031 | As a **Zalo WebView user booking a Grab**, I want one-tap "Open Google Maps" AND one-tap "Copy Address" with confirmation toast, so that I can navigate or paste into ride-hailing apps effortlessly. |
| **US-032** | E9 | Must | FR-032 | As a **wedding guest**, I want to confirm my RSVP (name, optional phone, attending/declining, event selection, party size up to configurable cap, wish, dietary/accessibility notes) without creating an account, so that responding takes under 30 seconds. |
| **US-033** | E9 | Must | FR-033 | As a **couple host**, I want every RSVP validated server-side and saved reliably in a database scoped by wedding slug, so that no guest response is ever lost. |
| **US-034** | E9 | Must | FR-034 | As a **couple host**, I want rapid double-clicks, duplicate resubmissions, and automated bot floods blocked cleanly, so that my banquet guest count stays 100% accurate. |
| **US-035** | E9 | Must | FR-035 | As a **guest on flaky 4G**, I want clear loading, confirmation receipt, edit-RSVP, and non-destructive retry error states, so that I always know whether my RSVP succeeded without re-typing everything. |
| **US-036** | E9 | Must | FR-036 | As a **guest submitting an RSVP**, I want my optional wish automatically queued for the Guestbook without exposing my phone number or dietary notes, so that my privacy is respected. |
| **US-037** | E9 | Must | FR-037 | As a **privacy-conscious guest**, I want assurance that my phone number and special dietary/accessibility notes are never returned by public endpoints, so that my personal details stay confidential between me and the couple. |
| **US-038** | E10 | Must | FR-038 | As a **guest reading wishes**, I want to browse approved heartfelt wishes (or see a warm empty state if none exist yet), so that I can share in the couple's joy. |
| **US-039** | E10 | Must | FR-039 | As a **remote friend unable to attend**, I want to submit a standalone blessing to the Guestbook easily, so that the couple still receives my warm wishes. |
| **US-040** | E10 | Must | FR-040 | As a **couple host**, I want new wishes held in a `pending` moderation queue until I approve them, so that spam or inappropriate comments never appear publicly on our wedding page. |
| **US-041** | E10 | Must | FR-041 | As a **couple host**, I want a password/token-protected `/admin` moderation view showing live RSVP headcount summaries and one-click Approve/Reject controls for wishes, so that I can manage responses safely from phone or desktop. |
| **US-042** | E11 | Must | FR-042 | As a **guest exploring the site**, I want an unobtrusive floating music pill showing Play/Pause, track title, and gentle animated playback state, so that I always feel in control of sound. |
| **US-043** | E11 | Must | FR-043 | As a **guest scrolling through sections**, I want background music to play smoothly across sections and remember my mute/play preference during my session, so that the atmosphere stays uninterrupted. |
| **US-044** | E11 | Must | FR-044 | As a **mobile guest**, I want music to pause automatically when I switch away from Zalo or lock my screen, so that audio never keeps playing unexpectedly in the background. |
| **US-045** | E11 | Must | FR-045 | As a **platform operator**, I want a bundled 100% original royalty-free instrumental MP3 (plus config support for custom licensed tracks), so that the invitation has zero copyright exposure or dead links. |
| **US-046** | E12 | Must | FR-046 | As a **couple or guest sharing the invitation**, I want a downloadable invitation QR code, one-tap Copy Link / Zalo / Facebook / Web Share controls, and rich SSR Open Graph previews, so that sharing looks refined everywhere. |
| **US-047** | E12 | Must | FR-047 | As an **organized guest**, I want both `.ics` Calendar download and a Zalo-friendly Google Calendar link, so that the wedding date lands accurately in my phone calendar. |
| **US-048** | E12 | Must | FR-048–052 | As a **remote or attending guest**, I want an optional tasteful Gift Box / VietQR modal (with Copy Account & Save QR), Dress Code color swatches, copyable Wedding Hashtag, collapsible FAQ, and reliable `/[slug]` multi-invitation routing (with clean 404 fallback), so that every practical detail is effortlessly at hand. |

---

## 4. Cross-Review Sign-Off

- **Agent 02 (Business Analyst — Author):** `APPROVED` — All 12 Epics, 12 formal Use Cases, and 48 User Stories mapped end-to-end with zero orphaned requirements.
- **Agent 01 (Product Manager — Reviewer):** `APPROVED` — MoSCoW prioritization ensures all core MVP features are Must-have with clean scope integrity.
- **Agent 03 (Market Research Analyst — Reviewer):** `APPROVED` — Stories preserve strong emotional craftsmanship alongside local Zalo & Vietnamese etiquette realities.
