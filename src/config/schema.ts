import { z } from "zod";

export const ThemePresetSchema = z.enum([
  "sage-editorial",
  "ivory-atelier",
  "cinematic-memory",
  "modern-romantic",
]);

export type ThemePreset = z.infer<typeof ThemePresetSchema>;

export const GalleryModeSchema = z.enum([
  "swipe",
  "polaroid",
  "filmstrip",
  "masonry",
  "storytelling",
]);

export type GalleryMode = z.infer<typeof GalleryModeSchema>;

export const ImageAssetSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  focalPoint: z.string().default("50% 40%"),
});

export const GalleryPhotoSchema = ImageAssetSchema.extend({
  id: z.string().min(1),
  code: z.string().min(1), // e.g. "PHOTO 01"
  filmCode: z.string().min(1), // e.g. "01A"
  title: z.string().min(1),
  caption: z.string().min(1),
  locationTag: z.string().optional(),
  dateTag: z.string().optional(),
  polaroidTiltDeg: z.number().min(-6).max(6).default(0),
  monochrome: z.boolean().default(false),
});

export const StoryMilestoneSchema = z.object({
  id: z.string().min(1),
  chapterNumber: z.string().min(1),
  dateLabel: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  narrative: z.string().min(1),
  location: z.string().optional(),
  image: ImageAssetSchema,
});

export const TimelineItemSchema = z.object({
  time: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  icon: z
    .enum(["welcome", "ceremony", "photo", "dining", "toast", "music", "sparkle"])
    .default("ceremony"),
});

export const MapLocationSchema = z.object({
  id: z.string().min(1),
  eyebrow: z.string().min(1),
  venueName: z.string().min(1),
  dateDisplay: z.string().optional(),
  hallName: z.string().optional(),
  address: z.string().min(1),
  parkingNote: z.string().optional(),
  googleMapsUrl: z.string().url(),
  directionsUrl: z.string().url(),
  mapCoordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
});

export const WeddingEventSchema = z.object({
  id: z.string().min(1),
  enabled: z.boolean().default(true),
  type: z.enum(["engagement", "ceremony", "groom-reception", "bride-reception"]),
  side: z.enum(["both", "groom", "bride"]).default("both"),
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  dateDisplay: z.string().min(1),
  weekdayDisplay: z.string().min(1),
  lunarDateDisplay: z.string().optional(),
  timeDisplay: z.string().min(1),
  isoStart: z.string().datetime({ offset: true }),
  isoEnd: z.string().datetime({ offset: true }),
  timezone: z.string().default("Asia/Ho_Chi_Minh"),
  venueName: z.string().min(1),
  hallName: z.string().optional(),
  address: z.string().min(1),
  parkingNote: z.string().optional(),
  dressCodeNote: z.string().optional(),
  googleMapsUrl: z.string().url(),
  directionsUrl: z.string().url(),
  mapCoordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  timeline: z.array(TimelineItemSchema).default([]),
});

export const FamilyBlockSchema = z.object({
  sideLabel: z.string().min(1), // e.g. "Nhà Trai"
  fatherName: z.string().optional(),
  motherName: z.string().optional(),
  address: z.string().optional(),
  childRoleLabel: z.string().min(1), // e.g. "Trưởng Nam" / "Thứ Nữ"
});

export const DressCodeSwatchSchema = z.object({
  name: z.string().min(1),
  hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  note: z.string().optional(),
});

export const GiftAccountSchema = z.object({
  id: z.string().min(1),
  sideLabel: z.string().min(1),
  bankName: z.string().min(1),
  accountHolder: z.string().min(1),
  accountNumber: z.string().min(1),
  branch: z.string().optional(),
  qrPayload: z.string().min(1),
  qrImageSrc: z.string().optional(),
  /** Chưa có thông tin tài khoản: ẩn QR, số tài khoản và nút sao chép */
  pending: z.boolean().optional(),
});

export const FaqItemSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const DemoWishSeedSchema = z.object({
  id: z.string().min(1),
  authorName: z.string().min(1),
  relationship: z.string().optional(),
  message: z.string().min(1),
  createdAt: z.string().min(1),
});

export const WeddingConfigSchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(64)
    .regex(/^[a-z0-9-]+$/),
  meta: z.object({
    isDemo: z.boolean().default(true),
    demoNotice: z.string().optional(),
    locale: z.enum(["vi", "en"]).default("vi"),
    platformSignature: z.string().optional(),
  }),
  theme: z.object({
    preset: ThemePresetSchema.default("sage-editorial"),
    allowGuestThemePreview: z.boolean().default(true),
  }),
  features: z.object({
    envelopeEnabled: z.boolean().default(true),
    loveStoryEnabled: z.boolean().default(true),
    galleryEnabled: z.boolean().default(true),
    countdownEnabled: z.boolean().default(true),
    timelineEnabled: z.boolean().default(true),
    mapEnabled: z.boolean().default(true),
    rsvpEnabled: z.boolean().default(true),
    guestbookEnabled: z.boolean().default(true),
    musicEnabled: z.boolean().default(true),
    dressCodeEnabled: z.boolean().default(true),
    giftBoxEnabled: z.boolean().default(true),
    faqEnabled: z.boolean().default(true),
    qrShareEnabled: z.boolean().default(true),
  }),
  couple: z.object({
    monogram: z.string().min(1).max(8),
    partnerA: z.object({
      shortName: z.string().min(1),
      fullName: z.string().min(1),
      roleLabel: z.string().min(1),
    }),
    partnerB: z.object({
      shortName: z.string().min(1),
      fullName: z.string().min(1),
      roleLabel: z.string().min(1),
    }),
    weddingDateDisplay: z.string().min(1),
    weddingLocationShort: z.string().min(1),
    hashtag: z.string().min(1),
  }),
  envelope: z.object({
    eyebrow: z.string().min(1),
    defaultGuestGreeting: z.string().min(1),
    invitationLine: z.string().min(1),
    sealLabel: z.string().min(1),
    openCta: z.string().min(1),
    openWithMusicCta: z.string().min(1),
    skipCta: z.string().min(1),
    stampDate: z.string().min(1),
  }),
  hero: z.object({
    issueLabel: z.string().min(1),
    openingQuote: z.string().min(1),
    quoteAttribution: z.string().optional(),
    scrollPrompt: z.string().min(1),
    coverImage: ImageAssetSchema,
  }),
  invitation: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    salutationPrefix: z.string().min(1),
    defaultGuestName: z.string().min(1),
    formalBody: z.string().min(1),
    closingLine: z.string().min(1),
    layoutMode: z.enum(["dual-vietnamese", "single-modern"]).default("dual-vietnamese"),
    groomFamily: FamilyBlockSchema,
    brideFamily: FamilyBlockSchema,
  }),
  countdown: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subtitle: z.string().min(1),
    targetIso: z.string().datetime({ offset: true }),
    weddingDayMessage: z.string().min(1),
    postWeddingHeading: z.string().min(1),
    postWeddingMessage: z.string().min(1),
  }),
  story: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subtitle: z.string().min(1),
    milestones: z.array(StoryMilestoneSchema).min(1),
  }),
  gallery: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subtitle: z.string().min(1),
    defaultMode: GalleryModeSchema.default("swipe"),
    photos: z.array(GalleryPhotoSchema).min(1),
  }),
  events: z.array(WeddingEventSchema).min(1),
  locations: z.array(MapLocationSchema).min(1).optional(),
  rsvp: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subtitle: z.string().min(1),
    deadlineDisplay: z.string().min(1),
    maxGuestsPerInvite: z.number().int().min(1).max(12).default(4),
    dietaryPlaceholder: z.string().min(1),
    wishPlaceholder: z.string().min(1),
    contactHotline: z.string().optional(),
  }),
  guestbook: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subtitle: z.string().min(1),
    moderationNotice: z.string().min(1),
    autoApprove: z.boolean().default(false),
    includeDemoSeedWishes: z.boolean().default(true),
    demoSeedWishes: z.array(DemoWishSeedSchema).default([]),
  }),
  music: z.object({
    title: z.string().min(1),
    artist: z.string().min(1),
    src: z.string().min(1),
    youtubeVideoId: z
      .string()
      .regex(/^[A-Za-z0-9_-]{11}$/)
      .optional(),
    youtubeUrl: z.string().url().optional(),
    licenseNote: z.string().min(1),
  }),
  dressCode: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    avoidNote: z.string().optional(),
    swatches: z.array(DressCodeSwatchSchema).min(1),
  }),
  giftBox: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subtitle: z.string().min(1),
    ctaLabel: z.string().min(1),
    demoDisclaimer: z.string().optional(),
    accounts: z.array(GiftAccountSchema).min(1),
  }),
  faq: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    items: z.array(FaqItemSchema).min(1),
  }),
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    ogImage: z.string().min(1),
    noIndex: z.boolean().default(true),
  }),
});

export type WeddingConfig = z.infer<typeof WeddingConfigSchema>;
export type WeddingEvent = z.infer<typeof WeddingEventSchema>;
export type MapLocation = z.infer<typeof MapLocationSchema>;
export type GalleryPhoto = z.infer<typeof GalleryPhotoSchema>;
export type StoryMilestone = z.infer<typeof StoryMilestoneSchema>;
