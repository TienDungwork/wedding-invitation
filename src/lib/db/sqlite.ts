import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type {
  AttendanceStatus,
  CreateWishParams,
  ModerationStatus,
  PublicWishDto,
  RateLimitResult,
  RsvpRecord,
  RsvpSummaryCounts,
  UpsertRsvpParams,
  UpsertRsvpResult,
  WeddingRepository,
  WishRecord,
  WishSource,
} from "./repository";

const SCHEMA_SQL = `
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;

CREATE TABLE IF NOT EXISTS rsvps (
  id TEXT PRIMARY KEY,
  wedding_slug TEXT NOT NULL,
  guest_name TEXT NOT NULL,
  normalized_name TEXT NOT NULL,
  dedupe_key TEXT NOT NULL,
  phone_masked TEXT,
  phone_hash TEXT,
  attendance_status TEXT NOT NULL CHECK (attendance_status IN ('attending', 'declined')),
  party_size INTEGER NOT NULL CHECK (party_size >= 0 AND party_size <= 12),
  event_ids_json TEXT NOT NULL DEFAULT '[]',
  dietary_notes TEXT,
  wish_message TEXT,
  client_fingerprint_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (wedding_slug, dedupe_key)
);

CREATE INDEX IF NOT EXISTS idx_rsvps_slug_updated
  ON rsvps (wedding_slug, updated_at DESC);

CREATE TABLE IF NOT EXISTS wishes (
  id TEXT PRIMARY KEY,
  wedding_slug TEXT NOT NULL,
  author_name TEXT NOT NULL,
  relationship TEXT,
  message TEXT NOT NULL,
  moderation_status TEXT NOT NULL DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  source TEXT NOT NULL DEFAULT 'guestbook' CHECK (source IN ('guestbook', 'rsvp')),
  client_fingerprint_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  moderated_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_wishes_slug_status_created
  ON wishes (wedding_slug, moderation_status, created_at DESC);

CREATE TABLE IF NOT EXISTS rate_limits (
  bucket_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_revoked_tokens (
  jti TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL
);
`;

function resolveSafeDbPath(customPath?: string): string {
  if (customPath === ":memory:") {
    return ":memory:";
  }
  const rootDir = path.resolve(process.cwd());
  const defaultPath =
    process.env.VERCEL === "1"
      ? "/tmp/wedding.sqlite"
      : path.resolve(rootDir, "data", "wedding.sqlite");
  if (!customPath) {
    fs.mkdirSync(path.dirname(defaultPath), { recursive: true });
    return defaultPath;
  }
  const resolved = path.resolve(rootDir, customPath);
  const allowedDataDir = path.resolve(rootDir, "data") + path.sep;
  if (!resolved.startsWith(allowedDataDir) && !resolved.startsWith("/tmp" + path.sep)) {
    throw new Error("Database path must stay inside ./data or /tmp.");
  }
  fs.mkdirSync(path.dirname(resolved), { recursive: true });
  return resolved;
}

export class SqliteWeddingRepository implements WeddingRepository {
  private readonly db: DatabaseSync;

  constructor(dbPath?: string) {
    const safePath = resolveSafeDbPath(dbPath);
    this.db = new DatabaseSync(safePath);
    this.db.exec(SCHEMA_SQL);
  }

  healthCheck(): boolean {
    const row = this.db.prepare("SELECT 1 AS ok").get() as
      | { ok: number }
      | undefined;
    return row?.ok === 1;
  }

  upsertRsvp(params: UpsertRsvpParams): UpsertRsvpResult {
    const nowIso = new Date().toISOString();
    const eventIdsJson = JSON.stringify(params.eventIds);

    this.db.exec("BEGIN IMMEDIATE");
    try {
      const existing = this.db
        .prepare(
          "SELECT id FROM rsvps WHERE wedding_slug = ? AND dedupe_key = ?"
        )
        .get(params.weddingSlug, params.dedupeKey) as { id: string } | undefined;

      let rsvpId: string;
      let isUpdate: boolean;

      if (existing) {
        rsvpId = existing.id;
        isUpdate = true;
        this.db
          .prepare(
            `UPDATE rsvps
             SET guest_name = ?,
                 normalized_name = ?,
                 phone_masked = COALESCE(?, phone_masked),
                 phone_hash = COALESCE(?, phone_hash),
                 attendance_status = ?,
                 party_size = ?,
                 event_ids_json = ?,
                 dietary_notes = ?,
                 wish_message = ?,
                 client_fingerprint_hash = ?,
                 updated_at = ?
             WHERE id = ? AND wedding_slug = ?`
          )
          .run(
            params.guestName,
            params.normalizedName,
            params.phoneMasked,
            params.phoneHash,
            params.attendanceStatus,
            params.partySize,
            eventIdsJson,
            params.dietaryNotes,
            params.wishMessage,
            params.clientFingerprintHash,
            nowIso,
            rsvpId,
            params.weddingSlug
          );
      } else {
        rsvpId = crypto.randomUUID();
        isUpdate = false;
        this.db
          .prepare(
            `INSERT INTO rsvps (
               id, wedding_slug, guest_name, normalized_name, dedupe_key,
               phone_masked, phone_hash, attendance_status, party_size,
               event_ids_json, dietary_notes, wish_message,
               client_fingerprint_hash, created_at, updated_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .run(
            rsvpId,
            params.weddingSlug,
            params.guestName,
            params.normalizedName,
            params.dedupeKey,
            params.phoneMasked,
            params.phoneHash,
            params.attendanceStatus,
            params.partySize,
            eventIdsJson,
            params.dietaryNotes,
            params.wishMessage,
            params.clientFingerprintHash,
            nowIso,
            nowIso
          );
      }

      let wishRecorded = false;
      let wishStatus: ModerationStatus | null = null;
      if (params.wishMessage && params.wishMessage.length >= 4) {
        wishStatus = params.autoApproveWish ? "approved" : "pending";
        this.db
          .prepare(
            `INSERT INTO wishes (
               id, wedding_slug, author_name, relationship, message,
               moderation_status, source, client_fingerprint_hash, created_at, moderated_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .run(
            crypto.randomUUID(),
            params.weddingSlug,
            params.guestName,
            null,
            params.wishMessage,
            wishStatus,
            "rsvp",
            params.clientFingerprintHash,
            nowIso,
            params.autoApproveWish ? nowIso : null
          );
        wishRecorded = true;
      }

      this.db.exec("COMMIT");

      return {
        id: rsvpId,
        isUpdate,
        attendanceStatus: params.attendanceStatus,
        partySize: params.partySize,
        wishRecorded,
        wishStatus,
        updatedAt: nowIso,
      };
    } catch (err) {
      this.db.exec("ROLLBACK");
      throw err;
    }
  }

  getRsvpSummary(weddingSlug: string): RsvpSummaryCounts {
    const row = this.db
      .prepare(
        `SELECT
           COALESCE(SUM(CASE WHEN attendance_status = 'attending' THEN 1 ELSE 0 END), 0) AS attending_submissions,
           COALESCE(SUM(CASE WHEN attendance_status = 'declined' THEN 1 ELSE 0 END), 0) AS declined_submissions,
           COALESCE(SUM(CASE WHEN attendance_status = 'attending' THEN party_size ELSE 0 END), 0) AS total_attending_guests
         FROM rsvps
         WHERE wedding_slug = ?`
      )
      .get(weddingSlug) as {
      attending_submissions: number;
      declined_submissions: number;
      total_attending_guests: number;
    };

    return {
      attendingSubmissions: Number(row.attending_submissions ?? 0),
      declinedSubmissions: Number(row.declined_submissions ?? 0),
      totalAttendingGuests: Number(row.total_attending_guests ?? 0),
    };
  }

  listRsvpsForAdmin(weddingSlug: string): RsvpRecord[] {
    const rows = this.db
      .prepare(
        `SELECT id, wedding_slug, guest_name, phone_masked, attendance_status,
                party_size, event_ids_json, dietary_notes, wish_message,
                created_at, updated_at
         FROM rsvps
         WHERE wedding_slug = ?
         ORDER BY updated_at DESC
         LIMIT 500`
      )
      .all(weddingSlug) as Array<{
      id: string;
      wedding_slug: string;
      guest_name: string;
      phone_masked: string | null;
      attendance_status: AttendanceStatus;
      party_size: number;
      event_ids_json: string;
      dietary_notes: string | null;
      wish_message: string | null;
      created_at: string;
      updated_at: string;
    }>;

    return rows.map((row) => {
      let eventIds: string[] = [];
      try {
        const parsed = JSON.parse(row.event_ids_json);
        if (Array.isArray(parsed)) {
          eventIds = parsed.filter((x): x is string => typeof x === "string");
        }
      } catch {
        eventIds = [];
      }
      return {
        id: row.id,
        weddingSlug: row.wedding_slug,
        guestName: row.guest_name,
        phoneMasked: row.phone_masked,
        attendanceStatus: row.attendance_status,
        partySize: row.party_size,
        eventIds,
        dietaryNotes: row.dietary_notes,
        wishMessage: row.wish_message,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      };
    });
  }

  createWish(params: CreateWishParams): WishRecord {
    const id = crypto.randomUUID();
    const nowIso = new Date().toISOString();
    const moderatedAt = params.moderationStatus === "approved" ? nowIso : null;

    this.db
      .prepare(
        `INSERT INTO wishes (
           id, wedding_slug, author_name, relationship, message,
           moderation_status, source, client_fingerprint_hash, created_at, moderated_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        params.weddingSlug,
        params.authorName,
        params.relationship,
        params.message,
        params.moderationStatus,
        params.source,
        params.clientFingerprintHash,
        nowIso,
        moderatedAt
      );

    return {
      id,
      weddingSlug: params.weddingSlug,
      authorName: params.authorName,
      relationship: params.relationship,
      message: params.message,
      moderationStatus: params.moderationStatus,
      source: params.source,
      createdAt: nowIso,
      moderatedAt,
    };
  }

  listApprovedWishes(
    weddingSlug: string,
    page: number,
    limit: number
  ): { items: PublicWishDto[]; total: number } {
    const safePage = Math.max(1, Math.floor(page));
    const safeLimit = Math.min(50, Math.max(1, Math.floor(limit)));
    const offset = (safePage - 1) * safeLimit;

    const totalRow = this.db
      .prepare(
        `SELECT COUNT(*) AS cnt
         FROM wishes
         WHERE wedding_slug = ? AND moderation_status = 'approved'`
      )
      .get(weddingSlug) as { cnt: number };

    const rows = this.db
      .prepare(
        `SELECT id, author_name, relationship, message, created_at
         FROM wishes
         WHERE wedding_slug = ? AND moderation_status = 'approved'
         ORDER BY created_at DESC
         LIMIT ? OFFSET ?`
      )
      .all(weddingSlug, safeLimit, offset) as Array<{
      id: string;
      author_name: string;
      relationship: string | null;
      message: string;
      created_at: string;
    }>;

    return {
      total: Number(totalRow.cnt ?? 0),
      items: rows.map((row) => ({
        id: row.id,
        authorName: row.author_name,
        relationship: row.relationship,
        message: row.message,
        createdAt: row.created_at,
      })),
    };
  }

  listWishesForAdmin(weddingSlug: string): WishRecord[] {
    const rows = this.db
      .prepare(
        `SELECT id, wedding_slug, author_name, relationship, message,
                moderation_status, source, created_at, moderated_at
         FROM wishes
         WHERE wedding_slug = ?
         ORDER BY
           CASE moderation_status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END,
           created_at DESC
         LIMIT 500`
      )
      .all(weddingSlug) as Array<{
      id: string;
      wedding_slug: string;
      author_name: string;
      relationship: string | null;
      message: string;
      moderation_status: ModerationStatus;
      source: WishSource;
      created_at: string;
      moderated_at: string | null;
    }>;

    return rows.map((row) => ({
      id: row.id,
      weddingSlug: row.wedding_slug,
      authorName: row.author_name,
      relationship: row.relationship,
      message: row.message,
      moderationStatus: row.moderation_status,
      source: row.source,
      createdAt: row.created_at,
      moderatedAt: row.moderated_at,
    }));
  }

  moderateWish(
    id: string,
    weddingSlug: string,
    status: ModerationStatus
  ): WishRecord | null {
    const nowIso = new Date().toISOString();
    const res = this.db
      .prepare(
        `UPDATE wishes
         SET moderation_status = ?, moderated_at = ?
         WHERE id = ? AND wedding_slug = ?`
      )
      .run(status, nowIso, id, weddingSlug);

    if (res.changes === 0) {
      return null;
    }

    const row = this.db
      .prepare(
        `SELECT id, wedding_slug, author_name, relationship, message,
                moderation_status, source, created_at, moderated_at
         FROM wishes
         WHERE id = ? AND wedding_slug = ?`
      )
      .get(id, weddingSlug) as
      | {
          id: string;
          wedding_slug: string;
          author_name: string;
          relationship: string | null;
          message: string;
          moderation_status: ModerationStatus;
          source: WishSource;
          created_at: string;
          moderated_at: string | null;
        }
      | undefined;

    if (!row) return null;

    return {
      id: row.id,
      weddingSlug: row.wedding_slug,
      authorName: row.author_name,
      relationship: row.relationship,
      message: row.message,
      moderationStatus: row.moderation_status,
      source: row.source,
      createdAt: row.created_at,
      moderatedAt: row.moderated_at,
    };
  }

  consumeRateLimit(
    key: string,
    limit: number,
    windowSeconds: number
  ): RateLimitResult {
    const nowSec = Math.floor(Date.now() / 1000);
    const resetTarget = nowSec + windowSeconds;

    this.db.exec("BEGIN IMMEDIATE");
    try {
      // Opportunistically purge expired keys
      this.db
        .prepare("DELETE FROM rate_limits WHERE reset_at <= ?")
        .run(nowSec);

      const existing = this.db
        .prepare("SELECT count, reset_at FROM rate_limits WHERE bucket_key = ?")
        .get(key) as { count: number; reset_at: number } | undefined;

      if (!existing) {
        this.db
          .prepare(
            "INSERT INTO rate_limits (bucket_key, count, reset_at) VALUES (?, 1, ?)"
          )
          .run(key, resetTarget);
        this.db.exec("COMMIT");
        return {
          allowed: true,
          remaining: Math.max(0, limit - 1),
          retryAfterSeconds: windowSeconds,
        };
      }

      if (existing.count >= limit) {
        this.db.exec("COMMIT");
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds: Math.max(1, existing.reset_at - nowSec),
        };
      }

      const nextCount = existing.count + 1;
      this.db
        .prepare("UPDATE rate_limits SET count = ? WHERE bucket_key = ?")
        .run(nextCount, key);
      this.db.exec("COMMIT");

      return {
        allowed: true,
        remaining: Math.max(0, limit - nextCount),
        retryAfterSeconds: Math.max(1, existing.reset_at - nowSec),
      };
    } catch (err) {
      this.db.exec("ROLLBACK");
      throw err;
    }
  }

  revokeAdminToken(jti: string, expiresAtEpoch: number): void {
    const nowSec = Math.floor(Date.now() / 1000);
    this.db
      .prepare("DELETE FROM admin_revoked_tokens WHERE expires_at <= ?")
      .run(nowSec);
    this.db
      .prepare(
        "INSERT OR REPLACE INTO admin_revoked_tokens (jti, expires_at) VALUES (?, ?)"
      )
      .run(jti, expiresAtEpoch);
  }

  isAdminTokenRevoked(jti: string): boolean {
    const nowSec = Math.floor(Date.now() / 1000);
    const row = this.db
      .prepare(
        "SELECT jti FROM admin_revoked_tokens WHERE jti = ? AND expires_at > ?"
      )
      .get(jti, nowSec) as { jti: string } | undefined;
    return Boolean(row);
  }

  close(): void {
    this.db.close();
  }
}
