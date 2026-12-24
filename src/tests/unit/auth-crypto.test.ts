import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  signAdminSessionToken,
  verifyAdminPassphrase,
  verifyAdminSessionToken,
} from "@/lib/security/auth";
import { generateCsrfToken } from "@/lib/security/csrf";

describe("Admin Auth Cryptography & Token Hardening", () => {
  const prevPass = process.env.WEDDING_ADMIN_PASSPHRASE;
  const prevSecret = process.env.WEDDING_SESSION_SECRET;

  beforeEach(() => {
    process.env.WEDDING_ADMIN_PASSPHRASE = "test-super-strong-passphrase-2027";
    process.env.WEDDING_SESSION_SECRET =
      "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
  });

  afterEach(() => {
    if (prevPass === undefined) delete process.env.WEDDING_ADMIN_PASSPHRASE;
    else process.env.WEDDING_ADMIN_PASSPHRASE = prevPass;
    if (prevSecret === undefined) delete process.env.WEDDING_SESSION_SECRET;
    else process.env.WEDDING_SESSION_SECRET = prevSecret;
  });

  it("verifies passphrase with constant-time comparison", () => {
    expect(verifyAdminPassphrase("test-super-strong-passphrase-2027")).toBe(true);
    expect(verifyAdminPassphrase("wrong-passphrase-attempt")).toBe(false);
  });

  it("signs and verifies HS256 session JWT and honors revocation", () => {
    const { token, payload } = signAdminSessionToken();
    const verified = verifyAdminSessionToken(token);
    expect(verified?.jti).toBe(payload.jti);

    // Revoked token must be rejected immediately
    const rejected = verifyAdminSessionToken(token, (jti) => jti === payload.jti);
    expect(rejected).toBeNull();
  });

  it("rejects alg=none forged JWTs", () => {
    const header = Buffer.from(JSON.stringify({ alg: "none", typ: "JWT" })).toString(
      "base64url"
    );
    const body = Buffer.from(
      JSON.stringify({
        sub: "host-admin",
        jti: "forged",
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 3600,
      })
    ).toString("base64url");
    expect(verifyAdminSessionToken(`${header}.${body}.`)).toBeNull();
  });

  it("generates 64-char hex CSRF tokens", () => {
    const token = generateCsrfToken();
    expect(token).toMatch(/^[a-f0-9]{64}$/);
  });
});
