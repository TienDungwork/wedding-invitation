# Phase 1 — Market Research & Competitive Benchmark

> **Document ID:** `DOC-PH1-MKT-001`  
> **Phase:** Phase 1 — Market Research  
> **Owner:** Team A — Agent 03 (Market Research Analyst)  
> **Cross-Reviewers:** Agent 01 (Product Manager), Agent 02 (Business Analyst)  
> **Status:** Complete — Ready for Phase 2 (PRD & BA) and Phase 3 (Creative Direction) Handoff  
> **Scope Note:** All product concepts, demos, and configurations described herein are strictly brand-agnostic and couple-agnostic (zero hardcoded personal names, wedding dates, venues, or locked brand identities).

---

## 1. Executive Summary & Research Methodology

### 1.1 Executive Summary

The global and Vietnamese digital wedding invitation landscape has bifurcated into two sharply separated tiers, leaving a clear high-value whitespace at their intersection:

1. **Global Luxury & Editorial Platforms** (e.g., *Riley & Grey*, *Bliss & Bone*, *Paperless Post*, *Greenvelope*, *WedSites*) excel at magazine-grade typography, whitespace discipline, tactile envelope reveals, and calm, ad-free intimacy. However, they are built almost exclusively around Western single-day wedding conventions and lack native support for **Vietnamese multi-ceremony family protocols** (`Nhà Trai` / `Nhà Gái`, `Lễ Ăn Hỏi`, `Lễ Vu Quy`, `Lễ Thành Hôn`), **Zalo / Facebook in-app WebView optimization**, **Vietnamese diacritic typographic polish**, and **VietQR digital gift hospitality**.
2. **Vietnamese Digital Invitation Platforms** (e.g., *Biihappy / iWedding*, *CineLove*, *TheSimple*) excel at local distribution pragmatism—Zalo Open Graph link previews, personalized guest URLs (`?guest=`), VietQR gift boxes (`mừng cưới`), and RSVP spreadsheets. However, they frequently suffer from **mass-market template fatigue**, generic pastel/floral motifs, awkward Vietnamese diacritic font fallbacks, aggressive unmuted autoplay attempts, heavy unoptimized animations, and shallow single-mode photo galleries.

**Strategic Conclusion:** The highest-impact market opportunity is a **configurable, luxury digital wedding invitation platform** positioned at **"Editorial Keepsake + Vietnamese Hospitality"**—uniting print-editorial visual restraint, a tactile wax-seal envelope reveal, museum-grade multi-mode photography gestures, and deeply engineered Vietnamese & international guest hospitality inside a sub-2.5s mobile experience hardened for Zalo and Messenger WebViews.

---

### 1.2 Research Methodology & Evidence Transparency

To ensure engineering-grade rigor without fabricated metrics or template cloning, this study applies a structured qualitative benchmark methodology:

- **Sample Scope:** 12 live digital wedding invitation platforms grouped into four strategic cohorts:
  1. *Global Mass-Market All-in-One Suites:* The Knot, Zola, WithJoy (Joy)
  2. *Global Editorial & Boutique Luxury Platforms:* WedSites, Riley & Grey, Bliss & Bone
  3. *Tactile Digital Stationery & Interactive Envelope Specialists:* Paperless Post, Greenvelope, Vowberry, Gloweb / Boutique Interactive Template Hubs
  4. *Vietnamese Market Ecosystem & New-Wave Local Platforms:* Biihappy (iWedding), CineLove & TheSimple
- **Evaluation Framework:** Every platform is analyzed across **10 comparative benchmark dimensions** (Section 2) and synthesized across **15 deep-dive product, UX, and engineering dimensions** (Section 3), followed by **2026 Luxury Design Trends** (Section 4) and an actionable **Opportunity Gap & Concept Handoff** (Section 5).
- **Evidence Integrity & Limitations Disclosure:**
  - All competitive observations derive strictly from verified Phase 1 live platform research. No unverified revenue figures, fabricated conversion rates, or synthetic third-party Lighthouse measurements are invented.
  - **Transparency Note on `gloweb.site`:** The niche URL `https://gloweb.site/templates` exhibited limited public search indexing during Phase 1 verification. Rather than over-extrapolating sparse metadata, `Gloweb` is explicitly benchmarked alongside functionally equivalent contemporary interactive invite template hubs (e.g., InviteGlow / Glowsender) that share the same interactive seal, scratch-to-reveal, countdown, map, and music template paradigm.
- **Originality Commitment:** Competitor patterns are deconstructed strictly at the level of *interaction mechanics, information architecture, and craft principles*. Zero layouts, copy, illustrations, or template structures are copied.

---

## 2. Competitive Benchmark Matrix (12 Platforms)

### 2.1 Comprehensive 12-Product Comparison Table

| # | Platform | Origin / URL | Visual & Typography | Interactive Envelope | Gallery & Gestures | Storytelling & Music | RSVP & Local Utility | Mobile & Perf | Key Strengths | Key Weaknesses |
|---|---|---|---|---|---|---|---|---|---|---|
| **1** | **The Knot** | Global (US)<br>`theknot.com` | Classic wedding aesthetics; 100+ templates tied to printed stationery sets; traditional serif/script pairings; dense marketplace UI in builder | None (direct standard web landing page) | Basic responsive photo grid / slideshow; limited touch gestures | Standard text-block "Our Story" sections; no native curated soundtrack experience | Standard RSVP + meal selection; integrated vendor marketplace & US registry | Responsive web + mobile app; heavy marketplace scripts & ad/ecosystem weight | Familiar structured UX; massive vendor & paper stationery ecosystem | Rigid layout customization; feels conventional/mass-market; zero Vietnamese ceremony or Zalo tailoring |
| **2** | **Zola** | Global (US)<br>`zola.com` | Clean modern SaaS aesthetic; approachable typography; visually tidy but template-constrained | None (standard web hero header) | Clean standard photo galleries; minimal editorial/gesture variety | Structured timeline/story sections; no ambient audio focus | Best-in-class zero-login guest name lookup RSVP, CSV export, universal registry (0% cash fund fees) | Fast, clean mobile flow; reliable cross-browser forms | Frictionless guest RSVP without login; universal registry commerce leader | Limited bespoke editorial layout freedom; lacks tactile ceremony or localized VN hospitality |
| **3** | **WithJoy (Joy)** | Global (US)<br>`withjoy.com` | Tech-forward; 600+ templates; popular split-screen desktop layouts; broad visual spectrum | None (immediate split/cover hero) | Standard photo moments & guest upload via app; basic swipe | Rich itinerary & wedding party stories; no built-in envelope/music ceremony | Industry-leading multi-event RSVP, smart guest tagging, targeted event visibility | Mobile-first + companion app; occasional UI glitches on complex multi-event pages | Strongest multi-event guest segmentation & smart RSVP logic | Companion app prompts can feel pushy for casual guests; occasional complex-page glitches |
| **4** | **WedSites** | Global (AU/Int'l)<br>`blog.wedsites.com` | Boutique minimalist, Squarespace-like visual restraint; deliberately avoids cookie-cutter wedding clichés | None (editorial web scroll) | Clean full-bleed & minimalist grid layouts; standard mobile scroll | Clean narrative blocks suitable for destination weekends; no native audio player | Strong multi-day destination wedding event tracking & guest management | Clean one-page mobile scrolling; lightweight editorial feel | High creative freedom without cluttered templates; strong multi-day planning | Less ceremonial "unboxing" magic; Western-centric UX without VN payment/Zalo defaults |
| **5** | **Riley & Grey** | Global (US)<br>`rileygrey.com` | Fashion-insider editorial magazine aesthetic; 40–50 curated templates with strict design guardrails | Subtle editorial cover presentation (not skeuomorphic envelope) | High-fashion gallery framing & generous whitespace; restrained interactions | Curated editorial storytelling; private, ad-free environment; no noisy music tricks | Strong per-guest multi-event visibility & clean RSVP; paid tier ($39/mo) | Polished mobile typography & clean pacing; ad-free stability | Unrivaled magazine-grade design guardrails; luxury privacy & taste level | Paid subscription barrier; limited structural tinkering; no Vietnamese diacritic/ceremony tailoring |
| **6** | **Bliss & Bone** | Global (US)<br>`blissandbone.com` | Contemporary architectural minimalism; moody luxury palettes; vellum overlays & geometric masking | Rejects cheesy skeuomorphism in favor of refined modern web transitions | Curated editorial photo framing with geometric masks; modern web motion | Atmospheric, minimalist luxury pacing; cohesive stationery-to-web design language | Integrated digital RSVP, event details, and save-the-date tracking | Refined modern web motion; strong mobile visual hierarchy | Bold modern luxury aesthetic; rejects kitschy wedding tropes | Niche high-fashion minimalism can feel austere to traditional elders; Western event model |
| **7** | **Paperless Post** | Global (US)<br>`paperlesspost.com` | High-fashion stationery designer partnerships (luxury print heritage); refined classic & modern typography | Industry benchmark skeuomorphic tactile envelope reveal (custom liner, stamp, back flap) | Card-centric presentation rather than multi-mode long-form editorial gallery | Ceremonial card-unboxing focus; concise invitation details below card | Robust guest tracking, RSVP status, messaging; coin-based pricing model | Smooth card reveal on modern phones; coin paywall friction on host side | Unmatched digital unboxing ceremonial weight & designer stationery prestige | Card-first model limits immersive long-form scrolling storytelling & multi-mode galleries |
| **8** | **Greenvelope** | Global (US)<br>`greenvelope.com` | Deep tactile stationery styling; authentic paper textures (linen, kraft, foil) & refined typography | Smooth flap-open + card slide-up choreography with deep envelope customization | Focused on invitation card & clean detail panels; limited interactive gallery modes | Concise event storytelling; strong emphasis on stationery authenticity | Detailed RSVP tracking, open/bounce analytics, guest messaging | Strong focus on accessibility & reliable cross-device delivery | Deepest paper/envelope materiality; notable accessibility commitment | Stationery-card paradigm rather than cinematic editorial web keepsake; US-centric |
| **9** | **Vowberry** | Global / Boutique<br>`vowberry.com` | Modern romantic mobile-first visual polish; balanced serif/sans editorial feel | Interactive envelope opening with virtual wax seal flowing into scrolling invite | Single-page scrolling photo showcase; moderate touch interactions | Unified storytelling scroll + built-in ambient audio toggle | Digital RSVP + event timeline; rich messaging-app OG link previews | Mobile-first single-page vertical flow; optimized for messaging shares | Bridges tactile wax-seal envelope directly into a modern scrolling site | Less mature multi-ceremony segmentation & lacks deep multi-mode gallery (Polaroid/Film/Pinch) |
| **10** | **Gloweb & Interactive Template Hubs** *(Note 1)* | Boutique / Global-Asia<br>`gloweb.site/templates` *(limited indexing; evaluated w/ InviteGlow / Glowsender peers)* | Trendy interactive wedding templates; decorative seals, animated badges, varied typographic quality | Animated seals, tap-to-open envelopes, and scratch-to-reveal wedding dates | Basic carousels and animated photo blocks; rarely disciplined editorial grids | Countdown, timeline, maps, and background music bundled per template | Standard RSVP forms & event schedules | Mobile-first templates, but frequently harmed by heavy unoptimized animations & visual clutter | High novelty & engaging interactive hooks (wax seal, scratch reveal) | Unoptimized animation payloads, inconsistent hierarchy, risk of gimmicky UX over timeless luxury |
| **11** | **Biihappy (iWedding)** | Vietnam<br>`biihappy.com` | High template volume tailored to VN tastes; many mass-market floral/pastel themes; uneven Vietnamese diacritic typography | Occasional basic cover curtain/envelope popups on select templates | Standard photo album grids & basic lightbox; minimal gesture polish | Love story timeline + background music (often aggressive autoplay attempts) | Market-leading VN utility: personalized guest links, RSVP to spreadsheets, VietQR gift box (`mừng cưới`), wish wall | Works across VN mobile browsers, but heavy scripts & unoptimized assets hurt perceived speed | Comprehensive Vietnam wedding ecosystem & local feature completeness | Cluttered/mass-market visual feel, inconsistent VN diacritic rendering, intrusive autoplay UX |
| **12** | **CineLove & TheSimple** | Vietnam<br>`cinelove.me`<br>`thesimple.vn` | New-wave Vietnamese cinematic/minimalist aesthetics; cleaner than legacy VN portals, though often leaning on floral/pink motifs | Clean entry covers / minimalist reveal transitions on newer templates | Vertical mobile photo streams & standard sliders; rarely multi-mode (no Swipe+Polaroid+Film+Pinch Lightbox combo) | Cinematic romantic flow + background music tailored to mobile vertical viewing | Strong Zalo OG link preview optimization, personalized guest URLs (`?guest=`), VietQR `mừng cưới`, RSVP | Purpose-built mobile-first vertical flow for Zalo/Facebook sharing | Best local understanding of Zalo sharing & personalized VN guest hospitality | Still template-bound; limited editorial bespoke feel; narrow gallery interactivity & cliché palettes |

> **Note 1 (Methodological Transparency):** Public indexing for `gloweb.site/templates` was sparse during Phase 1 research. Its cohort entry reflects verified interactive-template patterns shared with contemporary interactive wedding hubs (such as InviteGlow and Glowsender) rather than unverified site-specific telemetry.

---

### 2.2 Strategic Market Positioning Map

```mermaid
flowchart LR
    subgraph C1["Cohort 1: Global All-in-One Suites"]
        TK["The Knot (Classic / Marketplace)"]
        ZL["Zola (Frictionless RSVP / Registry)"]
        WJ["WithJoy (Multi-Event Logic)"]
    end

    subgraph C2["Cohort 2: Global Editorial Luxury"]
        RG["Riley & Grey (Magazine Guardrails)"]
        BB["Bliss & Bone (Architectural Minimal)"]
        WS["WedSites (Minimalist Builder)"]
    end

    subgraph C3["Cohort 3: Tactile Envelope & Interactive"]
        PP["Paperless Post (Designer Unboxing)"]
        GV["Greenvelope (Paper Texture & A11y)"]
        VB["Vowberry (Wax Seal + Scroll)"]
        GW["Gloweb / Interactive Hubs (Novelty UI)"]
    end

    subgraph C4["Cohort 4: Vietnam Ecosystem"]
        BH["Biihappy / iWedding (Full VN Utility)"]
        CL["CineLove & TheSimple (Zalo-First VN)"]
    end

    GAP["TARGET WHITESPACE<br/>Editorial Keepsake + Vietnamese Hospitality<br/>(Magazine Craft + Wax-Seal Ceremony +<br/>Multi-Mode Gallery + Zalo/Multi-Ceremony UX)"]

    C2 -- "Typography, Whitespace & Restraint" --> GAP
    C3 -- "Tactile Wax Seal & Smooth Motion" --> GAP
    C1 -- "Zero-Login & Multi-Event RSVP" --> GAP
    C4 -- "Zalo OG, VN Ceremonies & VietQR" --> GAP
```

---

## 3. Deep-Dive Analysis Across All 15 Product & UX Dimensions

### Dimension 1: Visual Design

- **Market Reality:** Global luxury leaders (*Riley & Grey*, *Bliss & Bone*, *WedSites*) achieve perceived wealth through **subtraction**—generous margins, strict grid alignment, clean photographic cropping, and zero third-party branding or ad noise. Conversely, legacy Vietnamese platforms (*Biihappy*) and novelty template hubs (*Gloweb* peers) frequently equate "festive" with dense ornamental clipart, drop shadows, floating hearts, and competing decorative frames. *CineLove* and *TheSimple* have moved toward cleaner minimalism, yet still rely heavily on recognizable mass-market templates.
- **Key Failure Modes Observed:** Cluttered visual hierarchy on narrow 375px screens; low-resolution decorative PNG overlays; visual jarring between formal typography and cheesy animations; intrusive platform watermarks undermining the couple's intimacy.
- **Platform Design Standard:** Adopt **editorial print discipline**—clear focal hierarchy per viewport, intentional negative space (25–40% breathing room), subtle organic surface texture (fine cotton paper / vellum grain rendered via lightweight CSS/SVG noise rather than heavy raster tiles), and completely unbranded/white-labeled guest presentation.

---

### Dimension 2: Typography (with Vietnamese Diacritics Deep-Dive)

- **Market Reality:** Typography is the single clearest separator between a $5 generic template and a luxury editorial invitation. *Riley & Grey* and *Paperless Post* succeed largely through high-contrast serif display pairings and generous letter-spacing on uppercase labels. However, in the Vietnamese market, typography frequently breaks down catastrophically.
- **Critical Vietnamese Diacritic Challenges:**
  - Vietnamese Latin text uses **stacked diacritics** combining vowel modifiers with tone marks (e.g., `ệ`, `ổ`, `ữ`, `ắ`, `ồ`, `ử`, `ẩ`, `ậ`, `Đ`).
  - Many popular Western wedding script and display fonts lack full Unicode `Latin Extended-Additional` (`U+1E00–U+1EFF`) coverage. When rendered in Vietnamese, browsers perform **per-glyph fallback**, producing jarring "ransom-note" typography where `a, n, h` render in delicate serif while `ệ, ư, ơ` snap to Arial or Times New Roman.
  - Even when glyphs exist, tight editorial line-heights (`line-height: 0.95` or `1.0`) clip stacked accents on uppercase vowels (`Ắ`, `Ổ`, `Ữ`) or cause vertical collisions between line 1 descenders and line 2 tone marks.
  - Overly stylized calligraphic scripts become illegible for Vietnamese multi-syllable names and elder relatives on small mobile screens.
- **Platform Design Standard:**
  - **Mandatory Full Vietnamese Subset Verification:** Every display serif, body sans, and monospace/accent font MUST ship native `vietnamese` Unicode subsets with optically balanced diacritics (e.g., candidates for Team B validation: *Cormorant Garamond*, *Playfair Display*, *Lora*, *Newsreader*, *Fraunces*, *Be Vietnam Pro*, *Plus Jakarta Sans*, *EB Garamond*).
  - **Diacritic-Safe Vertical Metrics:** Enforce minimum `line-height: 1.18–1.28` on large Vietnamese display headings (never `≤ 1.0`) and `1.6–1.75` on body paragraphs; test every typographic token against a **Vietnamese Diacritic Stress String** (e.g., *"Trân trọng kính mời Quý khách tới dự Lễ Thành Hôn & Lễ Vu Quy — Hạnh Phúc Trăm Năm — Ắ Ằ Ẳ Ẵ Ặ Ế Ề Ể Ễ Ệ Ổ Ỗ Ộ Ử Ữ Ự Đ"*).
  - **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` to countdown timers, dates, and event schedules so digits never jitter.

---

### Dimension 3: Color Palette

- **Market Reality:** Mass-market Vietnamese templates over-index on saturated blush pink, harsh crimson-gold, or cold `#FFFFFF` backgrounds with stark `#000000` text. Meanwhile, *Bliss & Bone* and *Riley & Grey* demonstrate that luxury digital stationery uses **warm paper luminance** (ivory, oat, linen, alabaster) paired with deep organic ink (charcoal-espresso, warm slate, muted forest/olive, champagne bronze, or editorial burgundy).
- **Key Failure Modes Observed:** White text laid directly over bright areas of wedding photos (destroying readability); overly pale champagne text on cream backgrounds failing WCAG contrast for older guests.
- **Platform Design Standard:** Build a **semantic token-based palette system** (configurable per wedding theme) anchored in warm low-glare daylight surfaces, rich espresso/ink foregrounds, restrained metallic/botanical accents, and dark gradient photo scrims wherever typography overlays photography.

---

### Dimension 4: Envelope Opening Interaction

- **Market Reality:** *Paperless Post* and *Greenvelope* proved that the digital unboxing moment creates emotional anticipation—turning a URL tap into a *ceremony*. *Vowberry* and *Gloweb*-tier interactive invites evolved this by bringing wax seals and envelope reveals directly into mobile scrolling pages. *Bliss & Bone*, however, offers an essential counter-warning: bad skeuomorphism feels dated and gimmicky.
- **Key Failure Modes Observed:**
  - Unskippable 5–8 second intro animations that frustrate returning guests trying to quickly check the restaurant address before getting into a taxi.
  - Broken 3D CSS `perspective` / `backface-visibility` artifacts inside older Android Zalo WebViews.
  - Accidental re-locking of the envelope when a user hits browser Back or refreshes to re-read the map.
- **Platform Design Standard ("Ceremonial Yet Respectful"):**
  - **Duration & Physics:** Crisp 1.2s–1.8s tactile reveal: sealed heavy-stock paper envelope (featuring the personalized guest greeting `Kính mời: [Guest Name]` + monogrammed wax seal) → single tap breaks/lifts wax seal → smooth flap fold + inner invitation card emergence → graceful transition into the main editorial cover.
  - **Zero-Friction Escape & Memory:** Subtle "Skip / Open Directly" accessible control; `sessionStorage` remembrance (or `?open=1` query override) so returning guests checking directions on wedding day go straight to content without re-playing the envelope unless they tap "Replay Envelope".
  - **Reduced Motion Fallback:** Under `prefers-reduced-motion: reduce`, replace 3D flap rotation with a serene 300ms opacity dissolve.
  - **Audio Unlock Synergy:** Use the envelope wax-seal tap as the exact trusted user gesture that cleanly unlocks optional ambient audio.

---

### Dimension 5: Photo Gallery

- **Market Reality:** Wedding photography is the single most emotionally engaging asset on a digital invitation—yet 10 of 12 competitors treat photography as a passive, single-mode grid or basic carousel. *Riley & Grey* and *Bliss & Bone* elevate photography through generous editorial cropping, while Vietnamese platforms (*Biihappy*, *CineLove*) often dump 30–60 photos into a monotonous uniform grid that stalls mobile scrolling and awkwardly slices vertical portraits into horizontal boxes.
- **Key Failure Modes Observed:** Face/head cropping on mixed portrait (2:3 / 4:5) and landscape (3:2) shoots; missing fullscreen zoom for admiring dress details or family portraits; no narrative pacing between pre-wedding studio shots, documentary moments, and candid snapshots.
- **Platform Design Standard (Curated Multi-Mode Editorial Gallery):**
  Differentiate decisively by giving guests tactile, curated viewing modes without clutter:
  1. **Editorial Story / Magazine Masonry:** Mixed aspect-ratio framing preserving original photographic composition (`object-cover` with explicit focal-point coordinates so faces are never cropped).
  2. **Horizontal Swipe Deck (Card Stack / Rail):** Smooth momentum swipe ideal for one-handed mobile browsing.
  3. **Digital Polaroid Collage:** Tactile cream-bordered prints with subtle micro-rotations, handwritten-feel location/date notes, and tap-to-bring-forward focus.
  4. **35mm Film Strip:** Continuous horizontal analog contact-sheet strip evoking Kodak/Ilford cinema storytelling.
  5. **Fullscreen Lightbox:** Pinch-to-zoom, double-tap zoom, swipe-to-advance, swipe-down-to-dismiss, image counter, and optional caption overlay.

---

### Dimension 6: Swipe Gestures

- **Market Reality:** Touch ergonomics separate native-feeling keepsakes from sluggish web pages. *Vowberry* and *CineLove* optimize vertical scroll, whereas horizontal carousels on many competitors fight directly with browser navigation or feel stiff and robotic.
- **Key Failure Modes Observed:**
  - **Edge-Swipe Conflict:** Horizontal carousels placed flush against the left screen edge accidentally trigger iOS Safari or Zalo WebView's "Swipe from left edge to go back" gesture, kicking the guest out of the invitation!
  - **Scroll-Jacking:** Hijacking native vertical touch inertia causes nausea and lag on mid-range Android devices.
  - **Invisible Affordances:** Elder family guests often do not realize a photo deck is swipeable unless subtle edge-peeks (next card visible by 16–24px) and clean previous/next arrows are provided.
- **Platform Design Standard:**
  - Preserve native browser vertical scrolling everywhere (zero scroll-jacking).
  - Use physics-tuned touch carousels (e.g., Embla-class drag inertia) with horizontal safe-zone deadbands, clear next-card edge peeks, tap buttons for non-swipers, and full pinch-zoom + swipe-dismiss inside the Lightbox.

---

### Dimension 7: Storytelling

- **Market Reality:** *The Knot* and *Zola* offer generic "How We Met" text boxes. *Riley & Grey* and *WedSites* elevate storytelling through curated editorial rhythm. In Vietnam, storytelling carries a vital **dual-audience cultural layer**: young friends love romantic narrative chapters ("First Coffee", "The Proposal"), whereas parents, aunts, and family elders expect formal, dignified **family lineage announcement etiquette** (clearly presenting both sets of parents—`Ông / Bà Nhà Trai` & `Ông / Bà Nhà Gái`, formal invitation phrasing, and lunar + solar calendar dates!).
- **Platform Design Standard (Narrative Chapter Architecture):**
  Design a calm, configurable vertical editorial arc:
  1. *Tactile Envelope Cover* (Personalized guest salutation + wax seal)
  2. *Hero Editorial Masthead* (Monogram, couple names, primary date & venue summary, atmospheric hero portrait)
  3. *Formal Family Announcement* (Configurable Vietnamese dual-family layout with `Nhà Trai` & `Nhà Gái` parent names + optional lunar calendar date, gracefully collapsible/adaptable for Western/international weddings)
  4. *Love Story Chapters* (Curated editorial text + documentary photography interleaving, never a wall of text)
  5. *Countdown & Event Schedule* (Multi-ceremony cards with directions & calendar links)
  6. *Interactive Multi-Mode Gallery* (Curated photo experience)
  7. *RSVP & Moderated Guestbook Wishes* (Interactive participation & shared warmth)
  8. *Digital Hospitality / Gift Note* (Optional, tasteful, toggleable VietQR / bank card tucked cleanly inside an expandable modal—never screaming for money on the main page!)
  9. *Closing Keepsake Footer* (Thank-you note, replay envelope, share/save)

---

### Dimension 8: Background Music (Including Copyright-Safe Strategy)

- **Market Reality:** Ambient romance music is deeply beloved in Vietnamese digital invitations (*Biihappy*, *CineLove*, *TheSimple*) and boutique interactive sites (*Vowberry*), yet it is consistently the **#1 source of UX breakage and social embarrassment**.
- **Technical & UX Failure Modes Observed:**
  - **Strict Mobile Autoplay Policies:** iOS Safari, Android Chrome, and Zalo/Facebook WebViews block unmuted `<audio autoplay>` unless triggered inside a direct user gesture call stack. Legacy Vietnamese sites attempt aggressive hacky retries or burst loud pop music when guests open the link during a work meeting.
  - **Background Leak:** Audio keeps playing after the guest switches apps in Zalo or locks their phone screen if `document.visibilitychange` / `pagehide` listeners are omitted.
  - **Copyright Infringement & Link Rot:** Many Vietnamese invite builders embed unlicensed mainstream pop MP3s or fragile third-party audio links—violating copyright (DMCA / VCPMC) and risking sudden 404 silence before the wedding day.
- **Platform Design Standard & Copyright-Safe Strategy:**
  - **Gesture-Gated Polite Start:** Music NEVER fires unsolicited on raw page load. Instead, the envelope opening provides two dignified options (or subtle opt-in toggle right beneath the wax seal: *"Mở thiệp kèm nhạc / Open with music"* vs. silent open), triggering audio cleanly inside the tap handler with a smooth 1.5s fade-in at gentle volume (~35–45%).
  - **Persistent Minimalist Audio Controller:** Unobtrusive floating pill (bottom corner, safe-area aware) showing animated subtle waveform/vinyl disc + instant Mute/Unmute tap target (44×44px). Auto-pauses immediately on `visibilitychange` (tab hidden / phone locked) and resumes only if previously active and permitted.
  - **Copyright-Safe Audio Pipeline:** Ship **100% original, royalty-free instrumental compositions** (e.g., bespoke synthesized/composed acoustic piano & warm strings wedding pieces or verified CC0/commercial-royalty-free licensed stems), self-hosted locally within the deployment bundle/CDN, encoded cleanly (e.g., lightweight 96–128 kbps MP3/AAC via FFmpeg), and **lazy-fetched only upon envelope interaction** so audio bytes add 0 KB to initial LCP load.

---

### Dimension 9: Countdown

- **Market Reality:** *Gloweb* peers and *Biihappy* often render blocky boxed countdown clocks with flashing colons that clash visually with serif typography—and leave frozen `00d : 00h : 00m : 00s` counters sitting awkwardly for months after the wedding.
- **Platform Design Standard:**
  - **Editorial Typography:** Hairline dividers, tabular serif numerals, subtle lowercase/small-caps unit captions (`Ngày · Giờ · Phút · Giây` / `Days · Hours · Mins · Secs`).
  - **Timezone Accuracy:** Anchored strictly to the configurable ceremony IANA timezone (e.g., `Asia/Ho_Chi_Minh`) so overseas relatives in Europe/US/Australia see exact remaining hours to the real ceremony start.
  - **Graceful 3-Stage Lifecycle:**
    1. *Pre-Wedding:* Live countdown to the guest's primary ceremony.
    2. *Wedding Day (Live Window):* Transitions to an elegant *"Hôm nay là ngày chung đôi / Today is the Day"* banner surfacing quick venue map & schedule shortcuts.
    3. *Post-Wedding Archival State:* Transitions cleanly to *"Cảm ơn bạn đã chung vui / Happily Married — X Days Together"* preserving the site as a timeless digital keepsake with gallery & guestbook memories intact.

---

### Dimension 10: Wedding Timeline (Vietnamese Multi-Ceremony & International Support)

- **Market Reality:** *WithJoy*, *Riley & Grey*, and *WedSites* excel at multi-day destination schedules (Welcome Dinner, Ceremony, Brunch) with guest-scoped visibility. Vietnamese weddings introduce an equally complex, culturally distinct topology:
  - `Lễ Dạm Ngõ` / `Lễ Ăn Hỏi` (Betrothal / Engagement — intimate family)
  - `Lễ Vu Quy` (Bride's family home ceremony — `Nhà Gái`)
  - `Lễ Thành Hôn` / `Lễ Tân Hôn` (Groom's family ceremony — `Nhà Trai`)
  - `Tiệc Cưới Nhà Gái` & `Tiệc Cưới Nhà Trai` (Two separate banquets, often on different days or in completely different provinces/cities!)
  - Or a unified modern reception (`Tiệc Báo Hỷ` / single joint ceremony).
- **Key Failure Modes Observed:** Showing the wrong city's banquet first to a groom's colleague causes real-world confusion; omitting lunar dates (`Âm lịch`) frustrates traditional elders; lacking `.ics` / Google Calendar export forces guests to manually type dates.
- **Platform Design Standard:**
  - **Data-Driven Multi-Event Architecture:** Support `1..N` configurable events, each tagged by audience side (`groom`, `bride`, `both`, `intimate`), with solar date + optional lunar date (`Ngày ... tháng ... năm ... Âm lịch`), exact time slots (Welcome / Ceremony / Reception), dress code palette swatches, venue hall/floor (`Sảnh / Tầng`), and parking/shuttle notes.
  - **Guest-Scoped Filtering:** Personalized invitation URLs (e.g., `?side=bride` or tokenized guest invite) highlight and prioritize the ceremonies relevant to that guest without cluttering them with private ceremonies they weren't invited to.
  - **One-Tap Calendar Export:** Offer both Google Calendar web URL and standards-compliant `.ics` download (with WebView-safe fallback instructions).

---

### Dimension 11: RSVP

- **Market Reality:** *Zola* and *WithJoy* set the gold standard for guest RSVP UX: **zero account creation, zero password, instant confirmation**. *Biihappy* and *CineLove* integrate RSVP directly into couple spreadsheets and pair it with a public Guestbook / Wishes Wall (`Sổ lưu bút / Lời chúc`).
- **Key Failure Modes Observed:**
  - Forcing login or app installation (*WithJoy* app prompts) causes high mobile abandonment.
  - Public guestbook spam/XSS injections or embarrassing duplicate RSVPs when a guest clicks "Submit" twice on slow 4G.
  - Exposing private guest phone numbers or dietary notes publicly.
- **Platform Design Standard:**
  - **Frictionless Form (<30s completion):** Guest Name (auto-prefilled if arriving via personalized link), Attendance Status (`Tham dự / Attending`, `Rất tiếc không thể tham dự / Regretfully Decline`, optional `Chưa chắc chắn / Tentative`), Specific Event Selection (for multi-ceremony guests), Party Size (`1–6+` guests), Optional Note (dietary/transport), and Optional Public Wish for the Guestbook.
  - **Engineering Resilience:** Idempotent submission (prevent double-clicks/duplicate records), update-existing-RSVP capability, strict Zod validation, rate-limiting & honeypot/anti-spam protection, moderated Guestbook approval workflow so the couple never wakes up to spam on their wedding page, and zero PII leakage in public API responses.

---

### Dimension 12: Map Integration

- **Market Reality:** Many templates embed heavy live Google Maps `<iframe>` blocks directly in the main scroll stream. On mobile, this creates two major failures: (1) a bloated third-party JS payload hurting Core Web Vitals, and (2) "scroll trapping" where a guest swiping down gets stuck panning the map infinitely.
- **Platform Design Standard:**
  - **Zero-Trap Editorial Venue Card:** Present a refined venue card featuring venue name, exact hall/floor (`Sảnh [Tên Sảnh], Tầng [Số]`), full Vietnamese/international address, landmark/parking cue, and a lightweight static/stylized map preview (or explicit click-to-interact map toggle).
  - **Instant Navigation Actions:**
    - Primary button: **"Chỉ đường / Open in Google Maps"** (`https://www.google.com/maps/search/?api=1&query=...` — works reliably inside Zalo & Safari without requiring an API billing key to open navigation!).
    - Secondary action: **"Sao chép địa chỉ / Copy Address"** with instant toast confirmation (essential for pasting into Grab / Xanh SM / Be ride-hailing apps in Vietnam!).
    - Optional Apple Maps handoff for iOS users.

---

### Dimension 13: Mobile Experience (Zalo / Facebook / Messenger In-App WebView Realities)

- **Market Reality:** In North America and Europe, invitations often arrive via email (*Paperless Post*, *Greenvelope*) or SMS and open in Safari/Chrome. **In Vietnam, the overwhelming majority of wedding links are shared via Zalo chats, Zalo family groups, and Facebook Messenger**, opening inside **restricted in-app WebViews**. *CineLove* and *TheSimple* win local adoption largely because they respect this reality, whereas Western platforms completely ignore it.
- **Critical WebView & Mobile Realities Engineered Into Our Requirements:**
  1. **Zalo & Facebook Open Graph (OG) Link Previews:** Zalo's link crawler does not execute client-side JS and caches previews aggressively. Every invitation route MUST serve **server-rendered (SSR/SSG) Open Graph metadata** (`og:title`, `og:description`, `og:image` at crisp `1200×630` under ~300KB, `og:type`), including dynamic personalized OG titles when sharing personalized guest links (`Thiệp mời cưới gửi [Guest Name]`) where privacy settings allow.
  2. **Dynamic Viewport Height (`100dvh` vs `100vh`):** In-app browser toolbars expand/collapse dynamically. Using naive `100vh` causes CTA buttons and wax seals to fall behind Zalo's bottom navigation bar. Use `svh`/`dvh` + `env(safe-area-inset-bottom)` consistently.
  3. **WebView Storage & Download Quirks:** Zalo WebView isolates cookies/storage from Safari/Chrome and occasionally blocks direct `.ics` file downloads or `mailto:`/`maps://` custom URI schemes. Always prefer HTTPS universal links (`https://maps.google.com/...`, Google Calendar web links) and graceful fallbacks.
  4. **Multi-Generational Ergonomics:** Guests range from 22-year-old friends on iPhone 15 Pro to 68-year-old uncles on budget Android devices with system font scaling enabled. Enforce minimum 16px body text (also preventing iOS input focus zoom), 44×44px touch targets, and crystal-clear contrast.
  5. **VietQR Hospitality Flow:** Inside Zalo WebView, guests expecting to send digital wedding gifts (`mừng cưới`) often save the QR image directly to their photo library to scan inside their banking app (Vietcombank, Techcombank, MB, Momo, etc.). Therefore, our optional configurable Gift Modal MUST offer clean **Account Number One-Tap Copy** AND a **Save/Download VietQR Image** action!

---

### Dimension 14: Loading Performance

- **Market Reality:** Luxury photography and tactile motion frequently collide with mobile 4G realities. *Biihappy* and *Gloweb*-style interactive templates routinely bundle unoptimized multi-megabyte hero images, heavy particle canvases, and render-blocking webfont files—causing 6–12 second white screens on mobile data, where guests simply close the Zalo WebView.
- **Platform Performance Targets (Non-Negotiable):**
  - **LCP (Largest Contentful Paint):** `≤ 2.5s` on simulated Slow 4G / mid-range mobile.
  - **CLS (Cumulative Layout Shift):** `< 0.05` (strict explicit aspect ratios / `width` & `height` on every photo, envelope, and font fallback metric matching).
  - **INP (Interaction to Next Paint):** `< 200ms` (smooth 60fps animations using GPU-composited `transform` and `opacity` exclusively; zero layout-thrashing scroll listeners).
  - **Asset Strategy:** Next-gen `AVIF`/`WebP` responsive `srcset` delivery, lightweight inline `blurDataURL` (LQIP) placeholders, strict below-the-fold lazy loading, subsetted variable/static WOFF2 fonts (`latin` + `vietnamese`, `font-display: swap`), and deferred audio loading until envelope interaction.

---

### Dimension 15: Accessibility (WCAG 2.1 AA)

- **Market Reality:** Across all 12 benchmarked platforms, **only Greenvelope visibly prioritizes accessibility**; the luxury boutique segment routinely sacrifices contrast and keyboard/screen-reader usability for ultra-thin light-grey typography and motion gimmicks.
- **Platform Design Standard:**
  - **Color Contrast:** Minimum `4.5:1` contrast for body text and `3:1` for large display headings and interactive icons—including text overlaid on photography via soft gradient scrims.
  - **Motion Safety:** Strict compliance with `@media (prefers-reduced-motion: reduce)` across envelope opening, scroll reveals, parallax, Polaroid tilts, and audio equalizer animations.
  - **Semantic Structure & Assistive Tech:** Proper heading hierarchy (`h1` → `h2` → `h3`), accessible form labels + `aria-live="polite"` RSVP status announcements, descriptive `alt` text on curated couple photography, keyboard focus traps inside modals/lightboxes with `Escape` close support, and visible focus outlines.

---

## 4. 2026 Luxury Wedding Design Trends Synthesis

Synthesizing global editorial leaders (*Riley & Grey*, *Bliss & Bone*, *Paperless Post*, *WedSites*) alongside modern Southeast Asian luxury bridal aesthetics reveals **eight defining 2026 visual and interaction trends** that will shape our creative direction:

| # | 2026 Trend | Aesthetic Essence | How It Elevates Our Platform | Anti-Pattern to Avoid |
|---|---|---|---|---|
| **1** | **Editorial Wedding Design** | Magazine mastheads (*Vogue Weddings*, *Kinfolk*, *Cereal*), asymmetric column rhythm, bold typographic statements, generous architectural whitespace. | Turns the invitation from a "form website" into a collectible digital monograph. | Cramped boxes, boxed borders around every section, template clipart. |
| **2** | **Cinematic Scrolling** | Deliberate chapter pacing, soft scroll-triggered reveals, quiet breathing transitions between emotional photography and practical logistics. | Guides the guest emotionally from formal welcome → love story → celebration details without fatigue. | Aggressive scroll-jacking or erratic multi-speed parallax that stutters on mobile. |
| **3** | **Tactile Wax-Seal Envelope** | Subtle cotton-rag paper texture, embossed monogram seal, smooth realistic flap fold and card slide-up—bridging print ceremony with web speed. | Delivers immediate emotional magic upon opening a Zalo link and naturally unlocks optional audio. | Heavy Flash-era skeuomorphism, 6-second unskippable locks, broken 3D WebView transforms. |
| **4** | **Digital Scrapbook / Polaroid** | Curated tactile photo prints with warm ivory margins, subtle hand-placed angles, intimate location/date notes, and tactile stacking. | Adds genuine warmth and personal memory amidst refined minimalism—making guests linger longer. | Chaotic messy collages with overlapping unreadable text on narrow phone screens. |
| **5** | **Film Photography Aesthetic** | 35mm analog color science (warm highlights, gentle skin tones, understated grain, black-and-white documentary moments) + contact-sheet film strip browsing. | Guarantees timelessness—looks equally chic in 2026 and 2036 as an archived keepsake. | Over-saturated HDR filters, harsh neon gradients, sterile stock aesthetics. |
| **6** | **Soft Romantic Minimalism** | Quiet-luxury palettes (warm alabaster, oat, parchment, olive-sage, muted terracotta, espresso ink, champagne hairline rules). | Feels effortlessly expensive, calm, and universally tasteful across young friends and elder relatives. | Cliché neon pink, harsh crimson-gold templates, glitter particle effects. |
| **7** | **Luxury Typography** | High-contrast editorial serifs paired with crisp humanist sans-serifs, generous uppercase eyebrow tracking, tabular numerals, and flawless **Vietnamese diacritic craft**. | Establishes instant luxury authority on the very first painted screen—even before photos load. | Unreadable swooshy script fonts or missing Vietnamese accent glyphs causing Arial fallback. |
| **8** | **Subtle Motion** | Silk-like cubic-bezier easing (`[0.22, 1, 0.36, 1]`), calm opacity/translate micro-interactions, deliberate stillness as contrast, full reduced-motion dignity. | Communicates physical craftsmanship and engineering polish without draining battery or causing dizziness. | Bouncing buttons, spinning stickers, falling petals/snowflakes cluttering text. |

---

## 5. Opportunity Gap & Differentiated Product Concept Recommendation

### 5.1 The Unserved Whitespace

Our 12-platform audit exposes a stark structural gap:

- **No existing global luxury platform** (*Riley & Grey*, *Bliss & Bone*, *Paperless Post*, *WithJoy*) natively serves **Vietnamese family etiquette** (dual-side `Nhà Trai / Nhà Gái`, `Lễ Vu Quy / Lễ Thành Hôn`, lunar dates, Zalo OG previews, VietQR copy/save hospitality, and Vietnamese diacritic editorial typography).
- **No existing Vietnamese platform** (*Biihappy*, *CineLove*, *TheSimple*) achieves **true print-editorial luxury craft** paired with a **ceremonial wax-seal opening**, **multi-mode interactive photography** (Swipe Deck + Polaroid Collage + 35mm Film Strip + Pinch-Zoom Lightbox), **polite copyright-safe audio choreography**, and **WCAG AA / Slow-4G engineering discipline**.

### 5.2 Recommended Positioning: *"Editorial Keepsake + Vietnamese Hospitality"*

We recommend positioning the platform (brand name intentionally left configurable for white-label / studio deployment) around **five unmistakable pillars**:

1. **Print-Editorial Luxury Craft (Zero Clutter, Zero Cliché):** Magazine-grade typography engineered specifically for flawless **Vietnamese & English/Bilingual** rendering, calm negative space, and timeless 2026 quiet-luxury restraint.
2. **Ceremonial Tactile Unboxing (Fast & Skippable):** A silky wax-seal envelope reveal personalized with the guest's name that gracefully unlocks optional original instrumental audio and respects returning visitors and reduced-motion preferences.
3. **Museum-Grade Multi-Mode Photo Experience:** Elevating couple photography from passive grids into curated interactive moments—Editorial Story Masonry, Momentum Swipe Deck, Digital Polaroid Collage, 35mm Film Strip, and Pinch-Zoom Fullscreen Lightbox.
4. **Effortless Vietnamese & International Hospitality:** Config-driven multi-ceremony timeline (`Nhà Trai / Nhà Gái` or single international ceremony), guest-scoped invitation links, zero-login RSVP + moderated Guestbook, one-tap Google Maps & address copy (for Grab/ride-hailing), and a dignified, optional VietQR / Gift modal.
5. **Zalo-Native Mobile Excellence:** Engineered from line one for Zalo & Facebook in-app WebViews—SSR Open Graph previews, `100dvh` safe-area layout, sub-2.5s LCP on 4G, and WCAG AA readability for guests aged 18 to 80.

---

### 5.3 Handoff to Team B (Creative Director): 4 Candidate Visual Directions

To preserve Team B's creative independence in Phase 3, Team A does **not** dictate the final color palette or typography. Instead, based on the competitive gap and 2026 trends, we hand off **four distinct candidate visual directions** for **Agent 04 (Creative Director)** to explore, critique, and select/synthesize:

| Candidate Direction | Aesthetic Thesis | Palette Territory | Typographic Personality | Gallery & Material Signature | Best Market Fit & Trade-Offs |
|---|---|---|---|---|---|
| **Direction A: "Ivory Atelier"** *(Kinfolk / Modern Print Editorial)* | Warm quiet-luxury stationery meets high-fashion print magazine. Timeless, sunlit, dignified across every generation. | Warm cotton ivory, linen oat, deep espresso ink, champagne hairline rules, muted olive-sage accent. | High-contrast Vietnamese-complete editorial serif + clean humanist sans + small-caps tracking. | Crisp cotton-paper wax seal, generous asymmetric editorial grid, refined Polaroid margins & clean film strip. | **Broadest luxury appeal** (beloved by both design-conscious couples and traditional Vietnamese parents). Lowest risk of feeling polarizing. |
| **Direction B: "35mm Keepsake"** *(Analog Film Scrapbook)* | Intimate, poetic, documentary romance inspired by analog film contact sheets and handcrafted heirloom photo albums. | Warm bone parchment, soft sepia-taupe, warm charcoal ink, Kodak-amber / faded terracotta accent. | Poetic classic serif paired with understated monospace date/time stamps (`35MM` archival feel). | Strongest showcase for 35mm Film Strip & tilted Polaroid Collage with handwritten-style location captions. | **Highest emotional storytelling distinctiveness**; ideal for candid/documentary photography, though slightly less formal for ultra-traditional elders unless balanced carefully. |
| **Direction C: "Architectural Nocturne"** *(Velvet & Vellum Minimalism)* | Inspired by *Bliss & Bone*—bold, modern architectural luxury with evening gala sophistication and dramatic contrast. | Warm charcoal/obsidian canvas paired with translucent ivory vellum overlays, pale sand text, brushed antique gold. | Sharp contemporary editorial serif + ultra-clean geometric sans, bold scale contrast. | Dramatic geometric photo masking, monochrome & candlelit framing, metallic embossed wax seal on dark stock. | **Most visually striking & anti-cliché** in the Vietnamese market; trade-off is potential elder readability/cultural hesitation around dark backgrounds for daytime ceremonies unless paired with light ivory card inserts. |
| **Direction D: "Botanical Silk"** *(Contemporary Indochine Heritage)* | Refined modern homage to Vietnamese heritage—rejecting cliché neon red-gold in favor of museum-grade lacquer, celadon silk, and fine-line botanical craft. | Lotus-silk cream, deep lacquer-burgundy or bronze-espresso ink, celadon mist / antique muted gold accents. | Regal classical serif with sculptural Vietnamese diacritics + subtle hairline botanical dividers. | Embossed crimson-lacquer wax seal, silk-textured envelope liner, formal dual-family announcement craftsmanship. | **Deepest cultural resonance in Vietnam** while staying elevated; requires strict creative restraint to avoid drifting back toward traditional template tropes. |

**Evaluation Criteria for Team B (Phase 3):**
1. **Vietnamese Diacritic Excellence:** Does the typography look native, sculptural, and effortless in Vietnamese *and* English?
2. **Multi-Generational Trust:** Will both a 27-year-old art director and a 65-year-old parent feel proud sharing this link in a family Zalo group?
3. **Photography Versatility:** Does the visual system flatter *any* couple's pre-wedding photo set (bright outdoor, studio minimalist, or moody evening) when swapped via configuration?
4. **Mobile & Zalo Rendering Clarity:** Do textures, contrasts, and envelope choreography remain crisp and fast on mid-range Android WebViews?

---

## 6. Team A Cross-Review Sign-Off

### Author Sign-Off — Agent 03 (Market Research Analyst)
- **Status:** `APPROVED / SUBMITTED`
- **Verification Notes:** All 12 global and Vietnamese competitors benchmarked using verified Phase 1 findings. Zero metrics fabricated; limited public indexing on `gloweb.site/templates` transparently disclosed. All 15 deep-dive dimensions, 8 luxury 2026 trends, and 4 candidate creative directions completed without hardcoding any brand name or personal couple identity.

### Product Management Cross-Review — Agent 01 (Product Manager)
- **Status:** `APPROVED WITH PHASE 2 SCOPE GUIDANCE`
- **Critique & Strategic Alignment:**
  1. **Strong Differentiation Thesis:** The "Editorial Keepsake + Vietnamese Hospitality" gap is sharp, defensible, and avoids competing head-to-head with The Knot's vendor marketplace or Zola's e-commerce registry.
  2. **MVP vs. v2 Scope Guardrails for Phase 2 PRD:**
     - *In MVP:* Config-driven invitation engine (100% swappable JSON/TS couple config), personalized guest URL (`?guest=` / `?side=`), wax-seal envelope opening (with skip & reduced-motion), bilingual VI/EN readiness, multi-ceremony timeline (`Nhà Trai / Nhà Gái` support), multi-mode interactive gallery (Editorial Masonry, Swipe Deck, Polaroid Collage, 35mm Film Strip, Lightbox with pinch-zoom), polite copyright-safe audio player, frictionless RSVP + moderated Guestbook backed by real SQLite persistence & Admin moderation view, Google Maps + Copy Address + Calendar export, optional configurable VietQR Gift modal, Zalo-optimized SSR Open Graph tags.
     - *Deferred to v2:* Multi-tenant self-serve WYSIWYG drag-and-drop builder, SaaS billing/coin system, automated SMS/Zalo OA blast campaigns, live guest photo uploads.
  3. **Success KPIs to Carry into PRD:** Mobile LCP `≤ 2.5s`, RSVP completion `< 30s` with zero login friction, `≥ 95` Lighthouse Accessibility & Best Practices, zero Zalo OG preview failures, and Design Critic luxury benchmark sign-off.

### Business Domain Cross-Review — Agent 02 (Business Analyst)
- **Status:** `APPROVED — DOMAIN EDGE CASES LOGGED FOR PHASE 2`
- **Domain & Edge-Case Verification:**
  1. **Vietnamese Ceremonial Nuances Verified:** Dual-family announcement structure (`Ông / Bà Nhà Trai` & `Nhà Gái`), lunar + solar date support, separate `Lễ Vu Quy` / `Lễ Thành Hôn` / `Tiệc Cưới` visibility per guest side, and polite optional VietQR Copy + Save-QR UX inside Zalo WebView are accurately captured.
  2. **Critical Edge Cases Flagged for Phase 2 BA Specification (`PRD_AND_BA.md`):**
     - **Zalo / Facebook In-App WebView Quirks:** `100dvh` toolbar resize, SSR OG image caching, blocked `.ics` downloads, isolated `sessionStorage`.
     - **Autoplay Policy Enforcement:** Graceful silent fallback if OS blocks audio even on tap; clean pause on `visibilitychange` / incoming phone call.
     - **Duplicate & Update RSVP Flows:** Idempotency handling for double-taps on slow 4G + ability for a guest to modify party size or attendance status cleanly without polluting counts.
     - **PII Privacy on Shared Links:** Prevent indexing (`noindex, nofollow` configurable toggle) and sanitize/validate `?guest=` query strings against reflected XSS or awkward URL tampering.
     - **Post-Wedding & Offline/Slow-4G States:** Graceful countdown lifecycle transition (`Pre-Wedding` → `Wedding Day` → `Post-Wedding Keepsake`), friendly offline/retry state on RSVP submission failure, and progressive image loading.

---

*End of Phase 1 Deliverable — Ready for Phase 2 (`docs/PRD_AND_BA.md`) and Phase 3 Creative Direction Handoff.*
