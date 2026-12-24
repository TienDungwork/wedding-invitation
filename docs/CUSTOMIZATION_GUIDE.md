# Hướng Dẫn Tùy Biến Thông Tin Thiệp Cưới (Không Cần Sửa Code UI)

Toàn bộ dữ liệu thiệp cưới được tách biệt hoàn toàn khỏi mã nguồn giao diện React và được kiểm tra kiểu dữ liệu nghiêm ngặt bằng Zod (`src/config/schema.ts`).

---

## 1. Thay Đổi Thông Tin Cho Một Cặp Đôi (Thiệp Chính `/`)

Mở file **`src/config/weddings/demo-editorial.ts`** và chỉnh sửa trực tiếp các nhóm thông tin sau:

| Mục cần thay đổi | Khóa cấu hình trong `demo-editorial.ts` | Ghi chú |
|---|---|---|
| **Tên cô dâu, chú rể & Monogram** | `couple.partnerA`, `couple.partnerB`, `couple.monogram`, `couple.hashtag` | Tự động cập nhật dấu sáp, Hero, Thiệp mời, tiêu đề trình duyệt, thẻ chia sẻ Zalo và Footer. |
| **Tắt thông báo bản Demo** | `meta.isDemo: false` | Ẩn ghi chú bản trình diễn ở chân trang. |
| **Đổi phong cách màu sắc** | `theme.preset`: `"ivory-atelier"` \| `"cinematic-memory"` \| `"modern-romantic"` | Đổi toàn bộ hệ màu đã chuẩn hóa độ tương phản WCAG AA mà không sửa CSS. |
| **Thông tin hai gia đình** | `invitation.groomFamily`, `invitation.brideFamily`, `invitation.layoutMode` | Hỗ trợ `"dual-vietnamese"` (Nhà Trai / Nhà Gái) hoặc `"single-modern"`. |
| **Ngày cưới & Đếm ngược** | `couple.weddingDateDisplay`, `countdown.targetIso` | Dùng định dạng ISO kèm múi giờ Việt Nam, ví dụ `"2027-11-20T18:00:00+07:00"`. |
| **Lịch trình & Địa điểm** | `events[]` (có trường `enabled: true/false`) | Tùy bật/tắt Lễ ăn hỏi, Lễ thành hôn, Tiệc nhà trai, Tiệc nhà gái; tự động đồng bộ vào `.ics`, Bản đồ và Form RSVP. |
| **Câu chuyện tình yêu** | `story.milestones[]` | Thêm hoặc bớt số lượng cột mốc tùy ý (tối thiểu 1 cột mốc). |
| **Album ảnh cưới** | `gallery.photos[]` & `gallery.defaultMode` | Tự động hiển thị trên cả 6 chế độ (`swipe`, `polaroid`, `filmstrip`, `masonry`, `storytelling`, `lightbox`). |
| **Nhạc nền** | `music.src`, `music.title`, `music.artist` | Đặt file `.mp3` hợp lệ bản quyền vào `public/audio/` và trỏ đường dẫn `"/audio/ten-bai-hat.mp3"`. |
| **Giới hạn khách RSVP** | `rsvp.maxGuestsPerInvite` | Kiểm soát đồng thời trên UI lẫn API server `POST /api/rsvp`. |
| **Bật/tắt từng phân khu** | `features.*` | Tắt bất kỳ mục nào (ví dụ `giftBoxEnabled: false` hoặc `guestbookEnabled: false`) sẽ tự ẩn mục đó và liên kết điều hướng tương ứng. |
| **Tài khoản mừng cưới** | `giftBox.accounts[]` | Nhập ngân hàng, số tài khoản, tên chủ tài khoản và chuỗi VietQR/nội dung QR. |
| **Thẻ chia sẻ Zalo / Facebook** | `seo.title`, `seo.description`, `seo.ogImage` | Khuyến nghị ảnh `ogImage` kích thước `1200×630` (`.jpg` hoặc `.png`). |

---

## 2. Thay Ảnh Cưới Của Riêng Bạn

1. Chuẩn bị ảnh cưới chất lượng cao (khuyến nghị chiều rộng `1200px–1800px`, dung lượng `< 500KB` mỗi ảnh, Next.js sẽ tự nén thành AVIF/WebP).
2. Lưu vào thư mục mới, ví dụ `public/images/my-wedding/`.
3. Cập nhật đường dẫn `src`, kích thước gốc `width`, `height` và điểm lấy nét `focalPoint` (ví dụ `"50% 25%"` để ưu tiên khuôn mặt) trong file cấu hình.
4. Không cần chỉnh sửa bất kỳ component nào trong `src/components/`.

---

## 3. Mở Rộng Thành Hệ Thống Nhiều Thiệp (`/i/[slug]`)

1. Sao chép file mẫu `src/config/weddings/TEMPLATE.example.ts` thành `src/config/weddings/ten-cap-doi.ts`.
2. Đặt trường `slug: "ten-cap-doi"` (chỉ gồm chữ thường không dấu, số và dấu gạch ngang).
3. Đăng ký thêm 1 dòng vào `WEDDING_REGISTRY` trong **`src/config/registry.ts`**.
4. Đường dẫn mới `https://domain-cua-ban.com/i/ten-cap-doi` sẽ tự động hoạt động độc lập với dữ liệu RSVP, Sổ lưu bút, lịch `.ics` và Open Graph tách biệt theo `slug`.

---

## 4. Tạo Đường Link Cá Nhân Hóa Cho Từng Khách Mời

Gắn thêm tham số `?guest=` (và tùy chọn `&side=groom` hoặc `&side=bride` để ưu tiên tab lịch trình tương ứng):

- `https://domain-cua-ban.com/?guest=Gia+đình+Anh+Nam`
- `https://domain-cua-ban.com/i/demo-editorial?guest=Chị+Minh+Thư&side=bride`

Ngoài ra, ngay trên thiệp cưới có sẵn nút **Mã QR & Chia Sẻ** cho phép gõ tên khách mời để sinh ngay đường link + mã QR cá nhân hóa trong 2 giây.
