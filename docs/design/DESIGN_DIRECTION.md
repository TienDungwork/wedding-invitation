# Phase 3 — Creative Direction & Photography Art Direction

> **Document ID:** `DOC-PH3-DIR-001`  
> **Phase:** Phase 3 — Creative & Design  
> **Primary Authors:** Agent 04 (Creative Director), Agent 07 (Graphic & Photography Designer)  
> **Cross-Reviewers:** Agent 05 (UI/UX Designer), Agent 06 (Motion & Interaction Designer)  
> **Upstream References:** [MARKET_RESEARCH.md](../MARKET_RESEARCH.md), [PRD.md](../ba/PRD.md), [SRS.md](../ba/SRS.md)  
> **Status:** Approved — Baseline for Design System, Wireframes, Motion & Engineering  
> **Configuration Principle:** Strictly brand-agnostic and couple-agnostic. All personal names, venues, dates, and stories are driven by centralized swappable configuration (`[Partner A]`, `[Partner B]`, `[Monogram]`, `[Demo Config]`).

---

## 1. Executive Creative Thesis

### 1.1 The Anti-Cliché Manifesto
The Vietnamese and global digital wedding invitation market is saturated with two tired extremes: mass-market templates overflowing with saturated pastel pink, faux glitter gold, floating petal particles, and broken Vietnamese diacritic script fonts—or cold, utilitarian Western event pages that lack ceremonial warmth and cultural etiquette.

Our creative direction is anchored in a singular north star:
> **"Editorial Keepsake + Vietnamese Hospitality"** — *A collectible print monograph folded inside a cotton-paper wax-sealed envelope, brought to life with the quiet tactile craft of medium-format 35mm analog photography.*

We achieve perceived luxury through **subtraction, materiality, and typographic authority**:
1. **Print-Editorial Discipline:** Inspired by *Vogue Weddings*, *Kinfolk*, and *Cereal Magazine*—generous 30–40% negative space, deliberate typographic scale contrast, crisp `1px` champagne hairline rules, and asymmetrical photographic framing.
2. **Tactile Analog Warmth:** Rather than sterile clinical minimalism, every touchpoint evokes physical craftsmanship—fine cotton-rag paper tone (`#FAF7F2`), embossed oxblood wax seal (`#6B1D2A`), warm Kodak Portra-inspired color grading, subtle Polaroid borders, and darkroom 35mm film strips.
3. **Multigenerational Vietnamese Dignity:** Equally admired by a 27-year-old art director opening the link on an iPhone 16 Pro and a 68-year-old family elder reading `Nhà Trai / Nhà Gái` formal invitations inside Zalo with system font scaling enabled.
4. **Zero Visual Clichés:** Strictly **no** neon blush/pink gradients, **no** clipart floral garlands, **no** bouncing badges, **no** falling confetti/hearts obstructing photography, and **no** decorative pseudo-gold text that fails WCAG readability.

---

## 2. Emotional & Narrative Arc Across the 12 Chapters

Every visual, typographic, and rhythmic choice serves a six-stage emotional progression from the moment a guest taps the link in Zalo or Messenger:

```mermaid
flowchart LR
    S1["1. ANTICIPATION<br/>Wax-Seal Envelope<br/>(Tactile Ceremony)"]
    S2["2. REVERENCE<br/>Editorial Hero &<br/>Formal Invitation"]
    S3["3. INTIMACY<br/>Our Love Story &<br/>Countdown"]
    S4["4. IMMERSION<br/>Multi-Mode Photo<br/>Gallery (6 Modes)"]
    S5["5. HOSPITALITY<br/>Events, Map, RSVP<br/>& Guestbook"]
    S6["6. KEEPSAKE<br/>Dress Code, VietQR,<br/>Share & Closing"]

    S1 --> S2 --> S3 --> S4 --> S5 --> S6
```

| Stage | Modules Covered | Emotional Tone | Visual Rhythm & Contrast |
|---|---|---|---|
| **1. Anticipation** | `E1` Wax-Seal Envelope | Hushed, personal, ceremonial | Tactile matte cotton stock (`#F3EDE2`), embossed oxblood seal (`#6B1D2A`), personalized guest salutation. |
| **2. Reverence** | `E2` Hero, `E5` Formal Invitation | Timeless, dignified, proud | Full-bleed warm portrait into wide-margin ivory parchment (`#FAF7F2`) with symmetrical `Nhà Trai / Nhà Gái` print typography. |
| **3. Intimacy** | `E3` Love Story, `E6` Countdown | Romantic, editorial, unhurried | Asymmetric magazine plates (`01`–`04`) paired with spacious tabular serif numerals anchored by hairline dividers. |
| **4. Immersion** | `E4` Multi-Mode Gallery | Tactile, nostalgic, playful-yet-refined | Seamless shift across ivory editorial canvas, angled warm Polaroids, darkroom 35mm cellulose strip (`#171412`), and fullscreen zoom lightbox. |
| **5. Hospitality** | `E7` Timeline, `E8` Map, `E9` RSVP, `E10` Guestbook | Effortless, reassuring, warm | Crisp scannable cards (`#FFFFFF` / `#F3EDE2`), ultra-legible `Be Vietnam Pro` UI copy, forgiving validation and joyful confirmations. |
| **6. Keepsake** | `E11` Music Pill, `E12` Extras & Footer | Gracious, generous, lasting | Discreet Dress Code swatches, modal-tucked VietQR hospitality, clean QR/Zalo share tools, and poetic archival sign-off. |

---

## 3. Exploration & Critical Comparison of 4 Visual Concepts

Per Phase 1 handoff (`MARKET_RESEARCH.md §5.3`) and Creative Direction discipline, Agent 04 explored and rigorously stress-tested **four distinct visual territories** before selecting the flagship identity.

### Concept A — Editorial Luxury (*"Ivory Atelier"*)
- **Aesthetic Essence:** High-fashion print stationery (*Vogue Weddings*, *Kinfolk*, *Riley & Grey*) infused with quiet cotton-rag tactility and deep heirloom lacquer-burgundy wax.
- **Core Palette:** Warm Ivory/Alabaster Parchment (`#FAF7F2`), Cotton Paper Surface (`#F3EDE2`), Champagne Brass Hairlines (`#C5A46D`), Accessible Antique Brass Ink (`#7C5E2A`), Deep Oxblood/Burgundy Wax (`#6B1D2A`), Espresso Charcoal Ink (`#1F1A17`).
- **Typography Mood:** Sculptural high-contrast editorial serif (`Cormorant Garamond`) + formal reading serif (`Lora`) + ultra-clean Vietnamese neo-grotesk (`Be Vietnam Pro`).
- **Strengths:** Highest multi-generational credibility in Vietnam (warm ivory + deep oxblood subtly honors traditional wedding auspiciousness without ever feeling loud or cliché); makes *any* couple's pre-wedding photography look gallery-framed; effortlessly achieves `> 16:1` primary contrast on daylight mobile screens.
- **Trade-offs:** Without deliberate analog craft details (paper grain, wax seal depth, Polaroid/35mm gallery textures), pure ivory minimalism can risk feeling overly formal or restrained for playful younger couples.

### Concept B — Modern Romantic (*"Botanical Silk"*)
- **Aesthetic Essence:** Contemporary Indochine silk and garden softness—organic fluid curves, soft blush-linen washes, dusty wine ink, and muted celadon sage botanicals.
- **Core Palette:** Soft Blush-Linen (`#FBF8F6`), Warm Petal Surface (`#F4ECEA`), Dusty Wine (`#7A3B48`), Celadon Sage (`#3E5847`), Plum Charcoal Ink (`#262022`).
- **Typography Mood:** Softer calligraphic editorial serifs with more prominent handwritten accents (`Charm`) and delicate rounded framing.
- **Strengths:** Deeply romantic and approachable; appeals strongly to outdoor garden/resort weddings and couples wanting delicate softness without harsh neon pink.
- **Trade-offs:** Sits closer to existing Vietnamese floral/pastel template territory (`CineLove` / `TheSimple`), reducing instant visual differentiation; dusty blush tints can subtly clash with bold red `Áo Dài` or moody studio photography if swapped via config.

### Concept C — Cinematic Memory (*"35mm Keepsake"*)
- **Aesthetic Essence:** Intimate analog documentary romance inspired by Kodak Portra 400 medium-format contact sheets, heirloom scrapbooks, and indie cinema titles.
- **Core Palette:** Warm Bone Parchment (`#F5EFE6`), Aged Sand Surface (`#EAE0D2`), Deep Espresso (`#221B17`), Darkroom Film Strip (`#171412`), Portra Terracotta Accent (`#8C3B2B`), Warm Amber Sprocket (`#D4A359`).
- **Typography Mood:** Editorial serif (`Lora` / `Cormorant Garamond`) paired with archival frame codes (`PHOTO 01`, `01A`), tactile tape/Polaroid framing, and nostalgic handwritten notes (`Charm`).
- **Strengths:** Unmatched emotional memorability and anti-template originality; elevates candid, travel, and film photography extraordinarily well; transforms the invitation into a genuine digital photo book.
- **Trade-offs:** As a standalone global theme, heavy scrapbook nostalgia can feel slightly informal for conservative `Nhà Trai / Nhà Gái` parents distributing formal `Lễ Thành Hôn` announcements to business peers and elders.

### Concept D — Architectural Nocturne (*"Obsidian Champagne"*)
- **Aesthetic Essence:** Inspired by *Bliss & Bone*—black-tie gallery exhibition minimalism with dramatic candlelit contrast, obsidian canvas, alabaster typography, and brushed gold hairlines.
- **Core Palette:** Deep Obsidian (`#12100E`), Smoked Charcoal Surface (`#1C1815`), Alabaster Serif Ink (`#F5F0E8`), Brushed Champagne Gold (`#C5A46D`), Smoked Taupe (`#9C8F82`).
- **Typography Mood:** Razor-sharp scale contrast, ultra-minimal architectural framing, fine `1px` gold borders, luminous monochrome & candlelit photography.
- **Strengths:** Instantly dramatic and unmistakably anti-cliché in the Vietnamese market; dazzling for evening hotel black-tie galas and OLED smartphone displays.
- **Trade-offs:** Significant cultural friction in Vietnam for traditional daytime ceremonies (`Lễ Vu Quy / Lễ Thành Hôn`), where dark/black canvases are often discouraged by elders for auspicious wedding announcements; bright sunlit outdoor pre-wedding photos can look harsh or boxed on deep obsidian; OLED glare/halation reduces readability for guests aged 60+ with astigmatism.

---

### 3.1 Weighted Concept Evaluation Matrix

Each concept is scored `1–10` across six criteria directly traceable to `MARKET_RESEARCH.md` and `PRD.md` KPIs:

| Evaluation Criterion | Weight | Concept A:<br/>Ivory Atelier | Concept B:<br/>Botanical Silk | Concept C:<br/>35mm Keepsake | Concept D:<br/>Obsidian Champagne |
|---|---:|---:|---:|---:|---:|
| **1. Editorial Uniqueness & Craft** | 20% | 9.2 | 7.4 | 9.4 | 9.5 |
| **2. Vietnamese Multigenerational Legibility & Cultural Trust** | 20% | **9.8** | 8.5 | 8.2 | 5.8 |
| **3. Photography Elevation & Config Versatility** | 20% | **9.6** | 7.8 | 8.9 | 7.6 |
| **4. Emotional Warmth & Intimacy** | 15% | 8.8 | 9.0 | **9.6** | 7.5 |
| **5. Technical Performance & WebView Clarity** | 15% | **9.5** | 9.0 | 8.8 | 8.7 |
| **6. Non-Cliché Luxury Positioning** | 10% | **9.5** | 7.2 | 9.4 | 9.6 |
| **Weighted Composite Score (`/ 10.0`)** | **100%** | **9.43** | **8.20** | **9.01** | **7.94** |

---

## 4. Selected Winning Direction & Theme-Token Strategy

### 4.1 Primary Winning Concept: **Concept A — Editorial Luxury ("Ivory Atelier") + Tactile 35mm Keepsake Craft Synthesis**

**Decision Rationale:**
**Concept A ("Ivory Atelier")** wins decisively (`9.43 / 10`), and we intentionally elevate its one potential weakness (excessive formality) by weaving **Concept C's ("35mm Keepsake") tactile analog craftsmanship** into the emotional centerpiece modules:

1. **Ivory Atelier as the Architectural Backbone (`#FAF7F2` / `#F3EDE2` / `#1F1A17` / `#6B1D2A` / `#C5A46D`):**
   - Delivers museum-grade *Vogue / Kinfolk* typography, sunlit cotton-paper calm, and deep heirloom oxblood wax (`#6B1D2A`)—a mature, wine-deep evolution of Vietnamese wedding auspiciousness that rejects bright template red and neon pink.
   - Guarantees neutral, gallery-wall neutrality so *any* couple's photo set (traditional `Áo Dài`, white gown studio, Dalat forest, beach sunset, or European street) looks elevated when swapped via config.
   - Achieves `16.13:1` ink contrast for crystal-clear reading across 360px Zalo WebViews and 68-year-old guests' eyes.

2. **Tactile 35mm Keepsake Touches Woven Where Emotion Peaks:**
   - **Wax-Seal Envelope (`E1`):** Fine SVG cotton paper grain (3% opacity), subtly folded triangular flap shadow, and richly shaded embossed oxblood wax seal (`#6B1D2A`) stamped with champagne brass (`#C5A46D`) couple monogram.
   - **Digital Polaroid Collage (`E4`):** Authentic warm matte print frames (`#FFFDF9`), delicate `0.5deg–3deg` organic placement, and handwritten `Charm` caption ink.
   - **35mm Film Strip (`E4`):** Intentional darkroom contrast moment—a dark cellulose strip (`#171412`) with warm Kodak-amber frame codes (`01A`–`08A`, `#D4A359`) and sprocket perforations that creates dramatic pacing right in the middle of the ivory editorial scroll!

3. **Config-Driven Multi-Preset Token Extensibility (`theme.preset`):**
   - Because our Design System (`DESIGN_SYSTEM.md`) separates semantic CSS tokens from raw hex values, couples or studios can switch between three curated, WCAG-verified presets via a single configuration line:
     - `ivory-atelier` *(Default Flagship — Concept A + Tactile 35mm Keepsake)*
     - `cinematic-memory` *(Concept C — Warm Bone, Espresso & Portra Terracotta)*
     - `modern-romantic` *(Concept B — Blush-Linen, Dusty Wine & Celadon Sage)*

---

## 5. Bespoke Demo Photography Art Direction Brief (Agent 07)

To ensure our flagship demo feels like an authentic *Kinfolk* / *Vogue Weddings* feature—while remaining **100% anonymized, brand-agnostic, and free of identifiable real individuals or third-party watermarked stock**—Phase 5 will generate/curate **10 cohesive editorial photographs** adhering strictly to this art direction brief.

### 5.1 Master Photographic Aesthetic Rules (All 10 Assets)
- **Camera & Film Emulation:** Medium-format 120mm / 35mm analog aesthetic modeled on **Kodak Portra 400** (creamy warm highlights, natural golden-hour skin tones, soft shadow roll-off, whisper-fine organic grain—never digital HDR, never neon cyan/orange).
- **Color Harmony:** Predominantly warm ivory, silk champagne, natural linen, sunlit limestone architecture, muted olive/eucalyptus foliage, espresso/black formal tailoring, and subtle terracotta/burgundy florals so every image integrates seamlessly onto `#FAF7F2` ivory parchment.
- **Lighting:** Soft directional late-afternoon sunlight (golden hour), diffused overcast window light through sheer linen curtains, or warm candlelit interior glow. Zero harsh direct flash.
- **Anonymization & Editorial Restraint (Mandatory):** Subjects are framed artfully from **wide architectural distances, soft over-the-shoulder angles, silhouetted twilight profiles, veiled soft-focus portraits, or intimate editorial detail crops** (hands intertwined, silk gown movement, floral bouquet, table stationery). **Zero identifiable real-world celebrities, zero real personal names, zero watermarks, zero AI-glossy plastic skin.**
- **Delivery Format:** High-resolution source master (`>= 1600px` wide) optimized into Next.js `AVIF`/`WebP` with explicit natural `width`/`height`, calibrated `objectPosition` focal points, and warm-tinted LQIP `blurDataURL`.

### 5.2 Complete 10-Asset Production Manifest

This manifest cleanly populates the **Editorial Hero**, all **4 Love Story Chapters**, and all **8 Curated Gallery Plates (`PHOTO 01`–`PHOTO 08`)** with cohesive storytelling continuity and zero awkward cropping:

| Asset ID | Filename | Placement Mapping | Aspect Ratio & Orientation | Focal Point (`object-position`) | Visual Composition, Lighting & Art Direction Specification |
|---|---|---|---|---|---|
| **`ASSET-01`** | `hero-cover.jpg` | **Hero Cover (`E2`)** *(also OG preview source)* | `3:4` Portrait (`1200×1600`)<br/>*(desktop crop-safe center-upper band)* | `50% 28%` | **Editorial Magazine Masthead Portrait:** Couple walking hand-in-hand beneath a sunlit neoclassical stone colonnade in soft golden-hour light; bride in minimal ivory matte-silk gown with flowing sheer veil catching warm breeze, groom in timeless espresso-black tailored tuxedo; photographed from mid-wide editorial distance with generous warm sky/architecture headroom above for clean masthead typography and gentle bottom contrast scrim. |
| **`ASSET-02`** | `story-01-first-meeting.jpg` | **Love Story Ch. 01 (`E3`)** | `4:5` Portrait (`1200×1500`) | `50% 45%` | **Chapter 01 — First Encounter:** Intimate atmospheric editorial frame at a sunlit heritage coffee atelier; two ceramic espresso cups resting on a travertine table beside an open linen-bound book and soft dappled afternoon sunlight casting leaf shadows across warm plaster walls; soft silhouetted figures partially visible in the warm background bokeh. |
| **`ASSET-03`** | `photo-01-morning-light.jpg` | **Gallery `PHOTO 01` (`E4`)** & **Love Story Ch. 02** | `3:4` Portrait (`1200×1600`) | `50% 35%` | **Window Light Reverie:** Bride standing in profile beside tall French wooden shutters draped in sheer ivory linen; soft diffused morning light illuminating delicate pearl earrings, silk gown drape, and a minimalist white calla lily bouquet; painterly *Kinfolk* editorial quietness. |
| **`ASSET-04`** | `photo-02-hands-rings.jpg` | **Gallery `PHOTO 02` (`E4`)** & **Love Story Ch. 03 (Proposal)** | `3:2` Landscape (`1500×1000`) | `50% 50%` | **Intimate Detail — The Promise:** Macro medium-format close-up of the couple's intertwined hands resting lightly against textured ivory silk and tailored wool lapel, catching warm late-afternoon light on understated gold wedding bands; shallow depth-of-field, warm film grain, emotional stillness. |
| **`ASSET-05`** | `photo-03-courtyard-walk.jpg` | **Gallery `PHOTO 03` (`E4`)** | `2:3` Portrait (`1200×1800`) | `50% 30%` | **Architectural Promenade:** Editorial wide shot from behind/three-quarter angle as the couple strolls down a sun-drenched ochre-limestone courtyard lined with cypress and olive trees; long dramatic afternoon shadows; flowing bridal silk veil in subtle motion—pure *Vogue Weddings* composition. |
| **`ASSET-06`** | `photo-04-vintage-embrace.jpg` | **Gallery `PHOTO 04` (`E4`)** | `3:2` Landscape (`1500×1000`) | `50% 38%` | **35mm Black-and-White Documentary Moment:** Timeless high-craft Ilford HP5 monochrome photograph of the couple laughing softly during a quiet embrace beside vintage wooden doors; candid motion blur on moving veil hem, rich charcoal blacks, luminous silver-ivory highlights—breaks color rhythm brilliantly inside Masonry & Film Strip modes. |
| **`ASSET-07`** | `photo-05-floral-still-life.jpg` | **Gallery `PHOTO 05` (`E4`)** | `4:5` Portrait (`1200×1500`) | `50% 50%` | **Botanical & Stationery Still Life:** Overhead/45-degree editorial tabletop styling on raw travertine stone: cotton-rag wedding stationery with a deep oxblood wax seal, silk ribbon in muted champagne, heirloom white garden roses, and dried olive sprigs bathed in directional window light. |
| **`ASSET-08`** | `photo-06-balcony-twilight.jpg` | **Gallery `PHOTO 06` (`E4`)** | `3:4` Portrait (`1200×1600`) | `50% 32%` | **Golden-Hour Terrace:** Couple standing close on a heritage stone balcony overlooking misty hills at dusk; backlit amber rim light catching silk veil edges and warm silhouettes; serene cinematic depth reminiscent of 35mm European/Dalat destination portraiture. |
| **`ASSET-09`** | `photo-07-reception-table.jpg` | **Gallery `PHOTO 07` (`E4`)** & **Love Story Ch. 04 (The Wedding)** | `3:2` Landscape (`1500×1000`) | `50% 55%` | **Candlelit Banquet Atmosphere:** Editorial long-table wedding reception bathed in warm taper candlelight at twilight: ivory linen drapes, crystal coupe glasses, understated white florals, muted brass candleholders, soft warm bokeh depth evoking gracious evening hospitality. |
| **`ASSET-10`** | `photo-08-champagne-toast.jpg` | **Gallery `PHOTO 08` (`E4`)** | `4:5` Portrait (`1200×1500`) | `50% 40%` | **Closing Celebration Frame:** Candid documentary shot of two crystal champagne coupes raised gently in warm evening glow with soft-focus sparkler/string lights twinkling against deep espresso twilight; effortless joy and lasting keepsake energy. |

### 5.3 Gallery Curation Cadence (`PHOTO 01`–`PHOTO 08`)
Notice how the 8 gallery plates (`ASSET-03` through `ASSET-10`) intentionally alternate **aspect ratios** (`3:4`, `3:2`, `2:3`, `3:2`, `4:5`, `3:4`, `3:2`, `4:5`) and **visual scale** (wide architectural → intimate macro → documentary monochrome → still life → twilight celebration). This deliberate rhythm guarantees that:
- **Editorial Masonry** creates a true asymmetrical magazine spread without monotonous tile rows.
- **Digital Polaroid Collage** mixes intimate detail shots with sweeping portraits so each frame feels hand-picked.
- **35mm Film Strip** plays like a coherent short film from morning light (`01A`) to candlelit twilight toast (`08A`).
- **Swipe Deck & Lightbox** maintain emotional momentum from frame `01 / 08` through `08 / 08`.

---

## 6. Cross-Review Sign-Off

- **Agent 04 (Creative Director — Primary Author):** `APPROVED` — Four concepts rigorously compared; **Ivory Atelier + Tactile 35mm Keepsake synthesis** establishes unmistakable editorial luxury with zero pink/gold template clichés while maintaining multi-preset theme token extensibility.
- **Agent 07 (Graphic & Photography Designer — Co-Author):** `APPROVED` — 10-asset Kodak Portra 400 editorial photography brief guarantees harmonious color grading, aspect-ratio rhythm across all 6 gallery modes, safe focal points, and strict anonymization.
- **Agent 05 (UI/UX Designer — Reviewer):** `APPROVED` — High daylight contrast (`#FAF7F2` vs `#1F1A17`) and disciplined restraint guarantee multi-generational clarity for Vietnamese elders and young guests alike; confirmed Champagne Brass `#C5A46D` is restricted to decorative hairlines while `#7C5E2A` handles light-surface text.
- **Agent 06 (Motion & Interaction Designer — Reviewer):** `APPROVED` — Material palette (cotton rag paper, embossed oxblood wax seal, darkroom 35mm cellulose strip, Polaroid cardstock) provides grounded physical metaphors for calm, 60fps tactile choreography.
