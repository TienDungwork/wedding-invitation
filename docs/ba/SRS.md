# Software Requirements Specification (SRS)

> **Document ID:** `DOC-PH2-SRS-001`  
> **Phase:** Phase 2 — BA & Product Documentation  
> **Primary Author:** Agent 02 (Business Analyst)  
> **Co-Author / Reviewer:** Agent 01 (Product Manager), Agent 03 (Market Research Analyst)  
> **Upstream Reference:** [PRD.md](./PRD.md), [BRD.md](./BRD.md)  
> **Status:** Approved — Contract for Phase 3 (Design) & Phase 4 (Architecture)

---

## 1. Purpose & System Overview

This specification defines the **verifiable Functional Requirements (`FR-001`–`FR-052`)**, **Non-Functional Requirements (`NFR-*`)**, and **Edge Case / Exception Handling Rules** for the configurable luxury digital wedding invitation platform. Every requirement maps directly to the 12 MVP Epics (`E1`–`E12`) and is testable via automated verification and multi-viewport QA.

---

## 2. Functional Requirements (`FR-001` to `FR-052`)

### 2.1 Epic E1 — Interactive Wax-Seal Envelope Opening
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-001** | The system SHALL render a full-viewport (`100dvh`, safe-area aware) interactive wax-seal envelope gate on initial invitation entry, displaying the couple's configurable monogram, subtle paper texture, and optional envelope liner. | Must |
| **FR-002** | The system SHALL parse and strictly sanitize the optional `?guest=` query parameter to display a personalized guest greeting (e.g., `Kính mời: [Sanitized Guest Name]`) on the envelope face, falling back to a configurable default salutation when absent or invalid. | Must |
| **FR-003** | Tapping or activating (Enter/Space) the wax seal or primary "Mở thiệp / Open" button SHALL trigger a smooth 1.2s–1.8s flap-open and card-reveal transition leading into the Editorial Hero section. | Must |
| **FR-004** | The envelope view SHALL provide an accessible, immediately usable **"Bỏ qua / Skip"** action and remember opened state in `sessionStorage` (and respect `?open=1`), preventing returning guests in the same session from being forced through the animation again; a footer **"Mở lại phong bì / Replay Envelope"** trigger SHALL allow re-experiencing it on demand. | Must |
| **FR-005** | The envelope gate SHALL include an explicit opt-in/opt-out audio toggle (defaulting to enabling polite fade-in audio *upon the wax-seal tap gesture*, never before) and SHALL NEVER initiate unmuted audio playback prior to a user gesture. | Must |

### 2.2 Epic E2 — Editorial Magazine Hero Section
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-006** | The system SHALL render an editorial magazine-style Hero displaying the configured cover portrait with focal-point alignment (`object-position`), subtle contrast scrim, configurable couple names, primary ceremony date (solar + optional lunar), venue city/location tagline, and opening quote. | Must |
| **FR-007** | Hero typography SHALL execute a staged GPU-composited reveal (`opacity`, `transform`) upon envelope completion and render immediately visible without animation delay when `prefers-reduced-motion: reduce` is enabled. | Must |
| **FR-008** | The Hero SHALL include a clear visual scroll indicator guiding users naturally into the invitation narrative without obstructing faces or primary text on 360px–390px viewports. | Should |

### 2.3 Epic E3 — Our Love Story
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-009** | The system SHALL render configurable love story milestones (supporting `2..N` chapters such as First Meeting, First Date, Proposal, Wedding), each with date/year label, chapter title, editorial narrative copy, and curated photograph. | Must |
| **FR-010** | The Love Story layout SHALL adapt cleanly from a refined vertical editorial timeline on mobile (`< 768px`) to a balanced alternating or horizontal-accented editorial layout on tablet/desktop (`≥ 768px`). | Must |
| **FR-011** | When `features.loveStoryEnabled` is set to `false` or the milestone array is empty in configuration, the system SHALL cleanly omit the Love Story section and its navigation anchor without layout gaps. | Must |

### 2.4 Epic E4 — Multi-Mode Photo Gallery (`PHOTO 01`, `PHOTO 02`...)
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-012** | Each gallery photo SHALL be configured with a sequential index label (`PHOTO 01`, `PHOTO 02`...), image asset, `alt` text, optional caption & location/date tag, natural dimensions/aspect ratio, focal point, and LQIP blur placeholder. | Must |
| **FR-013** | The system SHALL provide an intuitive mode selector allowing guests to view the curated gallery in **five embedded layout modes**: (1) **Horizontal Swipe Deck**, (2) **Digital Polaroid Collage**, (3) **35mm Film Strip**, (4) **Editorial Masonry Gallery**, and (5) **Vertical Photo Storytelling**, plus tapping any image opens (6) **Fullscreen Lightbox**. | Must |
| **FR-014** | The **Fullscreen Lightbox** SHALL support pinch-to-zoom on touchscreens, explicit zoom in/out (`1x`–`3x`) & reset controls, swipe left/right navigation, swipe-down-to-dismiss, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`, `+`/`-`), focus trapping, active counter (`03 / 12`), and caption display. | Must |
| **FR-015** | The **Horizontal Swipe Deck** SHALL support smooth one-finger mobile touch swipe and desktop mouse drag + previous/next button navigation, displaying a subtle next-card edge peek and respecting a left-edge gesture buffer so iOS/Zalo back-swipe navigation is not inadvertently triggered. | Must |
| **FR-016** | The **Digital Polaroid Collage** SHALL present tactile framed prints with subtle responsive micro-tilts (disabled under reduced motion), legible captions, and clear active-card elevation on focus/tap without overflowing viewport width. | Must |
| **FR-017** | The **35mm Film Strip** SHALL display a continuous horizontally scrollable/draggable film-frame sequence with archival frame numbering (`01A`, `02A`...) and click-to-open Lightbox integration. | Must |
| **FR-018** | The gallery SHALL enforce below-the-fold lazy loading, responsive image sizing (`AVIF`/`WebP`), adjacent-image (`index - 1`, `index + 1`) preloading while browsing Lightbox/Swipe Deck, and a persistent active photo index counter. | Must |

### 2.5 Epic E5 — Formal Wedding Invitation
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-019** | The system SHALL render the formal invitation card ("Trân trọng kính mời" / configurable localized heading) featuring the sanitized personalized guest name (when `?guest=` is supplied) or dignified default salutation. | Must |
| **FR-020** | The system SHALL support configurable **Dual-Family Representation** (`Nhà Trai` & `Nhà Gái` parent honorifics, names, and family provenance) with balanced two-column/stacked editorial typography, gracefully adapting if only a single-header Western format is configured. | Must |
| **FR-021** | The system SHALL support configurable **Multi-Event Toggles** (`Lễ Ăn Hỏi`, `Lễ Vu Quy`, `Lễ Thành Hôn`, `Tiệc Cưới Nhà Trai`, `Tiệc Cưới Nhà Gái`, or custom event labels) and optional `?side=groom` / `?side=bride` filtering/highlighting so guests see ceremonies relevant to their invitation side first. | Must |
| **FR-022** | The Formal Invitation section SHALL display primary ceremony date (solar + optional lunar calendar string), time, venue summary, and quick link to the Dress Code & RSVP sections. | Must |

### 2.6 Epic E6 — Smart Wedding Countdown
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-023** | The system SHALL calculate and display remaining time (`Days / Ngày`, `Hours / Giờ`, `Minutes / Phút`, `Seconds / Giây`) anchored strictly to the configured ceremony ISO-8601 timestamp with IANA timezone offset (e.g., `Asia/Ho_Chi_Minh`). | Must |
| **FR-024** | Countdown digits SHALL use `font-variant-numeric: tabular-nums` and subtle editorial tick animation (static clean update under reduced motion) without causing horizontal text jitter or hydration mismatch warnings between SSR and client mount. | Must |
| **FR-025** | The countdown SHALL automatically transition across three lifecycle states: (1) **Pre-Wedding** live countdown; (2) **Wedding Day** ("Hôm nay là ngày chung đôi / Today is the Day" with quick schedule/map CTAs); and (3) **Post-Wedding** ("Cảm ơn bạn đã chung vui / Happily Married" archival milestone view). | Must |

### 2.7 Epic E7 — Wedding Events & Timeline
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-026** | The system SHALL display all enabled wedding events (`1..N`) with venue name, hall/floor (`Sảnh / Tầng`), solar/lunar date, and event-specific itinerary tabs or grouped sections. | Must |
| **FR-027** | Each event SHALL render a structured chronological micro-timeline (configurable steps such as `Đón khách`, `Lễ Thành Hôn`, `Khai tiệc`, `Chụp ảnh`, `Tiệc tối`) with time stamp, activity title, and concise description. | Must |
| **FR-028** | Each event card SHALL expose direct actions to jump to its Location/Navigation card and add that specific event to the guest's calendar. | Must |

### 2.8 Epic E8 — Location & Navigation
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-029** | For each active venue, the system SHALL render an editorial venue card displaying venue name, hall/floor, complete structured address, and configurable **Parking / Valet / Shuttle** guidance. | Must |
| **FR-030** | The system SHALL display a non-scroll-trapping map preview card that requires explicit guest interaction ("Xem bản đồ tương tác / Load Interactive Map") before activating embedded map panning, preventing accidental mobile scroll hijacking. | Must |
| **FR-031** | The system SHALL provide a one-tap **"Chỉ đường / Open Google Maps"** universal HTTPS deep link (reliable inside Zalo WebView) AND a one-tap **"Sao chép địa chỉ / Copy Address"** button with accessible clipboard confirmation toast (and fallback copy support when `navigator.clipboard` is restricted). | Must |

### 2.9 Epic E9 — Live RSVP System
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-032** | The system SHALL expose a zero-login RSVP form capturing: `fullName` (required, 2–100 chars, prefilled if `?guest=` present), `phone` (optional, validated format, stored privately), `attendance` (`attending` | `declining`), `selectedEvents` (array of enabled event IDs when multi-event is active), `partySize` (`0` when declining; `1..maxGuestsPerRsvp` when attending), `wish` (optional public guestbook wish), and `dietaryOrAccessNotes` (optional, private). | Must |
| **FR-033** | Submitting the RSVP form SHALL call a server-side API (`POST /api/rsvp`) validated via strict schema (Zod), persisting the record into a real relational database (SQLite in MVP) partitioned by `weddingSlug`. | Must |
| **FR-034** | The RSVP API SHALL enforce duplicate & spam protection via: (a) client-side submit lock during inflight request, (b) server-side idempotency / duplicate-submission detection (allowing intentional update of an existing RSVP by matching token/normalized key without inflating total headcount), (c) hidden honeypot trap field, and (d) sliding-window rate limiting returning `HTTP 429` with friendly retry guidance. | Must |
| **FR-035** | The RSVP UI SHALL explicitly implement and style all interaction states: `Idle`, `Client/Server Field Validation Error`, `Loading/Submitting`, `Success Confirmation Receipt` (showing submitted summary + "Chỉnh sửa phản hồi / Update RSVP" option), `Rate-Limited`, and `Network/Server Error` with non-destructive retry (form values preserved). | Must |
| **FR-036** | When a guest submits a non-empty `wish` along with their RSVP (and Guestbook is enabled), the server SHALL atomically record the wish into the Guestbook moderation queue (`pending` status by default) without leaking private fields (`phone`, `dietaryOrAccessNotes`). | Must |
| **FR-037** | Public GET APIs SHALL NEVER expose guest phone numbers, private dietary notes, IP addresses, or raw moderation metadata. | Must |

### 2.10 Epic E10 — Moderated Wishes Guestbook
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-038** | When `features.guestbookEnabled` is `true`, the system SHALL fetch (`GET /api/wishes?slug=...`) and display **only `approved`** wishes sorted newest-first with pagination or "Xem thêm / Load More", rendering a graceful dignified Empty State when zero approved wishes exist. | Must |
| **FR-039** | Guests SHALL be able to submit standalone wishes via `POST /api/wishes` (`authorName`, `message`, optional `relationshipTag`) subject to the same strict validation, XSS escaping, honeypot, and rate-limiting controls as RSVP. | Must |
| **FR-040** | Newly submitted wishes SHALL enter `status = 'pending'` by default (configurable per wedding) and SHALL NOT appear in the public Guestbook response until approved by an authenticated host; the guest receives immediate polite feedback explaining moderation review. | Must |
| **FR-041** | The system SHALL provide a protected host moderation interface/API (`/admin` + `/api/admin/wishes` & `/api/admin/rsvps`) authenticated via server-side environment secret (timing-safe comparison + `HttpOnly` secure session cookie or Bearer header) enabling hosts to inspect RSVP totals/records and approve, reject, or unpublish wishes. | Must |

### 2.11 Epic E11 — Copyright-Safe Background Music Player
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-042** | The system SHALL render a minimalist floating audio pill anchored safely inside viewport insets, displaying play/pause control (≥ 44×44px), current track title, and a subtle playback indicator animation (static indicator under `prefers-reduced-motion`). | Must |
| **FR-043** | Audio playback SHALL strictly originate from a direct user gesture (wax-seal tap with music enabled, or tapping the floating Play control), smoothly ramping volume in and persisting user preference in `sessionStorage` across section navigation without resetting track position. | Must |
| **FR-044** | Audio playback SHALL automatically pause when `document.visibilityState === 'hidden'` (tab switched, Zalo minimized, phone screen locked) and gracefully handle browser decoding or playback rejection without uncaught console exceptions. | Must |
| **FR-045** | The platform SHALL bundle a **100% original royalty-free instrumental MP3** encoded cleanly for lightweight web streaming, lazy-loaded upon interaction (0 KB impact on initial paint), and configurable to swap in a host-supplied audio path via wedding config. | Must |

### 2.12 Epic E12 — Curated Delightful Extras & Multi-Slug Configurability
| ID | Requirement Description | Priority |
|---|---|---|
| **FR-046** | **Invitation QR Code & Social Share:** Generate a crisp SVG/Canvas QR code for the invitation URL (with downloadable image option) alongside one-tap Share actions (native Web Share API, Copy Link with toast, Facebook share intent, and Zalo-friendly share link helper). | Must |
| **FR-047** | **Add to Calendar:** Generate and offer a valid RFC 5545 `.ics` file for each ceremony PLUS a WebView-safe Google Calendar web link containing ceremony title, timezone-correct start/end times, venue address, and invitation URL. | Must |
| **FR-048** | **Wedding Hashtag:** Display the configurable wedding hashtag (`#[Hashtag]`) with one-tap clipboard copy and confirmation toast. | Should |
| **FR-049** | **Tasteful Gift Box / VietQR `Mừng Cưới` Modal:** When `features.giftBoxEnabled` is `true`, expose an understated trigger opening an accessible modal displaying configurable Groom/Bride account details, scannable VietQR graphic (demo placeholder in default config), **One-Tap Copy Account Number**, and **Download/Save QR Image** button for Zalo banking workflows. | Must |
| **FR-050** | **Dress Code Guide & Collapsible FAQ:** Render visual Dress Code color swatches (hex circle + label + brief attire note) and an accessible collapsible FAQ accordion (`aria-expanded`, keyboard operable) driven completely from config. | Must |
| **FR-051** | **Config-Driven Multi-Slug Routing:** Support both root `/` (resolving to default configured wedding slug) and dynamic `/[slug]` routes resolving configured weddings via a centralized typed loader, displaying a dignified editorial 404 keepsake page when an unknown slug is requested. | Must |
| **FR-052** | **SSR Open Graph & Zalo Link Preview:** Server-render dynamic `<title>`, `meta description`, `og:title`, `og:description`, `og:image`, `og:type`, Twitter card tags, and configurable `robots` (`noindex, nofollow` default for private ceremonies) so Zalo and Facebook crawlers render rich luxury cards without JS execution. | Must |

---

## 3. Non-Functional Requirements (`NFR-*`)

| NFR ID | Category | Measurable Technical Specification |
|---|---|---|
| **NFR-PERF-01** | Performance | Mobile LCP `≤ 2.5s` on Slow 4G throttling; CLS `< 0.05`; INP `< 200ms`; TBT `< 200ms`. |
| **NFR-PERF-02** | Asset Optimization | All photography served via responsive `next/image` (`AVIF`/`WebP`), explicit width/height/aspect ratios, blur placeholders, lazy-loaded below fold; audio lazy-fetched post-gesture. |
| **NFR-PERF-03** | Font Loading | Subsetted WOFF2 webfonts (`latin` + `vietnamese`, `font-display: swap`) with verified Vietnamese stacked diacritic coverage (`U+1E00–U+1EFF`) and zero FOIT blank text blocks. |
| **NFR-RESP-01** | Responsiveness | Zero horizontal page overflow (`scrollWidth <= innerWidth`) across target viewports: `360px` (Android compact), `375px` (iPhone SE), `390px` (iPhone 15), `412px` (Android large), `768px` (iPad), `1280px` & `1440px` (Desktop). |
| **NFR-RESP-02** | Viewport & Safe Area | Full-screen overlays (envelope, lightbox, modals) MUST use `100dvh` with `100vh` fallback and `env(safe-area-inset-*)` padding for iOS notch/home indicator and Zalo WebView bottom bars. |
| **NFR-A11Y-01** | WCAG 2.1 AA Contrast | Text contrast `≥ 4.5:1` for normal copy (`< 18px` bold / `< 24px`) and `≥ 3.0:1` for large headings and interactive UI icons, including text over imagery via gradient scrims. |
| **NFR-A11Y-02** | Assistive Tech & Keyboard | Full keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, Arrow keys in gallery/tabs/accordion), visible focus rings, proper heading hierarchy (`h1`→`h3`), `aria-live="polite"` status announcements, minimum `16px` body/input font size (prevents iOS auto-zoom), minimum `44×44px` mobile touch targets. |
| **NFR-A11Y-03** | Motion Dignity | Strictly honor `@media (prefers-reduced-motion: reduce)` across envelope animation, hero reveal, scroll transitions, Polaroid tilts, countdown ticks, and audio visualizer. |
| **NFR-SEC-01** | Input Validation & XSS | Strict Zod validation on client & server; zero `dangerouslySetInnerHTML` with user/URL data; length-capped, character-sanitized `?guest=` parameter; parameterized SQL queries (zero string-interpolated SQL). |
| **NFR-SEC-02** | Spam, Rate Limit & Headers | Honeypot trap + sliding-window rate limits on `POST /api/rsvp` & `POST /api/wishes`; security headers enforced (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options` / `frame-ancestors`, `Permissions-Policy`). |
| **NFR-SEC-03** | Admin & PII Protection | Protected host moderation routes require server-verified credentials (timing-safe secret check, `HttpOnly`, `SameSite=Lax`, `Secure` in prod); public endpoints strip phone numbers, dietary notes, and unapproved wishes. |
| **NFR-SEO-01** | Social Crawlers & Privacy | Complete SSR Open Graph tags for Zalo/Facebook/Messenger previews; configurable `noindex, nofollow` robots header/meta to protect couple privacy from search engines. |
| **NFR-CONFIG-01** | Decoupled Configurability | Zero personal names, real wedding dates, venues, or bank numbers hardcoded in source code; centralized typed schema validated at load time with feature flags for every optional section. |
| **NFR-REL-01** | Reliability & Graceful Degradation | SQLite WAL mode with safe concurrent reads/writes and automatic schema bootstrap; invitation remains completely readable even if audio fails, animations degrade, or API is temporarily offline. |

---

## 4. Edge Case & Exception Handling Matrix

| # | Edge Case / Failure Scenario | Trigger / Context | Required System Behavior |
|---|---|---|---|
| **EC-01** | **Zalo / Facebook / Messenger In-App WebView Quirks** | Guest taps shared link inside Zalo or Messenger on iOS/Android. | Serve complete SSR OG tags in HTML; size envelope & modals with `100dvh` + safe-area insets; use universal HTTPS links (`https://maps.google.com/...`, Google Calendar web link) alongside `.ics`; provide both Copy Account and Save QR image in Gift modal; gracefully fallback clipboard copy via temporary textarea if `navigator.clipboard` is unavailable. |
| **EC-02** | **iOS Safari `100dvh` Resize & Audio Autoplay Lock** | Safari toolbar collapses on scroll or iOS blocks `<audio>.play()`. | Never rely on fixed `100vh` for sticky/envelope CTAs; trigger `.play()` strictly inside the wax-seal tap / Play button event handler; wrap `.play()` in `try/catch` (`NotAllowedError`) and revert pill gracefully to `Paused` state with zero uncaught errors. |
| **EC-03** | **Slow 3G / 4G Image Loading** | Guest opens invitation over weak rural or venue cellar reception. | Render editorial typography & envelope shell immediately (`< 1.5s`); display smooth warm-toned LQIP blur placeholders inside fixed aspect-ratio containers (`CLS = 0`); prioritize Hero & Envelope assets while lazy-loading Gallery & Story plates; show clean error fallback tile if an image fails to load. |
| **EC-04** | **JavaScript / Animation Failure Graceful Readability** | Reduced-performance WebView, script delay, or interrupted Framer Motion mount. | Critical content (Hero, Invitation, Schedule, Address, Gallery images) MUST NEVER remain permanently trapped at `opacity: 0` if scroll observer fails; SSR renders meaningful semantic HTML with safe visible defaults or short animation fail-safe timeouts. |
| **EC-05** | **`prefers-reduced-motion: reduce` Enabled** | Guest has OS-level motion reduction enabled (accessibility/vestibular sensitivity). | Bypass 3D envelope rotation and scroll parallax in favor of brief opacity fade (`≤ 250ms`) or instant reveal; remove Polaroid tilts/bounce; replace equalizer bars with calm static music-playing badge. |
| **EC-06** | **Duplicate RSVP Resubmission** | Guest double-taps "Gửi xác nhận" on slow 4G OR returns 3 days later to change party size from 2 to 3. | Disable button immediately during inflight submit; attach client-generated `idempotencyKey`; if matching guest/edit token resubmits, cleanly update existing RSVP record (returning updated receipt) instead of inserting duplicate rows that inflate headcount. |
| **EC-07** | **Honeypot or Rate-Limit Triggered** | Automated bot fills hidden field OR rapid burst exceeds per-IP limit (e.g., >5 RSVPs / 10 mins). | Honeypot trigger silently rejects persistence (returning benign 200/202 or 400 without writing to DB) to avoid tipping off bots; rate limit returns `HTTP 429` with `Retry-After` and localized friendly message (*"Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút"*). |
| **EC-08** | **Empty Guestbook State** | Newly launched invitation or all wishes currently pending moderation. | Render a warm, editorial empty state card (*"Hãy là người đầu tiên gửi lời chúc phúc tới đôi uyên ương..."*) with direct button to open the Wish form—never a broken blank box or raw "No rows found". |
| **EC-09** | **Post-Wedding Countdown Rollover** | Current time passes wedding ceremony start/end timestamp. | Automatically switch from countdown digits to **Wedding Day Live Banner** during ceremony window, then to **Post-Wedding Keepsake State** (*"Cảm ơn bạn đã chung vui"* + days married) without requiring manual redeployment. |
| **EC-10** | **Invalid / Malicious `?guest=` XSS Attempt** | Tampered link such as `?guest=<script>alert(1)</script>` or 500-character spam payload. | Strip/reject HTML tags and control characters, normalize whitespace, cap length at `60` characters, render strictly via React escaped text nodes (never raw HTML), and fall back to default salutation if sanitized result is empty. |
| **EC-11** | **Optional Events or Modules Disabled in Config** | Couple hosts only 1 unified ceremony (disabling `Lễ Ăn Hỏi` & `Tiệc Nhà Gái`), or disables `giftBoxEnabled` / `guestbookEnabled` / `faqEnabled`. | Conditional layout composition automatically hides disabled sections, omits them from Quick Nav & RSVP event checkboxes, re-balances grid columns cleanly, and never renders orphaned dividers or dead anchor links. |
| **EC-12** | **Custom Slug Not Found (`/[slug]`)** | Guest mistypes `/demo-typo` in browser address bar. | Render a custom branded editorial 404 page (*"Không tìm thấy thiệp mời / Invitation Not Found"*) with link back to the default demo invitation `/` and proper `HTTP 404` status code. |
| **EC-13** | **Offline / Server 500 During RSVP Submit** | Connection drops mid-submission inside elevator or subway. | Preserve every typed field in form state (zero data loss); display calm inline alert with one-tap **"Thử gửi lại / Try Again"** button. |
| **EC-14** | **Audio Interrupted by App Switch / Incoming Call** | Guest receives a Zalo call or locks iPhone while music plays. | `visibilitychange` / `pagehide` immediately pauses HTMLAudioElement cleanly; user can seamlessly resume via the floating pill upon return. |

---

## 5. Cross-Review Sign-Off

- **Agent 02 (Business Analyst — Author):** `APPROVED` — All 52 functional requirements, 14 NFR categories, and 14 concrete production edge cases fully specified and traceable.
- **Agent 01 (Product Manager — Reviewer):** `APPROVED` — Requirements precisely cover all 12 MVP modules without scope drift.
- **Agent 03 (Market Research Analyst — Reviewer):** `APPROVED` — Zalo WebView, Vietnamese diacritics, multi-ceremony, autoplay, and accessibility lessons from Phase 1 are systematically converted into testable engineering requirements.
