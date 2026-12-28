import { WeddingConfigSchema, type WeddingConfig } from "../schema";

/**
 * Starter Template for Onboarding a New Couple
 *
 * 1. Copy this file to `src/config/weddings/<your-slug>.ts`
 * 2. Replace the placeholder values below with your couple's real details & photos
 * 3. Register your slug in `src/config/registry.ts`
 * 4. Visit `/i/<your-slug>` — every page, OG tag, RSVP form, and calendar file updates automatically!
 */
export const templateExampleWedding: WeddingConfig = WeddingConfigSchema.parse({
  slug: "mau-thiep-moi",
  meta: {
    isDemo: false,
    locale: "vi",
  },
  theme: {
    // Choose from: "sage-editorial" | "cinematic-memory" | "modern-romantic"
    preset: "sage-editorial",
    allowGuestThemePreview: false,
  },
  features: {
    envelopeEnabled: true,
    loveStoryEnabled: true,
    galleryEnabled: true,
    countdownEnabled: true,
    timelineEnabled: true,
    mapEnabled: true,
    rsvpEnabled: true,
    guestbookEnabled: true,
    musicEnabled: true,
    dressCodeEnabled: true,
    giftBoxEnabled: true,
    faqEnabled: true,
    qrShareEnabled: true,
  },
  couple: {
    monogram: "A & B",
    partnerA: { shortName: "[Tên Chú Rể]", fullName: "[Họ Tên Chú Rể]", roleLabel: "Chú Rể" },
    partnerB: { shortName: "[Tên Cô Dâu]", fullName: "[Họ Tên Cô Dâu]", roleLabel: "Cô Dâu" },
    weddingDateDisplay: "DD · MM · YYYY",
    weddingLocationShort: "[Thành Phố]",
    hashtag: "#TenChuReTenCoDau",
  },
  envelope: {
    eyebrow: "THIỆP MỜI CƯỚI",
    defaultGuestGreeting: "Quý Khách & Gia Đình",
    invitationLine: "Trân trọng gửi đến bạn lời mời chung vui trong ngày trọng đại",
    sealLabel: "Nhấn dấu sáp để mở thiệp",
    openCta: "Mở Thiệp Mời",
    openWithMusicCta: "Mở Thiệp Kèm Nhạc",
    skipCta: "Vào nội dung ngay",
    stampDate: "DD.MM.YY",
  },
  hero: {
    issueLabel: "NGÀY CHUNG ĐÔI",
    openingQuote: "[Câu trích dẫn tình yêu của hai bạn]",
    scrollPrompt: "Cuộn xuống để mở trang thiệp",
    coverImage: {
      src: "/images/demo/hero-cover.jpg",
      alt: "Ảnh cưới bìa cặp đôi",
      width: 1200,
      height: 1600,
      focalPoint: "50% 30%",
    },
  },
  invitation: {
    eyebrow: "TRÂN TRỌNG KÍNH MỜI",
    heading: "Lời Mời Thành Hôn",
    salutationPrefix: "Kính gửi",
    defaultGuestName: "Quý Khách Cùng Gia Đình",
    formalBody: "[Lời mời trân trọng từ hai gia đình]",
    closingLine: "Rất hân hạnh được đón tiếp!",
    layoutMode: "dual-vietnamese",
    groomFamily: {
      sideLabel: "Nhà Trai",
      fatherName: "Ông [Họ Tên Cha Chú Rể]",
      motherName: "Bà [Họ Tên Mẹ Chú Rể]",
      childRoleLabel: "Trưởng Nam",
    },
    brideFamily: {
      sideLabel: "Nhà Gái",
      fatherName: "Ông [Họ Tên Cha Cô Dâu]",
      motherName: "Bà [Họ Tên Mẹ Cô Dâu]",
      childRoleLabel: "Trưởng Nữ",
    },
  },
  countdown: {
    eyebrow: "ĐẾM NGƯỢC",
    heading: "Cùng Chờ Đợi Ngày Vui",
    subtitle: "[Thứ, Ngày Tháng Năm · Giờ]",
    targetIso: "2027-12-20T18:00:00+07:00",
    weddingDayMessage: "Hôm nay là ngày trọng đại của chúng tôi!",
    postWeddingHeading: "Cảm Ơn Quý Khách",
    postWeddingMessage: "Chân thành cảm ơn sự hiện diện của gia đình và bạn bè.",
  },
  story: {
    eyebrow: "CHUYỆN TÌNH YÊU",
    heading: "Hành Trình Bên Nhau",
    subtitle: "Những cột mốc đáng nhớ trên chặng đường yêu thương.",
    milestones: [
      {
        id: "m1",
        chapterNumber: "01",
        dateLabel: "[Tháng · Năm]",
        title: "Lần Đầu Gặp Gỡ",
        narrative: "[Kể lại kỷ niệm đầu tiên của hai bạn]",
        image: {
          src: "/images/demo/story-01-first-meeting.jpg",
          alt: "Kỷ niệm lần đầu gặp gỡ",
          width: 1200,
          height: 1500,
          focalPoint: "50% 50%",
        },
      },
    ],
  },
  gallery: {
    eyebrow: "ALBUM ẢNH",
    heading: "Khoảnh Khắc Đáng Nhớ",
    subtitle: "Chạm vào ảnh để xem toàn màn hình.",
    defaultMode: "swipe",
    photos: [
      {
        id: "p1",
        code: "PHOTO 01",
        filmCode: "01A",
        title: "The Beginning",
        caption: "[Chú thích ảnh cưới 01]",
        src: "/images/demo/photo-01-morning-light.jpg",
        alt: "Ảnh cưới 01",
        width: 1200,
        height: 1600,
        focalPoint: "50% 35%",
        polaroidTiltDeg: -1.5,
        monochrome: false,
      },
    ],
  },
  events: [
    {
      id: "main-reception",
      enabled: true,
      type: "groom-reception",
      side: "both",
      eyebrow: "TIỆC CƯỚI",
      title: "Tiệc Mừng Thành Hôn",
      dateDisplay: "[Ngày Tháng Năm]",
      weekdayDisplay: "[Thứ]",
      timeDisplay: "18:00 — 21:00",
      isoStart: "2027-12-20T18:00:00+07:00",
      isoEnd: "2027-12-20T21:00:00+07:00",
      timezone: "Asia/Ho_Chi_Minh",
      venueName: "[Tên Trung Tâm Tiệc Cưới]",
      address: "[Địa Chỉ Chi Tiết]",
      googleMapsUrl: "https://maps.google.com/?q=10.7769,106.7032",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=10.7769,106.7032",
      mapCoordinates: { lat: 10.7769, lng: 106.7032 },
      timeline: [
        { time: "18:00", title: "Đón Khách", icon: "welcome" },
        { time: "19:00", title: "Khai Tiệc", icon: "dining" },
      ],
    },
  ],
  rsvp: {
    eyebrow: "RSVP",
    heading: "Xác Nhận Tham Dự",
    subtitle: "Vui lòng phản hồi để gia đình đón tiếp chu đáo.",
    deadlineDisplay: "[Hạn RSVP]",
    maxGuestsPerInvite: 4,
    dietaryPlaceholder: "Yêu cầu thực đơn / ghi chú...",
    wishPlaceholder: "Gửi lời chúc đến cô dâu chú rể...",
  },
  guestbook: {
    eyebrow: "SỔ LƯU BÚT",
    heading: "Lời Chúc Phúc",
    subtitle: "Gửi tặng chúng tôi những lời chúc ấm áp.",
    moderationNotice: "Lời chúc sẽ xuất hiện sau khi được kiểm duyệt.",
    autoApprove: false,
    includeDemoSeedWishes: false,
    demoSeedWishes: [],
  },
  music: {
    title: "Lễ Đường Bình Yên",
    artist: "Piano, Strings & Harp (Original)",
    src: "/audio/wedding-aisle-processional.mp3",
    licenseNote: "Nhạc lễ đường không lời hợp lệ bản quyền.",
  },
  dressCode: {
    eyebrow: "TRANG PHỤC",
    heading: "Dress Code",
    description: "Trang phục lịch sự, thanh nhã theo bảng màu thảo mộc.",
    swatches: [
      { name: "Kem Ngà", hex: "#F1F3EC" },
      { name: "Xanh Sage", hex: "#879B83" },
      { name: "Rêu Rừng", hex: "#465B49" },
    ],
  },
  giftBox: {
    eyebrow: "MỪNG CƯỚI",
    heading: "Hộp Mừng Cưới",
    subtitle: "Cảm ơn tình cảm của Quý khách.",
    ctaLabel: "Xem Thông Tin Mừng Cưới",
    accounts: [
      {
        id: "acc-1",
        sideLabel: "Tài khoản cô dâu / chú rể",
        bankName: "[Tên Ngân Hàng]",
        accountHolder: "[TÊN CHỦ TÀI KHOẢN]",
        accountNumber: "[SỐ TÀI KHOẢN]",
        qrPayload: "BANK|ACCOUNT|HOLDER",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Câu Hỏi Thường Gặp",
    items: [
      {
        id: "q1",
        question: "Có chỗ gửi xe không?",
        answer: "[Thông tin bãi giữ xe tại địa điểm]",
      },
    ],
  },
  seo: {
    title: "Thiệp Mời Cưới",
    description: "Trân trọng kính mời Quý khách chung vui trong ngày trọng đại.",
    ogImage: "/images/demo/og-cover.jpg",
    noIndex: true,
  },
});
