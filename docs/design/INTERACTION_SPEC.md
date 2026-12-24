# Phase 3 — Motion Choreography & Interaction Engineering Spec

> **Document ID:** `DOC-PH3-MOT-001`  
> **Phase:** Phase 3 — Creative & Design  
> **Primary Author:** Agent 06 (Motion & Interaction Designer)  
> **Cross-Reviewers:** Agent 04 (Creative Director), Agent 05 (UI/UX Designer), Agent 07 (Graphic & Photography Designer)  
> **Upstream References:** [SRS.md](../ba/SRS.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [WIREFRAMES.md](./WIREFRAMES.md)  
> **Status:** Approved — Motion Contract for Phase 4 & Phase 5 Implementation

---

## 1. Motion Philosophy & 60fps GPU-Composited Guardrails

Luxury motion feels like **heavy cotton paper, silk drapery, and quiet breath**—never bouncy tech-startup springs, never flashy spinning badges, and never stuttered mid-range Android jank.

### 1.1 Hard Performance & GPU Rules
1. **Compositor-Only Properties:** All continuous animations and transitions MUST animate **strictly GPU-composited properties**: `transform` (`translate3d`, `scale`, `rotate`, `rotateX`), `opacity`, and (sparingly) `clip-path`. **NEVER** animate `top`, `left`, `width`, `height`, `margin`, `padding`, or `background-position` during scroll or gestures.
2. **Zero Scroll-Jacking:** Native mobile touch inertia (`overflow-y: auto`) MUST remain completely unaltered across the entire document.
3. **`will-change` Discipline:** Apply `will-change: transform, opacity` *only* immediately prior to and during active transitions (e.g., envelope opening, active swipe drag, lightbox pinch) and remove it at rest to conserve mobile WebView GPU memory.
4. **60fps / `< 200ms` INP Budget:** Every pointer tap or drag handler responds within `16ms` on the main thread; zero synchronous DOM layout reads (`getBoundingClientRect`) inside scroll event loops (use `IntersectionObserver` and Framer Motion `useScroll` / native CSS transforms).
5. **Fail-Safe Readability (`EC-04`):** Scroll-revealed sections MUST NEVER be permanently trapped at `opacity: 0` if JS hydration lags or `IntersectionObserver` fails in an older WebView. Enforce `viewport={{ once: true, amount: 0.12 }}` plus a CSS/React fail-safe ensuring all content above or near the fold becomes `opacity: 1` within `<= 800ms` if observer hasn't fired, and SSR initial HTML remains readable with JS disabled.
6. **Universal Reduced Motion (`NFR-A11Y-03`, `EC-05`):** Respect both CSS `@media (prefers-reduced-motion: reduce)` and Framer Motion `useReducedMotion()`. When enabled, all 3D rotations, parallax offsets, Polaroid tilts, equalizer animations, and slide distances drop to `0`, replaced by serene `<= 250ms` opacity cross-fades or instant state switches.

---

## 2. Tactile Wax-Seal Envelope Choreography (`E1` — `FR-001`–`FR-005`)

### 2.1 Millisecond Choreography Timeline (`Total: 1350ms` + Hero Entrance)

```mermaid
sequenceDiagram
    participant Guest as Guest (Touch / Click / Enter)
    participant Audio as Audio Engine (Lazy)
    participant Seal as Wax Seal Layer
    participant Flap as Upper 3D Flap
    participant Card as Inner Cotton Letter
    participant Hero as Editorial Hero

    Note over Guest,Hero: T = 0ms — Explicit User Gesture on Wax Seal / Envelope CTA
    Guest->>Seal: Tap / Click / Keydown(Enter|Space)
    par Tactile Seal Depression
        Seal->>Seal: T=0–200ms: scale(1 -> 0.94), shadow compresses
    and Audio Policy-Compliant Unlock
        Guest->>Audio: If opt-in toggle ON -> lazy-load & .play() inside gesture stack
        Audio->>Audio: T=150–1650ms: gentle volume fade 0.0 -> 0.40
    end
    Seal->>Seal: T=200–550ms: Seal splits into 2 subtle halves / embossed fracture glow, opacity 1 -> 0
    Flap->>Flap: T=550–950ms: 3D rotateX(0deg -> -180deg), perspective 1200px, ease-editorial
    Card->>Card: T=900–1350ms: Inner cotton letter glides up translateY(0 -> -28%), scale(0.98 -> 1.01)
    Card->>Hero: T=1250–1550ms: Envelope veil cross-fades opacity 1 -> 0; body scroll unlocked
    Hero->>Hero: T=1350–1750ms: Staggered Hero portrait settle + Couple Names reveal (80ms stagger)
```

### 2.2 Frame-by-Frame Technical Specification

| Phase | Timestamp | Target Element | Transform & Opacity Keyframes | Easing | WebView / Reduced-Motion Guardrail |
|---|---|---|---|---|---|
| **0. Press** | `0ms → 200ms` | Wax Seal Emblem | `scale(1) → scale(0.93)` + brief soft ring pulse (`scale(1 → 1.18)`, `opacity 0.4 → 0`) | `ease-out` | Instant tactile feedback confirming tap inside 16ms. Lock double-tap via state machine (`sealed → opening → open`). |
| **1. Seal Break** | `200ms → 550ms` | Wax Seal Left & Right SVG Halves | Left half: `translate3d(-10px, 4px, 0) rotate(-8deg)`; Right half: `translate3d(10px, 4px, 0) rotate(8deg)`; both `opacity: 1 → 0` | `[0.22, 1, 0.36, 1]` | Pure 2D SVG layer transforms—zero heavy canvas particles. |
| **2. Flap Fold** | `550ms → 950ms` | Upper Triangular Flap | `transform-origin: top center`; `perspective(1200px) rotateX(0deg → -178deg)`; at `750ms` swap `z-index` behind inner card pocket | `[0.22, 1, 0.36, 1]` | **Android Zalo WebView Safety:** Use `transform-style: flat` with two clean front/liner faces cross-fading at `90deg` (`750ms`) so older Android WebViews never show Z-fighting flicker! |
| **3. Card Glide** | `900ms → 1350ms` | Inner Cotton Invitation Letter | `translate3d(0, 0, 0) → translate3d(0, -28%, 0)`, `scale(0.98 → 1.02)`, subtle shadow lift | `[0.22, 1, 0.36, 1]` | Peeks real couple names + date matching Hero typography for seamless continuity. |
| **4. Curtain Reveal** | `1250ms → 1550ms` | Envelope Overlay Container | `opacity: 1 → 0`, `scale(1 → 1.03)`; unmount overlay cleanly at `1560ms` and unlock document scroll | `[0.4, 0, 1, 1]` | Write `sessionStorage.setItem('envelope_opened_<slug>', '1')`. Move screen-reader focus cleanly to `<main id="invitation-content" tabIndex={-1}>`. |
| **Skip / Instant** | `0ms → 250ms` | `"Bỏ qua hiệu ứng / Mở ngay"` button | Bypass steps 1–3; immediate calm `opacity: 1 → 0` (`250ms`) | `ease-out` | Never forces waiting; honors returning guests (`?open=1` skips render altogether). |
| **Reduced Motion** | `0ms → 250ms` | Entire Envelope Overlay | Zero `rotateX`, zero `translateY`; gentle `opacity: 1 → 0` over `220ms` | `linear` | Respects vestibular accessibility (`FR-003`, `EC-05`). |

---

## 3. Audio Unlock & Lifecycle State Machine (`E11` — `FR-042`–`FR-045`)

### 3.1 Strict Policy Rules
1. **Zero Autoplay Before Gesture:** `<audio>` MUST NEVER call `.play()` on mount, `useEffect`, or scroll. Zero audio bytes are fetched until the user taps either (a) the Wax Seal with the pre-open music toggle active, OR (b) the Floating Music Pill.
2. **Pre-Open Opt-In Toggle:** Right beneath the Wax Seal, a dignified pill toggle reads `"Mở thiệp kèm nhạc nhẹ"` (default ON for post-tap unlock; user can tap to switch to `"Mở không tiếng"` before opening).
3. **Graceful `NotAllowedError` Handling:** Every `.play()` promise is awaited inside `try/catch`. If iOS Safari or Zalo WebView rejects playback for any reason, the pill calmly remains in `Paused` state with zero uncaught console errors and zero error modals.
4. **Smooth Volume Ramp:** On playback start, fade `audio.volume` smoothly from `0.0` to `0.40` over `1500ms` via `requestAnimationFrame` (gentle ambient level, never startling in a quiet office).
5. **Session Memory & Tab Lifecycle:**
   - Persist preference (`'playing'` | `'muted'`) in `sessionStorage` under key `audio_pref_<slug>`.
   - Listen to `document.addEventListener('visibilitychange', ...)` and `window.addEventListener('pagehide', ...)`: immediately `.pause()` when hidden (Zalo minimized, phone locked, incoming call). Do NOT forcibly blare audio on return—display subtle ready state or gently resume only if OS permits and user previously had music playing.
6. **Playback Indicator:** Inside the Floating Music Pill, 3 hairline bars (`1.5px` wide, `#6B1D2A`) animate `scaleY(0.3 → 1.0)` on staggered `600ms`/`780ms`/`520ms` loops. Under `prefers-reduced-motion: reduce`, bars remain static at balanced heights alongside a crisp `Pause` icon.

---

## 4. Multi-Mode Photo Gallery Interaction & Gesture Engineering (`E4` — `FR-012`–`FR-018`)

### 4.1 Mode Switcher Transition
- Switching between the 5 embedded modes (`Swipe Deck`, `Polaroid Collage`, `35mm Film Strip`, `Editorial Masonry`, `Vertical Storytelling`) uses a shared Framer Motion `layoutId="gallery-active-pill"` underline/pill (`240ms`, `--ease-tactile`) and cross-fades the gallery viewport (`180ms` opacity exit → `240ms` opacity enter) while **preserving the guest's currently viewed photo index** (e.g., if viewing `PHOTO 04` in Swipe Deck and switching to Film Strip, the Film Strip scrolls smoothly to center `04A`).
- Maintain a fixed minimum container height or smooth transition to prevent jarring vertical page jumps (`CLS < 0.05`).

### 4.2 Detailed Gesture Specs Across All 6 Modes

#### Mode 1: Horizontal Swipe Deck (Powered by Embla Carousel)
- **Touch & Mouse Physics:** Single-finger horizontal drag on mobile + click-and-drag on desktop; `align: 'center'`, `containScroll: 'trimSnaps'`, `dragFree: false`, crisp momentum snap to closest slide (`duration: 24` Embla velocity curve).
- **Zalo / iOS Left-Edge Back-Swipe Safe Zone (`FR-015`):**
  - Wrap deck with `20px` horizontal container padding + edge-peek framing (`slideWidth: calc(100% - 56px)` on mobile so **24px of the next card peeks visibly** on the right, telegraphing swipeability to elders!).
  - On `pointerdown`, if `event.clientX < 20` on touch devices, do not capture/preventDefault so OS back gesture isn't conflicted—while central `90%` of the viewport swipes effortlessly.
- **Non-Swipe Accessibility:** Explicit `44×44px` Left/Right chevron buttons, dot/index indicator (`01 / 08`), and keyboard `ArrowLeft`/`ArrowRight` when deck is focused.
- **Intelligent Preloading (`FR-018`):** Whenever `activeIndex` updates, preload `photos[activeIndex - 1]` and `photos[activeIndex + 1]` via hidden Image prefetch so swiping feels instantaneous.

#### Mode 2: Digital Polaroid Collage
- **Deterministic Organic Micro-Rotations:** Assign curated alternating resting angles per index (`[-2.5deg, +1.8deg, -1.2deg, +2.6deg, -2.0deg, +1.4deg, -1.6deg, +2.2deg]`)—never chaotic random values that cause SSR hydration mismatches!
- **Tactile Hover / Tap Interaction:**
  - Desktop hover / keyboard `:focus-visible`: smooth `transform: translate3d(0, -8px, 0) rotate(0deg) scale(1.03)`, elevation upgrades from `--shadow-polaroid` to `--shadow-polaroid-hover`, `z-index` elevates smoothly (`260ms`, `--ease-tactile`).
  - Mobile tap: brief `scale(0.98)` tactile press (`100ms`) → opens Fullscreen Lightbox directly on that photo.
- **Reduced Motion:** Resting rotation flattens cleanly to `0deg` and hover lift removes scale/translate in favor of crisp `#6B1D2A` focus border.

#### Mode 3: 35mm Film Strip
- **Visual Craft:** Full-bleed darkroom cellulose band (`#171412`), top and bottom repeating SVG sprocket perforations, crisp `01A`–`08A` warm amber (`#D4A359`) frame numbers.
- **Horizontal Scroll & Drag:** Native momentum horizontal scroll (`overflow-x: auto`, `-webkit-overflow-scrolling: touch`, `scroll-snap-type: x proximity`, scrollbar subtly hidden) enhanced with desktop mouse-drag panning AND left/right scroll nudge buttons (`44×44px`).
- **Gentle Cinema Auto-Drift Toggle (Optional, OFF by default or user-triggered):** A calm `"▶ Xem dạng cuộn phim"` / `"⏸ Dừng"` toggle button smoothly drifts the strip horizontally via `requestAnimationFrame` (`~28px/sec`). Automatically pauses immediately on any `pointerdown`, `touchstart`, `wheel`, `focusin`, or `prefers-reduced-motion: reduce`.

#### Mode 4 & 5: Editorial Masonry & Vertical Photo Storytelling
- **Staggered Reveal:** Each plate animates `opacity: 0 → 1` and `translate3d(0, 18px, 0) → translate3d(0, 0, 0)` over `550ms` (`--ease-editorial`) when entering viewport (`once: true`), with subtle `60ms` cap stagger per row.
- **Hover Craft (Desktop):** Subtle `scale(1.025)` zoom of the inner photograph *inside* an `overflow: hidden` `2px`-radius archival mat (`500ms`, `--ease-editorial`), paired with crisp `PHOTO 01` label brightening. Never shifts layout.

#### Mode 6: Fullscreen Lightbox (`FR-014`)
- **Entrance / Exit:** `100dvh` darkroom modal (`rgba(23, 20, 18, 0.96)`), smooth `220ms` backdrop fade + photo `scale(0.95 → 1.0)` entrance. Locks body scroll cleanly (`overflow: hidden`) while open and restores exact scroll position & trigger focus on close.
- **Complete Multi-Input Gesture Matrix:**

| Gesture / Input | Condition | Physics & Resulting Action |
|---|---|---|
| **Horizontal Swipe (`touch` / `drag`)** | Zoom level `=== 1x`, `|dx| > 48px` (or velocity `> 0.4px/ms`) and `|dx| > |dy|` | Slides smoothly to `prev` / `next` image (`280ms`, `--ease-tactile`) with rubber-band resistance at first/last frame or clean loop. Preloads `n-1` & `n+1`. |
| **Vertical Swipe Down** | Zoom level `=== 1x`, `dy > 80px` downward | Live background opacity dims proportionally (`1 → 0.4`) while image tracks finger; releasing past `80px` dismisses Lightbox cleanly (`200ms`); releasing earlier springs gently back to center. |
| **Pinch-to-Zoom (2-Finger Touch)** | 2 active pointers tracked via Pointer Events API | Smooth live scale clamped `[1.0, 3.0]` anchored toward pinch midpoint; pans freely inside image bounds when `scale > 1.0` with elastic edge clamping. |
| **Double-Tap / Double-Click** | Tap interval `< 280ms` on image | Toggles smoothly between `1.0x` and `2.2x` (`260ms`, `--ease-tactile`) centered around tap coordinate. |
| **Explicit Toolbar Zoom Controls** | Always visible (`44×44px` buttons) | `[-]` (`-0.5x`), `[1x / Reset]` indicator, `[+]` (`+0.5x`, max `3.0x`) for one-handed or desktop mouse users. |
| **Keyboard Shortcuts** | Focus trapped inside Lightbox (`role="dialog"`, `aria-modal="true"`) | `ArrowLeft` (Prev), `ArrowRight` (Next), `Escape` (Close), `+`/`=` (Zoom In), `-` (Zoom Out), `0` (Reset Zoom), `Tab` (cycles strictly within toolbar & thumbnail rail). |
| **Thumbnail Strip Rail** | Horizontal bottom rail (`44×44px` framed thumbs) | Tap any thumbnail to jump directly to that photo; active thumbnail highlighted with `#C5A46D` `2px` frame and scrolled into center view. |

---

## 5. Scroll Storytelling, Subtle Parallax & Micro-Interactions

### 5.1 Editorial Scroll Choreography
- **Chapter Reveal Rhythm:** Every major section (`Formal Invitation`, `Countdown`, `Love Story`, `Gallery`, `Timeline`, `Location`, `RSVP`, `Guestbook`, `Extras`) uses a unified `EditorialReveal` wrapper:
  - Initial: `opacity: 0`, `transform: translate3d(0, 20px, 0)`
  - Visible: `opacity: 1`, `transform: translate3d(0, 0, 0)`
  - Timing: `620ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, `viewport={{ once: true, amount: 0.1 }}`.
  - **Fail-Safe Guard:** If JS does not mount or element remains hidden past fail-safe check, render visible (`opacity: 1`). Never hide Hero above-the-fold text behind scroll observers.
- **Restrained Hero Portrait Parallax:** On desktop (`>= 1024px`) with reduced motion OFF, apply a whisper-subtle vertical parallax (`max ±20px` via `transform: translate3d(0, y, 0)`) on the Hero cover portrait relative to viewport scroll. Disabled on narrow mobile WebViews for rock-solid 60fps battery efficiency and zero scroll jitter.

### 5.2 Signature Micro-Interactions Catalog

| Component | Interaction | Motion Spec | Reduced-Motion Behavior |
|---|---|---|---|
| **Countdown Digits (`E6`)** | Second/Minute decrement | Subtle vertical clip cross-fade (`translateY(6px → 0)`, `opacity 0 → 1`, `220ms`) inside fixed `tabular-nums` container | Clean static digit swap (no vertical tick motion) |
| **Event Tabs (`E7`)** | Switch ceremony (`Lễ Vu Quy` ↔ `Lễ Thành Hôn`) | Active `#6B1D2A` hairline indicator glides smoothly (`240ms`, `--ease-tactile`); schedule list cross-fades `180ms` | Instant tab switch |
| **Copy Buttons (Address / Account / Hashtag / Link)** | Tap to copy | Icon morphs `Copy → Check` (`#2D5A3D`, `180ms` scale pop) for `2000ms` + dark espresso Toast rises from bottom (`translateY(12px → 0)`, `220ms`) | Instant icon swap + opacity-only toast |
| **FAQ Accordion (`E12`)** | Expand / Collapse row | Smooth CSS Grid `grid-template-rows: 0fr → 1fr` (`260ms`, `--ease-editorial`) + `ChevronDown` `rotate(0deg → 180deg)` | Instant open/close |
| **Venue Map Preview (`E8`)** | Tap `"Mở bản đồ tương tác"` | Static preview fades out (`200ms`) revealing live iframe + top-right `"Khóa bản đồ"` pill to restore scroll protection | Instant swap |
| **RSVP Submit → Receipt (`E9`)** | Successful `POST /api/rsvp` | Form gently fades (`180ms`) into letterpress Receipt card (`scale 0.98 → 1`, `320ms`) and scrolls receipt top cleanly into view (`behavior: 'smooth'` or `'auto'` if reduced motion) | Instant opacity transition |

---

## 6. Cross-Review Sign-Off

- **Agent 06 (Motion & Interaction Designer — Primary Author):** `APPROVED` — Full millisecond wax-seal envelope choreography, WebView-safe 3D flap fallback, strict audio gesture unlock, 6-mode gallery physics, and reduced-motion fallbacks completely engineered.
- **Agent 04 (Creative Director — Reviewer):** `APPROVED` — Every motion curve embodies restrained silk-and-cotton materiality with zero gimmicky bounces or distracting particle overlays.
- **Agent 05 (UI/UX Designer — Reviewer):** `APPROVED` — Left-edge 20px swipe buffer protects Zalo/iOS back navigation; Lightbox focus trap, keyboard shortcuts, and explicit zoom buttons ensure complete accessibility.
- **Agent 07 (Graphic & Photography Designer — Reviewer):** `APPROVED` — Adjacent image preloading, deterministic Polaroid angles, and gentle inner-mat hover zoom preserve photographic composition and frame rate.
