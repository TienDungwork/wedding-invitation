import { WeddingConfigSchema, type WeddingConfig } from "../schema";

/**
 * Flagship Demo Configuration — Sage Green Botanical Editorial
 *
 * Notice: All names, dates, venues, family names, and bank details below are
 * neutral editorial DEMO placeholders. Replace this single file (or add a new
 * slug file in `src/config/weddings/`) to customize every detail without
 * modifying any React UI components.
 */
const rawDemoEditorial: WeddingConfig = {
  slug: "demo-editorial",
  meta: {
    isDemo: true,
    locale: "vi",
  },
  theme: {
    preset: "sage-editorial",
    allowGuestThemePreview: true,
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
    dressCodeEnabled: false,
    giftBoxEnabled: true,
    faqEnabled: false,
    qrShareEnabled: true,
  },
  couple: {
    monogram: "D & N",
    partnerA: {
      shortName: "Tiến Dũng",
      fullName: "Nguyễn Tiến Dũng",
      roleLabel: "Chú Rể",
    },
    partnerB: {
      shortName: "Thanh Nga",
      fullName: "Vũ Thị Thanh Nga",
      roleLabel: "Cô Dâu",
    },
    weddingDateDisplay: "dd · mm · 2027",
    weddingLocationShort: "Việt Nam",
    hashtag: "#TienDungThanhNga",
  },
  envelope: {
    eyebrow: "THIỆP MỜI CƯỚI",
    defaultGuestGreeting: "Quý Khách & Gia Đình",
    invitationLine: "Trân trọng gửi đến bạn lời mời chung vui trong ngày trọng đại",
    sealLabel: "Chạm dấu sáp để mở thiệp",
    openCta: "Mở Thiệp Mời",
    openWithMusicCta: "Mở Thiệp Mời",
    skipCta: "Vào nhanh",
    stampDate: "dd.mm.27",
  },
  hero: {
    issueLabel: "ẤN PHẨM KỶ NIỆM · NGÀY CHUNG ĐÔI",
    openingQuote:
      "Giữa muôn vàn khoảnh khắc dịu dàng của năm tháng, chúng tôi chọn nắm tay nhau đi hết chặng đường phía trước.",
    quoteAttribution: "Trân trọng kính mời bạn cùng chứng giám",
    scrollPrompt: "Cuộn xuống để mở trang thiệp",
    coverImage: {
      src: "/images/chibi-wedding-couple.jpg",
      alt: "Ảnh cưới chibi chú rể Tiến Dũng & cô dâu Thanh Nga dưới cổng hoa xanh sage",
      width: 864,
      height: 1152,
      focalPoint: "50% 42%",
    },
  },
  invitation: {
    eyebrow: "CHƯƠNG 04 · TRÂN TRỌNG KÍNH MỜI",
    heading: "Lời Mời Thành Hôn",
    salutationPrefix: "Kính gửi",
    defaultGuestName: "Quý Khách Cùng Gia Đình",
    formalBody:
      "Sự hiện diện và những lời chúc phúc chân thành của Quý vị là niềm vinh hạnh lớn lao và là món quà trọn vẹn nhất cho khởi đầu mới của gia đình nhỏ chúng mình.",
    closingLine: "Rất hân hạnh được đón tiếp!",
    layoutMode: "single-modern",
    groomFamily: {
      sideLabel: "Nhà Trai",
      fatherName: "Song Thân Nhà Trai",
      motherName: "",
      address: "Địa chỉ tư gia nhà trai",
      childRoleLabel: "Chú Rể",
    },
    brideFamily: {
      sideLabel: "Nhà Gái",
      fatherName: "Song Thân Nhà Gái",
      motherName: "",
      address: "Địa chỉ tư gia nhà gái",
      childRoleLabel: "Cô Dâu",
    },
  },
  countdown: {
    eyebrow: "CHƯƠNG 02 · ĐẾM NGƯỢC KHOẢNH KHẮC",
    heading: "Hẹn Gặp Nhau Trong Ngày Vui",
    subtitle: "Ngày dd tháng mm năm 2027",
    targetIso: "2027-10-16T18:00:00+07:00",
    weddingDayMessage: "Hôm nay là ngày trọng đại của chúng tôi — Hân hoan chào đón Quý khách!",
    postWeddingHeading: "Cảm Ơn Vì Đã Là Một Phần Ký Ức",
    postWeddingMessage:
      "Hôn lễ đã diễn ra trọn vẹn trong tình yêu thương. Chân thành cảm ơn gia đình và bạn bè đã đồng hành cùng chúng tôi.",
  },
  story: {
    eyebrow: "CHƯƠNG 01 · CHUYỆN TÌNH YÊU",
    heading: "Những Dấu Mốc Dịu Dàng",
    subtitle:
      "Mỗi chặng đường đi qua đều được lưu giữ như những khung phim 35mm ấm áp — giản dị, chân thành và bền lâu.",
    milestones: [
      {
        id: "first-meeting",
        chapterNumber: "01",
        dateLabel: "03/04/2023",
        title: "Lần Đầu Gặp Gỡ",
        subtitle: "First Meeting",
        location: "Một góc quán cà phê nhỏ · Sài Gòn",
        narrative:
          "Một buổi chiều mưa thu tình cờ ngồi chung dãy bàn gỗ, hai tách cà phê ấm và câu chuyện tưởng chừng ngắn ngủi nhưng kéo dài đến tận khi phố lên đèn.",
        image: {
          src: "/images/demo/story-01-first-meeting.jpg",
          alt: "Hai tách cà phê ấm trong buổi chiều gặp gỡ đầu tiên",
          width: 1200,
          height: 1500,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "officially-together",
        chapterNumber: "02",
        dateLabel: "14/09/2023",
        title: "Chính Thức Bên Nhau",
        subtitle: "Officially Together",
        narrative:
          "Từ khoảnh khắc gật đầu bước vào cuộc đời nhau, mọi ngày bình thường bỗng trở nên dịu dàng và trọn vẹn hơn khi có một người để cùng sẻ chia.",
        image: {
          src: "/images/demo/photo-06-balcony-twilight.jpg",
          alt: "Khoảnh khắc hai bàn tay nắm lấy nhau dưới nắng chiều",
          width: 1200,
          height: 1500,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "the-wedding",
        chapterNumber: "03",
        dateLabel: "dd/mm/2027",
        title: "Ngày Chung Đôi",
        subtitle: "The Wedding",
        location: "TP. Hồ Chí Minh",
        narrative:
          "Một chương mới chính thức mở ra trong không gian ấm cúng dưới ánh nến, bên vòng tay chúc phúc của gia đình hai bên và những người bạn thân thương nhất.",
        image: {
          src: "/images/demo/photo-07-reception-table.jpg",
          alt: "Không gian bàn tiệc cưới ánh nến sang trọng",
          width: 1500,
          height: 1000,
          focalPoint: "50% 55%",
        },
      },
    ],
  },
  gallery: {
    eyebrow: "CHƯƠNG 05 · ALBUM KỶ NIỆM",
    heading: "Ký Ức Qua Từng Khung Hình",
    subtitle:
      "Vuốt nhẹ sang trái hoặc phải, chuyển đổi giữa các góc nhìn album hoặc chạm vào từng bức ảnh để thưởng thức toàn màn hình.",
    defaultMode: "swipe",
    photos: [
      {
        id: "photo-01",
        code: "PHOTO 01",
        filmCode: "01A",
        title: "The Beginning",
        caption: "Ánh nắng sớm mai dịu nhẹ phủ lên những khởi đầu trong trẻo nhất.",
        locationTag: "Sài Gòn · Bình Minh",
        dateTag: "Thu 2027",
        src: "/images/chibi-wedding-couple.jpg",
        alt: "PHOTO 01 — Ảnh cưới chibi chú rể Tiến Dũng & cô dâu Thanh Nga dưới cổng hoa",
        width: 864,
        height: 1152,
        focalPoint: "50% 42%",
        polaroidTiltDeg: -2.2,
        monochrome: false,
      },
      {
        id: "photo-02",
        code: "PHOTO 02",
        filmCode: "02A",
        title: "The Promise",
        caption: "Bàn tay đan chặt cùng đôi nhẫn giản dị — lời hẹn ước cho những ngày tháng bình an.",
        locationTag: "Khoảnh Khắc Đính Ước",
        dateTag: "11 · 2026",
        src: "/images/demo/photo-02-hands-rings.jpg",
        alt: "PHOTO 02 — Đôi bàn tay đeo nhẫn bên bó hoa hồng kem",
        width: 1500,
        height: 1000,
        focalPoint: "50% 50%",
        polaroidTiltDeg: 1.8,
        monochrome: false,
      },
      {
        id: "photo-03",
        code: "PHOTO 03",
        filmCode: "03A",
        title: "Garden Vows",
        caption: "Cổng hoa lụa kem và sắc hoa vườn tự nhiên — nơi lời thề nguyện được cất lên.",
        locationTag: "Khu Vườn Ngoại Ô",
        dateTag: "mm · 2027",
        src: "/images/demo/photo-03-courtyard-walk.jpg",
        alt: "PHOTO 03 — Cổng hoa cưới tối giản bằng gỗ và lụa màu ngà",
        width: 1200,
        height: 1600,
        focalPoint: "50% 45%",
        polaroidTiltDeg: -1.4,
        monochrome: false,
      },
      {
        id: "photo-04",
        code: "PHOTO 04",
        filmCode: "04A",
        title: "Timeless Embrace",
        caption: "Khung phim đen trắng 35mm lưu giữ trọn vẹn cảm xúc chân thật vượt thời gian.",
        locationTag: "Ilford HP5 · 35mm",
        dateTag: "Kỷ Niệm",
        src: "/images/demo/photo-04-vintage-embrace.jpg",
        alt: "PHOTO 04 — Ảnh phim đen trắng cặp đôi dưới khăn voan trong gió",
        width: 1500,
        height: 1000,
        focalPoint: "50% 40%",
        polaroidTiltDeg: 2.5,
        monochrome: true,
      },
      {
        id: "photo-05",
        code: "PHOTO 05",
        filmCode: "05A",
        title: "Heirloom Details",
        caption: "Giấy cotton thủ công, nhẫn vàng ấm và nhánh lá bạch đàn thanh lịch.",
        locationTag: "Atelier Still Life",
        dateTag: "Chuẩn Bị",
        src: "/images/demo/photo-05-floral-still-life.jpg",
        alt: "PHOTO 05 — Đôi nhẫn cưới vàng trên thiệp giấy cotton và lá xanh",
        width: 1200,
        height: 1500,
        focalPoint: "50% 50%",
        polaroidTiltDeg: -2.0,
        monochrome: false,
      },
      {
        id: "photo-06",
        code: "PHOTO 06",
        filmCode: "06A",
        title: "Golden Hour",
        caption: "Chỉ cần một cái nắm tay dưới nắng chiều cũng đủ làm nên cả bầu trời bình yên.",
        locationTag: "Chiều Hoàng Hôn",
        dateTag: "Bên Nhau",
        src: "/images/demo/photo-06-balcony-twilight.jpg",
        alt: "PHOTO 06 — Khoảnh khắc hai bàn tay nắm lấy nhau dưới bóng nắng chiều",
        width: 1200,
        height: 1500,
        focalPoint: "50% 50%",
        polaroidTiltDeg: 1.5,
        monochrome: false,
      },
      {
        id: "photo-07",
        code: "PHOTO 07",
        filmCode: "07A",
        title: "Candlelit Evening",
        caption: "Bàn tiệc dài phủ khăn lanh ngà, hoa tươi và ly pha lê chờ đón những vị khách quý.",
        locationTag: "Sảnh Tiệc Tối",
        dateTag: "dd · mm · 2027",
        src: "/images/demo/photo-07-reception-table.jpg",
        alt: "PHOTO 07 — Bàn tiệc cưới dài tinh tế với khăn trắng và hoa tươi",
        width: 1500,
        height: 1000,
        focalPoint: "50% 55%",
        polaroidTiltDeg: -1.6,
        monochrome: false,
      },
      {
        id: "photo-08",
        code: "PHOTO 08",
        filmCode: "08A",
        title: "Forever Starts Here",
        caption: "Nâng ly chúc mừng hạnh phúc trăm năm trong đêm tiệc ấm cúng khó quên.",
        locationTag: "Đêm Chung Vui",
        dateTag: "Mãi Về Sau",
        src: "/images/demo/photo-08-champagne-toast.jpg",
        alt: "PHOTO 08 — Nâng ly rượu vang đỏ chúc mừng trong buổi tiệc tối",
        width: 1200,
        height: 1500,
        focalPoint: "50% 45%",
        polaroidTiltDeg: 2.1,
        monochrome: false,
      },
    ],
  },
  events: [
    {
      id: "le-vu-quy",
      enabled: true,
      type: "bride-reception",
      side: "bride",
      eyebrow: "NHÀ GÁI · LỄ VU QUY",
      title: "Lễ Vu Quy & Tiệc Mừng",
      dateDisplay: "dd/mm/2027",
      weekdayDisplay: "Thứ --",
      timeDisplay: "--",
      isoStart: "2027-10-16T08:30:00+07:00",
      isoEnd: "2027-10-16T11:30:00+07:00",
      timezone: "Asia/Ho_Chi_Minh",
      venueName: "Tư Gia Nhà Gái",
      hallName: "Lễ Gia Tiên & Tiệc Mừng Nhà Gái",
      address: "Địa chỉ tư gia nhà gái (cập nhật sau)",
      parkingNote: "Có khu vực gửi xe máy & ô tô thuận tiện gần tư gia.",
      dressCodeNote: "Áo dài truyền thống hoặc trang phục lịch sự, trang nhã.",
      googleMapsUrl: "https://maps.google.com/?q=21.0285,105.8542",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=21.0285,105.8542",
      mapCoordinates: { lat: 21.0285, lng: 105.8542 },
      timeline: [
        {
          time: "--",
          title: "Đón Đoàn Nhà Trai",
          description: "Trao lễ vật và chào hỏi thân mật hai bên gia đình.",
          icon: "welcome",
        },
        {
          time: "--",
          title: "Nghi Lễ Gia Tiên & Trao Dâu",
          description: "Thắp hương báo hỷ tổ tiên, trao nhẫn và lắng nghe lời dặn dò từ song thân nhà gái.",
          icon: "ceremony",
        },
        {
          time: "--",
          title: "Tiệc Mừng Thân Mật Nhà Gái",
          description: "Chụp ảnh lưu niệm và chung vui bữa tiệc cùng họ hàng, bạn bè bên gia đình nhà gái.",
          icon: "dining",
        },
      ],
    },
    {
      id: "le-thanh-hon",
      enabled: true,
      type: "groom-reception",
      side: "groom",
      eyebrow: "NHÀ TRAI · LỄ THÀNH HÔN",
      title: "Lễ Thành Hôn & Tiệc Cưới",
      dateDisplay: "dd/mm/2027",
      weekdayDisplay: "Thứ --",
      timeDisplay: "--",
      isoStart: "2027-10-16T11:00:00+07:00",
      isoEnd: "2027-10-16T14:00:00+07:00",
      timezone: "Asia/Ho_Chi_Minh",
      venueName: "Tư Gia Nhà Trai",
      hallName: "Lễ Rước Dâu, Gia Tiên & Tiệc Mừng Nhà Trai",
      address: "Địa chỉ tư gia nhà trai (cập nhật sau)",
      parkingNote: "Có khu vực gửi xe máy & ô tô thuận tiện gần tư gia.",
      dressCodeNote: "Áo dài truyền thống hoặc trang phục lịch sự, trang nhã.",
      googleMapsUrl: "https://maps.google.com/?q=21.0285,105.8542",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=21.0285,105.8542",
      mapCoordinates: { lat: 21.0285, lng: 105.8542 },
      timeline: [
        {
          time: "--",
          title: "Đón Dâu Về Nhà Trai",
          description: "Đoàn rước dâu về tới tư gia nhà trai trong niềm hân hoan của đại gia đình.",
          icon: "welcome",
        },
        {
          time: "--",
          title: "Nghi Lễ Gia Tiên Nhà Trai",
          description: "Cô dâu chú rể làm lễ ra mắt gia tiên và nhận lời chúc phúc từ hai bên song thân.",
          icon: "ceremony",
        },
        {
          time: "--",
          title: "Khai Tiệc Mừng Thành Hôn",
          description: "Cùng nâng ly chúc phúc, chụp ảnh lưu niệm và chung vui bữa tiệc thân mật.",
          icon: "dining",
        },
      ],
    },
  ],
  locations: [
    {
      id: "tu-gia-nha-trai",
      eyebrow: "NHÀ TRAI",
      venueName: "Tư Gia Nhà Trai",
      dateDisplay: "dd/mm/2027",
      address: "Địa chỉ tư gia nhà trai",
      googleMapsUrl: "https://maps.google.com/?q=10.7824,106.6934",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=10.7824,106.6934",
      mapCoordinates: { lat: 10.7824, lng: 106.6934 },
    },
    {
      id: "tu-gia-nha-gai",
      eyebrow: "NHÀ GÁI",
      venueName: "Tư Gia Nhà Gái",
      dateDisplay: "dd/mm/2027",
      address: "Địa chỉ tư gia nhà gái",
      googleMapsUrl: "https://maps.google.com/?q=10.7992,106.6878",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=10.7992,106.6878",
      mapCoordinates: { lat: 10.7992, lng: 106.6878 },
    },
  ],
  rsvp: {
    eyebrow: "CHƯƠNG 07 · XÁC NHẬN THAM DỰ",
    heading: "Phản Hồi Lời Mời (RSVP)",
    subtitle:
      "Để gia đình chuẩn bị chỗ ngồi và thực đơn chu đáo nhất, xin Quý khách vui lòng xác nhận tham dự sớm cùng chúng tôi.",
    deadlineDisplay: "dd · mm · 2027",
    maxGuestsPerInvite: 4,
    dietaryPlaceholder: "Ví dụ: Ăn chay, dị ứng hải sản, cần ghế em bé...",
    wishPlaceholder: "Gửi vài dòng chúc phúc ấm áp đến cô dâu & chú rể...",
  },
  guestbook: {
    eyebrow: "CHƯƠNG 08 · SỔ LƯU BÚT ĐIỆN TỬ",
    heading: "Lời Chúc Từ Người Thương",
    subtitle:
      "Mỗi lời chúc là một trang ký ức đẹp mà chúng tôi sẽ nâng niu mãi về sau.",
    moderationNotice:
      "Lời chúc sẽ được hiển thị công khai sau khi cô dâu chú rể kiểm duyệt để giữ không gian lưu bút trang trọng.",
    autoApprove: false,
    includeDemoSeedWishes: true,
    demoSeedWishes: [
      {
        id: "seed-1",
        authorName: "Nhóm Bạn Thân Đại Học",
        relationship: "Bạn thân",
        message:
          "Chúc hai bạn trăm năm hạnh phúc, luôn giữ trọn sự dịu dàng và thấu hiểu như những ngày đầu tiên bên nhau!",
        createdAt: "2026-12-20T09:30:00+07:00",
      },
      {
        id: "seed-2",
        authorName: "Tập Thể Đồng Nghiệp",
        relationship: "Đồng nghiệp thân thiết",
        message:
          "Tấm thiệp tinh tế quá! Hẹn gặp hai bạn trong đêm tiệc ánh nến để cùng nâng ly chúc mừng chương mới thật rực rỡ nhé.",
        createdAt: "2026-12-21T14:15:00+07:00",
      },
      {
        id: "seed-3",
        authorName: "Đại Gia Đình Hai Bên",
        relationship: "Người thân",
        message:
          "Chúc hai con xây dựng mái ấm thuận hòa, bình an, viên mãn và sớm đón tin vui.",
        createdAt: "2026-12-22T18:40:00+07:00",
      },
    ],
  },
  music: {
    title: "Lễ Đường",
    artist: "KAI ĐINH · Hải Long & Salim",
    src: "/audio/wedding-aisle-processional.mp3",
    youtubeVideoId: "XqgyD0yadH0",
    youtubeUrl: "https://www.youtube.com/watch?v=XqgyD0yadH0",
    licenseNote:
      "Phát qua trình phát YouTube chính thức của Kai Dinh Official (kèm nhạc lễ đường cục bộ dự phòng khi ngoại tuyến).",
  },
  dressCode: {
    eyebrow: "GỢI Ý TRANG PHỤC",
    heading: "Dress Code",
    description:
      "Sự thoải mái của Quý khách luôn là ưu tiên hàng đầu. Nếu có thể, chúng tôi rất vui khi thấy những sắc xanh thảo mộc và kem ngà dịu nhẹ hòa cùng không gian buổi tiệc.",
    avoidNote: "Khuyến khích tránh trang phục toàn màu trắng tinh (dành riêng cho cô dâu).",
    swatches: [
      { name: "Kem Ngà", hex: "#F1F3EC", note: "Warm Ivory" },
      { name: "Sage Nhạt", hex: "#D4DED0", note: "Pale Sage" },
      { name: "Xanh Lá Dịu", hex: "#A8B9A0", note: "Soft Sage" },
      { name: "Sage Trầm", hex: "#879B83", note: "Deep Sage" },
      { name: "Rêu Rừng", hex: "#465B49", note: "Dark Forest" },
    ],
  },
  giftBox: {
    eyebrow: "HỘP MỪNG CƯỚI TỪ XA",
    heading: "Gửi Quà Chúc Mừng",
    subtitle:
      "Sự hiện diện của bạn đã là món quà quý giá nhất. Với những người thân ở xa không tiện tham dự, bạn có thể gửi lời chúc và quà mừng từ xa một cách kín đáo tại đây.",
    ctaLabel: "Gửi quà chúc mừng",
    accounts: [
      {
        id: "groom-bank",
        sideLabel: "Nhà Trai",
        bankName: "VietinBank",
        accountHolder: "NGUYEN TIEN DUNG",
        accountNumber: "106874685458",
        qrPayload:
          "00020101021138560010A0000007270126000697041501121068746854580208QRIBFTTA53037045802VN63043C4C",
        qrImageSrc: "/images/qr-groom.jpg",
      },
      {
        id: "bride-bank",
        sideLabel: "Nhà Gái",
        bankName: "Đang cập nhật",
        accountHolder: "VU THI THANH NGA",
        accountNumber: "Đang cập nhật",
        qrPayload: "pending",
        pending: true,
      },
    ],
  },
  faq: {
    eyebrow: "THÔNG TIN HỮU ÍCH",
    heading: "Câu Hỏi Thường Gặp",
    items: [
      {
        id: "faq-1",
        question: "Tôi có thể đi cùng người thân hoặc trẻ nhỏ không?",
        answer:
          "Hoàn toàn được ạ! Khi điền biểu mẫu Xác Nhận Tham Dự (RSVP), bạn chỉ cần chọn tổng số lượng thành viên đi cùng (và ghi chú nếu cần ghế em bé) để gia đình sắp xếp bàn tiệc chu đáo nhất.",
      },
      {
        id: "faq-2",
        question: "Địa điểm tổ chức tiệc cưới có chỗ gửi xe ô tô không?",
        answer:
          "Sảnh tiệc có hầm gửi xe máy & ô tô rộng rãi hoàn toàn miễn phí tại tầng B2, đồng thời có nhân viên hỗ trợ đỗ xe (valet) ngay tại cổng sảnh chính.",
      },
      {
        id: "faq-3",
        question: "Tôi có chế độ ăn chay hoặc dị ứng thực phẩm thì sao?",
        answer:
          "Nhà hàng có chuẩn bị sẵn thực đơn chay tinh tế và điều chỉnh món dị ứng riêng. Bạn chỉ cần ghi chú trong mục \"Ghi chú đặc biệt\" ở form RSVP nhé.",
      },
      {
        id: "faq-4",
        question: "Nếu lịch trình thay đổi sau khi đã gửi RSVP, tôi có thể cập nhật lại không?",
        answer:
          "Có ạ! Bạn chỉ cần gửi lại biểu mẫu RSVP với cùng họ tên (hoặc số điện thoại), hệ thống sẽ tự động cập nhật thông tin mới nhất mà không tạo bản ghi trùng lặp.",
      },
    ],
  },
  seo: {
    title: "Thiệp Mời Cưới · Tiến Dũng & Thanh Nga",
    description:
      "Trân trọng kính mời Quý khách chung vui trong ngày trọng đại của Nguyễn Tiến Dũng & Vũ Thị Thanh Nga.",
    ogImage: "/images/chibi-wedding-couple.jpg",
    noIndex: true,
  },
};

export const demoEditorialWedding: WeddingConfig =
  WeddingConfigSchema.parse(rawDemoEditorial);

/**
 * Second Demo Slug (`/i/cinematic-film`) demonstrating live multi-tenant slug routing
 * and instant theme preset switching (`cinematic-memory`) with zero UI changes.
 */
export const demoCinematicWedding: WeddingConfig = WeddingConfigSchema.parse({
  ...rawDemoEditorial,
  slug: "cinematic-film",
  theme: {
    preset: "cinematic-memory",
    allowGuestThemePreview: true,
  },
  gallery: {
    ...rawDemoEditorial.gallery,
    defaultMode: "filmstrip",
  },
  seo: {
    ...rawDemoEditorial.seo,
    title: "Thiệp Cưới 35mm Keepsake · Bản Demo Đa Giao Diện",
  },
});
