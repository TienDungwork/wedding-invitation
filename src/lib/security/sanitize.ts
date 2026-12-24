import crypto from "node:crypto";
import { getPiiPepper } from "./secrets";

const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F-\u009F]/g;
const SCRIPT_STYLE_BLOCK_RE = /<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi;
const HTML_TAG_RE = /<[^>]*>/g;
const UNSAFE_GUEST_CHARS_RE = /[^\p{L}\p{N}\s&.,'’\-()]/gu;

/**
 * Sanitizes an untrusted `?guest=` query parameter for plain-text display.
 * Removes script/style blocks completely, then strips HTML tags, control chars, and unexpected symbols.
 */
export function sanitizeGuestQueryParam(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw
    .replace(CONTROL_CHARS_RE, " ")
    .replace(SCRIPT_STYLE_BLOCK_RE, " ")
    .replace(HTML_TAG_RE, " ")
    .replace(UNSAFE_GUEST_CHARS_RE, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);

  return cleaned.length >= 1 ? cleaned : null;
}

/**
 * Sanitizes free-text user fields (names, dietary notes, wishes) as safe plain text.
 */
export function sanitizePlainText(raw: string, maxLength: number): string {
  return raw
    .replace(CONTROL_CHARS_RE, " ")
    .replace(/[<>]/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes Vietnamese/Unicode names into an ASCII-folded comparison key
 * for deterministic duplicate-RSVP deduplication.
 */
export function normalizeVietnameseName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Normalizes phone digits and returns both an irreversible HMAC hash (for deduplication)
 * and a masked display string (`***-***-1234`) so raw phone numbers are never leaked.
 */
export function protectPhoneNumber(rawPhone?: string | null): {
  phoneHash: string | null;
  phoneMasked: string | null;
} {
  if (!rawPhone) {
    return { phoneHash: null, phoneMasked: null };
  }
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return { phoneHash: null, phoneMasked: null };
  }
  const lastFour = digits.slice(-4);
  const phoneMasked = `***-***-${lastFour}`;
  const phoneHash = crypto
    .createHmac("sha256", getPiiPepper())
    .update(`phone:${digits}`)
    .digest("hex");

  return { phoneHash, phoneMasked };
}

/**
 * Computes an irreversible keyed HMAC fingerprint of the client IP / rate-limit key.
 */
export function hashClientIdentifier(raw: string): string {
  return crypto
    .createHmac("sha256", getPiiPepper())
    .update(`client:${raw}`)
    .digest("hex")
    .slice(0, 32);
}

/**
 * Validates that an external URL uses safe http/https protocols only (blocks javascript: / data:).
 */
export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
