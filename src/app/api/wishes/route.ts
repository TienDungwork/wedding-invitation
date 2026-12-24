import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_WEDDING_SLUG, getWeddingBySlug } from "@/config/registry";
import { getWeddingRepository } from "@/lib/db";
import type { PublicWishDto } from "@/lib/db/repository";
import {
  getApiNoStoreHeaders,
  getClientIp,
  verifySameOriginRequest,
} from "@/lib/security/headers";
import { checkRateLimit, RATE_LIMITS } from "@/lib/security/rate-limit";
import {
  hashClientIdentifier,
  sanitizePlainText,
} from "@/lib/security/sanitize";
import { WishSubmissionSchema } from "@/lib/validation/wish";

export async function GET(req: NextRequest) {
  const clientIp = getClientIp(req);
  const limit = checkRateLimit(clientIp, RATE_LIMITS.WISH_GET);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Quá nhiều yêu cầu. Vui lòng thử lại sau." },
      {
        status: 429,
        headers: {
          ...getApiNoStoreHeaders(),
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  const slug = req.nextUrl.searchParams.get("slug") ?? DEFAULT_WEDDING_SLUG;
  const page = Math.max(
    1,
    Number.parseInt(req.nextUrl.searchParams.get("page") ?? "1", 10) || 1
  );
  const pageSize = Math.min(
    24,
    Math.max(
      1,
      Number.parseInt(req.nextUrl.searchParams.get("limit") ?? "12", 10) || 12
    )
  );

  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    return NextResponse.json(
      { error: "Không tìm thấy thiệp cưới." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  if (!wedding.features.guestbookEnabled) {
    return NextResponse.json(
      { items: [], total: 0, page, limit: pageSize, enabled: false },
      { status: 200, headers: getApiNoStoreHeaders() }
    );
  }

  const dbWishes = getWeddingRepository().listApprovedWishes(
    wedding.slug,
    1,
    50
  );

  const seedItems: PublicWishDto[] = wedding.guestbook.includeDemoSeedWishes
    ? wedding.guestbook.demoSeedWishes.map((w) => ({
        id: w.id,
        authorName: w.authorName,
        relationship: w.relationship ?? null,
        message: w.message,
        createdAt: w.createdAt,
      }))
    : [];

  const combined = [...dbWishes.items, ...seedItems];
  const total = dbWishes.total + seedItems.length;
  const start = (page - 1) * pageSize;
  const pagedItems = combined.slice(start, start + pageSize);

  return NextResponse.json(
    {
      enabled: true,
      items: pagedItems,
      total,
      page,
      limit: pageSize,
      hasMore: start + pagedItems.length < total,
    },
    { status: 200, headers: getApiNoStoreHeaders() }
  );
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json(
      { error: "Nguồn yêu cầu không được phép." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  const clientIp = getClientIp(req);
  const limit = checkRateLimit(clientIp, RATE_LIMITS.WISH_POST);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error:
          "Bạn vừa gửi nhiều lời chúc trong thời gian ngắn. Vui lòng đợi ít phút nhé.",
      },
      {
        status: 429,
        headers: {
          ...getApiNoStoreHeaders(),
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Dữ liệu gửi lên không đúng định dạng JSON." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const parsed = WishSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] ? String(issue.path[0]) : "form";
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "Vui lòng kiểm tra lại lời chúc của bạn.", fieldErrors },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const data = parsed.data;
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu này." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  if (typeof data.formLoadedAt === "number") {
    const elapsedMs = Date.now() - data.formLoadedAt;
    if (elapsedMs >= 0 && elapsedMs < 800) {
      return NextResponse.json(
        { error: "Vui lòng kiểm tra lại lời chúc trước khi gửi." },
        { status: 400, headers: getApiNoStoreHeaders() }
      );
    }
  }

  const wedding = getWeddingBySlug(data.slug);
  if (!wedding) {
    return NextResponse.json(
      { error: "Không tìm thấy thiệp cưới." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  if (!wedding.features.guestbookEnabled) {
    return NextResponse.json(
      { error: "Sổ lưu bút hiện đang tạm đóng." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  const authorName = sanitizePlainText(data.authorName, 80);
  const relationship = data.relationship
    ? sanitizePlainText(data.relationship, 60)
    : null;
  const message = sanitizePlainText(data.message, 500);

  if (authorName.length < 2 || message.length < 4) {
    return NextResponse.json(
      { error: "Nội dung tên hoặc lời chúc chưa hợp lệ." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const moderationStatus = wedding.guestbook.autoApprove
    ? "approved"
    : "pending";

  try {
    const created = getWeddingRepository().createWish({
      weddingSlug: wedding.slug,
      authorName,
      relationship: relationship || null,
      message,
      source: "guestbook",
      moderationStatus,
      clientFingerprintHash: hashClientIdentifier(clientIp),
    });

    return NextResponse.json(
      {
        ok: true,
        pendingModeration: created.moderationStatus === "pending",
        wish:
          created.moderationStatus === "approved"
            ? {
                id: created.id,
                authorName: created.authorName,
                relationship: created.relationship,
                message: created.message,
                createdAt: created.createdAt,
              }
            : null,
        message:
          created.moderationStatus === "pending"
            ? "Cảm ơn lời chúc chân thành của bạn! Lời chúc đang chờ cô dâu chú rể duyệt trước khi hiển thị công khai."
            : "Cảm ơn lời chúc chân thành của bạn!",
      },
      { status: 201, headers: getApiNoStoreHeaders() }
    );
  } catch {
    return NextResponse.json(
      { error: "Không thể lưu lời chúc lúc này. Vui lòng thử lại sau." },
      { status: 500, headers: getApiNoStoreHeaders() }
    );
  }
}
