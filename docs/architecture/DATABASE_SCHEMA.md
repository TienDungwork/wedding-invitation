# Relational Database Schema & Persistence Specification

> **Document ID:** `DOC-PH4-DB-001`  
> **Phase:** Phase 4 — System Architecture & Technical Design  
> **Primary Author:** Agent 10 (Backend Engineer) & Agent 08 (Software Architect)  
> **Cross-Reviewers:** Agent 09 (Frontend Engineer), Agent 11 (DevOps & Performance Engineer)  
> **Upstream References:** [SRS.md](../ba/SRS.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [TECH_STACK_DECISION.md](./TECH_STACK_DECISION.md)  
> **Engine:** SQLite 3 (Node 24 `node:sqlite`, WAL Mode) with 1-to-1 PostgreSQL Migration Parity  
> **Status:** Approved

---

## 1. Entity-Relationship Model

All tenant records are strictly partitioned by `wedding_slug`, enabling multiple couples to share a single database instance safely while preventing cross-tenant reads or writes.

```mermaid
erDiagram
    RSVPS {
        text id PK "UUID v4"
        text wedding_slug "Tenant partition key"
        text guest_name "Display name (2-100 chars)"
        text normalized_name "Accent-folded lowercase lookup key"
        text phone_masked "Masked PII e.g. ***-***-6789 (nullable)"
        text phone_hash "HMAC-SHA256 keyed hash for dedupe (nullable)"
        text attendance_status "attending | declined"
        integer party_size "0 if declined, 1..maxGuests if attending"
        text event_ids_json "JSON array of enabled event IDs"
        text dietary_notes "Private notes, max 500 chars (nullable)"
        text wish_message "Optional wish text snapshot (nullable)"
        text dedupe_key "Deterministic unique key per guest/wedding"
        text idempotency_key "Client retry UUID (nullable)"
        text client_fingerprint_hash "Salted SHA-256 hash (no raw IP)"
        text created_at "ISO-8601 UTC"
        text updated_at "ISO-8601 UTC"
    }

    WISHES {
        text id PK "UUID v4"
        text wedding_slug "Tenant partition key"
        text rsvp_id FK "Optional link to rsvps.id (SET NULL)"
        text author_name "Public author display name (2-80 chars)"
        text relationship "Optional tag e.g. Ban co dau (nullable)"
        text message "Plain-text wish (2-500 chars)"
        text moderation_status "pending | approved | rejected"
        text source "guestbook | rsvp"
        text client_fingerprint_hash "Salted SHA-256 hash (no raw IP)"
        text created_at "ISO-8601 UTC"
        text moderated_at "ISO-8601 UTC (nullable)"
    }

    RATE_LIMITS {
        text bucket_key PK "scope:salted_ip_hash"
        integer window_start_ms "Epoch ms"
        integer request_count "Hits within current window"
        integer expires_at_ms "Window expiration epoch ms"
    }

    ADMIN_REVOKED_TOKENS {
        text jti PK "Revoked session JWT/HMAC token ID"
        text revoked_at "ISO-8601 UTC"
        text expires_at "Original token expiry for pruning"
    }

    RSVPS ||--o| WISHES : "optionally mirrors pending wish"
```

---

## 2. Authoritative SQLite DDL (`src/lib/db/schema.sql`)

Database connection bootstrap executes the following pragmas immediately upon opening `data/wedding.sqlite` (resolved inside the application sandbox directory, never user-controlled):

```sql
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
PRAGMA temp_store = MEMORY;
```

### 2.1 Core Tables & Constraints

```sql
-- Schema migration tracking for clean forward upgrades
CREATE TABLE IF NOT EXISTS schema_migrations (
  version     INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  applied_at  TEXT NOT NULL
);

-- 1. Live RSVP Responses (Partitioned by wedding_slug)
CREATE TABLE IF NOT EXISTS rsvps (
  id                       TEXT PRIMARY KEY,
  wedding_slug             TEXT NOT NULL,
  guest_name               TEXT NOT NULL CHECK (length(guest_name) BETWEEN 2 AND 100),
  normalized_name          TEXT NOT NULL,
  phone_masked             TEXT,
  phone_hash               TEXT,
  attendance_status        TEXT NOT NULL CHECK (attendance_status IN ('attending', 'declined')),
  party_size               INTEGER NOT NULL CHECK (
                             (attendance_status = 'declined' AND party_size = 0)
                             OR (attendance_status = 'attending' AND party_size BETWEEN 1 AND 20)
                           ),
  event_ids_json           TEXT NOT NULL DEFAULT '[]',
  dietary_notes            TEXT CHECK (dietary_notes IS NULL OR length(dietary_notes) <= 500),
  wish_message             TEXT CHECK (wish_message IS NULL OR length(wish_message) <= 500),
  dedupe_key               TEXT NOT NULL,
  idempotency_key          TEXT,
  client_fingerprint_hash  TEXT NOT NULL,
  created_at               TEXT NOT NULL,
  updated_at               TEXT NOT NULL,
  UNIQUE (wedding_slug, dedupe_key)
);

-- 2. Moderated Guestbook Wishes (Public GET returns ONLY moderation_status = 'approved')
CREATE TABLE IF NOT EXISTS wishes (
  id                       TEXT PRIMARY KEY,
  wedding_slug             TEXT NOT NULL,
  rsvp_id                  TEXT REFERENCES rsvps(id) ON DELETE SET NULL,
  author_name              TEXT NOT NULL CHECK (length(author_name) BETWEEN 2 AND 80),
  relationship             TEXT CHECK (relationship IS NULL OR length(relationship) <= 40),
  message                  TEXT NOT NULL CHECK (length(message) BETWEEN 2 AND 500),
  moderation_status        TEXT NOT NULL DEFAULT 'pending'
                           CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  source                   TEXT NOT NULL CHECK (source IN ('guestbook', 'rsvp')),
  client_fingerprint_hash  TEXT NOT NULL,
  created_at               TEXT NOT NULL,
  moderated_at             TEXT
);

-- 3. Durable Rate-Limit Sliding/Fixed-Window Buckets
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket_key       TEXT PRIMARY KEY,
  window_start_ms  INTEGER NOT NULL,
  request_count    INTEGER NOT NULL CHECK (request_count >= 0),
  expires_at_ms    INTEGER NOT NULL
);

-- 4. Server-Side Revoked Admin Session IDs (Enforces true logout invalidation)
CREATE TABLE IF NOT EXISTS admin_revoked_tokens (
  jti         TEXT PRIMARY KEY,
  revoked_at  TEXT NOT NULL,
  expires_at  TEXT NOT NULL
);
```

### 2.2 Indexes

```sql
-- Fast RSVP summary counts and admin chronological feed per wedding
CREATE INDEX IF NOT EXISTS idx_rsvps_slug_created
  ON rsvps (wedding_slug, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_rsvps_slug_status
  ON rsvps (wedding_slug, attendance_status);

-- Partial unique index for client idempotency retries (prevents double-tap races)
CREATE UNIQUE INDEX IF NOT EXISTS idx_rsvps_slug_idempotency
  ON rsvps (wedding_slug, idempotency_key)
  WHERE idempotency_key IS NOT NULL;

-- Fast public Guestbook query: WHERE wedding_slug = ? AND moderation_status = 'approved' ORDER BY created_at DESC
CREATE INDEX IF NOT EXISTS idx_wishes_slug_status_created
  ON wishes (wedding_slug, moderation_status, created_at DESC);

-- Fast lookup when an updated RSVP syncs its mirrored wish
CREATE UNIQUE INDEX IF NOT EXISTS idx_wishes_rsvp_id
  ON wishes (rsvp_id)
  WHERE rsvp_id IS NOT NULL;

-- Periodic pruning of expired rate-limit buckets and expired revoked tokens
CREATE INDEX IF NOT EXISTS idx_rate_limits_expires
  ON rate_limits (expires_at_ms);

CREATE INDEX IF NOT EXISTS idx_revoked_tokens_expires
  ON admin_revoked_tokens (expires_at);
```

---

## 3. PostgreSQL-Ready Equivalent DDL (Stage 3 SaaS Migration)

Because the application accesses storage strictly through `WeddingRepository`, migrating to PostgreSQL requires zero schema redesign—only swapping SQLite `TEXT` timestamps to `TIMESTAMPTZ` and JSON text to `JSONB`:

```sql
CREATE TABLE rsvps (
  id                       UUID PRIMARY KEY,
  wedding_slug             VARCHAR(64) NOT NULL,
  guest_name               VARCHAR(100) NOT NULL CHECK (char_length(guest_name) >= 2),
  normalized_name          VARCHAR(100) NOT NULL,
  phone_masked             VARCHAR(32),
  phone_hash               CHAR(64),
  attendance_status        VARCHAR(16) NOT NULL CHECK (attendance_status IN ('attending', 'declined')),
  party_size               SMALLINT NOT NULL CHECK (
                             (attendance_status = 'declined' AND party_size = 0)
                             OR (attendance_status = 'attending' AND party_size BETWEEN 1 AND 20)
                           ),
  event_ids_json           JSONB NOT NULL DEFAULT '[]'::jsonb,
  dietary_notes            VARCHAR(500),
  wish_message             VARCHAR(500),
  dedupe_key               VARCHAR(128) NOT NULL,
  idempotency_key          UUID,
  client_fingerprint_hash  CHAR(64) NOT NULL,
  created_at               TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at               TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_rsvps_slug_dedupe UNIQUE (wedding_slug, dedupe_key)
);

CREATE TABLE wishes (
  id                       UUID PRIMARY KEY,
  wedding_slug             VARCHAR(64) NOT NULL,
  rsvp_id                  UUID REFERENCES rsvps(id) ON DELETE SET NULL,
  author_name              VARCHAR(80) NOT NULL CHECK (char_length(author_name) >= 2),
  relationship             VARCHAR(40),
  message                  VARCHAR(500) NOT NULL CHECK (char_length(message) >= 2),
  moderation_status        VARCHAR(16) NOT NULL DEFAULT 'pending'
                           CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  source                   VARCHAR(16) NOT NULL CHECK (source IN ('guestbook', 'rsvp')),
  client_fingerprint_hash  CHAR(64) NOT NULL,
  created_at               TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  moderated_at             TIMESTAMPTZ
);

CREATE TABLE rate_limits (
  bucket_key       VARCHAR(128) PRIMARY KEY,
  window_start_ms  BIGINT NOT NULL,
  request_count    INTEGER NOT NULL CHECK (request_count >= 0),
  expires_at_ms    BIGINT NOT NULL
);

CREATE TABLE admin_revoked_tokens (
  jti         VARCHAR(64) PRIMARY KEY,
  revoked_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at  TIMESTAMPTZ NOT NULL
);
```

---

## 4. Duplicate Prevention & Idempotent RSVP Upsert Logic (`FR-034`, `EC-06`)

To guarantee that double-tapping "Gửi xác nhận" on Slow 4G or returning days later to adjust party size (`2 -> 3` guests) **never** inflates wedding headcounts:

1. **Name Normalization (`normalizeVietnameseName`):**
   - Trim whitespace, collapse multiple spaces, lowercase, and strip Vietnamese diacritics via Unicode `NFD` decomposition (`đ -> d`, `Nguyễn Minh Anh -> nguyen minh anh`) so minor casing/spacing differences resolve consistently.
2. **Deterministic `dedupe_key` Construction:**
   - **Case A (Guest supplied valid phone):** `phone:<phone_hash>` where `phone_hash = HMAC-SHA256(PII_HASH_PEPPER, normalizedDigits)`. Two guests sharing a common Vietnamese name (e.g., two different "Nguyễn Minh Anh"s) with different phone numbers are preserved as distinct RSVPs!
   - **Case B (Phone omitted):** `namefp:<SHA256(normalized_name + ":" + client_fingerprint_hash)>`. Re-submitting from the same guest/device updates cleanly without colliding with a different guest who shares the same name on another device.
3. **Atomic Transaction Execution (`BEGIN IMMEDIATE` -> `COMMIT`):**
   - **Step 1 (Idempotency Fast-Path):** If `idempotency_key` is supplied and already exists for `(wedding_slug, idempotency_key)`, return the existing RSVP record cleanly (`HTTP 200`, `isUpdate: false`, idempotent replay) without mutating rows or duplicating wishes.
   - **Step 2 (Dedupe Upsert):** Check if a row exists for `(wedding_slug, dedupe_key)`.
     - If **not found**: `INSERT INTO rsvps (...)` -> `isUpdate = false` (`HTTP 201`).
     - If **found**: `UPDATE rsvps SET guest_name = ?, phone_masked = COALESCE(?, phone_masked), attendance_status = ?, party_size = ?, event_ids_json = ?, dietary_notes = ?, wish_message = ?, idempotency_key = COALESCE(?, idempotency_key), updated_at = ? WHERE id = ? AND wedding_slug = ?` -> `isUpdate = true` (`HTTP 200`).
   - **Step 3 (Atomic Wish Mirroring, `FR-036`):** If `config.features.guestbookEnabled === true` and `wish_message` is non-empty (`>= 2` chars):
     - If no `wishes` row exists for `rsvp_id`: `INSERT INTO wishes (..., moderation_status = ?, source = 'rsvp')` where default `moderation_status` is `'pending'` (or `'approved'` only if `config.guestbook.autoApprove === true`).
     - If a `wishes` row already exists for `rsvp_id` and the guest changed `wish_message`: update `message` and reset `moderation_status` to `'pending'` (if moderation is enabled) so a guest cannot edit an already-approved wish into spam!

---

## 5. PII Protection, Masking & Data Minimization Matrix (`FR-037`, `NFR-SEC-03`)

Following `mandatory-secure-web-skills` (PII Masking & Least Privilege), raw phone numbers and raw IP addresses are **never** stored in plaintext or exposed over public APIs:

| Field | Storage Representation | Returned by `GET /api/rsvp` (Public) | Returned by `GET /api/wishes` (Public) | Returned by `POST /api/rsvp` Receipt | Returned by `GET /api/admin/dashboard` (Host Auth) |
|---|---|---|---|---|---|
| `guest_name` / `author_name` | Plain text (sanitized) | **Never** (counts only) | `author_name` only (`approved`) | Yes (echo own submission) | Yes |
| `phone` (Raw Input) | **Discarded after transform** (never stored raw!) | **Never** | **Never** | **Never** (masked only) | **Never** (masked only) |
| `phone_masked` | Masked (`***-***-6789` / `09** *** 789`) | **Never** | **Never** | Yes (`phoneMasked`) | Yes (`phoneMasked`) |
| `phone_hash` | Keyed HMAC-SHA256 (64-char hex) | **Never** | **Never** | **Never** | **Never** |
| `dietary_notes` | Plain text (sanitized) | **Never** | **Never** | Yes (summary echo) | Yes (private host note) |
| `attendance_status`, `party_size`, `event_ids_json` | Structured columns | Aggregate totals ONLY | **Never** | Yes | Yes |
| `client_fingerprint_hash` | Salted SHA-256 hash (no raw IP) | **Never** | **Never** | **Never** | **Never** |
| `moderation_status` | `'pending' \| 'approved' \| 'rejected'` | **Never** | Implicit (`approved` only) | `wishStatus` only | Yes |

### Phone Masking Rule (`maskPhoneNumber`)
Given a validated phone string (e.g., `0912345678` or `+84912345678`), strip spaces/dashes to extract digits (`9–15` digits), compute `phone_hash = HMAC-SHA256(pepper, normalizedDigits)`, and generate `phone_masked` preserving **only the last 4 digits**: `***-***-5678` (consistent with `mandatory-secure-web-skills`).

---

## 6. Parameterized Query Guarantee & Lifecycle Hygiene

- **Strict Prepared Statements:** Every query inside `SqliteWeddingRepository` uses `?` positional or `@named` SQLite bound parameters. Dynamic column names or table names are strictly forbidden.
- **Error Masking:** Any `SqliteError` is caught inside the repository/route boundary, logged server-side with an opaque error code (never logging user PII or credentials), and translated to a generic `HTTP 500` JSON envelope (`INTERNAL_ERROR`).
- **Automatic Cleanup:** On rate-limit checks and admin login/logout, expired rows in `rate_limits` (`expires_at_ms < now`) and `admin_revoked_tokens` (`expires_at < nowIso`) are opportunistically pruned using parameterized `DELETE` statements so the SQLite file remains tiny and fast indefinitely.
- **Test Isolation:** Vitest suites pass `:memory:` or a temporary file path under `os.tmpdir()` to `createSqliteWeddingRepository(dbPath)`, leaving `data/wedding.sqlite` completely untouched during automated test runs.
