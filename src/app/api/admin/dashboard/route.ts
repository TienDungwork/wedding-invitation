import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_WEDDING_SLUG,
  getWeddingBySlug,
  listWeddingSlugs,
} from "@/config/registry";
import { getWeddingRepository } from "@/lib/db";
import {
  extractAdminSessionCookie,
  verifyAdminSessionToken,
} from "@/lib/security/auth";
import { getApiNoStoreHeaders, getClientIp } from "@/lib/security/headers";
import { checkRateLimit, RATE_LIMITS } from "@/lib/security/rate-limit";

export async function GET(req: NextRequest) {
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
      { error: "Phiên đăng nhập đã hết hạn hoặc chưa xác thực." },
      { status: 401, headers: getApiNoStoreHeaders() }
    );
  }

  const slug = req.nextUrl.searchParams.get("slug") ?? DEFAULT_WEDDING_SLUG;
  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    return NextResponse.json(
      { error: "Không tìm thấy thiệp cưới." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  const summary = repo.getRsvpSummary(wedding.slug);
  const rsvps = repo.listRsvpsForAdmin(wedding.slug);
  const wishes = repo.listWishesForAdmin(wedding.slug);

  return NextResponse.json(
    {
      slug: wedding.slug,
      availableSlugs: listWeddingSlugs(),
      summary,
      rsvps,
      wishes,
    },
    { status: 200, headers: getApiNoStoreHeaders() }
  );
}
