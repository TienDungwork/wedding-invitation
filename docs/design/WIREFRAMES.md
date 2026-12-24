# Phase 3 — Information Architecture & Multi-Viewport Wireframes

> **Document ID:** `DOC-PH3-WIR-001`  
> **Phase:** Phase 3 — Creative & Design  
> **Primary Author:** Agent 05 (UI/UX Designer)  
> **Co-Author / Reviewers:** Agent 04 (Creative Director), Agent 06 (Motion & Interaction Designer), Agent 07 (Graphic & Photography Designer)  
> **Upstream References:** [PRD.md](../ba/PRD.md), [SRS.md](../ba/SRS.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)  
> **Status:** Approved — Blueprint for Component Architecture & Responsive Layout

---

## 1. End-to-End Guest Experience Flow & Architecture

```mermaid
flowchart TD
    LINK["Shared Link in Zalo / Messenger / Browser<br/>/?guest=...&side=groom|bride"] --> SSR["SSR Metadata + OG Card Render"]
    SSR --> CHECK{"Session opened or ?open=1?"}
    CHECK -- "No (First Visit)" --> M01["01. Wax-Seal Envelope Gate<br/>(Personalized Greeting + Audio Opt-In + Skip)"]
    CHECK -- "Yes (Returning Guest)" --> M02
    M01 -- "Tap Wax Seal / Mở thiệp / Skip" --> M02["02. Editorial Magazine Hero"]
    M02 --> M03["03. Formal Wedding Invitation<br/>(Nhà Trai / Nhà Gái + Multi-Ceremony)"]
    M03 --> M04["04. Editorial Countdown<br/>(Pre / Live Day / Post Archive)"]
    M04 --> M05["05. Our Love Story (Chapters 01–04)"]
    M05 --> M06["06. Multi-Mode Photo Gallery<br/>(Swipe · Polaroid · Film · Masonry · Story + Lightbox)"]
    M06 --> M07["07. Wedding Events & Day-Of Timeline"]
    M07 --> M08["08. Location & Navigation<br/>(Non-Trap Map Preview + Maps/Copy)"]
    M08 --> M09["09. Live RSVP Interactive Form"]
    M09 --> M10["10. Moderated Wishes Guestbook"]
    M10 --> M11["11. Curated Extras<br/>(Dress Code · Gift Modal · Share/QR · Calendar · FAQ)"]
    M11 --> FOOTER["Closing Keepsake Footer + Replay Envelope"]

    M12["12. Persistent Chrome:<br/>Floating Music Pill + Subtle Jump Nav"] -. "Always reachable post-envelope" .-> M02
    ADMIN["Protected Host Route: /admin<br/>(HttpOnly Cookie Auth · RSVP Totals · Wish Moderation)"] -. "Separate host boundary" .-> M10
```

---

## 2. Detailed Wireframe Specifications (All 12 Core Experiences)

Each experience specifies exact structural composition across **Mobile (`390px`)** and **Desktop (`1440px`)**, component hierarchy, and interactive affordances.

---

### Experience 01: Wax-Seal Envelope Opening Threshold (`E1` — `FR-001`–`FR-005`)

- **Viewport Sizing:** `min-height: 100dvh` (`100vh` fallback), centered flex column, safe-area top/bottom padding, background `#F3EDE2` with subtle SVG cotton rag grain.
- **Guest Personalization:** Displays sanitized `?guest=` parameter (capped at 60 chars, React escaped) or fallback `"Quý khách & Gia đình"`.

```text
MOBILE (390x844)                                  DESKTOP (1440x900)
+--------------------------------------+          +------------------------------------------------------------------+
|   [safe-area-top]    [Bỏ qua ->]     |          |                                              [Bỏ qua hiệu ứng]   |
|                                      |          |                                                                  |
|          THIỆP MỜI CƯỚI              |          |                       THIỆP MỜI CƯỚI                             |
|            [A & B]                   |          |                     [Partner A & B]                            |
|                                      |          |                                                                  |
|  +--------------------------------+  |          |               +----------------------------------+               |
|  |\                              /|  |          |               |\         [Envelope Liner]       /|               |
|  |  \    Trân trọng kính mời    / |  |          |               |  \     Trân trọng kính mời     / |               |
|  |    \   [Tên Khách Mời]     /   |  |          |               |    \     [Tên Khách Mời]     /   |               |
|  |      \       (( ))       /     |  |          |               |      \       (( A&B ))     /     |               |
|  |        \   [WAX SEAL]  /       |  |          |               |        \   [OXBLOOD SEAL] /      |               |
|  |          \   Mở thiệp/         |  |          |               |          \   Mở thiệp   /        |               |
|  |            \-------/           |  |          |               |            \---------/           |               |
|  |                                |  |          |               |        [Date · City Tagline]     |               |
|  +--------------------------------+  |          |               +----------------------------------+               |
|                                      |          |                                                                  |
|     [ (o) Mở thiệp kèm nhạc ]       |          |                    [ (o) Mở thiệp kèm nhạc nhẹ ]                  |
|      Nhấn vào con dấu để mở          |          |                 Nhấn vào con dấu sáp để mở thiệp                 |
|   [safe-area-bottom]                 |          |                                                                  |
+--------------------------------------+          +------------------------------------------------------------------+
```
- **Interactive Controls:**
  1. **Wax Seal Button (`68×68px` embossed oxblood circle, `role="button"`, `aria-label="Mở thiệp mời"`):** Primary tactile trigger; entire envelope card is also clickable for effortless elderly ergonomics.
  2. **Pre-Open Audio Preference Toggle (`44px` tall pill):** Switchable before tap (`[♪] Kèm nhạc nhẹ` ON by default for post-tap unlock vs `[🔇] Mở không tiếng`). Zero audio plays before tap (`FR-005`).
  3. **Skip Link (`44×44px` hit area top-right):** `"Bỏ qua"` / `"Mở ngay"` immediately reveals Hero and writes `sessionStorage` opened flag (`FR-004`).

---

### Experience 02: Editorial Magazine Hero (`E2` — `FR-006`–`FR-008`)

```text
MOBILE (390x844)                                  DESKTOP (1440x900) — Split Asymmetric Magazine Spread
+--------------------------------------+          +------------------------------------------------------------------+
|  [Minimal Sticky Nav appears after]  |          |  [Minimal Editorial Top Nav: Câu chuyện · Album · Lịch trình · RSVP]|
|  +--------------------------------+  |          |                                                                  |
|  |  SAVE THE DATE · [DD.MM.YYYY]  |  |          |  +--------------------------+  +------------------------------+  |
|  |         (top scrim)            |  |          |  |                          |  |  ISSUE NO. 01 · [DD.MM.YYYY] |  |
|  |                                |  |          |  |                          |  |                              |  |
|  |       [HERO COVER PHOTO]       |  |          |  |    [HERO COVER PHOTO]    |  |      [Partner A]             |  |
|  |         object-pos 50% 28%     |  |          |  |    Framed 3:4 Plate      |  |          &                   |  |
|  |                                |  |          |  |    2px Archival Corner   |  |      [Partner B]             |  |
|  |         (bottom scrim)         |  |          |  |                          |  |                              |  |
|  |       [Partner A]              |  |          |  |                          |  |  ──────────                  |  |
|  |            &                   |  |          |  |                          |  |  [Solar Date]                |  |
|  |       [Partner B]              |  |          |  |                          |  |  ([Lunar Date · City])       |  |
|  |   ──────────────────────────   |  |          |  |                          |  |                              |  |
|  |   [Solar Date] · [City]        |  |          |  |                          |  |  "Poetic two-line vow quote  |  |
|  |   "Poetic short opening vow"   |  |          |  |                          |  |   in Cormorant Italic..."    |  |
|  |              ↓                 |  |          |  |                          |  |                              |  |
|  +--------------------------------+  |          |  +--------------------------+  |  [Xác nhận tham dự]  [↓ Cuộn]|  |
+--------------------------------------+          +------------------------------------------------------------------+
```
- **Key UX Decision:** On Mobile (`< 1024px`), full-bleed `min-h-[92dvh]` portrait frame with dual-band `--scrim-hero` delivers immersive cinema drama while protecting `>= 7:1` white text legibility. On Desktop (`>= 1024px`), a 55/45 asymmetric editorial magazine spread frames the portrait untouched on the left beside crisp ivory-parchment masthead typography on the right—preserving full photo integrity without awkward landscape head-cropping!

---

### Experience 03: Formal Wedding Invitation (`E5` — `FR-019`–`FR-022`)

```text
MOBILE (390px)                                    DESKTOP (1440px — max-w 820px Letterpress Sheet)
+--------------------------------------+          +------------------------------------------------------------------+
|        THIỆP BÁO HỶ · LỄ CƯỚI       |          |     +======================================================+     |
|        Trân Trọng Kính Mời           |          |     |              THIỆP MỜI LỄ THÀNH HÔN                 |     |
|  +--------------------------------+  |          |     |              Trân Trọng Kính Mời                     |     |
|  |  Kính gửi: [Sanitized Guest]   |  |          |     |       [  Kính gửi: Quý khách [Tên khách]  ]          |     |
|  +--------------------------------+  |          |     |                                                      |     |
|                                      |          |     |     NHÀ TRAI            |          NHÀ GÁI           |     |
|  NHÀ TRAI                            |          |     |  Ông [Groom Father]     |     Ông [Bride Father]     |     |
|  Ông [Groom Father]                  |          |     |  Bà  [Groom Mother]     |     Bà  [Bride Mother]     |     |
|  Bà  [Groom Mother]                  |          |     |  [Hometown / Address]   |     [Hometown / Address]   |     |
|  [Hometown / City]                   |          |     |                         |                            |     |
|  ──────────                          |          |     |               Trân trọng báo tin lễ cưới           |     |
|  NHÀ GÁI                             |          |     |          [Partner A]   &   [Partner B]               |     |
|  Ông [Bride Father]                  |          |     |                                                      |     |
|  Bà  [Bride Mother]                  |          |     |  +------------------------+ +----------------------+ |     |
|  [Hometown / City]                   |          |     |  | LỄ VU QUY (Nhà Gái)    | | LỄ THÀNH HÔN & TIỆC | |     |
|                                      |          |     |  | 08:30 · [Solar Date]   | | 18:00 · [Solar Date] | |     |
|  [Ceremony Card 1 — Priority Side]   |          |     |  | ([Lunar Date])         | | ([Lunar Date])       | |     |
|  [Ceremony Card 2 — Optional]        |          |     |  | [Venue · Sảnh/Tầng]    | | [Venue · Sảnh/Tầng]  | |     |
|                                      |          |     |  +------------------------+ +----------------------+ |     |
|  Trang phục: (●)(●)(●)(●) Xem thêm  |          |     |   Trang phục: (●)(●)(●)(●) · [Xem bảng màu] [RSVP ->]|     |
+--------------------------------------+          +-----+======================================================+-----+
```
- **Config Resilience (`EC-11`):** If `ceremonyMode === 'single'` or `dualFamilyEnabled === false`, the dual-family grid collapses gracefully into a single centered formal announcement. If `?side=bride` or `?side=groom` is supplied, that side's ceremony card rises first and receives an oxblood hairline highlight pill (`"Lời mời dành riêng cho bạn"`).

---

### Experience 04: Editorial Countdown (`E6` — `FR-023`–`FR-025`)

```text
STATE 1: PRE-WEDDING (Live Tabular Countdown)
MOBILE (390px) — 4-Col Hairline Bar               DESKTOP (1440px) — Spacious Editorial Monolith
+--------------------------------------+          +------------------------------------------------------------------+
|        ĐẾM NGƯỢC NGÀY CHUNG ĐÔI      |          |                   ĐẾM NGƯỢC NGÀY CHUNG ĐÔI                       |
|   42   |   08   |   15   |   29      |          |          42       |       08       |       15       |       29   |
|  NGÀY  |  GIỜ   |  PHÚT  |  GIÂY     |          |         NGÀY      |      GIỜ       |      PHÚT      |      GIÂY  |
|        [+ Thêm vào Lịch]             |          |                     [+ Thêm vào Lịch cá nhân]                    |
+--------------------------------------+          +------------------------------------------------------------------+

STATE 2: WEDDING DAY LIVE WINDOW                  STATE 3: POST-WEDDING ARCHIVAL KEEPSAKE
+--------------------------------------+          +------------------------------------------------------------------+
|        HÔM NAY LÀ NGÀY CHUNG ĐÔI     |          |                  CẢM ƠN BẠN ĐÃ CHUNG VUI                         |
|  "Hẹn gặp bạn trong khoảnh khắc..."  |          |         Hạnh phúc bên nhau · 128 Ngày Trọn Vẹn                   |
|  [Xem Lịch trình]  [Chỉ đường ngay]  |          |          "Mỗi lời chúc và kỷ niệm đều được lưu giữ..."           |
+--------------------------------------+          +------------------------------------------------------------------+
```
- **Hydration Safety (`FR-024`):** Initial SSR renders clean non-jittering em-dashes (`—`) inside fixed-width `min-w-[2ch]` tabular boxes, hydrating smoothly on mount with zero React hydration mismatch warnings.

---

### Experience 05: Our Love Story Timeline (`E3` — `FR-009`–`FR-011`)

```text
MOBILE (390px) — Vertical Editorial Spine         DESKTOP (1440px) — Alternating Magazine Cadence
+--------------------------------------+          +------------------------------------------------------------------+
|        CÂU CHUYỆN CỦA CHÚNG MÌNH     |          |                     CÂU CHUYỆN CỦA CHÚNG MÌNH                    |
|  01 ──────────────────── [2021]      |          |                                                                  |
|  +--------------------------------+  |          |   +-------------------------+      01 · MÙA THU 2021             |
|  |         [STORY PHOTO 01]       |  |          |   |    [STORY PHOTO 01]     |      Lần Đầu Gặp Gỡ                |
|  +--------------------------------+  |          |   |      4:5 Portrait       |      "Editorial paragraph in       |
|  Lần Đầu Gặp Gỡ                      |          |   +-------------------------+       Lora 18px, max 46ch..."      |
|  "Short intimate chapter copy..."    |          |                                                                  |
|                                      |          |      02 · XUÂN 2022                +-------------------------+   |
|  02 ──────────────────── [2022]      |          |      Hẹn Hò Đầu Tiên               |    [STORY PHOTO 02]     |   |
|  +--------------------------------+  |          |      "Editorial paragraph..."      |      3:4 Portrait       |   |
|  |         [STORY PHOTO 02]       |  |          |                                    +-------------------------+   |
|  +--------------------------------+  |          |   (Chapters 03 & 04 continue alternating rhythm...)              |
+--------------------------------------+          +------------------------------------------------------------------+
```

---

### Experience 06: Multi-Mode Photo Gallery (`E4` — `FR-012`–`FR-018`)

- **Mode Switcher Bar:** Sticky-capable horizontal pill tablist (`role="tablist"`, scrollable cleanly inside safe padding on `360px` with subtle edge fade) exposing all **5 embedded modes** + active photo counter (`01 / 08`):
  `[ Trượt thẻ (Swipe) ]  [ Polaroid ]  [ Cuộn Phim 35mm ]  [ Tạp chí (Masonry) ]  [ Câu chuyện ảnh ]`
- Tapping **any** photograph in **any** mode opens Mode 6: **Fullscreen Lightbox**.

```text
MODE A: HORIZONTAL SWIPE DECK (Default on Mobile)  MODE B: DIGITAL POLAROID COLLAGE
+--------------------------------------+           +--------------------------------------+
|  01 / 08 · PHOTO 01     [<]   [>]    |           |     +--------------------+           |
|    +------------------------+  +---+ |           |    /   [PHOTO 01]        /           |
|    |                        |  |   | |           |   /  "Ánh nắng sớm mai" /            |
|    |      [PHOTO 01]        |  |02 | |           |  +---------------------+  +--------+ |
|    |   (20px left buffer)   |  |pe | |           |              +-----------/ [PH 02] / |
|    |                        |  |ek | |           |              |  [PH 03] / "Lời hứa"/ |
|    +------------------------+  +---+ |           |              | "Dạo phố"+---------+  |
|    "Ánh nắng sớm mai · Đà Lạt"       |           |              +----------+            |
|    (•) ( ) ( ) ( ) ( ) ( ) ( ) ( )   |           +--------------------------------------+
+--------------------------------------+

MODE C: 35MM FILM STRIP (#171412 Band)             MODE D & E: MASONRY / STORYTELLING
+======================================+           Masonry: 2-col Mobile / 3-col Desktop
|  [] [] [] [] [] [] [] [] [] [] [] [] |           honoring natural 3:4, 3:2, 2:3, 4:5 ratios.
|  01A          02A          03A       |           Storytelling: Single wide vertical essay
|  +----------+ +----------+ +-------+ |           plate (max-w 780px) + generous editorial
|  | PHOTO 01 | | PHOTO 02 | | PH 03 | |           captions & archival photo codes below.
|  +----------+ +----------+ +-------+ |
|  [] [] [] [] [] [] [] [] [] [] [] [] |           MODE F: FULLSCREEN LIGHTBOX (100dvh Dark)
|  [▶ Chạy phim chậm]  Kéo ngang ->    |           +======================================+
+======================================+           |  03 / 08 · PHOTO 03    [-] [1x] [+] [X] |
                                                   |                                      |
                                                   |  [<]     [PINCH/ZOOM PHOTO 03]   [>] |
                                                   |                                      |
                                                   |  "Dạo bước dưới hàng cột đá..."      |
                                                   |  [01][02][[03]][04][05][06][07][08]  |
                                                   +======================================+
```

---

### Experience 07: Wedding Events & Day-Of Timeline (`E7` — `FR-026`–`FR-028`)

```text
MOBILE (390px) — Event Tabs + Timeline            DESKTOP (1440px) — Segmented Multi-Event Spread
+--------------------------------------+          +------------------------------------------------------------------+
|        LỊCH TRÌNH NGÀY CƯỚI          |          |                       LỊCH TRÌNH NGÀY CƯỚI                       |
|  [ Lễ Vu Quy ]  [● Lễ Thành Hôn ●]  |          |         [ Lễ Ăn Hỏi ]   [ Lễ Vu Quy ]   [● Tiệc Thành Hôn ●]       |
|  +--------------------------------+  |          |                                                                  |
|  |  Tiệc Cưới Nhà Trai            |  |          |  +--------------------------+  +------------------------------+  |
|  |  Chủ Nhật · [DD.MM.YYYY]       |  |          |  |  TIỆC CƯỚI NHÀ TRAI      |  |  17:30  ──  Đón khách & Chụp ảnh|  |
|  |  ([Ngày ... Âm lịch])          |  |          |  |  Chủ Nhật, [Solar Date]  |  |             [Sảnh đón tầng 2] |  |
|  |  [Venue Name · Sảnh / Tầng]    |  |          |  |  ([Lunar Date])          |  |  18:30  ──  Lễ Thành Hôn        |  |
|  |                                |  |          |  |  [Venue Name]            |  |             Nghi thức trao nhẫn|  |
|  |  17:30  ● Đón khách & Chụp ảnh |  |          |  |  [Sảnh / Tầng]           |  |  19:00  ──  Khai tiệc chung vui |  |
|  |  18:30  ● Nghi thức Thành Hôn  |  |          |  |                          |  |             Tiệc tối ấm cúng  |  |
|  |  19:00  ● Khai tiệc tối        |  |          |  |  [Xem bản đồ] [+ Lịch]   |  |  20:30  ──  Giao lưu & Khiêu vũ |  |
|  |  20:30  ● Giao lưu & Lưu niệm  |  |          |  +--------------------------+  +------------------------------+  |
|  |  [Xem vị trí]  [+ Thêm lịch]   |  |          |                                                                  |
+--------------------------------------+          +------------------------------------------------------------------+
```

---

### Experience 08: Location & Navigation (`E8` — `FR-029`–`FR-031`)

```text
MOBILE (390px)                                    DESKTOP (1440px) — 50/50 Editorial Split
+--------------------------------------+          +------------------------------------------------------------------+
|         ĐỊA ĐIỂM TỔ CHỨC             |          |  +--------------------------+  +------------------------------+  |
|  +--------------------------------+  |          |  |  ĐỊA ĐIỂM TỔ CHỨC        |  |  [Stylized Editorial Map     |  |
|  | [Stylized Static Map Preview]  |  |          |  |  [Venue Name]            |  |   Preview Card — Zero        |  |
|  |        (Pin Marker)            |  |          |  |  [Sảnh / Tầng]           |  |   Scroll Trapping!]          |  |
|  |   [Xem bản đồ tương tác]       |  |          |  |  [Full Street Address]   |  |                              |  |
|  +--------------------------------+  |          |  |                          |  |          (● Pin)             |  |
|  [Venue Name]                        |          |  |  Đỗ xe & Di chuyển:      |  |                              |  |
|  Sảnh [Name], Tầng [N]               |          |  |  • Hầm gửi xe miễn phí   |  |   [Mở bản đồ tương tác]      |  |
|  [Full Vietnamese Address]           |          |  |  • Cổng đón Grab/Xanh SM |  |                              |  |
|  • Gửi xe & Đón trả khách notes      |          |  |                          |  |                              |  |
|  [ Chỉ đường Google Maps (Primary) ] |          |  |  [Chỉ đường Google Maps] |  |                              |  |
|  [ Sao chép địa chỉ (Secondary)    ] |          |  |  [Sao chép địa chỉ]      |  |                              |  |
+--------------------------------------+          +--+--------------------------+--+------------------------------+--+
```
- **Scroll-Trap Prevention (`FR-030`):** The map panel displays a clean, warm-toned SVG/static map preview card by default. Live Google Maps `<iframe>` loads **only** when the guest explicitly taps `"Mở bản đồ tương tác"`, displaying a clear `"Khóa cuộn bản đồ"` close toggle so mobile scrolling is never trapped.

---

### Experience 09: RSVP Interactive Form (`E9` — `FR-032`–`FR-037`)

```text
MOBILE (390px) — max-w 620px Centered Sheet       DESKTOP (1440px) — Framed Cotton-Paper RSVP Card
+--------------------------------------+          +------------------------------------------------------------------+
|        XÁC NHẬN THAM DỰ (RSVP)       |          |     +------------------------------------------------------+     |
|  "Sự hiện diện của bạn là niềm..."   |          |     |               XÁC NHẬN THAM DỰ (RSVP)                |     |
|                                      |          |     |  Họ và tên *                  Số điện thoại (tùy chọn)|     |
|  Họ và tên * (prefilled if ?guest=)  |          |     |  [________________________]   [_____________________] |     |
|  [________________________________]  |          |     |                                                      |     |
|  Số điện thoại (riêng tư, tùy chọn)  |          |     |  Bạn sẽ tham dự chứ? *                               |     |
|  [________________________________]  |          |     |  [ (●) Sẽ tham dự chung vui ] [ ( ) Rất tiếc vắng ]  |     |
|  Bạn sẽ tham dự chứ? *               |          |     |                                                      |     |
|  [ (●) Sẽ tham dự chung vui       ]  |          |     |  Sự kiện tham dự              Số lượng khách         |     |
|  [ ( ) Rất tiếc không thể tham dự ]  |          |     |  [x] Tiệc Thành Hôn           [-]   2 khách   [+]    |     |
|  Sự kiện tham dự (if multi-event)    |          |     |  [ ] Lễ Vu Quy                                       |     |
|  [x] Lễ Thành Hôn  [ ] Lễ Vu Quy    |          |     |                                                      |     |
|  Số lượng khách:  [-]  2  [+]        |          |     |  Ghi chú ăn chay / hỗ trợ (chỉ hiển thị với cô dâu..)|     |
|  Ghi chú ẩm thực / hỗ trợ (riêng tư) |          |     |  [_________________________________________________] |     |
|  [________________________________]  |          |     |  Gửi kèm lời chúc (tùy chọn -> Sổ lưu bút)           |     |
|  Lời chúc gửi đôi uyên ương (tùy chọn)|         |     |  [_________________________________________________] |     |
|  [________________________________]  |          |     |  [         Gửi Xác Nhận Tham Dự (Oxblood CTA)      ] |     |
|  [   Gửi Xác Nhận Tham Dự (48px)  ]  |          |     +------------------------------------------------------+     |
+--------------------------------------+          +------------------------------------------------------------------+
```

#### Complete RSVP UI State Matrix (`FR-035`, `EC-06`, `EC-07`, `EC-13`)

| State | Trigger | Visual Presentation | Interactive Behavior |
|---|---|---|---|
| **1. Idle** | Initial render (prefills `fullName` if `?guest=` exists) | Crisp `#FFFDF9` inputs, default `"Tham dự"` selected, party size `1`, subtle privacy note under phone/dietary inputs | Full live editing; hidden honeypot input `tabIndex={-1}` `aria-hidden="true"` offscreen |
| **2. Validating / Field Error** | Invalid submit (missing name, malformed phone, `0` events selected when attending) | Red-wine `#9B2226` border + inline error message below each failing field (`role="alert"`) + focus jumps to first invalid field | Clears field error immediately as user types |
| **3. Submitting (Loading)** | User taps `"Gửi Xác Nhận Tham Dự"` | Primary CTA locked (`disabled`, `aria-busy="true"`), subtle inline spinner + `"Đang gửi xác nhận..."` | Prevents double-click duplicates (`EC-06`), inputs read-only during request |
| **4. Success Receipt** | `HTTP 200/201` returned from `POST /api/rsvp` | Card morphs smoothly into a letterpress **Confirmation Receipt** (`#EEF4F0` subtle success badge, guest name, chosen events, party size, `"Lời chúc đang chờ duyệt"` note if wish included) + quick buttons: `[+ Thêm vào Lịch]` & `[Chỉnh sửa phản hồi]` | Persists edit token in `sessionStorage` so guest can intentionally update party size later without inflating counts |
| **5. Duplicate / Update Mode** | Guest taps `"Chỉnh sửa phản hồi"` or submits matching guest key | Friendly subtle banner (`#FAF3E6`): `"Bạn đã xác nhận trước đó — cập nhật thông tin bên dưới để thay thế phản hồi cũ"` | Updates existing DB row atomically instead of inserting duplicate |
| **6. Rate-Limited (`429`)** | Burst submission limit exceeded | Warm amber `#FAF3E6` inline alert banner (`#7A4F0B` text): `"Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút."` | Preserves all form values; re-enables submit cleanly |
| **7. Network / Server Error** | Offline or `HTTP 500` | Calm `#FBEFEE` inline alert (`#9B2226` text): `"Kết nối tạm gián đoạn. Thông tin của bạn vẫn được giữ nguyên."` + `[Thử gửi lại]` button | Zero data loss (`EC-13`); one-tap retry reuses same `idempotencyKey` |

---

### Experience 10: Moderated Wishes Guestbook (`E10` — `FR-038`–`FR-041`)

```text
MOBILE (390px)                                    DESKTOP (1440px) — Form + Curated 2/3-Col Editorial Masonry
+--------------------------------------+          +------------------------------------------------------------------+
|          SỔ LƯU BÚT & LỜI CHÚC       |          |                      SỔ LƯU BÚT & LỜI CHÚC                       |
|  +--------------------------------+  |          |  +--------------------------+  +------------------------------+  |
|  | Gửi lời chúc phúc              |  |          |  | Gửi lời chúc phúc        |  |  “Chúc hai bạn trăm năm hạnh |  |
|  | Tên của bạn *                  |  |          |  | [Tên của bạn *]          |  |   phúc, luôn dịu dàng...”    |  |
|  | Quan hệ (Bạn chú rể / Cô dâu)  |  |          |  | [Bạn cô dâu / chú rể]    |  |  — [Author Name] · 2 giờ     |  |
|  | Lời chúc * (tối đa 500 ký tự)  |  |          |  | [Lời chúc * (0/500)]     |  +------------------------------+  |
|  | [ Gửi lời chúc ]               |  |          |  | [    Gửi lời chúc    ]   |  +------------------------------+  |
|  | *Lời chúc hiển thị sau duyệt   |  |          |  | *Hiển thị sau khi duyệt  |  |  “Thật mong chờ ngày chung   |  |
|  +--------------------------------+  |          |  +--------------------------+  |   đôi của hai bạn!”          |  |
|                                      |          |                                |  — [Author Name] · 1 ngày    |  |
|  [Curated Approved Wish Cards...]    |          |                                +------------------------------+  |
|  [     Xem thêm lời chúc     ]       |          |                                     [ Xem thêm lời chúc ]        |
+--------------------------------------+          +------------------------------------------------------------------+
```
- **Empty State (`EC-08`):** When `approvedCount === 0`, renders a centered letterpress empty state (`"Chưa có lời chúc nào được hiển thị — Hãy là người đầu tiên gửi lời chúc phúc tới đôi uyên ương"`) with smooth scroll focus to the Wish input.
- **Pending Moderation Feedback (`FR-040`):** After submission, renders an immediate warm confirmation card: `"Cảm ơn [Tên]! Lời chúc của bạn đã được lưu giữ và sẽ xuất hiện trên Sổ lưu bút ngay sau khi cô dâu chú rể duyệt."`

---

### Experience 11: Curated Delightful Extras & Footer (`E12` — `FR-046`–`FR-050`)

1. **Dress Code Swatch Guide:** Centered editorial band displaying `4–5` circular `44px` color swatches (`Ivory #FAF7F2`, `Champagne #D8C3A5`, `Olive Sage #7E8C75`, `Espresso #3B312B`) with hex borders, Vietnamese/English swatch names, and concise attire note (*"Khuyến khích trang phục lịch sự tông trung tính ấm áp"*).
2. **Hospitality Actions Strip (3 Refined Utility Cards / Triggers):**
   - **Hộp Mừng Cưới (`VietQR Modal` — toggleable via `features.giftBoxEnabled`):** Understated hairline button *"Gửi quà mừng từ xa"* opening a calm modal with `[Nhà Trai]` / `[Nhà Gái]` tabs, crisp VietQR code, bank name/holder/account number, **`[Sao chép số tài khoản]`** (with toast), and **`[Lưu ảnh mã QR]`** (essential for Zalo banking workflows).
   - **Chia sẻ & Mã QR Thiệp Mời:** Opens/reveals scannable SVG QR Code (`[Tải mã QR]`) + one-tap buttons for **Chia sẻ ngay** (Web Share API), **Zalo**, **Facebook**, and **Sao chép liên kết**.
   - **Thêm vào Lịch & Hashtag:** Dedicated `.ics` download + WebView-safe Google Calendar button + clickable `#[WeddingHashtag]` one-tap copy chip.
3. **Accessible FAQ Accordion (`FR-050`):** `max-w-[720px]` clean hairline-separated rows (`min-height: 52px` button trigger, `aria-expanded`, `ChevronDown` 180° smooth rotation) answering parking, children, vegetarian meal options, weather, and day-of contact.
4. **Closing Keepsake Footer:** Monogram crest, short heartfelt thank-you note, **`[Mở lại phong bì]`** replay button (`FR-004`), and discreet privacy-respecting copyright/credit line (zero intrusive third-party platform ads).

---

### Experience 12: Persistent Chrome & Secondary Views (`E11`, `FR-041`, `FR-051`)

- **Floating Music Player Pill (`E11`):** Anchored bottom-right (`bottom: calc(16px + env(safe-area-inset-bottom))`, `right: 16px`). Shows `44×44px` Play/Pause circle, animated 3-bar `#6B1D2A` equalizer, and track title on desktop/initial view (auto-compacts on mobile scroll into sleek icon+bars pill to prevent covering RSVP buttons).
- **Subtle Section Jump Navigation:**
  - *Desktop (`>= 1024px`):* Translucent frosted ivory top bar (`height: 56px`, appears cleanly after scrolling past Hero) with Monogram left, `5` calm uppercase links (`Câu chuyện · Album · Lịch trình · Địa điểm · Lời chúc`) center, and compact **`[RSVP]`** pill button right.
  - *Mobile (`< 1024px`):* Compact top bar (`height: 52px`) showing Monogram left, active section indicator center, and compact **`[RSVP]`** anchor + menu drawer toggle (`44×44px`) right—leaving bottom space clean for Zalo WebView's own bottom navigation bar and our Floating Music Pill!
- **Editorial 404 Page (`EC-12`):** Ivory parchment centered card with couple-agnostic floral/monogram hairline crest, *"Không tìm thấy trang thiệp mời này"*, and primary CTA *"Về trang thiệp mẫu"*.
- **Minimal Protected Host View (`/admin` — `FR-041`):** Clean editorial dashboard behind passphrase login (`HttpOnly` cookie session), presenting 4 KPI cards (Total RSVPs, Attending Headcount, Declined, Pending Wishes) + two tabs: **Duyệt Lời Chúc** (`Approve` / `Hide` / `Reject` buttons) and **Danh sách RSVP** (filterable table with private phone/dietary visibility strictly behind auth).

---

## 3. Master Async & Edge-Case State Matrix

| Module | Loading State | Empty State | Error State | Success / Active State |
|---|---|---|---|---|
| **Gallery Images (`E4`)** | Warm ivory-toned LQIP blur placeholder (`blurDataURL`) inside fixed aspect container (`CLS = 0`) | Hide gallery section cleanly if config array empty (`EC-11`) | Calm archival tile with hairline frame & `"Không tải được ảnh"` caption | Sharp AVIF/WebP render + Lightbox zoom |
| **Countdown (`E6`)** | Non-shifting tabular `—` placeholders pre-hydration | Never empty (auto-transitions to Wedding Day / Post-Wedding states) | Fallback to target ISO date string if clock invalid | Live tabular countdown / Live Day / Archival Keepsake |
| **Location Map (`E8`)** | Stylized map preview (instant, 0ms third-party wait); spinner only upon `"Mở bản đồ"` tap | Venue card still displays full address + Google Maps & Copy buttons | Fallback message `"Không thể tải bản đồ nhúng — nhấn Chỉ đường bên dưới"` | Interactive map with `"Khóa cuộn bản đồ"` toggle |
| **RSVP (`E9`)** | Locked CTA + spinner (`aria-busy="true"`) | N/A (interactive form) | Inline field validation OR non-destructive retry banner (`EC-13`) / `429` notice | Letterpress Confirmation Receipt + Edit option |
| **Guestbook (`E10`)** | 3 warm pulsing editorial skeleton cards (`animate-pulse`, static under reduced motion) | Warm editorial empty card prompting first wish (`EC-08`) | Calm inline `"Không thể tải lời chúc"` + `[Tải lại]` button | Approved cards newest-first + Load More |
| **Audio Player (`E11`)** | Subtle subtle pulse while lazy-fetching MP3 after tap | Hidden if `features.musicEnabled === false` | Silent graceful fallback to Paused state, zero uncaught errors (`EC-02`) | Smooth playback + equalizer + auto-pause on tab hide |

---

## 4. Cross-Review Sign-Off

- **Agent 05 (UI/UX Designer — Primary Author):** `APPROVED` — All 12 core experiences wireframed across mobile (`390px`) and desktop (`1440px`) with explicit empty, loading, error, rate-limit, duplicate-update, and reduced-motion states mapped directly to `FR-001`–`FR-052`.
- **Agent 04 (Creative Director — Reviewer):** `APPROVED` — Desktop asymmetric Hero spread protects portrait composition while keeping mobile immersive; Gift Box VietQR remains tucked discreetly in a modal rather than crowding the narrative.
- **Agent 06 (Motion & Interaction Designer — Reviewer):** `APPROVED` — Bottom-bar avoidance on mobile prevents clashes with Zalo WebView bottom chrome and gives Floating Music Pill and Swipe Deck unobstructed gesture zones.
- **Agent 07 (Graphic & Photography Designer — Reviewer):** `APPROVED` — Letterpress double-hairline framing on Formal Invitation, alternating Love Story spreads, and 6-mode Gallery layouts showcase photography at maximum editorial scale.
