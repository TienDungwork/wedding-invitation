import crypto from "node:crypto";
import type { NextRequest } from "next/server";

export const CSRF_COOKIE_NAME = "wedding_csrf_token";
export const CSRF_HEADER_NAME = "x-csrf-token";

export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function verifyCsrfDoubleSubmit(req: NextRequest): boolean {
  const cookieToken = req.cookies.get(CSRF_COOKIE_NAME)?.value?.trim();
  const headerToken = req.headers.get(CSRF_HEADER_NAME)?.trim();

  if (!cookieToken || !headerToken) {
    return false;
  }
  if (!/^[a-f0-9]{64}$/.test(cookieToken) || !/^[a-f0-9]{64}$/.test(headerToken)) {
    return false;
  }

  const bufA = Buffer.from(cookieToken, "utf-8");
  const bufB = Buffer.from(headerToken, "utf-8");
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function buildCsrfCookieAttributes() {
  const isProdHttps =
    process.env.NODE_ENV === "production" &&
    (process.env.APP_ORIGIN?.startsWith("https://") ?? false);

  return {
    name: CSRF_COOKIE_NAME,
    httpOnly: false, // Readable by same-origin admin UI for Double-Submit header
    sameSite: "strict" as const,
    path: "/",
    secure: isProdHttps,
    maxAge: 2 * 60 * 60,
  };
}
