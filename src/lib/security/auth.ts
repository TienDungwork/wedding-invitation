import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import { getExpectedAdminPassphraseDigest, getSessionSecret } from "./secrets";

const SESSION_TTL_SECONDS = 2 * 60 * 60; // 2 hours inactivity/session cap
const EXPECTED_ALG = "HS256";

export interface AdminSessionPayload {
  sub: "host-admin";
  jti: string;
  iat: number;
  exp: number;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64UrlDecode(input: string): Buffer {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64");
}

export function getSessionCookieName(): string {
  const isProdHttps =
    process.env.NODE_ENV === "production" &&
    (process.env.APP_ORIGIN?.startsWith("https://") ?? false);
  return isProdHttps ? "__Host-wedding_admin" : "wedding_admin_session";
}

export function verifyAdminPassphrase(candidate: string): boolean {
  const expectedDigest = getExpectedAdminPassphraseDigest();
  if (!expectedDigest) {
    return false;
  }
  const providedDigest = crypto
    .createHash("sha256")
    .update(candidate.trim(), "utf-8")
    .digest();
  if (expectedDigest.length !== providedDigest.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedDigest, providedDigest);
}

export function signAdminSessionToken(): {
  token: string;
  payload: AdminSessionPayload;
} {
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = {
    sub: "host-admin",
    jti: crypto.randomUUID(),
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };

  const headerPart = base64UrlEncode(
    JSON.stringify({ alg: EXPECTED_ALG, typ: "JWT" })
  );
  const payloadPart = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${headerPart}.${payloadPart}`;
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(signingInput)
    .digest();

  return {
    token: `${signingInput}.${base64UrlEncode(sig)}`,
    payload,
  };
}

export function verifyAdminSessionToken(
  token: string,
  isRevoked?: (jti: string) => boolean
): AdminSessionPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [headerPart, payloadPart, sigPart] = parts;

    const header = JSON.parse(base64UrlDecode(headerPart).toString("utf-8")) as {
      alg?: unknown;
      typ?: unknown;
    };
    // Strictly require hardcoded HS256; reject 'none' or any algorithm substitution
    if (header.alg !== EXPECTED_ALG || header.typ !== "JWT") {
      return null;
    }

    const signingInput = `${headerPart}.${payloadPart}`;
    const expectedSig = crypto
      .createHmac("sha256", getSessionSecret())
      .update(signingInput)
      .digest();
    const providedSig = base64UrlDecode(sigPart);

    if (
      expectedSig.length !== providedSig.length ||
      !crypto.timingSafeEqual(expectedSig, providedSig)
    ) {
      return null;
    }

    const payload = JSON.parse(
      base64UrlDecode(payloadPart).toString("utf-8")
    ) as Partial<AdminSessionPayload>;

    const now = Math.floor(Date.now() / 1000);
    if (
      payload.sub !== "host-admin" ||
      typeof payload.jti !== "string" ||
      typeof payload.exp !== "number" ||
      typeof payload.iat !== "number" ||
      payload.exp <= now ||
      payload.iat > now + 60
    ) {
      return null;
    }

    if (isRevoked && isRevoked(payload.jti)) {
      return null;
    }

    return payload as AdminSessionPayload;
  } catch {
    return null;
  }
}

export function extractAdminSessionCookie(req: NextRequest): string | null {
  const primary = req.cookies.get(getSessionCookieName())?.value;
  if (primary) return primary;
  // Check alternate local/prod name only cleanly
  return req.cookies.get("__Host-wedding_admin")?.value ?? null;
}

export function buildAdminCookieAttributes(maxAgeSeconds: number): {
  name: string;
  httpOnly: true;
  sameSite: "strict";
  path: "/";
  secure: boolean;
  maxAge: number;
} {
  const isProdHttps =
    process.env.NODE_ENV === "production" &&
    (process.env.APP_ORIGIN?.startsWith("https://") ?? false);

  return {
    name: getSessionCookieName(),
    httpOnly: true,
    sameSite: "strict",
    path: "/",
    secure: isProdHttps,
    maxAge: maxAgeSeconds,
  };
}
