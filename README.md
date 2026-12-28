# Premium Interactive Digital Wedding Invitation Platform — Sage Green Editorial

Một sản phẩm website thiệp cưới điện tử cao cấp theo định hướng **"Sage Green Botanical Editorial & Cinematic Keepsake"** — kết hợp bảng màu thảo mộc Sage Green (`#879B83`, `#A8B9A0`, `#D4DED0`, `#F1F3EC`), họa tiết thực vật nét mảnh, trải nghiệm mở phong bì dấu sáp 3D, nhạc lễ đường không lời khởi phát mượt mà sau thao tác mở, **trình chiếu cuộn tự động kết hợp chủ động (hybrid cinematic auto-scroll)**, album ảnh 6 chế độ và tính thực dụng chuẩn văn hóa Việt Nam (nghi lễ hai gia đình `Nhà Trai / Nhà Gái`, cá nhân hóa `?guest=`, chia sẻ Zalo chuẩn Open Graph, hộp mừng cưới VietQR kín đáo, RSVP lưu trữ thực tế và sổ lưu bút có kiểm duyệt).

> **Lưu ý cấu hình:** Toàn bộ tên cô dâu chú rể, ngày cưới, địa điểm, ảnh minh họa và thông tin ngân hàng hiện tại là **dữ liệu trình diễn mẫu (demo placeholders)** và được tách biệt hoàn toàn khỏi mã nguồn giao diện để thay đổi nhanh chóng qua một file cấu hình duy nhất.

---

## Tính Năng Nổi Bật

- **Mở Phong Bì Dấu Sáp Thảo Mộc (`WaxSealEnvelope`):** Hiệu ứng 3D mở nắp phong bì giấy cotton phủ nền Sage Green với họa tiết lá bạch đàn, dấu sáp xanh rêu dập nổi vòng nguyệt quế, lời chào cá nhân hóa theo đường link (`?guest=Tên+Khách+Mời`), nút mở rõ ràng **Mở Thiệp Mời**, khởi phát nhạc lễ đường ngay từ cử chỉ nhấn và tự động lược giản với `prefers-reduced-motion`.
- **Trình Chiếu Cuộn Chậm Liên Tục (`useCinematicAutoScroll` + `CinematicScrollControl`):** Ngay sau khi mở thiệp, trang lướt xuống **chậm rãi, liên tục và liền mạch** (không nhảy từng slide) bằng vòng lặp `requestAnimationFrame` tốc độ dịu mắt (`36 px/s` trên mobile, `48 px/s` trên desktop) có tăng tốc/giảm tốc mượt ở đầu và cuối trang. Bất kỳ thao tác chạm, cuộn, phím hoặc nhập liệu nào của khách đều lập tức nhường quyền điều khiển và hiện nút **Tiếp tục trình chiếu** (tiếp tục ngay tại vị trí hiện tại, kèm nút `×` tắt hẳn).
- **Nhạc Lễ Đường Chính Thức & Dự Phòng Ngoại Tuyến (`YouTubeAudioBridge` + `useWeddingAudio` + `FloatingMusicPill`):** Tích hợp ca khúc **"Lễ Đường" (Hải Long & Salim | KAI ĐINH — Official MV)** qua trình nhúng YouTube chính thức (không tải script ngoài, tuân thủ CSP nonce nghiêm ngặt) kèm thẻ thu gọn/mở rộng mini MV tinh tế; **tuyệt đối không tự phát trước tương tác**, tự khởi phát sau nút **Mở Thiệp Mời** với hiệu ứng tăng âm lượng dịu (`~35%`), tự động chuyển sang bản hòa tấu lễ đường cục bộ (`public/audio/wedding-aisle-processional.mp3`) khi ngoại tuyến và đảm bảo chỉ phát 1 nguồn nhạc duy nhất.
- **Trang Bìa Tạp Chí & Trải Nghiệm Mobile-First Hoàn Thiện (`EditorialHero`, `TopNavChrome`, toàn bộ các chương):** Bố cục toàn màn hình `100svh`/`100dvh` với thanh điều hướng trong suốt trên ảnh bìa mobile (`360px`–`414px`, tôn trọng iOS safe-area), bố cục 2 cột `Nhà Trai | Nhà Gái` song song chuẩn thiệp Việt, trục thời gian thực vật trên mobile, album Polaroid & Tạp Chí 2 cột và bảng Dress Code 5 màu 1 hàng gọn gàng.
- **Thiệp Mời Chính Thức & Đa Nghi Lễ (`FormalInvitation` & `EventSchedule`):** Hỗ trợ bố cục song thân `Nhà Trai / Nhà Gái`, đa sự kiện tùy bật/tắt (Lễ Gia Tiên, Lễ Thành Hôn, Tiệc Nhà Trai, Tiệc Nhà Gái), ngày âm lịch, khung giờ chi tiết, tải file lịch chuẩn `.ics` và thêm nhanh vào Google Calendar.
- **Đồng Hồ Đếm Ngược Thông Minh (`CountdownTimer`):** Tự động chuyển trạng thái từ đếm ngược (`Ngày / Giờ / Phút / Giây`) sang ngày cưới và trạng thái tri ân sau lễ cưới.
- **Câu Chuyện Tình Yêu (`LoveStory`):** Timeline biên tập dạng dọc/xen kẽ linh hoạt theo số lượng cột mốc trong cấu hình.
- **Album Ảnh Cưới 6 Chế Độ (`GallerySection`):**
  1. **Vuốt Ảnh (`SwipeDeck`)**: Vuốt 1 ngón trên điện thoại (an toàn với cử chỉ back-swipe Zalo/iOS), kéo chuột trên desktop, preload ảnh kế tiếp, chỉ báo `01 / 08`.
  2. **Polaroid Collage**: Khung ảnh giấy matte nghiêng tự nhiên kèm chữ viết tay `Charm`.
  3. **Cuộn Phim 35mm (`FilmStrip35mm`)**: Nền buồng tối `#171412`, lỗ phim và mã `01A–08A` kèm nút chạy phim tự động.
  4. **Tạp Chí (`EditorialMasonry`)**: Lưới bất đối xứng giữ nguyên tỉ lệ ảnh gốc.
  5. **Kể Chuyện (`VerticalStorytelling`)**: Mạch ảnh dọc toàn khung kèm chú thích nghệ thuật.
  6. **Toàn Màn Hình (`FullscreenLightbox`)**: Pinch-zoom 2 ngón / double-tap / nút `+/-`, vuốt chuyển ảnh, phím `ArrowLeft`, `ArrowRight`, `ESC`, thanh thumbnail chọn nhanh.
- **Bản Đồ & Chỉ Đường (`LocationNavigation`):** Xem trước bản đồ không chặn cuộn dọc trên di động, mở bản đồ tương tác theo nhu cầu, chỉ đường Google Maps, sao chép địa chỉ 1 chạm và ghi chú bãi giữ xe.
- **RSVP Thực Tế & Chống Spam (`RsvpForm` + `/api/rsvp`):** Lưu dữ liệu trực tiếp vào SQLite (Node 24 `node:sqlite`), chống gửi trùng thông minh (tự động cập nhật phản hồi khi cùng khách gửi lại), giới hạn số người đi cùng theo cấu hình, honeypot + rate limiting phía server.
- **Sổ Lưu Bút Kiểm Duyệt (`GuestbookSection` + `/admin`):** Lời chúc mới mặc định ở trạng thái `pending`, chỉ hiển thị công khai sau khi cô dâu chú rể duyệt trong cổng quản trị `/admin` bảo mật bằng `HttpOnly` signed JWT + Double-Submit CSRF.
- **Tiện Ích Tinh Tế:** Mã QR & tạo link cá nhân hóa theo tên khách mời, chia sẻ Zalo/Facebook/Web Share, hộp mừng cưới VietQR có nút sao chép & lưu ảnh QR, gợi ý Dress Code theo bảng màu Sage Green, FAQ đóng mở mượt mà và 3 sắc độ Sage Green cấu hình tập trung (`sage-editorial`, `cinematic-memory`, `modern-romantic`).
- **Kiến Trúc Đa Thiệp Sẵn Sàng Mở Rộng:** Hỗ trợ nhiều cặp đôi qua đường dẫn `/i/[slug]` (ví dụ demo thứ 2 tại `/i/cinematic-film`).

---

## Cài Đặt & Chạy Cục Bộ

### Yêu cầu hệ thống
- **Node.js `>= 22.13`** (khuyến nghị Node `24.x` hỗ trợ sẵn `node:sqlite` không cần build native addon).
- **npm `>= 10`**

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Cấu hình biến môi trường (tùy chọn khi chạy dev, bắt buộc khi chạy production)
```bash
cp .env.example .env.local
```
Thiết lập `WEDDING_ADMIN_PASSPHRASE` (tối thiểu 12 ký tự) nếu muốn đăng nhập cổng quản trị `/admin`.

### 3. Chạy máy chủ phát triển (mặc định bind an toàn trên `127.0.0.1:3000`)
```bash
npm run dev
```
Mở trình duyệt tại:
- Thiệp mẫu chính (`ivory-atelier`): `http://127.0.0.1:3000`
- Thử cá nhân hóa khách mời: `http://127.0.0.1:3000/?guest=Gia+%C4%91%C3%ACnh+Anh+Nam`
- Thiệp mẫu thứ 2 (`cinematic-memory` multi-slug): `http://127.0.0.1:3000/i/cinematic-film`
- Cổng quản trị RSVP & Kiểm duyệt lời chúc: `http://127.0.0.1:3000/admin`

### 4. Kiểm thử & Build Production
```bash
npm run typecheck   # Kiểm tra TypeScript strict
npm run lint        # Kiểm tra ESLint
npm test            # Chạy 23 unit & API integration tests (Vitest)
npm run build       # Build production tối ưu (standalone output)
npm run start       # Chạy server production tại http://127.0.0.1:3000
```

---

## Cấu Trúc Tài Liệu Dự Án

- **Khởi tạo & Nghiên cứu thị trường:** [PHASE_0_AUDIT_AND_TEAM.md](docs/PHASE_0_AUDIT_AND_TEAM.md), [MARKET_RESEARCH.md](docs/MARKET_RESEARCH.md)
- **Tài liệu BA & Sản phẩm:** [docs/ba/](docs/ba/) (`PRD.md`, `BRD.md`, `SRS.md`, `USER_JOURNEY.md`, `USER_STORIES.md`, `ACCEPTANCE_CRITERIA.md`, `PRODUCT_ROADMAP.md`)
- **Hệ thống thiết kế & UX/Motion:** [docs/design/](docs/design/) (`DESIGN_DIRECTION.md`, `DESIGN_SYSTEM.md`, `WIREFRAMES.md`, `INTERACTION_SPEC.md`, `RESPONSIVE_SPEC.md`)
- **Kiến trúc kỹ thuật & API:** [docs/architecture/](docs/architecture/) (`ARCHITECTURE.md`, `TECH_STACK_DECISION.md`, `DATABASE_SCHEMA.md`, `API_SPEC.md`, `PROJECT_STRUCTURE.md`)
- **Báo cáo kiểm thử & bảo mật:** [QA_AND_SECURITY_REPORT.md](docs/QA_AND_SECURITY_REPORT.md)
- **Hướng dẫn tùy biến thông tin thiệp:** [CUSTOMIZATION_GUIDE.md](docs/CUSTOMIZATION_GUIDE.md)
- **Hướng dẫn triển khai Production:** [DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)
- **Bản quyền ảnh & âm thanh demo:** [public/images/demo/ATTRIBUTION.md](public/images/demo/ATTRIBUTION.md)
