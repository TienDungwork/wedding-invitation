# Phase 3 — Responsive Layout, WebView Hardening & Team B Sign-Off

> **Document ID:** `DOC-PH3-RSP-001`  
> **Phase:** Phase 3 — Creative & Design  
> **Primary Authors:** Agent 05 (UI/UX Designer), Agent 06 (Motion & Interaction Designer)  
> **Co-Authors / Reviewers:** Agent 04 (Creative Director), Agent 07 (Graphic & Photography Designer)  
> **Upstream References:** [SRS.md](../ba/SRS.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [WIREFRAMES.md](./WIREFRAMES.md), [INTERACTION_SPEC.md](./INTERACTION_SPEC.md)  
> **Status:** Approved — Final Phase 3 Deliverable Ready for Phase 4 Architecture Handoff

---

## 1. Breakpoint System & Target Viewport Matrix

Every screen is engineered **mobile-first** (`360px` baseline up to `1440px+`) using Tailwind breakpoints aligned to real Vietnamese and international guest devices (`NFR-RESP-01`):

| Target Viewport Profile | Dimensions | Tailwind Tier | Outer Horizontal Padding | Grid Columns | Section Vertical Padding | Core Ergonomic Priority |
|---|---|---|---|---:|---:|---|
| **1. Android Compact** | `360 × 800` | Base (`< 640px`) | `16px` (`px-4`) | `4` (`12px` gap) | `64px` (`py-16`) | Strict zero horizontal overflow; compact music pill; generous line-heights for stacked Vietnamese accents; single-column Dual-Family fallback if long parent names wrap. |
| **2. iPhone SE** | `375 × 667` | Base (`< 640px`) | `20px` (`px-5`) | `4` (`16px` gap) | `72px` (`py-[72px]`) | Short viewport height (`667px`): Envelope card + Wax Seal + Audio Toggle MUST fit completely inside `100dvh` without vertical clipping or scroll! |
| **3. iPhone 14/15/16** | `390 × 844` | Base (`< 640px`) | `20px` (`px-5`) | `4` (`16px` gap) | `72px` (`py-[72px]`) | Primary mobile benchmark: safe-area notch (`47px` top) & home indicator (`34px` bottom) + Zalo WebView toolbar resilience. |
| **4. Android Large** | `412 × 915` | Base (`< 640px`) | `20px` (`px-5`) | `4` (`16px` gap) | `80px` (`py-20`) | Balanced edge-peek Swipe Deck (`calc(100% - 56px)`) and comfortable 2-column Masonry / Polaroid breathing room. |
| **5. iPad / Tablet** | `768 × 1024` | `md` (`>= 768px`) | `40px` (`px-10`) | `8` (`24px` gap) | `112px` (`py-28`) | True 2-column `Nhà Trai / Nhà Gái`, alternating Love Story spreads, 2–3 col Masonry, side-by-side Event & Venue layouts. |
| **6. Desktop** | `1280 × 800`<br/>`1440 × 900` | `lg` (`1024px`)<br/>`xl` (`1280px`) | `48px` (`max-w-[1160px]` / `1320px`) | `12` (`24px` gap) | `128px–144px` (`py-32`/`36`) | Full asymmetric 55/45 Magazine Hero spread, wide editorial whitespace, 3-col Masonry, 2-col RSVP & Guestbook layout. |

---

## 2. Per-Module Responsive Adaptation Contract

| Module | Compact Mobile (`360px–375px`) | Standard Mobile (`390px–412px`) | Tablet (`768px`) | Desktop (`1280px–1440px`) |
|---|---|---|---|---|
| **01. Envelope Gate** | Envelope card `max-w-[328px]`, aspect `4:3.2`, compact vertical spacing so seal + toggle fit in `667px` height without scroll | Envelope card `max-w-[356px]`, generous breathing room around wax seal (`68×68px`) | Envelope card `max-w-[480px]`, wider liner reveal & refined typography scale | Envelope card `max-w-[540px]` centered with subtle editorial margin frame & ambient shadow |
| **02. Editorial Hero** | Full-bleed `min-h-[92dvh]`, `object-position: 50% 28%`, `H1` `38px–40px`, dual scrim | Full-bleed `min-h-[94dvh]`, `H1` `40px–44px`, clear scroll chevron above bottom inset | Framed tall portrait masthead (`min-h-[84dvh]`) with refined ivory border mat | Asymmetric 2-column magazine spread (`55%` framed 3:4 portrait left / `45%` ivory masthead right) |
| **03. Formal Invitation** | Stacked `Nhà Trai` then `Nhà Gái` (separated by champagne hairline) so long Vietnamese names never squash; stacked ceremony cards | Subtle 2-column `Nhà Trai / Nhà Gái` only if both fit cleanly, else graceful centered stack; full-width ceremony cards | Symmetrical 2-column `Nhà Trai \| Nhà Gái` with central vertical hairline; 2-col ceremony grid | Centered `max-w-[820px]` letterpress double-bordered card; 2-col family & 2-col ceremony cards |
| **04. Countdown** | 4-col hairline row (`32px` tabular digits, compact `8px` cell padding, `11px` uppercase unit labels) | 4-col hairline row (`36px` tabular digits, balanced `12px` gutters) | 4-col wide monolith (`48px` digits, generous vertical rules) | 4-col wide monolith (`56px` digits, `max-w-[780px]`, spacious flanking hairlines) |
| **05. Love Story** | Single vertical timeline spine on left; photo `4:5` / `3:2` above chapter title & copy | Single vertical editorial cadence with chapter numeral `01`–`04` header bar | Alternating 2-column split (odd: image left / text right; even: text left / image right) | Generous asymmetric 5/7 alternating magazine spreads (`max-w-[1060px]`) |
| **06. Gallery — Swipe Deck** | Slide width `calc(100% - 48px)`, `16px` left safe-zone, `20px` next-card peek | Slide width `calc(100% - 56px)`, `20px` left safe-zone, `24px` next-card peek | Centered `max-w-[540px]` slide with visible previous & next flanking previews | `max-w-[680px]` centerpiece slide with atmospheric flanking previews & outer `48×48px` arrows |
| **06. Gallery — Polaroid** | 1-col staggered generous Polaroids (`max-w-[300px]` centered, mild `±1.5deg` tilt, zero horizontal overflow!) | 2-col compact Polaroid collage OR staggered 1-col (`min-w` guarded so captions stay `>= 17px`) | 2–3 col editorial collage with curated overlap-free spacing (`gap-8`) | 4-col curated Polaroid spread (`max-w-[1240px]`, `gap-8`, tactile hover lift) |
| **06. Gallery — 35mm Film** | Continuous horizontal strip, frame height `210px`, touch inertial drag + sprocket top/bottom | Frame height `235px`, clear `01A`–`08A` amber markers, play/pause cinema toggle below | Frame height `280px`, desktop/tablet drag + flanking scroll arrows | Full-bleed darkroom band, frame height `320px`, crisp mouse-drag & cinema slow-drift toggle |
| **06. Gallery — Masonry & Story** | Masonry: 2 columns (`gap-3`); Storytelling: 1 full-width plate + prose | Masonry: 2 columns (`gap-4`); Storytelling: 1 editorial plate + prose | Masonry: 3 columns (`gap-5`); Storytelling: `max-w-[680px]` centered essay | Masonry: 3 columns (`gap-6`, `max-w-[1160px]`); Storytelling: `max-w-[780px]` centered photo essay |
| **06. Gallery — Lightbox** | `100dvh` fullscreen, `44×44px` controls top/bottom safe-area padded, swipe + pinch-zoom | Same with bottom thumbnail strip (`44×44px` thumbs) | Larger viewport padding, flanking `48×48px` arrows, zoom toolbar + thumb rail | Generous matte darkroom presentation (`max-h-[76dvh]` plate), full keyboard & mouse zoom |
| **07. Events & Timeline** | Horizontal scrollable event pills + single-column vertical timeline list | Segmented 2-event tab switcher + crisp time/title rows | 2-col split: Event Summary Card left + Micro-Timeline right | Wide 2-col editorial spread (`42%` venue/date card / `58%` hairline timeline) |
| **08. Location & Map** | Map preview card (`16:10`) stacked above Venue Card + full-width stacked Maps & Copy buttons (`48px` tall) | Same with balanced `20px` card padding | 2-col split (`50%` Venue & CTAs / `50%` Map Preview Card) | 2-col split (`45%` Venue & Parking notes / `55%` `16:10` Map Preview Card) |
| **09. RSVP Form** | Single-column inputs (`48px` tall, `16px` font), stacked Attendance radio cards, full-width Oxblood CTA | Single-column inputs, side-by-side Attendance cards if labels fit without wrapping | `max-w-[640px]` framed paper card; Name + Phone 2-col row, Events + Party Size 2-col row | `max-w-[720px]` framed letterpress card with generous `48px` inner padding |
| **10. Wishes Guestbook** | Standalone Wish Form above single-column approved Wish cards | Same with clean `16px` card spacing | Sticky/top Wish Form + 2-column Masonry Wish Wall | 12-col split (`4 cols` sticky Wish Form left / `8 cols` 2-col Masonry Wish Wall right) |
| **11. Extras & Modals** | Swatches wrap cleanly in centered flex row; VietQR & Share modals open as rounded-top **bottom sheets** (`env(safe-area-inset-bottom)`) | Same; FAQ rows `>= 52px` touch height | Centered `max-w-[480px]` modals; 3-col Utility Action cards | Centered `max-w-[500px]` modals; airy horizontal Swatch bar + 3-col Utility strip + `max-w-[760px]` FAQ |
| **12. Persistent Chrome** | Top bar (`52px`): Monogram + `[RSVP]` + Menu (`44×44px`); Floating Music Pill auto-compacts to `44×44px` circle + mini equalizer on scroll | Top bar (`52px`); Floating Music Pill bottom-right (`bottom: calc(16px + env(safe-area-inset-bottom))`) | Top bar (`56px`) with visible inline anchor links; expanded Music Pill showing track title | Frosted ivory Top Bar (`56px`, `max-w-[1160px]`) + Music Pill bottom-right (`bottom: 24px, right: 24px`) |

---

## 3. Zalo & Facebook In-App WebView Hardening Checklist (`EC-01`, `EC-02`, `NFR-RESP-02`)

Because >75% of Vietnamese wedding invitation opens occur inside **Zalo** and **Facebook Messenger** in-app WebViews (iOS WKWebView & Android WebView), engineering MUST enforce every safeguard below:

1. **Dynamic Viewport Height Cascade (`100dvh`):**
   ```css
   .viewport-full {
     min-height: 100vh;  /* Legacy fallback */
     min-height: 100svh; /* Stable mobile bar fallback */
     min-height: 100dvh; /* Live dynamic toolbar fit */
   }
   ```
   Applied to Wax-Seal Envelope Gate (`E1`), Fullscreen Lightbox (`E4`), and Hero container (`E2`). Prevents primary CTAs from hiding behind Zalo's collapsible bottom toolbar.

2. **Safe-Area Insets (`viewport-fit=cover`):**
   - Set `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />` via Next.js `viewport` export.
   - Pad fixed/overlay surfaces using `padding-bottom: max(16px, env(safe-area-inset-bottom))` and `padding-top: max(12px, env(safe-area-inset-top))`.

3. **Zero Horizontal Scroll Overflow (`NFR-RESP-01`):**
   - Apply `overflow-x: clip` (preferred over `overflow-x: hidden` so `position: sticky` continues working cleanly!) on `<main>` and rotated Polaroid wrapper sections.
   - Every Polaroid card, tilted element, and hairline ornament MUST remain strictly inside viewport bounds (`document.documentElement.scrollWidth <= window.innerWidth` across `360px`–`1440px`).

4. **Touch Target & Spacing Ergonomics (`NFR-A11Y-02`):**
   - Every interactive control (Wax Seal, Skip link, Nav buttons, Gallery mode pills, Lightbox zoom/close, Copy buttons, Stepper `-`/`+`, FAQ triggers, Music Pill) enforces `min-width: 44px; min-height: 44px;` with `>= 8px` gap between adjacent targets.

5. **iOS / Zalo WebView Input Auto-Zoom Prevention:**
   - Every `<input>`, `<textarea>`, and `<select>` strictly enforces `font-size: 16px` (`1rem`) minimum so tapping an RSVP field inside iOS WKWebView never awkwardly zooms and pans the page.

6. **WebView Clipboard, Links & VietQR Resilience:**
   - **Copy Address / Account / Hashtag / Link:** Attempt `navigator.clipboard.writeText(value)` first; catch WebView permission denial and fall back transparently to a hidden temporary `<textarea>` + `document.execCommand('copy')`, always triggering our custom dark-espresso Toast confirmation.
   - **Maps & Calendar Universal HTTPS:** Always use `https://www.google.com/maps/search/?api=1&query=...` and `https://calendar.google.com/calendar/render?...` alongside `.ics` download (since Zalo WebView occasionally blocks custom `maps://` URIs or direct `.ics` blob downloads).
   - **VietQR Save Image:** Provide both a crisp downloadable PNG/SVG trigger AND clear helper microcopy (*"Hoặc nhấn giữ ảnh mã QR để lưu vào máy"*) so banking apps (Vietcombank, Techcombank, MB, Momo) scan effortlessly after opening inside Zalo.

7. **System Font Scaling Resilience (Multi-Generational Accessibility):**
   - All font sizes use `rem` / `clamp(rem, vw, rem)` rather than locked `px` containers; cards use `min-height` (never rigid fixed `height`) so elders with 125%–140% OS font magnification never experience clipped text or overlapping buttons.

---

## 4. Fluid Typography Rendered-Size Verification Table

Verifies crisp hierarchy and zero awkward jumping across all 6 target viewports:

| Token | CSS Formula | `360px` | `390px` | `768px` | `1280px` | `1440px` |
|---|---|---:|---:|---:|---:|---:|
| `--text-hero` (`H1`) | `clamp(2.375rem, 6.5vw, 4.75rem)` | `38.0px` | `38.0px` | `49.9px` | `76.0px` | `76.0px` |
| `--text-h2` (`H2`) | `clamp(1.875rem, 3.8vw, 3rem)` | `30.0px` | `30.0px` | `30.0px` | `48.0px` | `48.0px` |
| `--text-h3` (`H3`) | `clamp(1.25rem, 2vw, 1.625rem)` | `20.0px` | `20.0px` | `20.0px` | `25.6px` | `26.0px` |
| `--text-countdown` | `clamp(2rem, 4.5vw, 3.5rem)` | `32.0px` | `32.0px` | `34.6px` | `56.0px` | `56.0px` |
| `--text-editorial` | `clamp(1rem, 1.1vw, 1.125rem)` | `16.0px` | `16.0px` | `16.0px` | `16.0px` | `16.0px–18.0px` |
| `--text-body` / Inputs | `1rem` | `16.0px` | `16.0px` | `16.0px` | `16.0px` | `16.0px` |
| `--text-eyebrow` | `0.75rem` | `12.0px` | `12.0px` | `12.0px` | `12.0px` | `12.0px` |

---

## 5. Responsive Image Delivery & CLS Lock (`NFR-PERF-02`)

| Slot | Priority Loading | Responsive `sizes` Attribute | Aspect Container |
|---|---|---|---|
| **Hero Cover (`ASSET-01`)** | `priority={true}` (`fetchPriority="high"`) | `(max-width: 1023px) 100vw, 50vw` | Explicit `aspect-[3/4]` (desktop) / `100%` fill container (mobile) |
| **Love Story Plates** | Lazy (`loading="lazy"`) | `(max-width: 767px) 92vw, 44vw` | Explicit per-asset natural aspect ratio |
| **Swipe Deck / Lightbox** | Active eager + `n-1 / n+1` prefetch | `(max-width: 767px) 88vw, 680px` (Lightbox: `96vw`) | Explicit `aspect-[4/5]` / natural Lightbox box |
| **Polaroid / Masonry** | Lazy (`loading="lazy"`) | `(max-width: 767px) 46vw, 30vw` | Explicit natural `width` & `height` (`CLS = 0`) |
| **35mm Film Strip** | Lazy (`loading="lazy"`) | `(max-width: 767px) 260px, 360px` | Fixed responsive height (`210px`–`320px`) + `aspect-[3/2]` or natural aspect |

---

## 6. Team B — Explicit Cross-Review & Phase 3 Sign-Off

All four Creative & Design lenses conducted a structured peer cross-review across all 5 Phase 3 specifications (`DESIGN_DIRECTION.md`, `DESIGN_SYSTEM.md`, `WIREFRAMES.md`, `INTERACTION_SPEC.md`, `RESPONSIVE_SPEC.md`):

### Agent 04 — Creative Director
- **Sign-Off:** `APPROVED`
- **Cross-Review Verification:** Confirmed zero generic pink/gold clichés across all 5 specs; **Ivory Atelier + Tactile 35mm Keepsake synthesis** maintains magazine-grade restraint while supporting `ivory-atelier`, `cinematic-memory`, and `modern-romantic` config presets. Verified Brand-Agnostic / Couple-Agnostic discipline across every wireframe and photography prompt.

### Agent 05 — UI/UX Designer
- **Sign-Off:** `APPROVED`
- **Cross-Review Verification:** Audited all 12 core experiences against `SRS.md` (`FR-001`–`FR-052`, `EC-01`–`EC-14`). Verified mathematical WCAG 2.1 AA contrast across every light, dark, and tinted badge pairing (catching `#C5A46D` decorative-only rule and introducing `#7C5E2A` `5.63:1` accessible brass ink + `#8C7E72` `3.68:1` input borders). Verified `>= 44×44px` hit targets, `16px` input font minimum, complete RSVP/Guestbook state matrices, and `360px`–`1440px` Zalo WebView safety.

### Agent 06 — Motion & Interaction Designer
- **Sign-Off:** `APPROVED`
- **Cross-Review Verification:** Verified millisecond wax-seal envelope choreography (`1350ms`), Android WebView-safe 3D flap fold fallback, strict zero-autoplay gesture audio unlock with `visibilitychange` pause, Embla Swipe Deck `20px` left-edge Zalo back-swipe deadband, Lightbox pinch-zoom & focus trap, and universal `@media (prefers-reduced-motion: reduce)` compliance using GPU-composited `transform`/`opacity` only.

### Agent 07 — Graphic & Photography Designer
- **Sign-Off:** `APPROVED`
- **Cross-Review Verification:** Confirmed native Google Fonts `vietnamese` glyph subsets for `Cormorant Garamond`, `Lora`, `Be Vietnam Pro`, and `Charm` with diacritic-safe line-heights (`>= 1.18` display) and mandatory Vietnamese stress-test string. Confirmed cohesive 10-asset Kodak Portra 400 editorial photography brief with aspect-ratio alternation, focal points, and strict anonymization.

---

*End of Phase 3 Creative & Design Deliverables — Ready for Phase 4 (Architecture & Tech Design).*
