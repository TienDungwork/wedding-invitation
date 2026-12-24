export type AttendanceStatus = "attending" | "declined";
export type ModerationStatus = "pending" | "approved" | "rejected";
export type WishSource = "guestbook" | "rsvp";

export interface UpsertRsvpParams {
  weddingSlug: string;
  guestName: string;
  normalizedName: string;
  dedupeKey: string;
  phoneMasked: string | null;
  phoneHash: string | null;
  attendanceStatus: AttendanceStatus;
  partySize: number;
  eventIds: string[];
  dietaryNotes: string | null;
  wishMessage: string | null;
  clientFingerprintHash: string;
  autoApproveWish: boolean;
}

export interface RsvpRecord {
  id: string;
  weddingSlug: string;
  guestName: string;
  phoneMasked: string | null;
  attendanceStatus: AttendanceStatus;
  partySize: number;
  eventIds: string[];
  dietaryNotes: string | null;
  wishMessage: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpsertRsvpResult {
  id: string;
  isUpdate: boolean;
  attendanceStatus: AttendanceStatus;
  partySize: number;
  wishRecorded: boolean;
  wishStatus: ModerationStatus | null;
  updatedAt: string;
}

export interface RsvpSummaryCounts {
  attendingSubmissions: number;
  declinedSubmissions: number;
  totalAttendingGuests: number;
}

export interface CreateWishParams {
  weddingSlug: string;
  authorName: string;
  relationship: string | null;
  message: string;
  source: WishSource;
  moderationStatus: ModerationStatus;
  clientFingerprintHash: string;
}

export interface WishRecord {
  id: string;
  weddingSlug: string;
  authorName: string;
  relationship: string | null;
  message: string;
  moderationStatus: ModerationStatus;
  source: WishSource;
  createdAt: string;
  moderatedAt: string | null;
}

export interface PublicWishDto {
  id: string;
  authorName: string;
  relationship: string | null;
  message: string;
  createdAt: string;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface WeddingRepository {
  healthCheck(): boolean;
  upsertRsvp(params: UpsertRsvpParams): UpsertRsvpResult;
  getRsvpSummary(weddingSlug: string): RsvpSummaryCounts;
  listRsvpsForAdmin(weddingSlug: string): RsvpRecord[];
  createWish(params: CreateWishParams): WishRecord;
  listApprovedWishes(
    weddingSlug: string,
    page: number,
    limit: number
  ): { items: PublicWishDto[]; total: number };
  listWishesForAdmin(weddingSlug: string): WishRecord[];
  moderateWish(
    id: string,
    weddingSlug: string,
    status: ModerationStatus
  ): WishRecord | null;
  consumeRateLimit(
    key: string,
    limit: number,
    windowSeconds: number
  ): RateLimitResult;
  revokeAdminToken(jti: string, expiresAtEpoch: number): void;
  isAdminTokenRevoked(jti: string): boolean;
}
