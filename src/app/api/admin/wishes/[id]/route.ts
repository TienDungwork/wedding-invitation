import { NextResponse, type NextRequest } from "next/server";
import { getWeddingBySlug } from "@/config/registry";
import { getWeddingRepository } from "@/lib/db";
import {
  extractAdminSessionCookie,
  verifyAdminSessionToken,
} from "@/lib/security/auth";
import { verifyCsrfDoubleSubmit } from "@/lib/security/csrf";
import {
  getApiNoStoreHeaders,
  getClientIp,
  verifySameOriginRequest,
} from "@/lib/security/headers";
import { checkRateLimit, RATE_LIMITS } from "@/lib/security/rate-limit";
import { WishModerationSchema } from "@/lib/validation/admin";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json(
      { error: "Forbidden origin." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  if (!verifyCsrfDoubleSubmit(req)) {
    return NextResponse.json(
      { error: "Invalid CSRF token." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  const clientIp = getClientIp(req);
  const limit = checkRateLimit(clientIp, RATE_LIMITS.ADMIN_API);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded." },
      {
        status: 429,
        headers: {
          ...getApiNoStoreHeaders(),
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  const repo = getWeddingRepository();
  const rawToken = extractAdminSessionCookie(req);
  const session = rawToken
    ? verifyAdminSessionToken(rawToken, (jti) => repo.isAdminTokenRevoked(jti))
    : null;

  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized." },
      { status: 401, headers: getApiNoStoreHeaders() }
    );
  }

  const { id } = await context.params;
  if (!id || id.length > 64) {
    return NextResponse.json(
      { error: "Invalid wish identifier." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const parsed = WishModerationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid moderation payload." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const wedding = getWeddingBySlug(parsed.data.slug);
  if (!wedding) {
    return NextResponse.json(
      { error: "Wedding not found." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  const updated = repo.moderateWish(id, wedding.slug, parsed.data.status);
  if (!updated) {
    return NextResponse.json(
      { error: "Không tìm thấy lời chúc cần kiểm duyệt." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  return NextResponse.json(
    { ok: true, wish: updated },
    { status: 200, headers: getApiNoStoreHeaders() }
  );
}
