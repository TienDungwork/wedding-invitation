import { getWeddingRepository } from "@/lib/db";
import { hashClientIdentifier } from "./sanitize";

export interface RateLimitPolicy {
  bucket: string;
  limit: number;
  windowSeconds: number;
}

export interface RateLimitOutcome {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export const RATE_LIMITS = {
  RSVP_POST: { bucket: "rsvp_post", limit: 6, windowSeconds: 600 },
  RSVP_GET: { bucket: "rsvp_get", limit: 60, windowSeconds: 60 },
  WISH_POST: { bucket: "wish_post", limit: 5, windowSeconds: 600 },
  WISH_GET: { bucket: "wish_get", limit: 60, windowSeconds: 60 },
  CALENDAR_GET: { bucket: "calendar_get", limit: 30, windowSeconds: 60 },
  ADMIN_AUTH: { bucket: "admin_auth", limit: 5, windowSeconds: 900 },
  ADMIN_API: { bucket: "admin_api", limit: 60, windowSeconds: 60 },
} as const satisfies Record<string, RateLimitPolicy>;

export function checkRateLimit(
  clientIp: string,
  policy: RateLimitPolicy
): RateLimitOutcome {
  const repo = getWeddingRepository();
  const key = `${policy.bucket}:${hashClientIdentifier(clientIp)}`;
  return repo.consumeRateLimit(key, policy.limit, policy.windowSeconds);
}
