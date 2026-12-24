# Phase 3 — Editorial Design System & Token Specification

> **Document ID:** `DOC-PH3-SYS-001`  
> **Phase:** Phase 3 — Creative & Design  
> **Primary Authors:** Agent 07 (Graphic & Photography Designer), Agent 05 (UI/UX Designer)  
> **Cross-Reviewers:** Agent 04 (Creative Director), Agent 06 (Motion & Interaction Designer)  
> **Upstream References:** [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md), [SRS.md](../ba/SRS.md)  
> **Status:** Approved — Single Source of Truth for CSS Custom Properties, Tailwind Tokens & Component Primitives

---

## 1. Typography System (Vietnamese Diacritic-Verified)

Vietnamese typography is the non-negotiable test of craft for this platform. Every chosen typeface below is verified on Google Fonts to ship **complete native `vietnamese` Unicode coverage** (`Latin Extended-Additional`, `U+1E00–U+1EFF`), ensuring zero "ransom-note" per-glyph fallback on stacked vowel + tone combinations (`ă, â, đ, ê, ô, ơ, ư` + `ệ, ữ, ưở, ồ, ắ, ổ, ử, ẩ, Đ`).

### 1.1 Font Stack & `next/font/google` Loading Specification

To honor `NFR-PERF-01` (`LCP ≤ 2.5s` on Slow 4G) and `NFR-PERF-03` (zero FOIT), we load **strictly 4 subsetted WOFF2 families** (`subsets: ['latin', 'vietnamese']`, `display: 'swap'`) exposed via CSS variables on `<html>`:

| Role | Google Font Family | Weights & Styles | CSS Variable | Editorial Usage | Why Selected for Vietnamese |
|---|---|---|---|---|---|
| **Display Serif** | `Cormorant Garamond` | `300`, `400`, `500`, `600` + `italic` (`400i`, `500i`) | `--font-display` | Couple Hero names, section titles (`H1`–`H2`), formal monogram, poetic vows, pull quotes | Sculptural high-contrast classical serif with refined Vietnamese diacritics; exudes *Vogue Weddings* authority at `>= 28px`. |
| **Editorial / Formal Serif** | `Lora` | `400`, `500`, `600` + `italic` (`400i`) | `--font-serif` | Formal invitation body (`Nhà Trai / Nhà Gái`), Love Story narrative prose, Countdown tabular numerals (`tabular-nums`), Lunar dates | Slightly sturdier strokes and wider counters than Cormorant—stays effortlessly crisp and legible at `16px–24px` on mid-range Android phones and for senior guests. |
| **UI & Reading Sans** | `Be Vietnam Pro` | `300`, `400`, `500`, `600` | `--font-sans` | Eyebrow labels (small-caps), navigation, RSVP forms, venue addresses, timeline hours, buttons, Guestbook UI, FAQ body | Purpose-engineered by Vietnamese type designers with optically tuned stacked accents (`ệ, ữ, ồ`); unmatched clarity at `12px–16px`. |
| **Polaroid & Accent Script** | `Charm` | `400`, `700` | `--font-script` | Digital Polaroid handwritten date/location notes, intimate envelope seal subtitle, subtle closing signature | Native Vietnamese diacritic support (far cleaner accented glyphs than generic Western wedding scripts); restrained exclusively to short `2–6` word archival captions, never long paragraphs. |

> **Archival Film-Strip Codes (`PHOTO 01`, `01A`):** Rendered using `--font-sans` with `font-variant-numeric: tabular-nums`, `text-transform: uppercase`, and `letter-spacing: 0.16em` (with `ui-monospace` fallback for sprocket digits), avoiding a 5th font download and saving ~45 KB on Slow 4G.

### 1.2 Mandatory Vietnamese Diacritic Stress-Test String
During Phase 5 implementation and Phase 6 Visual QA, every typographic style (`display`, `serif`, `sans`, `script`) MUST pass visual rendering verification against this exact stress string (zero glyph fallback, zero vertical clipping of stacked uppercase accents):
```text
Trân trọng kính mời Quý khách tới dự Lễ Thành Hôn & Lễ Vu Quy — Hạnh Phúc Trăm Năm
Ắ Ằ Ẳ Ẵ Ặ · Ấ Ầ Ẩ Ẫ Ậ · Ế Ề Ể Ễ Ệ · Ố Ồ Ổ Ỗ Ộ · Ớ Ờ Ở Ỡ Ợ · Ứ Ừ Ử Ữ Ự · Đ đ
```

### 1.3 Fluid Editorial Type Scale & Diacritic-Safe Line-Height Rules

**Hard Rule:** Vietnamese uppercase stacked diacritics (`Ế`, `Ổ`, `Ữ`) sit higher than standard English cap-height. Therefore:
- Display headings MUST NEVER use `line-height < 1.18` (strictly avoiding `1.0` or `0.95` clipping).
- Every body copy token and form input MUST maintain `>= 16px` (`1rem`) on mobile to protect elder readability and prevent iOS Safari/Zalo WebView auto-zoom on input focus.

| Token | Font Family | Fluid Size (`clamp()`) | Mobile (`390px`) | Desktop (`1440px`) | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---:|---:|---:|---:|---|---|
| `--text-hero` | `--font-display` | `clamp(2.375rem, 6.5vw, 4.75rem)` | `38px` | `76px` | `400` | `1.18` | `0.01em` | Hero Couple Names (`H1`) |
| `--text-h2` | `--font-display` | `clamp(1.875rem, 3.8vw, 3rem)` | `30px` | `48px` | `400` | `1.22` | `0.01em` | Major Section Headings (`H2`) |
| `--text-h3` | `--font-serif` | `clamp(1.25rem, 2vw, 1.625rem)` | `20px` | `26px` | `500` | `1.32` | `0em` | Ceremony Titles, Story Chapters (`H3`) |
| `--text-quote` | `--font-display` | `clamp(1.25rem, 2.2vw, 1.75rem)` | `20px` | `28px` | `400i` | `1.45` | `0.01em` | Poetic Opening Vows & Pull Quotes |
| `--text-countdown` | `--font-serif` | `clamp(2rem, 4.5vw, 3.5rem)` | `32px` | `56px` | `400` | `1.15` | `0.02em` | Tabular Countdown Digits (`tabular-nums`) |
| `--text-editorial` | `--font-serif` | `clamp(1rem, 1.1vw, 1.125rem)` | `16px` | `18px` | `400` | `1.75` | `0em` | Love Story Prose & Formal Letter Copy |
| `--text-body` | `--font-sans` | `1rem` (`16px`) | `16px` | `16px` | `400` | `1.65` | `0em` | Venue Info, RSVP Inputs, FAQ, Wishes |
| `--text-body-sm` | `--font-sans` | `0.875rem` (`14px`) | `14px` | `14px` | `400` | `1.60` | `0.01em` | Secondary Metadata, Timestamps, Helper Text |
| `--text-eyebrow` | `--font-sans` | `0.75rem` (`12px`) | `12px` | `12px` | `500` | `1.40` | `0.18em` | Uppercase Section Eyebrows, `PHOTO 01` Badges |
| `--text-polaroid` | `--font-script` | `clamp(1.0625rem, 1.4vw, 1.25rem)` | `17px` | `20px` | `400` | `1.35` | `0.01em` | Polaroid Handwritten Date/Location Captions |

---

## 2. Color Token Architecture & Verified WCAG 2.1 AA Contrast

### 2.1 Default Theme Tokens: `ivory-atelier` (Editorial Luxury + 35mm Keepsake Craft)

Every text-on-surface pairing below has been mathematically verified against WCAG 2.1 relative luminance formulas:

| Semantic CSS Token | Hex / Value | Visual Role | Verified Contrast Pair & Ratio | WCAG Status |
|---|---|---|---|---|
| `--bg-canvas` | `#FAF7F2` | Primary warm ivory/alabaster parchment canvas | Base surface | — |
| `--bg-surface` | `#F3EDE2` | Tactile cotton-paper surface (Envelope, Formal Card, Alternating Bands) | Subtle tonal shift vs canvas | — |
| `--bg-elevated` | `#FFFDF9` | Elevated print cards (Polaroid border, RSVP panel, Modals, Wish cards) | Clean warm paper highlight | — |
| `--bg-film` | `#171412` | Darkroom 35mm Film Strip & Fullscreen Lightbox backdrop | Base dark surface | — |
| `--ink-primary` | `#1F1A17` | Primary espresso charcoal headlines, body copy, primary CTA fill | `16.13:1` on `#FAF7F2` · `14.79:1` on `#F3EDE2` | **AAA Pass** |
| `--ink-secondary` | `#4A403A` | Secondary reading copy, parent lines, event descriptions | `9.42:1` on `#FAF7F2` · `8.64:1` on `#F3EDE2` | **AAA Pass** |
| `--ink-muted` | `#6E6259` | Dates, timestamps, subtle labels, form placeholders | `5.53:1` on `#FAF7F2` · `5.07:1` on `#F3EDE2` | **AA Pass** |
| `--ink-inverse` | `#FAF7F2` | Text on Espresso buttons, Oxblood wax seal, Hero scrim & Lightbox | `16.13:1` on `#1F1A17` · `10.71:1` on `#6B1D2A` | **AAA Pass** |
| `--accent-wax` | `#6B1D2A` | Deep oxblood/burgundy wax seal, primary romantic accent, active markers | `10.71:1` on `#FAF7F2` · `9.83:1` on `#F3EDE2` | **AAA Pass** |
| `--accent-wax-hover` | `#53141F` | Hover/pressed state of oxblood wax seal & accent CTA | `13.20:1` with `#FAF7F2` | **AAA Pass** |
| `--accent-brass-text` | `#7C5E2A` | **Accessible Antique Brass** for eyebrow labels & gold-toned text on light ivory | `5.63:1` on `#FAF7F2` · `5.16:1` on `#F3EDE2` | **AA Pass** |
| `--accent-brass-foil` | `#C5A46D` | **Decorative Champagne Brass** — strictly for `1px` hairlines, wax-seal monogram embossing, & dark-surface accents (NEVER small text on ivory!) | `7.31:1` on `#1F1A17` · `4.85:1` on `#6B1D2A` · (`2.21:1` on `#FAF7F2` — decorative only) | **AA on Dark / Decorative** |
| `--accent-film-amber` | `#D4A359` | 35mm Film Strip frame codes (`01A`–`08A`) & sprocket markers on `#171412` | `8.02:1` on `#171412` | **AAA Pass** |
| `--border-hairline` | `#DDD3C4` | Decorative editorial section dividers & subtle print card frames | Non-text decorative rule | Decorative |
| `--border-input` | `#8C7E72` | Interactive form inputs, checkboxes, and outline control borders | `3.68:1` on `#FAF7F2` · `3.93:1` on `#FFFDF9` | **AA Non-Text UI Pass (`>= 3:1`)** |
| `--focus-ring` | `#6B1D2A` | Visible keyboard `:focus-visible` outline (`2px solid`, `3px offset`) | `10.71:1` on `#FAF7F2` | **AAA Pass** |
| `--state-success` | `#2D5A3D` | RSVP confirmation text, copy-success icon | `7.44:1` on `#FAF7F2` · `7.13:1` on `#EEF4F0` | **AAA Pass** |
| `--state-success-bg` | `#EEF4F0` | Tinted confirmation badge / receipt banner background | Paired with `#2D5A3D` | **AAA Pass** |
| `--state-warning` | `#7A4F0B` | Pending moderation notice, rate-limit `429` notice | `6.45:1` on `#FAF3E6` | **AA Pass** |
| `--state-warning-bg` | `#FAF3E6` | Tinted notice banner background | Paired with `#7A4F0B` | **AA Pass** |
| `--state-error` | `#9B2226` | Validation field errors, network/server failure banner | `7.41:1` on `#FAF7F2` · `7.05:1` on `#FBEFEE` | **AAA Pass** |
| `--state-error-bg` | `#FBEFEE` | Tinted error banner background | Paired with `#9B2226` | **AAA Pass** |
| `--scrim-hero` | `linear-gradient(180deg, rgba(23,20,18,0.34) 0%, rgba(23,20,18,0.12) 42%, rgba(23,20,18,0.72) 100%)` | Dual-band photography contrast scrim protecting Hero masthead & couple names | Guarantees `>= 7:1` white text legibility even over sunlit ivory silk | **AA+ Protected** |

### 2.2 Config-Swappable Theme Presets (`[data-theme="..."]`)

Changing `theme.preset` in wedding config swaps CSS custom properties on `<html data-theme="...">` without modifying any component code—all three presets are mathematically verified for WCAG 2.1 AA contrast:

| Semantic Token | `ivory-atelier` *(Default — Concept A + 35mm)* | `cinematic-memory` *(Concept C — 35mm Keepsake)* | `modern-romantic` *(Concept B — Botanical Silk)* |
|---|---|---|---|
| `--bg-canvas` | `#FAF7F2` (Ivory Parchment) | `#F5EFE6` (Warm Bone) | `#FBF8F6` (Blush-Linen) |
| `--bg-surface` | `#F3EDE2` (Cotton Paper) | `#EAE0D2` (Aged Sand) | `#F4ECEA` (Petal Silk) |
| `--bg-elevated` | `#FFFDF9` (Warm Rag White) | `#FBF7F0` (Archival Print) | `#FFFFFF` (Pure Silk) |
| `--ink-primary` | `#1F1A17` (`16.13:1`) | `#221B17` (`14.85:1`) | `#262022` (`15.14:1`) |
| `--ink-secondary` | `#4A403A` (`9.42:1`) | `#52453C` (`8.07:1`) | `#564B4E` (`7.91:1`) |
| `--ink-muted` | `#6E6259` (`5.53:1`) | `#6B5C51` (`5.61:1`) | `#6F6165` (`5.56:1`) |
| `--accent-wax` | `#6B1D2A` (`10.71:1` Oxblood) | `#8C3B2B` (`6.62:1` Portra Terracotta) | `#7A3B48` (`7.80:1` Dusty Wine) |
| `--accent-brass-text` | `#7C5E2A` (`5.63:1` Antique Brass) | `#75542B` (`6.14:1` Sepia Bronze) | `#3E5847` (`7.38:1` Celadon Sage) |
| `--accent-brass-foil` | `#C5A46D` (Champagne Brass) | `#C49A62` (Kodak Amber) | `#BFA28F` (Warm Silk Gold) |
| `--border-hairline` | `#DDD3C4` | `#D6C9B8` | `#E3D5D2` |

---

## 3. Spacing, Layout Rhythm & Surface Materiality

### 3.1 Editorial Spacing Scale (`4px` Base Unit)

| Token | Value | Primary Application |
|---|---:|---|
| `--space-1` | `4px` | Micro badge padding, icon-to-label nudge |
| `--space-2` | `8px` | Minimum gap between adjacent touch targets (`>= 8px`), stacked eyebrow margin |
| `--space-3` | `12px` | Input vertical padding, compact chip spacing |
| `--space-4` | `16px` | Standard element stack spacing, mobile card inner gutter |
| `--space-5` | `20px` | Mobile viewport horizontal safe margin (`20px` on `360px`–`412px`) |
| `--space-6` | `24px` | Card internal padding (mobile), paragraph separation |
| `--space-8` | `32px` | Card internal padding (desktop), section header bottom margin |
| `--space-12` | `48px` | Sub-section breaks (e.g., Dual-Family block → Ceremony Cards) |
| `--space-18` | `72px` | Minimum section vertical padding on mobile (`py-[72px]`) |
| `--space-28` | `112px` | Section vertical padding on tablet (`md:py-[112px]`) |
| `--space-36` | `144px` | Generous luxury section vertical padding on desktop (`lg:py-[144px]`) |

### 3.2 Container Widths & Editorial Measure
- **Reading / Formal Invitation Column (`--container-narrow`):** `max-w-[720px]` (`65ch` optimal serif line length)
- **Standard Editorial Grid (`--container-main`):** `max-w-[1160px]` (12-column desktop grid, `24px` gutter)
- **Wide Photography / Film Gallery (`--container-wide`):** `max-w-[1320px]` (with full-bleed viewport option for Film Strip and Swipe Deck)

### 3.3 Border Radius Tokens (Crisp Print Craft)
| Token | Value | Application |
|---|---:|---|
| `--radius-none` | `0px` | Hairline dividers, magazine frame edges, 35mm film strip band |
| `--radius-photo` | `2px` | Crisp archival corners on Hero/Story/Masonry editorial plates |
| `--radius-polaroid` | `3px` | Authentic Polaroid cardstock outer corner (`1px` inner photo window) |
| `--radius-control` | `4px` | Primary/secondary editorial buttons, RSVP inputs, select chips |
| `--radius-card` | `6px` | Event cards, Venue cards, Wish cards, Accordion rows |
| `--radius-modal` | `10px` | Gift Box VietQR modal, Share QR sheet (top corners `16px` when mobile bottom sheet) |
| `--radius-pill` | `9999px` | Floating Music Player Pill, Dress Code color swatches, Gallery mode pills, Wax Seal |

### 3.4 Elevation, Shadows & Subtle Cotton Paper Grain
- **Paper Texture Overlay (Zero-KB Raster Cost):** Lightweight CSS inline SVG `feTurbulence` grain layer (`opacity: 0.03`, `pointer-events: none`) applied exclusively to the Wax-Seal Envelope and Formal Invitation Card—creating tactile cotton rag materiality with zero image download or GPU repaint.
- **Shadow Scale (Warm Espresso-Tinted, Never Cold Black):**
  - `--shadow-card`: `0 1px 2px rgba(31, 26, 23, 0.04), 0 6px 20px -8px rgba(31, 26, 23, 0.08)`
  - `--shadow-envelope`: `0 24px 60px -16px rgba(31, 26, 23, 0.22), 0 4px 12px rgba(31, 26, 23, 0.08)`
  - `--shadow-wax-seal`: `0 6px 14px rgba(56, 12, 20, 0.38), inset 0 2px 3px rgba(255, 232, 215, 0.22), inset 0 -3px 6px rgba(36, 6, 11, 0.45)`
  - `--shadow-polaroid`: `0 8px 24px -6px rgba(31, 26, 23, 0.14), 0 2px 6px rgba(31, 26, 23, 0.06)`
  - `--shadow-polaroid-hover`: `0 20px 40px -10px rgba(31, 26, 23, 0.22), 0 6px 14px rgba(31, 26, 23, 0.08)`
  - `--shadow-floating-pill`: `0 10px 30px -6px rgba(31, 26, 23, 0.18), 0 0 0 1px rgba(221, 211, 196, 0.8)`
  - `--shadow-modal`: `0 32px 72px -12px rgba(23, 20, 18, 0.36)`

---

## 4. Iconography & Motion Tokens

### 4.1 Icon System (`lucide-react`)
- **Library:** `lucide-react` (tree-shaken SVG components, zero icon-font FOUT).
- **Stroke Discipline:** Uniform `strokeWidth={1.5}` (fine architectural editorial feel); `strokeWidth={1.75}` only on `16px` status checkmarks/errors for clarity.
- **Standard Sizes:** `16px` (inline button/copy icons), `18px` (form & nav icons), `20px` (floating pill & lightbox controls), `24px` (modal close & swipe arrows inside `>= 44×44px` hit areas).
- **Module Icon Mapping:** `MailOpen` (Replay Envelope), `Volume2`/`VolumeX`/`Music` (Music Pill), `ChevronLeft`/`ChevronRight`/`ZoomIn`/`ZoomOut`/`X` (Gallery & Lightbox), `CalendarPlus` (`.ics` / Google Calendar), `MapPin`/`Navigation`/`Copy`/`Check` (Location & Copy), `Gift`/`QrCode`/`Share2`/`Download` (VietQR & Share), `ChevronDown` (FAQ Accordion), `Heart`/`Sparkles` (sparingly in receipt/empty states only).

### 4.2 Motion & Easing Tokens (Synchronized with `INTERACTION_SPEC.md`)
| Token | Value | Use Case |
|---|---|---|
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Silk deceleration for typography reveals, card entrances, envelope flap |
| `--ease-tactile` | `cubic-bezier(0.32, 0.72, 0, 1)` | Lightbox zoom, drawer/modal slide, swipe deck settle |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Crisp dismissal of overlays, toasts, wax-seal crack fade |
| `--dur-fast` | `180ms` | Button press, copy checkmark morph, focus ring, hover states |
| `--dur-base` | `320ms` | Modal/drawer open, FAQ expand, mode switcher active indicator |
| `--dur-editorial` | `650ms` | Scroll section reveals, Hero staggered typography |
| `--dur-envelope` | `1350ms` | Full wax-seal → flap → card emerge → curtain cross-fade sequence |
| **Reduced Motion Override** | `@media (prefers-reduced-motion: reduce)` | All decorative translates/rotations clamp to `0`, durations clamp to `<= 200ms` opacity dissolve or instant state switch |

---

## 5. Core Component Specifications

### 5.1 Editorial Section Header
```text
           CHƯƠNG 03 · KHOẢNH KHẮC         <- Eyebrow: 12px Be Vietnam Pro 500, tracking 0.18em, #7C5E2A
        Hành Trình Yêu Thương              <- Headline: Cormorant Garamond 400 (--text-h2), #1F1A17
                 ──────────                <- Decorative Hairline: 48px wide, 1px height, #C5A46D
   "Những dấu mốc dịu dàng dẫn lối..."    <- Optional Subtitle: Lora 400i 16px, #4A403A, max-w 540px
```

### 5.2 Button Variants (`min-height: 44px`, `padding: 0 24px`)
| Variant | Background | Text | Border | Hover / Active / Disabled |
|---|---|---|---|---|
| **Primary (Espresso)** | `#1F1A17` | `#FAF7F2` | `1px solid #1F1A17` | Hover: `#342C27`; Active: `scale(0.98)`; Disabled: `opacity: 0.45`, `cursor: not-allowed` |
| **Ceremonial Accent (Oxblood)** | `#6B1D2A` | `#FAF7F2` | `1px solid #6B1D2A` | Hover: `#53141F`; Active: `scale(0.98)`; used for Wax Seal CTA & Submit RSVP |
| **Secondary (Hairline)** | `transparent` | `#1F1A17` | `1px solid #8C7E72` | Hover: `bg #F3EDE2`, border `#1F1A17`; used for Copy Address, Calendar, Save QR |
| **Ghost / Editorial Link** | `transparent` | `#6B1D2A` | Bottom `1px` underline on hover | Used for "Bỏ qua hiệu ứng", "Xem bản đồ tương tác", "Chỉnh sửa phản hồi" |
| **Icon Control (44×44px)** | `rgba(250,247,242,0.92)` | `#1F1A17` | `1px solid #DDD3C4` | `backdrop-filter: blur(8px)`; used in Swipe Deck arrows & Lightbox dark equivalent |

### 5.3 Form Controls (RSVP & Wishes)
- **Label:** `14px` `Be Vietnam Pro` Medium (`#1F1A17`), positioned above field (`mb-2`), required indicator `*` in `#6B1D2A` with `aria-required="true"`.
- **Input / Textarea:** `min-height: 48px`, `font-size: 16px` (prevents iOS auto-zoom), background `#FFFDF9`, border `1px solid #8C7E72` (`3.93:1` contrast), `radius: 4px`, placeholder `#6E6259`.
- **Focus State:** Border `#6B1D2A` + `box-shadow: 0 0 0 3px rgba(107, 29, 42, 0.14)`.
- **Error State:** Border `#9B2226`, inline error message (`13px`, `#9B2226`, `role="alert"`, linked via `aria-describedby`), light tint `#FBEFEE`.
- **Attendance Radio Cards:** Two equal-width `min-h-[56px]` tactile choice cards (`Tham dự` / `Rất tiếc không thể tham dự`) with crisp checked oxblood border + radio dot; keyboard arrow navigable.
- **Party Size Stepper:** Three-part `48px`-tall control (`[-]` `48×48px` | `2 khách` tabular display | `[+]` `48×48px`), smoothly disabled and set to `0` when declining.

### 5.4 Specialized Cards
- **Formal Ceremony Card (`E5`):** `#FFFDF9` surface framed by outer `1px solid #DDD3C4` and inset `4px` double hairline border (`1px solid rgba(197,164,109,0.45)`), echoing letterpress stationery.
- **Polaroid Print Card (`E4`):** `#FFFDF9` print stock, crisp `10px` top/left/right margins, generous `46px` bottom chin housing `Charm` handwritten caption + muted `PHOTO 01` micro-stamp, `--shadow-polaroid`, deterministic subtle rotation (`-2.5deg` to `+2.5deg`).
- **35mm Film Frame (`E4`):** Seated inside dark `#171412` cellulose band with top/bottom rounded sprocket perforations (`#2C2622`), amber archival numbers (`01A`–`08A`, `#D4A359`) top-left, crisp `1px` frame border, hover warm luminescence.
- **Guestbook Wish Card (`E10`):** `#FFFDF9` card with subtle top-left quotation mark (`Cormorant Garamond` `36px` in `#C5A46D` at 60% opacity), escaped wish body (`16px` `Lora`/`Be Vietnam Pro`), hairline divider, author name (`#1F1A17` SemiBold) + relative/formatted timestamp (`13px` `#6E6259`).

### 5.5 Modal, Floating Music Pill & Custom Toast Notifications
- **Modals (VietQR Gift Box, Share QR Sheet):** Backdrop `rgba(23, 20, 18, 0.62)` + `backdrop-filter: blur(4px)`. Desktop: centered `max-w-[480px]` `#FFFDF9` dialog. Mobile (`< 640px`): slides up cleanly as a rounded-top (`16px`) bottom sheet respecting `env(safe-area-inset-bottom)`. Always enforces focus trap, `Escape` dismissal, and `44×44px` close button (`aria-label="Đóng"`).
- **Floating Music Pill (`E11`):** Anchored `bottom: calc(16px + env(safe-area-inset-bottom))`, `right: 16px` (`z-40`). `height: 44px`, `#FFFDF9` (`92%` alpha + blur) on light sections, `1px solid #DDD3C4`, `--shadow-floating-pill`. Contains a `44×44px` Play/Pause touch target + 3 vertical hairline equalizer bars (`#6B1D2A`, `1.5px` wide, GPU `scaleY` animation; static dot when reduced-motion) + collapsible track title (`max-w-[140px] truncate`) that collapses to a sleek icon pill on narrow `360px` scroll to avoid blocking content.
- **Custom Toast Notification (Zero `alert()` Policy):** Never use native browser `alert()`, `confirm()`, or `prompt()`. All feedback (Address Copied, Account Copied, Hashtag Copied, RSVP Saved, Link Copied) displays an editorial dark-espresso toast (`#1F1A17` bg, `#FAF7F2` text, `#C5A46D` accent icon, `aria-live="polite"`, `role="status"`) anchored bottom-center (`bottom: calc(72px + env(safe-area-inset-bottom))`), auto-dismissing after `3200ms`.

---

## 6. Security & Frontend Craft Guardrails in UI Components

Aligned strictly with `mandatory-secure-web-skills` and `SRS.md (NFR-SEC-01)`:
1. **Strict Text Escaping:** Dynamic `?guest=` greetings, Guestbook author names, and wishes MUST render exclusively as escaped React JSX text nodes (`{guestName}`), with zero `dangerouslySetInnerHTML` and zero DOM `innerHTML` manipulation.
2. **No PII Leakage in UI:** Public RSVP receipts mask or omit sensitive fields on re-visit; public Guestbook cards render ONLY `{authorName, relationshipTag, message, createdAt}`—never `phone`, `dietaryNotes`, or IP metadata.
3. **CSP-Safe Assets:** Cotton-paper texture and wax-seal emblem use clean declarative React SVG components (no `eval`, no untrusted external script loaders, fonts self-hosted automatically via `next/font/google`).
4. **Zero Blocking Native Dialogs:** All confirmations, copy feedback, and errors use accessible React Toasts and Modals.

---

## 7. Cross-Review Sign-Off

- **Agent 07 (Graphic & Photography Designer — Primary Author):** `APPROVED` — All 4 Vietnamese-complete Google Fonts verified; color tokens and tactile shadows achieve unmistakable luxury stationery craft.
- **Agent 05 (UI/UX Designer — Co-Author):** `APPROVED` — Every text/surface token mathematically verified `>= 4.5:1` (`>= 3:1` for form borders), `>= 16px` inputs, `>= 44×44px` hit areas, and full component state coverage documented.
- **Agent 04 (Creative Director — Reviewer):** `APPROVED` — Separating `#7C5E2A` (accessible brass ink) from `#C5A46D` (decorative foil hairline) protects luxury warmth without ever compromising legibility.
- **Agent 06 (Motion & Interaction Designer — Reviewer):** `APPROVED` — Easing curves, durations, and reduced-motion token overrides align seamlessly with `INTERACTION_SPEC.md`.
